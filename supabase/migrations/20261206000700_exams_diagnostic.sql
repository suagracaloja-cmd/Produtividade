-- OLVE · 0007 · concursos (editais, banco de questões, caderno de erros) e diagnóstico inicial
-- Desvio consciente do documento mestre: exam_questions é um BANCO GLOBAL por disciplina (discipline_key),
-- ligado ao edital de cada usuário via exam_subjects.discipline_key. Assim editais diferentes não misturam
-- conteúdo e as questões autorais não precisam ser duplicadas por usuário.

create table public.exam_targets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  institution text,
  exam_board text,
  notice_url text check (notice_url is null or notice_url ~* '^https?://'),
  exam_date date,
  status text not null default 'studying' check (status in ('studying', 'registered', 'taken', 'dropped')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index exam_targets_user_idx on public.exam_targets (user_id, status);
create trigger exam_targets_updated_at before update on public.exam_targets
  for each row execute function public.set_updated_at();

create table public.exam_subjects (
  id uuid primary key default gen_random_uuid(),
  exam_target_id uuid not null references public.exam_targets (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  discipline_key text,                          -- liga ao banco global de questões
  syllabus text check (syllabus is null or char_length(syllabus) <= 8000),   -- conteúdo programático do edital
  display_order integer not null default 0
);
create index exam_subjects_target_idx on public.exam_subjects (exam_target_id, display_order);

create table public.exam_questions (
  id uuid primary key default gen_random_uuid(),
  discipline_key text not null,
  topic text not null,
  statement text not null,
  options_json jsonb not null check (jsonb_typeof(options_json) = 'array'),
  exam_board text,                              -- banca (se oficial)
  source_type text not null check (source_type in ('authored', 'official')),
  source_reference text,                        -- fonte, quando houver
  difficulty smallint not null default 1 check (difficulty between 1 and 3)
);
create index exam_questions_discipline_idx on public.exam_questions (discipline_key, topic);

create table public.exam_question_keys (
  question_id uuid primary key references public.exam_questions (id) on delete cascade,
  correct_answer text not null,
  explanation text not null
);

create table public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id uuid not null references public.exam_questions (id) on delete cascade,
  exam_target_id uuid references public.exam_targets (id) on delete cascade,
  subject_id uuid references public.exam_subjects (id) on delete set null,
  mode text not null default 'practice' check (mode in ('practice', 'mock')),
  session_id uuid,
  selected text not null,
  is_correct boolean not null,
  attempted_at timestamptz not null default now()
);
create index exam_attempts_user_idx on public.exam_attempts (user_id, exam_target_id, attempted_at desc);
create index exam_attempts_question_idx on public.exam_attempts (user_id, question_id, attempted_at desc);

alter table public.exam_targets enable row level security;
alter table public.exam_subjects enable row level security;
alter table public.exam_questions enable row level security;
alter table public.exam_question_keys enable row level security;
alter table public.exam_attempts enable row level security;

create policy exam_targets_select_own on public.exam_targets for select to authenticated using (user_id = (select auth.uid()));
create policy exam_targets_insert_own on public.exam_targets for insert to authenticated with check (user_id = (select auth.uid()));
create policy exam_targets_update_own on public.exam_targets for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy exam_targets_delete_own on public.exam_targets for delete to authenticated using (user_id = (select auth.uid()));

-- a matéria só pode apontar para um edital do PRÓPRIO usuário (evita vincular a edital alheio)
create policy exam_subjects_select_own on public.exam_subjects for select to authenticated using (user_id = (select auth.uid()));
create policy exam_subjects_insert_own on public.exam_subjects for insert to authenticated
  with check (user_id = (select auth.uid())
              and exists (select 1 from public.exam_targets t where t.id = exam_target_id and t.user_id = (select auth.uid())));
create policy exam_subjects_update_own on public.exam_subjects for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid())
              and exists (select 1 from public.exam_targets t where t.id = exam_target_id and t.user_id = (select auth.uid())));
create policy exam_subjects_delete_own on public.exam_subjects for delete to authenticated using (user_id = (select auth.uid()));

create policy exam_questions_read on public.exam_questions for select to authenticated using (true);
create policy exam_attempts_select_own on public.exam_attempts for select to authenticated using (user_id = (select auth.uid()));

revoke all on public.exam_targets, public.exam_subjects, public.exam_questions, public.exam_question_keys, public.exam_attempts
  from anon, authenticated;
