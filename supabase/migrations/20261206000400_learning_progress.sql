-- OLVE · 0004 · progresso de aprendizagem e RPCs de correção
-- Clientes LEEM o próprio progresso; toda escrita que gera evidência passa por RPC SECURITY DEFINER.

create table public.user_enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  status text not null default 'active' check (status in ('active', 'completed', 'paused', 'dropped')),
  unique (user_id, course_id)
);
create index user_enrollments_user_idx on public.user_enrollments (user_id, status);

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  status text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);
create index lesson_progress_user_idx on public.lesson_progress (user_id, status);

create table public.exercise_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  exercise_id uuid not null references public.exercises (id) on delete cascade,
  answer_json jsonb not null,
  grading_method text not null check (grading_method in ('auto', 'self_assessed')),
  is_correct boolean,                       -- null em autoavaliação
  score numeric(5, 4) not null check (score between 0 and 1),
  context text not null default 'lesson' check (context in ('lesson', 'review')),
  attempted_at timestamptz not null default now()
);
create index exercise_attempts_user_idx on public.exercise_attempts (user_id, exercise_id, attempted_at desc);

create table public.assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  assessment_id uuid not null references public.assessments (id) on delete cascade,
  score numeric(5, 4) not null check (score between 0 and 1),
  passed boolean not null,
  answers_json jsonb not null,
  results_json jsonb not null,
  completed_at timestamptz not null default now()
);
create index assessment_attempts_user_idx on public.assessment_attempts (user_id, assessment_id, completed_at desc);

-- Competência = nível com EVIDÊNCIA (ADR-05). Sem policy de escrita para clientes.
create table public.user_competencies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete cascade,
  competency text not null,
  current_level text not null check (current_level in ('started', 'developing', 'proficient')),
  evidence_json jsonb not null default '{}'::jsonb,
  assessed_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  achievement_type text not null,
  title text not null,
  earned_at timestamptz not null default now(),
  unique (user_id, achievement_type)
);

create table public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id uuid references public.courses (id) on delete set null,
  title text not null check (char_length(title) between 1 and 160),
  description text check (description is null or char_length(description) <= 4000),
  repository_url text check (repository_url is null or repository_url ~* '^https?://'),
  technologies_json jsonb not null default '[]'::jsonb check (jsonb_typeof(technologies_json) = 'array'),
  status text not null default 'planned' check (status in ('planned', 'in_progress', 'completed')),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index portfolio_user_idx on public.portfolio_projects (user_id, status);
create trigger portfolio_updated_at before update on public.portfolio_projects
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------- RLS
alter table public.user_enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.exercise_attempts enable row level security;
alter table public.assessment_attempts enable row level security;
alter table public.user_competencies enable row level security;
alter table public.achievements enable row level security;
alter table public.portfolio_projects enable row level security;

create policy enrollments_select_own on public.user_enrollments for select to authenticated using (user_id = (select auth.uid()));
create policy enrollments_update_own on public.user_enrollments for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy progress_select_own on public.lesson_progress for select to authenticated using (user_id = (select auth.uid()));
create policy attempts_select_own on public.exercise_attempts for select to authenticated using (user_id = (select auth.uid()));
create policy assess_attempts_select_own on public.assessment_attempts for select to authenticated using (user_id = (select auth.uid()));
create policy competencies_select_own on public.user_competencies for select to authenticated using (user_id = (select auth.uid()));
create policy achievements_select_own on public.achievements for select to authenticated using (user_id = (select auth.uid()));

create policy portfolio_select_own on public.portfolio_projects for select to authenticated using (user_id = (select auth.uid()));
create policy portfolio_insert_own on public.portfolio_projects for insert to authenticated with check (user_id = (select auth.uid()));
create policy portfolio_update_own on public.portfolio_projects for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy portfolio_delete_own on public.portfolio_projects for delete to authenticated using (user_id = (select auth.uid()));

revoke all on public.user_enrollments, public.lesson_progress, public.exercise_attempts, public.assessment_attempts,
  public.user_competencies, public.achievements, public.portfolio_projects from anon, authenticated;
grant select on public.lesson_progress, public.exercise_attempts, public.assessment_attempts,
  public.user_competencies, public.achievements to authenticated;
grant select on public.user_enrollments to authenticated;
grant update (status) on public.user_enrollments to authenticated;   -- pausar/abandonar; inscrever só via RPC
grant select, insert, update, delete on public.portfolio_projects to authenticated;

