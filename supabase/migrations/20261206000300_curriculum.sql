-- OLVE · 0003 · currículo (somente leitura para clientes; escrito por seed/migrations)
-- Hierarquia: academia → curso → unidade → módulo → aula → exercício; avaliações por curso.

create table public.academies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  category text not null,
  icon text,
  display_order integer not null default 0,
  is_active boolean not null default true
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  academy_id uuid not null references public.academies (id) on delete cascade,
  slug text not null unique,
  title text not null,
  description text not null,
  syllabus text,                              -- ementa
  objectives text[] not null default '{}',
  difficulty text not null check (difficulty in ('beginner', 'intermediate', 'advanced')),
  level_code text,                            -- ex.: A1 (CEFR)
  estimated_minutes integer not null default 0 check (estimated_minutes >= 0),
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz
);
create index courses_academy_idx on public.courses (academy_id, display_order);

create table public.course_units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null,
  description text,
  display_order integer not null default 0
);
create index course_units_course_idx on public.course_units (course_id, display_order);

create table public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  unit_id uuid references public.course_units (id) on delete set null,
  title text not null,
  description text,
  display_order integer not null default 0
);
create index course_modules_course_idx on public.course_modules (course_id, display_order);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.course_modules (id) on delete cascade,
  slug text not null unique,
  title text not null,
  objectives text[] not null default '{}',
  prerequisites text[] not null default '{}',
  content text not null,                       -- markdown autoral
  examples text,
  practical_application text,
  summary text,
  estimated_minutes integer not null default 10 check (estimated_minutes > 0),
  display_order integer not null default 0,
  references_json jsonb not null default '[]'::jsonb check (jsonb_typeof(references_json) = 'array')
);
create index lessons_module_idx on public.lessons (module_id, display_order);

create table public.lesson_resources (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  title text not null,
  resource_type text not null check (resource_type in ('reading', 'video', 'tool', 'dataset', 'document')),
  resource_url text,
  description text
);
create index lesson_resources_lesson_idx on public.lesson_resources (lesson_id);

-- Tipos auto-corrigíveis: multiple_choice, true_false, matching, problem_solving.
-- Tipos autoavaliados (rubrica): open_response, project, case_study.
create table public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  exercise_type text not null check (exercise_type in
    ('multiple_choice', 'true_false', 'matching', 'problem_solving', 'open_response', 'project', 'case_study')),
  question text not null,
  options_json jsonb,                          -- alternativas / pares (sem gabarito)
  rubric_json jsonb,                           -- critérios para autoavaliação
  difficulty smallint not null default 1 check (difficulty between 1 and 3),
  display_order integer not null default 0
);
create index exercises_lesson_idx on public.exercises (lesson_id, display_order);

-- Gabarito e explicação: sem policy e sem GRANT para clientes (ver ADR-04).
create table public.exercise_keys (
  exercise_id uuid primary key references public.exercises (id) on delete cascade,
  answer_key jsonb not null,
  explanation text not null
);

create table public.assessments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  slug text not null unique,
  title text not null,
  description text,
  passing_score numeric(3, 2) not null default 0.70 check (passing_score between 0 and 1),
  -- [{ "id": "q1", "exercise_type": "multiple_choice", "question": "...", "options_json": [...] }]
  questions_json jsonb not null check (jsonb_typeof(questions_json) = 'array')
);
create index assessments_course_idx on public.assessments (course_id);

create table public.assessment_keys (
  assessment_id uuid primary key references public.assessments (id) on delete cascade,
  -- { "q1": { "answer_key": {...}, "explanation": "..." } }
  keys_json jsonb not null check (jsonb_typeof(keys_json) = 'object')
);

-- ---------------------------------------------------------------- RLS (leitura por usuários autenticados)
alter table public.academies enable row level security;
alter table public.courses enable row level security;
alter table public.course_units enable row level security;
alter table public.course_modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_resources enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_keys enable row level security;
alter table public.assessments enable row level security;
alter table public.assessment_keys enable row level security;

create policy academies_read on public.academies for select to authenticated using (is_active);
create policy courses_read on public.courses for select to authenticated using (status = 'published');