grant select, insert, update, delete on public.exam_targets, public.exam_subjects to authenticated;
grant select on public.exam_questions, public.exam_attempts to authenticated;

-- Correção de questão de concurso (o gabarito só sai depois de responder).
create or replace function public.submit_exam_answer(
  p_question_id uuid, p_selected text,
  p_target_id uuid default null, p_subject_id uuid default null,
  p_mode text default 'practice', p_session_id uuid default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_key record;
  v_ok boolean;
begin
  if p_mode not in ('practice', 'mock') then
    raise exception 'olve:invalid_mode' using errcode = 'P0001';
  end if;
  if p_selected is null or char_length(p_selected) > 8 then
    raise exception 'olve:invalid_answer' using errcode = 'P0001';
  end if;
  if not public.check_rate_limit('exam:' || v_uid, 600, 3600) then
    raise exception 'olve:rate_limited' using errcode = 'P0001';
  end if;
  if p_target_id is not null and not exists (select 1 from public.exam_targets t where t.id = p_target_id and t.user_id = v_uid) then
    raise exception 'olve:target_not_found' using errcode = 'P0001';
  end if;
  if p_subject_id is not null and not exists (select 1 from public.exam_subjects s where s.id = p_subject_id and s.user_id = v_uid) then
    raise exception 'olve:subject_not_found' using errcode = 'P0001';
  end if;
  select k.correct_answer, k.explanation into v_key from public.exam_question_keys k where k.question_id = p_question_id;
  if v_key.correct_answer is null then
    raise exception 'olve:question_not_found' using errcode = 'P0001';
  end if;
  v_ok := lower(p_selected) = lower(v_key.correct_answer);
  insert into public.exam_attempts (user_id, question_id, exam_target_id, subject_id, mode, session_id, selected, is_correct)
  values (v_uid, p_question_id, p_target_id, p_subject_id, p_mode, p_session_id, lower(p_selected), v_ok);
  return jsonb_build_object('is_correct', v_ok, 'correct_answer', v_key.correct_answer, 'explanation', v_key.explanation);
end;
$$;

-- Caderno de erros: questões cuja ÚLTIMA tentativa foi errada.
create or replace function public.get_error_notebook(p_target_id uuid default null)
returns table (question_id uuid, discipline_key text, topic text, statement text, options_json jsonb,
               exam_board text, source_type text, last_selected text, last_attempted_at timestamptz, wrong_count bigint)
language sql
stable
security invoker
set search_path = ''
as $$
  with last_try as (
    select distinct on (a.question_id) a.question_id, a.selected, a.is_correct, a.attempted_at
    from public.exam_attempts a
    where a.user_id = auth.uid() and (p_target_id is null or a.exam_target_id = p_target_id)
    order by a.question_id, a.attempted_at desc
  ), wrong as (
    select a.question_id, count(*) as n from public.exam_attempts a
    where a.user_id = auth.uid() and not a.is_correct group by a.question_id
  )
  select q.id, q.discipline_key, q.topic, q.statement, q.options_json, q.exam_board, q.source_type,
         l.selected, l.attempted_at, coalesce(w.n, 0)
  from last_try l
  join public.exam_questions q on q.id = l.question_id
  left join wrong w on w.question_id = l.question_id
  where not l.is_correct
  order by l.attempted_at desc;
$$;

create or replace function public.get_exam_stats(p_target_id uuid default null)
returns table (discipline_key text, answered bigint, correct bigint, accuracy numeric, last_attempt_at timestamptz)
language sql
stable
security invoker
set search_path = ''
as $$
  select q.discipline_key, count(*), count(*) filter (where a.is_correct),
         round(count(*) filter (where a.is_correct)::numeric / nullif(count(*), 0), 4),
         max(a.attempted_at)
  from public.exam_attempts a
  join public.exam_questions q on q.id = a.question_id
  where a.user_id = auth.uid() and (p_target_id is null or a.exam_target_id = p_target_id)
  group by q.discipline_key
  order by q.discipline_key;
$$;

revoke all on function public.submit_exam_answer(uuid, text, uuid, uuid, text, uuid),
  public.get_error_notebook(uuid), public.get_exam_stats(uuid) from public, anon;
grant execute on function public.submit_exam_answer(uuid, text, uuid, uuid, text, uuid),
  public.get_error_notebook(uuid), public.get_exam_stats(uuid) to authenticated;

-- ---------------------------------------------------------------- diagnóstico inicial (progressivo)
create table public.diagnostic_questions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  area text not null check (area in ('english', 'programming', 'corporate', 'logic', 'communication')),
  level_hint text,                              -- ex.: A1/A2/B1 (inglês) ou basic/intermediate
  question text not null,
  options_json jsonb not null check (jsonb_typeof(options_json) = 'array'),
  display_order integer not null default 0
);
create table public.diagnostic_keys (
  question_id uuid primary key references public.diagnostic_questions (id) on delete cascade,
  correct_option text not null,
  explanation text not null
);
create table public.diagnostic_answers (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id uuid not null references public.diagnostic_questions (id) on delete cascade,
  selected text not null,
  is_correct boolean not null,
  answered_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.diagnostic_questions enable row level security;
alter table public.diagnostic_keys enable row level security;
alter table public.diagnostic_answers enable row level security;
create policy diag_questions_read on public.diagnostic_questions for select to authenticated using (true);
create policy diag_answers_select_own on public.diagnostic_answers for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.diagnostic_questions, public.diagnostic_keys, public.diagnostic_answers from anon, authenticated;
grant select on public.diagnostic_questions, public.diagnostic_answers to authenticated;

-- O diagnóstico pode ser feito aos poucos; cada resposta é gravada na hora e só pode ser respondida uma vez.
create or replace function public.submit_diagnostic_answer(p_question_id uuid, p_selected text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_key record;
  v_ok boolean;
begin
  if p_selected is null or char_length(p_selected) > 8 then
    raise exception 'olve:invalid_answer' using errcode = 'P0001';
  end if;
  select k.correct_option, k.explanation into v_key from public.diagnostic_keys k where k.question_id = p_question_id;
  if v_key.correct_option is null then
    raise exception 'olve:question_not_found' using errcode = 'P0001';
  end if;
  v_ok := lower(p_selected) = lower(v_key.correct_option);
  insert into public.diagnostic_answers (user_id, question_id, selected, is_correct)
  values (v_uid, p_question_id, lower(p_selected), v_ok)
  on conflict (user_id, question_id) do nothing;
  return jsonb_build_object('is_correct', v_ok, 'correct_option', v_key.correct_option, 'explanation', v_key.explanation);
end;
$$;

-- Estimativa por área. Só estima com ≥ 3 respostas; no inglês, nível = maior nível CEFR com ≥ 2/3 de acerto
-- (sem afirmar proficiência oficial).
create or replace function public.get_diagnostic_summary()
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_out jsonb := '{}'::jsonb;
  v_area text;
  v_total integer;
  v_answered integer;
  v_correct integer;
  v_est text;
  v_lvl record;
begin
  for v_area in select unnest(array['english', 'programming', 'corporate', 'logic', 'communication']) loop
    select count(*) into v_total from public.diagnostic_questions where area = v_area;
    select count(*), count(*) filter (where a.is_correct) into v_answered, v_correct
      from public.diagnostic_answers a join public.diagnostic_questions q on q.id = a.question_id
      where a.user_id = v_uid and q.area = v_area;
    v_est := null;
    if v_answered >= 3 then
      if v_area = 'english' then
        v_est := 'pre-A1';
        for v_lvl in
          select q.level_hint as lvl, count(*) as n, count(*) filter (where a.is_correct) as ok
          from public.diagnostic_answers a join public.diagnostic_questions q on q.id = a.question_id
          where a.user_id = v_uid and q.area = 'english' and q.level_hint in ('A1', 'A2', 'B1', 'B2')
          group by q.level_hint order by q.level_hint
        loop
          exit when v_lvl.ok::numeric / v_lvl.n < 2.0 / 3;
          v_est := v_lvl.lvl;
        end loop;
      else
        v_est := case when v_correct::numeric / v_answered >= 0.75 then 'intermediário'
                      when v_correct::numeric / v_answered >= 0.4 then 'básico' else 'iniciante' end;
      end if;
    end if;
    v_out := v_out || jsonb_build_object(v_area, jsonb_build_object(
      'total', v_total, 'answered', v_answered, 'correct', v_correct, 'estimated_level', v_est));
  end loop;
  return v_out;
end;
$$;
revoke all on function public.submit_diagnostic_answer(uuid, text), public.get_diagnostic_summary() from public, anon;
grant execute on function public.submit_diagnostic_answer(uuid, text), public.get_diagnostic_summary() to authenticated;