-- ---------------------------------------------------------------- helpers internos
create or replace function public.require_user()
returns uuid
language plpgsql
stable
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'olve:not_authenticated' using errcode = '28000';
  end if;
  return v_uid;
end;
$$;
revoke all on function public.require_user() from public, anon;
grant execute on function public.require_user() to authenticated;

-- Atualiza o nível de competência do usuário em um curso com base em EVIDÊNCIAS:
--   started    ≥ 1 aula concluída
--   developing ≥ 40% das aulas concluídas
--   proficient ≥ 60% das aulas concluídas E avaliação do curso aprovada
create or replace function public._refresh_competency(p_user uuid, p_course uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_total integer;
  v_done integer;
  v_ratio numeric;
  v_passed_ids uuid[];
  v_best numeric;
  v_level text;
  v_slug text;
begin
  select c.slug into v_slug from public.courses c where c.id = p_course;
  select count(*) into v_total
    from public.lessons l join public.course_modules m on m.id = l.module_id where m.course_id = p_course;
  select count(*) into v_done
    from public.lesson_progress lp
    join public.lessons l on l.id = lp.lesson_id
    join public.course_modules m on m.id = l.module_id
    where lp.user_id = p_user and lp.status = 'completed' and m.course_id = p_course;
  select coalesce(array_agg(a.id), '{}'), max(a.score) into v_passed_ids, v_best
    from public.assessment_attempts a
    join public.assessments s on s.id = a.assessment_id
    where a.user_id = p_user and s.course_id = p_course and a.passed;

  if v_done = 0 or v_total = 0 then
    return;
  end if;
  v_ratio := v_done::numeric / v_total;
  v_level := case
    when v_ratio >= 0.6 and cardinality(v_passed_ids) > 0 then 'proficient'
    when v_ratio >= 0.4 then 'developing'
    else 'started' end;

  insert into public.user_competencies as uc (user_id, course_id, competency, current_level, evidence_json, assessed_at)
  values (p_user, p_course, v_slug, v_level,
          jsonb_build_object('lessons_completed', v_done, 'lessons_total', v_total,
                             'passed_assessment_attempts', to_jsonb(v_passed_ids), 'best_assessment_score', v_best),
          now())
  on conflict (user_id, course_id) do update
    set current_level = excluded.current_level, evidence_json = excluded.evidence_json, assessed_at = now();
end;
$$;
revoke all on function public._refresh_competency(uuid, uuid) from public, anon, authenticated;

create or replace function public._award(p_user uuid, p_type text, p_title text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.achievements (user_id, achievement_type, title)
  values (p_user, p_type, p_title)
  on conflict (user_id, achievement_type) do nothing;
$$;
revoke all on function public._award(uuid, text, text) from public, anon, authenticated;

-- ---------------------------------------------------------------- RPCs públicas
create or replace function public.enroll_in_course(p_course_id uuid)
returns public.user_enrollments
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_row public.user_enrollments;
begin
  if not exists (select 1 from public.courses c where c.id = p_course_id and c.status = 'published') then
    raise exception 'olve:course_not_found' using errcode = 'P0001';
  end if;
  insert into public.user_enrollments (user_id, course_id) values (v_uid, p_course_id)
  on conflict (user_id, course_id) do update set status = case
      when public.user_enrollments.status in ('paused', 'dropped') then 'active'
      else public.user_enrollments.status end
  returning * into v_row;
  return v_row;
end;
$$;

create or replace function public.start_lesson(p_lesson_id uuid)
returns public.lesson_progress
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_course uuid;
  v_row public.lesson_progress;
begin
  select m.course_id into v_course
    from public.lessons l
    join public.course_modules m on m.id = l.module_id
    join public.courses c on c.id = m.course_id
    where l.id = p_lesson_id and c.status = 'published';
  if v_course is null then
    raise exception 'olve:lesson_not_found' using errcode = 'P0001';
  end if;
  insert into public.user_enrollments (user_id, course_id) values (v_uid, v_course) on conflict do nothing;
  -- nunca rebaixa uma aula concluída
  insert into public.lesson_progress (user_id, lesson_id) values (v_uid, p_lesson_id)
  on conflict (user_id, lesson_id) do update set updated_at = now()
  returning * into v_row;
  return v_row;
end;
$$;

create or replace function public.submit_exercise_attempt(p_exercise_id uuid, p_answer jsonb, p_context text default 'lesson')
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_ex record;
  v_key record;
  v_score numeric;
  v_method text;
  v_correct boolean;
  v_attempt uuid;
  v_self numeric;
begin
  if p_context not in ('lesson', 'review') then
    raise exception 'olve:invalid_context' using errcode = 'P0001';
  end if;
  if p_answer is null or jsonb_typeof(p_answer) <> 'object' or length(p_answer::text) > 12000 then
    raise exception 'olve:invalid_answer' using errcode = 'P0001';
  end if;
  if not public.check_rate_limit('exercise:' || v_uid, 400, 3600) then
    raise exception 'olve:rate_limited' using errcode = 'P0001';
  end if;

  select e.id, e.lesson_id, e.exercise_type into v_ex
    from public.exercises e
    join public.lessons l on l.id = e.lesson_id
    join public.course_modules m on m.id = l.module_id
    join public.courses c on c.id = m.course_id
    where e.id = p_exercise_id and c.status = 'published';
  if v_ex.id is null then
    raise exception 'olve:exercise_not_found' using errcode = 'P0001';
  end if;
  select k.answer_key, k.explanation into v_key from public.exercise_keys k where k.exercise_id = p_exercise_id;

  if public.is_auto_gradable(v_ex.exercise_type) then
    v_method := 'auto';
    v_score := public.grade_answer(v_ex.exercise_type, v_key.answer_key, p_answer);
    v_correct := v_score >= 1;
  else
    v_method := 'self_assessed';
    if jsonb_typeof(p_answer -> 'self_score') is distinct from 'number' then
      raise exception 'olve:self_score_required' using errcode = 'P0001';
    end if;
    v_self := (p_answer ->> 'self_score')::numeric;
    if v_self < 0 or v_self > 1 then
      raise exception 'olve:invalid_answer' using errcode = 'P0001';
    end if;
    v_score := v_self;
    v_correct := null;
  end if;

  insert into public.exercise_attempts (user_id, exercise_id, answer_json, grading_method, is_correct, score, context)
  values (v_uid, p_exercise_id, p_answer, v_method, v_correct, v_score, p_context)
  returning id into v_attempt;

  -- erro em exercício auto-corrigido → garante revisão em até 1 dia
  if v_method = 'auto' and not v_correct then
    insert into public.review_items (user_id, lesson_id, next_review_at)
    values (v_uid, v_ex.lesson_id, now() + interval '1 day')
    on conflict (user_id, lesson_id) do update
      set next_review_at = least(public.review_items.next_review_at, now() + interval '1 day');
  end if;

  return jsonb_build_object(
    'attempt_id', v_attempt,
    'grading_method', v_method,
    'is_correct', v_correct,
    'score', v_score,
    'explanation', v_key.explanation,
    'answer_key', v_key.answer_key
  );
end;
$$;

create or replace function public.complete_lesson(p_lesson_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_course uuid;
  v_course_slug text;
  v_total integer;
  v_ok integer;
  v_required integer;
  v_lessons_total integer;
  v_lessons_done integer;
begin
  select m.course_id, c.slug into v_course, v_course_slug
    from public.lessons l
    join public.course_modules m on m.id = l.module_id
    join public.courses c on c.id = m.course_id
    where l.id = p_lesson_id and c.status = 'published';
  if v_course is null then
    raise exception 'olve:lesson_not_found' using errcode = 'P0001';
  end if;

  -- exercícios auto-corrigíveis da aula e quantos o usuário já acertou (ao menos uma vez)
  select count(*),
         count(*) filter (where exists (
           select 1 from public.exercise_attempts a
           where a.user_id = v_uid and a.exercise_id = e.id and a.grading_method = 'auto' and a.is_correct))
    into v_total, v_ok
    from public.exercises e
    where e.lesson_id = p_lesson_id and public.is_auto_gradable(e.exercise_type);
  v_required := ceil(v_total * 0.6);

  if v_ok < v_required then
    return jsonb_build_object('completed', false, 'reason', 'needs_practice',
                              'correct', v_ok, 'total', v_total, 'required', v_required);
  end if;

  insert into public.user_enrollments (user_id, course_id) values (v_uid, v_course) on conflict do nothing;
  insert into public.lesson_progress (user_id, lesson_id, status, completed_at)
  values (v_uid, p_lesson_id, 'completed', now())
  on conflict (user_id, lesson_id) do update
    set status = 'completed', completed_at = coalesce(public.lesson_progress.completed_at, now()), updated_at = now();

  -- primeira revisão em 1 dia (não sobrescreve cronograma existente)
  insert into public.review_items (user_id, lesson_id, next_review_at)
  values (v_uid, p_lesson_id, now() + interval '1 day')
  on conflict (user_id, lesson_id) do nothing;

  perform public._award(v_uid, 'first_lesson', 'Primeira aula concluída');
  perform public._refresh_competency(v_uid, v_course);

  select count(*) into v_lessons_total
    from public.lessons l join public.course_modules m on m.id = l.module_id where m.course_id = v_course;
  select count(*) into v_lessons_done
    from public.lesson_progress lp join public.lessons l on l.id = lp.lesson_id
    join public.course_modules m on m.id = l.module_id
    where lp.user_id = v_uid and lp.status = 'completed' and m.course_id = v_course;
  if v_lessons_done >= v_lessons_total then
    update public.user_enrollments set status = 'completed' where user_id = v_uid and course_id = v_course;
    perform public._award(v_uid, 'course_completed:' || v_course_slug, 'Curso concluído: ' || v_course_slug);
  end if;

  return jsonb_build_object('completed', true, 'correct', v_ok, 'total', v_total, 'required', v_required,
                            'lessons_done', v_lessons_done, 'lessons_total', v_lessons_total);
end;
$$;

-- p_answers: {"q1": {"choice":"b"}, "q2": {"value": true}, ...}
create or replace function public.submit_assessment(p_assessment_id uuid, p_answers jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_a record;
  v_keys jsonb;
  v_q jsonb;
  v_qid text;
  v_score numeric;
  v_sum numeric := 0;
  v_n integer := 0;
  v_results jsonb := '[]'::jsonb;
  v_final numeric;
  v_passed boolean;
  v_attempt uuid;
begin
  if p_answers is null or jsonb_typeof(p_answers) <> 'object' or length(p_answers::text) > 60000 then
    raise exception 'olve:invalid_answer' using errcode = 'P0001';
  end if;
  if not public.check_rate_limit('assessment:' || v_uid, 30, 3600) then
    raise exception 'olve:rate_limited' using errcode = 'P0001';
  end if;

  select s.id, s.course_id, s.passing_score, s.questions_json into v_a
    from public.assessments s join public.courses c on c.id = s.course_id
    where s.id = p_assessment_id and c.status = 'published';
  if v_a.id is null then
    raise exception 'olve:assessment_not_found' using errcode = 'P0001';
  end if;
  select k.keys_json into v_keys from public.assessment_keys k where k.assessment_id = p_assessment_id;

  for v_q in select value from jsonb_array_elements(v_a.questions_json) loop
    v_qid := v_q ->> 'id';
    v_score := public.grade_answer(v_q ->> 'exercise_type', v_keys -> v_qid -> 'answer_key', p_answers -> v_qid);
    v_sum := v_sum + v_score;
    v_n := v_n + 1;
    v_results := v_results || jsonb_build_array(jsonb_build_object(
      'question_id', v_qid, 'score', v_score, 'is_correct', v_score >= 1,
      'answer_key', v_keys -> v_qid -> 'answer_key', 'explanation', v_keys -> v_qid ->> 'explanation'));
  end loop;
  if v_n = 0 then
    raise exception 'olve:assessment_empty' using errcode = 'P0001';
  end if;

  v_final := round(v_sum / v_n, 4);
  v_passed := v_final >= v_a.passing_score;
  insert into public.assessment_attempts (user_id, assessment_id, score, passed, answers_json, results_json)
  values (v_uid, p_assessment_id, v_final, v_passed, p_answers, v_results)
  returning id into v_attempt;

  if v_passed then
    perform public._award(v_uid, 'assessment_passed:' || p_assessment_id::text, 'Avaliação aprovada');
  end if;
  perform public._refresh_competency(v_uid, v_a.course_id);

  return jsonb_build_object('attempt_id', v_attempt, 'score', v_final, 'passed', v_passed,
                            'passing_score', v_a.passing_score, 'results', v_results);
end;
$$;

revoke all on function public.enroll_in_course(uuid), public.start_lesson(uuid),
  public.submit_exercise_attempt(uuid, jsonb, text), public.complete_lesson(uuid),
  public.submit_assessment(uuid, jsonb) from public, anon;
grant execute on function public.enroll_in_course(uuid), public.start_lesson(uuid),
  public.submit_exercise_attempt(uuid, jsonb, text), public.complete_lesson(uuid),
  public.submit_assessment(uuid, jsonb) to authenticated;
