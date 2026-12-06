-- OLVE · 0002 · identidade: perfil, preferências e objetivos

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text check (full_name is null or char_length(full_name) between 1 and 120),
  avatar_url text,
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users (id) on delete cascade,
  theme text not null default 'system' check (theme in ('system', 'light', 'dark')),
  text_size text not null default 'normal' check (text_size in ('normal', 'large', 'xlarge')),
  language text not null default 'pt-BR',
  daily_available_minutes integer not null default 60 check (daily_available_minutes between 5 and 600),
  -- 0 = domingo … 6 = sábado
  preferred_study_days smallint[] not null default '{1,2,3,4,5}'
    check (preferred_study_days <@ array[0,1,2,3,4,5,6]::smallint[]),
  notifications_enabled boolean not null default false,
  -- pesos relativos por academia (slug → peso). Prioridade padrão: carreira.
  priorities_json jsonb not null default
    '{"backend":30,"corporate":20,"english":20,"communication":10,"intellectual":8,"politics":5,"concurso":4,"personal-development":3}'::jsonb
    check (jsonb_typeof(priorities_json) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  description text check (description is null or char_length(description) <= 2000),
  category text not null default 'career',
  target_date date,
  status text not null default 'active' check (status in ('active', 'achieved', 'paused', 'dropped')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index user_goals_user_idx on public.user_goals (user_id, status);

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger user_preferences_updated_at before update on public.user_preferences
  for each row execute function public.set_updated_at();
create trigger user_goals_updated_at before update on public.user_goals
  for each row execute function public.set_updated_at();

-- Cria perfil e preferências quando um usuário se cadastra.
-- full_name vem de user_metadata apenas como NOME DE EXIBIÇÃO; nunca é usado para autorização.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    nullif(left(btrim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), 120), '')
  )
  on conflict (id) do nothing;

  insert into public.user_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.user_goals enable row level security;

create policy profiles_select_own on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy prefs_select_own on public.user_preferences
  for select to authenticated using (user_id = (select auth.uid()));
create policy prefs_update_own on public.user_preferences
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy goals_select_own on public.user_goals
  for select to authenticated using (user_id = (select auth.uid()));
create policy goals_insert_own on public.user_goals
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy goals_update_own on public.user_goals
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy goals_delete_own on public.user_goals
  for delete to authenticated using (user_id = (select auth.uid()));

-- GRANTs explícitos (defesa em profundidade além da RLS)
revoke all on public.profiles, public.user_preferences, public.user_goals from anon, authenticated;
grant select, update (full_name, avatar_url, onboarding_completed_at) on public.profiles to authenticated;
grant select on public.profiles to authenticated;
grant select on public.user_preferences to authenticated;
grant update (theme, text_size, language, daily_available_minutes, preferred_study_days,
              notifications_enabled, priorities_json) on public.user_preferences to authenticated;
grant select, insert, update, delete on public.user_goals to authenticated;