-- Políticas encadeadas: a subconsulta já é filtrada pela RLS do pai, então só conteúdo publicado é visível.
create policy units_read on public.course_units for select to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id));
create policy modules_read on public.course_modules for select to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id));
create policy lessons_read on public.lessons for select to authenticated
  using (exists (select 1 from public.course_modules m where m.id = module_id));
create policy resources_read on public.lesson_resources for select to authenticated
  using (exists (select 1 from public.lessons l where l.id = lesson_id));
create policy exercises_read on public.exercises for select to authenticated
  using (exists (select 1 from public.lessons l where l.id = lesson_id));
create policy assessments_read on public.assessments for select to authenticated
  using (exists (select 1 from public.courses c where c.id = course_id));
-- exercise_keys e assessment_keys: nenhuma policy → inacessíveis (acesso só via RPC SECURITY DEFINER).

revoke all on public.academies, public.courses, public.course_units, public.course_modules, public.lessons,
  public.lesson_resources, public.exercises, public.exercise_keys, public.assessments, public.assessment_keys
  from anon, authenticated;
grant select on public.academies, public.courses, public.course_units, public.course_modules, public.lessons,
  public.lesson_resources, public.exercises, public.assessments to authenticated;

-- ---------------------------------------------------------------- correção automática (interna)
create or replace function public.is_auto_gradable(p_type text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select p_type in ('multiple_choice', 'true_false', 'matching', 'problem_solving');
$$;

-- Devolve nota de 0 a 1. Formatos:
--  multiple_choice: key {"correct":"b"}                       answer {"choice":"b"}
--  true_false:      key {"correct":true}                      answer {"value":true}
--  matching:        key {"pairs":{"1":"a","2":"b"}}           answer {"pairs":{"1":"a","2":"c"}}  → nota parcial
--  problem_solving: key {"accepted":["42"],"numeric":true,"tolerance":0.01}   answer {"text":"42"}
create or replace function public.grade_answer(p_type text, p_key jsonb, p_answer jsonb)
returns numeric
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_total integer;
  v_ok integer;
  v_k text;
  v_v text;
  v_given text;
  v_num numeric;
  v_acc text;
  v_tol numeric;
begin
  if p_answer is null or jsonb_typeof(p_answer) <> 'object' then
    return 0;
  end if;

  if p_type = 'multiple_choice' then
    return case when (p_answer ->> 'choice') is not null and (p_answer ->> 'choice') = (p_key ->> 'correct') then 1 else 0 end;

  elsif p_type = 'true_false' then
    return case when jsonb_typeof(p_answer -> 'value') = 'boolean' and (p_answer -> 'value') = (p_key -> 'correct') then 1 else 0 end;

  elsif p_type = 'matching' then
    v_total := 0;
    v_ok := 0;
    for v_k, v_v in select key, value #>> '{}' from jsonb_each(p_key -> 'pairs') loop
      v_total := v_total + 1;
      if (p_answer -> 'pairs' ->> v_k) is not distinct from v_v then
        v_ok := v_ok + 1;
      end if;
    end loop;
    if v_total = 0 then return 0; end if;
    return round(v_ok::numeric / v_total, 4);

  elsif p_type = 'problem_solving' then
    v_given := public.normalize_answer(p_answer ->> 'text');
    if v_given = '' then return 0; end if;
    if coalesce((p_key ->> 'numeric')::boolean, false) then
      v_given := replace(v_given, ',', '.');
      if v_given !~ '^-?[0-9]+(\.[0-9]+)?$' then return 0; end if;
      v_num := v_given::numeric;
      v_tol := coalesce((p_key ->> 'tolerance')::numeric, 0);
      for v_acc in select value #>> '{}' from jsonb_array_elements(p_key -> 'accepted') loop
        if abs(replace(v_acc, ',', '.')::numeric - v_num) <= v_tol then return 1; end if;
      end loop;
      return 0;
    end if;
    for v_acc in select value #>> '{}' from jsonb_array_elements(p_key -> 'accepted') loop
      if public.normalize_answer(v_acc) = v_given then return 1; end if;
    end loop;
    return 0;
  end if;

  raise exception 'olve:not_auto_gradable' using errcode = 'P0001';
end;
$$;
revoke all on function public.grade_answer(text, jsonb, jsonb) from public, anon, authenticated;
