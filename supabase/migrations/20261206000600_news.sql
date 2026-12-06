-- OLVE · 0006 · jornal digital (EVOLVE NEWS)
-- Fontes, artigos e resumos são escritos SOMENTE pela Edge Function (service_role). Clientes só leem.

create table public.news_sources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  base_url text not null,
  feed_url text not null unique,
  category text not null,
  source_type text not null default 'rss' check (source_type in ('rss', 'atom', 'api')),
  language text not null default 'pt',
  is_active boolean not null default true,
  min_interval_minutes integer not null default 60 check (min_interval_minutes >= 15),
  -- candidata não confirmada → 'unverified'; a coleta real promove a 'ok' ou marca 'failing'
  verification_status text not null default 'unverified' check (verification_status in ('unverified', 'ok', 'failing')),
  consecutive_failures integer not null default 0,
  last_fetched_at timestamptz,
  last_success_at timestamptz,
  last_error text,
  license_note text,
  created_at timestamptz not null default now()
);

create table public.news_articles (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.news_sources (id) on delete cascade,
  external_id text not null,
  title text not null,
  original_url text not null,
  author text,
  image_url text,
  published_at timestamptz not null,
  fetched_at timestamptz not null default now(),
  excerpt text,
  category text not null,
  content_hash text not null,
  language text not null default 'pt',
  unique (source_id, external_id),
  unique (original_url)
);
create index news_articles_published_idx on public.news_articles (published_at desc);
create index news_articles_category_idx on public.news_articles (category, published_at desc);
create index news_articles_hash_idx on public.news_articles (source_id, content_hash);

-- Análise gerada por IA SOMENTE a partir do texto efetivamente recuperado (título + excerpt).
create table public.news_summaries (
  id uuid primary key default gen_random_uuid(),
  article_id uuid not null unique references public.news_articles (id) on delete cascade,
  summary text not null,
  context text,
  concepts_json jsonb not null default '[]'::jsonb,
  impact_analysis text,
  comprehension_questions_json jsonb not null default '[]'::jsonb,
  ai_generated boolean not null default true,
  source_text_hash text not null,
  generated_at timestamptz not null default now(),
  model_identifier text not null
);

create table public.news_bookmarks (
  user_id uuid not null references auth.users (id) on delete cascade,
  article_id uuid not null references public.news_articles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

create table public.news_read_history (
  user_id uuid not null references auth.users (id) on delete cascade,
  article_id uuid not null references public.news_articles (id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (user_id, article_id)
);
create index news_read_history_user_idx on public.news_read_history (user_id, read_at desc);

create table public.news_topics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  topic text not null check (char_length(topic) between 2 and 60),
  created_at timestamptz not null default now(),
  unique (user_id, topic)
);

alter table public.news_sources enable row level security;
alter table public.news_articles enable row level security;
alter table public.news_summaries enable row level security;
alter table public.news_bookmarks enable row level security;
alter table public.news_read_history enable row level security;
alter table public.news_topics enable row level security;

create policy news_sources_read on public.news_sources for select to authenticated using (true);
create policy news_articles_read on public.news_articles for select to authenticated using (true);
create policy news_summaries_read on public.news_summaries for select to authenticated using (true);

create policy bookmarks_select_own on public.news_bookmarks for select to authenticated using (user_id = (select auth.uid()));
create policy bookmarks_insert_own on public.news_bookmarks for insert to authenticated with check (user_id = (select auth.uid()));
create policy bookmarks_delete_own on public.news_bookmarks for delete to authenticated using (user_id = (select auth.uid()));

create policy history_select_own on public.news_read_history for select to authenticated using (user_id = (select auth.uid()));
create policy history_insert_own on public.news_read_history for insert to authenticated with check (user_id = (select auth.uid()));
create policy history_update_own on public.news_read_history for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy history_delete_own on public.news_read_history for delete to authenticated using (user_id = (select auth.uid()));

create policy topics_select_own on public.news_topics for select to authenticated using (user_id = (select auth.uid()));
create policy topics_insert_own on public.news_topics for insert to authenticated with check (user_id = (select auth.uid()));
create policy topics_delete_own on public.news_topics for delete to authenticated using (user_id = (select auth.uid()));

revoke all on public.news_sources, public.news_articles, public.news_summaries, public.news_bookmarks,
  public.news_read_history, public.news_topics from anon, authenticated;
grant select on public.news_articles, public.news_summaries to authenticated;
-- não expõe nada além do necessário para a UI de status da coleta
grant select (id, slug, name, base_url, category, is_active, verification_status, last_fetched_at, last_success_at, last_error)
  on public.news_sources to authenticated;
grant select, insert, delete on public.news_bookmarks, public.news_topics to authenticated;
grant select, insert, update, delete on public.news_read_history to authenticated;

-- Quando todas as fontes de uma coleta falharam, a UI usa isto para dizer a verdade.
create or replace function public.get_news_status()
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  select jsonb_build_object(
    'last_success_at', (select max(last_success_at) from public.news_sources),
    'last_attempt_at', (select max(last_fetched_at) from public.news_sources),
    'sources_total', (select count(*) from public.news_sources where is_active),
    'sources_ok', (select count(*) from public.news_sources where is_active and verification_status = 'ok'),
    'sources_failing', (select count(*) from public.news_sources where is_active and verification_status = 'failing'),
    'articles_total', (select count(*) from public.news_articles)
  );
$$;
revoke all on function public.get_news_status() from public, anon;
grant execute on function public.get_news_status() to authenticated;
