-- OLVE · 0008 · IA, prática (entrevistas/laboratório), desenvolvimento pessoal, política e exclusão de conta

-- ---------------------------------------------------------------- Evolve AI
create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'Nova conversa' check (char_length(title) <= 160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index ai_conversations_user_idx on public.ai_conversations (user_id, updated_at desc);

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null check (char_length(content) <= 20000),
  model_identifier text,
  input_tokens integer,
  output_tokens integer,
  created_at timestamptz not null default now()
);
create index ai_messages_conv_idx on public.ai_messages (conversation_id, created_at);

-- Consumo diário (controle de custo). Escrito só pela Edge Function.
create table public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  usage_date date not null,
  requests integer not null default 0,
  input_tokens bigint not null default 0,
  output_tokens bigint not null default 0,
  primary key (user_id, usage_date)
);

alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.ai_usage enable row level security;
create policy ai_conv_select_own on public.ai_conversations for select to authenticated using (user_id = (select auth.uid()));
create policy ai_conv_delete_own on public.ai_conversations for delete to authenticated using (user_id = (select auth.uid()));
create policy ai_conv_update_own on public.ai_conversations for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy ai_msg_select_own on public.ai_messages for select to authenticated using (user_id = (select auth.uid()));
create policy ai_usage_select_own on public.ai_usage for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.ai_conversations, public.ai_messages, public.ai_usage from anon, authenticated;
grant select, delete on public.ai_conversations to authenticated;
grant update (title) on public.ai_conversations to authenticated;
grant select on public.ai_messages, public.ai_usage to authenticated;

-- ---------------------------------------------------------------- prática: entrevistas e laboratório de comunicação
create table public.practice_prompts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  kind text not null check (kind in ('interview', 'communication_lab')),
  track text not null,                         -- ex.: behavioral, english, case, presentation, email
  language text not null default 'pt',
  title text not null,
  prompt text not null,
  guidance text,                               -- como abordar
  criteria_json jsonb not null default '[]'::jsonb check (jsonb_typeof(criteria_json) = 'array'),
  model_outline text,                          -- estrutura de uma boa resposta (não é "a" resposta)
  difficulty smallint not null default 1 check (difficulty between 1 and 3),
  display_order integer not null default 0
);
create table public.practice_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  prompt_id uuid not null references public.practice_prompts (id) on delete cascade,
  answer_text text not null check (char_length(answer_text) between 1 and 8000),
  self_scores_json jsonb not null default '{}'::jsonb check (jsonb_typeof(self_scores_json) = 'object'),
  ai_feedback text,
  ai_generated boolean not null default false,
  created_at timestamptz not null default now()
);
create index practice_submissions_user_idx on public.practice_submissions (user_id, created_at desc);

alter table public.practice_prompts enable row level security;
alter table public.practice_submissions enable row level security;
create policy practice_prompts_read on public.practice_prompts for select to authenticated using (true);
create policy practice_sub_select_own on public.practice_submissions for select to authenticated using (user_id = (select auth.uid()));
create policy practice_sub_insert_own on public.practice_submissions for insert to authenticated with check (user_id = (select auth.uid()));
create policy practice_sub_delete_own on public.practice_submissions for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.practice_prompts, public.practice_submissions from anon, authenticated;
grant select on public.practice_prompts, public.practice_submissions to authenticated;
grant insert (user_id, prompt_id, answer_text, self_scores_json) on public.practice_submissions to authenticated;
grant delete on public.practice_submissions to authenticated;

-- ---------------------------------------------------------------- desenvolvimento pessoal (sem punição/culpa)
create table public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  description text check (description is null or char_length(description) <= 500),
  cadence text not null default 'daily' check (cadence in ('daily', 'weekly')),
  target_per_period smallint not null default 1 check (target_per_period between 1 and 7),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.habit_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  habit_id uuid not null references public.habits (id) on delete cascade,
  checkin_date date not null,
  note text check (note is null or char_length(note) <= 500),
  created_at timestamptz not null default now(),
  unique (habit_id, checkin_date)
);
create table public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  entry_type text not null check (entry_type in ('diary', 'weekly_goals', 'monthly_review')),
  entry_date date not null default current_date,
  title text check (title is null or char_length(title) <= 160),
  body text not null check (char_length(body) between 1 and 8000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index journal_user_idx on public.journal_entries (user_id, entry_type, entry_date desc);
create trigger journal_updated_at before update on public.journal_entries
  for each row execute function public.set_updated_at();

alter table public.habits enable row level security;
alter table public.habit_checkins enable row level security;
alter table public.journal_entries enable row level security;
create policy habits_select_own on public.habits for select to authenticated using (user_id = (select auth.uid()));
create policy habits_insert_own on public.habits for insert to authenticated with check (user_id = (select auth.uid()));
create policy habits_update_own on public.habits for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy habits_delete_own on public.habits for delete to authenticated using (user_id = (select auth.uid()));
create policy checkins_select_own on public.habit_checkins for select to authenticated using (user_id = (select auth.uid()));
create policy checkins_insert_own on public.habit_checkins for insert to authenticated
  with check (user_id = (select auth.uid())
              and exists (select 1 from public.habits h where h.id = habit_id and h.user_id = (select auth.uid())));
create policy checkins_delete_own on public.habit_checkins for delete to authenticated using (user_id = (select auth.uid()));
create policy journal_select_own on public.journal_entries for select to authenticated using (user_id = (select auth.uid()));
create policy journal_insert_own on public.journal_entries for insert to authenticated with check (user_id = (select auth.uid()));
create policy journal_update_own on public.journal_entries for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy journal_delete_own on public.journal_entries for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.habits, public.habit_checkins, public.journal_entries from anon, authenticated;
grant select, insert, update, delete on public.habits, public.journal_entries to authenticated;
grant select, insert, delete on public.habit_checkins to authenticated;

-- ---------------------------------------------------------------- Escola de Política (referência, somente leitura)
create table public.political_concepts (
  id uuid primary key default gen_random_uuid(),
  term text not null unique,
  definition text not null,
  historical_context text,
  related_concepts_json jsonb not null default '[]'::jsonb,
  references_json jsonb not null default '[]'::jsonb
);
create table public.political_readings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null,
  description text not null,
  source_url text,
  reading_type text not null check (reading_type in ('primary_source', 'academic', 'institutional_document', 'book')),
  publication_date text,
  unique (title, author)
);
create table public.political_case_studies (
  id uuid primary key default gen_random_uuid(),
  title text not null unique,
  historical_period text,
  description text not null,
  perspectives_json jsonb not null default '[]'::jsonb,
  references_json jsonb not null default '[]'::jsonb
);
alter table public.political_concepts enable row level security;
alter table public.political_readings enable row level security;
alter table public.political_case_studies enable row level security;
create policy political_concepts_read on public.political_concepts for select to authenticated using (true);
create policy political_readings_read on public.political_readings for select to authenticated using (true);
create policy political_cases_read on public.political_case_studies for select to authenticated using (true);
revoke all on public.political_concepts, public.political_readings, public.political_case_studies from anon, authenticated;
grant select on public.political_concepts, public.political_readings, public.political_case_studies to authenticated;

-- ---------------------------------------------------------------- exclusão de conta
-- Apaga o usuário em auth.users; todas as tabelas privadas têm ON DELETE CASCADE.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
begin
  if not public.check_rate_limit('delete_account:' || v_uid, 3, 3600) then
    raise exception 'olve:rate_limited' using errcode = 'P0001';
  end if;
  delete from auth.users where id = v_uid;
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- service_role (Edge Functions) precisa de acesso às tabelas que só ela escreve.
-- (No Supabase isso já é o padrão; fica explícito para ambientes de teste.)
grant select, insert, update, delete on all tables in schema public to service_role;
