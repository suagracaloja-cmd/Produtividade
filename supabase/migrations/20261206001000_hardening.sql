-- OLVE · 0010 · endurecimento encontrado na revisão de 2026-12-06 (somente aditivo/seguro de reaplicar sobre 0001–0009)

-- 1) Exclusão de conta: também apaga os contadores de rate limit, cujas chaves contêm o UUID do usuário
--    (a tabela não tem FK, então o ON DELETE CASCADE não os alcançava e sobrava identificador após a "exclusão definitiva").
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
  delete from public.rate_limits where key like '%:' || v_uid::text;
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 2) Sessões de estudo: o cliente grava started_at/ended_at; sem limite ele poderia forjar sessões no futuro ou muito antigas
--    e inflar as estatísticas. A janela aceita sessões recentes (folga para relógios desajustados e envio atrasado).
drop policy if exists sessions_insert_own on public.study_sessions;
create policy sessions_insert_own on public.study_sessions for insert to authenticated
  with check (user_id = (select auth.uid())
              and ended_at <= now() + interval '5 minutes'
              and started_at >= now() - interval '2 days');

-- 3) Reagendar: a data nova precisa ser plausível (ontem em UTC cobre fusos atrás de UTC; até 2 anos à frente).
create or replace function public.reschedule_task(p_task_id uuid, p_new_date date)
returns public.study_tasks
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_old public.study_tasks;
  v_new public.study_tasks;
begin
  if p_new_date is null or p_new_date < current_date - 1 or p_new_date > current_date + 730 then
    raise exception 'olve:invalid_date' using errcode = 'P0001';
  end if;
  select * into v_old from public.study_tasks where id = p_task_id and user_id = v_uid for update;
  if v_old.id is null then
    raise exception 'olve:task_not_found' using errcode = 'P0001';
  end if;
  if v_old.status <> 'planned' then
    raise exception 'olve:task_not_pending' using errcode = 'P0001';
  end if;
  update public.study_tasks set status = 'rescheduled' where id = v_old.id;
  insert into public.study_tasks (user_id, plan_id, title, category, scheduled_date, estimated_minutes,
                                  rescheduled_from, source, lesson_id, course_id)
  values (v_uid, v_old.plan_id, v_old.title, v_old.category, p_new_date, v_old.estimated_minutes,
          v_old.id, v_old.source, v_old.lesson_id, v_old.course_id)
  returning * into v_new;
  return v_new;
end;
$$;
revoke all on function public.reschedule_task(uuid, date) from public, anon;
grant execute on function public.reschedule_task(uuid, date) to authenticated;

-- 4) Painel: "hoje" e "dias ativos" passam a usar o fuso do usuário (antes: UTC — para o Brasil, UTC−3, sessões de 21h–24h
--    do dia anterior contavam como hoje). Fuso desconhecido/ausente cai para UTC. A assinatura muda: remove a antiga.
drop function if exists public.get_dashboard_summary(date);
create or replace function public.get_dashboard_summary(p_today date default current_date, p_tz text default 'UTC')
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_tz text := case when p_tz is not null and exists (select 1 from pg_catalog.pg_timezone_names n where n.name = p_tz) then p_tz else 'UTC' end;
  v_day_start timestamptz := p_today::timestamp at time zone v_tz;
  v_week_start timestamptz := (p_today - 6)::timestamp at time zone v_tz;
  v_result jsonb;
begin
  select jsonb_build_object(
    'lessons_completed', (select count(*) from public.lesson_progress lp
                           join public.lessons l on l.id = lp.lesson_id
                           join public.course_modules m on m.id = l.module_id
                           join public.user_enrollments en on en.course_id = m.course_id and en.user_id = lp.user_id
                           where lp.user_id = v_uid and lp.status = 'completed'),
    'lessons_total', (select count(*) from public.lessons l
                       join public.course_modules m on m.id = l.module_id
                       join public.user_enrollments en on en.course_id = m.course_id
                       where en.user_id = v_uid and en.status in ('active', 'completed')),
    'minutes_studied_week', (select coalesce(sum(duration_seconds), 0) / 60 from public.study_sessions
                              where user_id = v_uid and started_at >= now() - interval '7 days'),
    'minutes_studied_today', (select coalesce(sum(duration_seconds), 0) / 60 from public.study_sessions
                               where user_id = v_uid and started_at >= v_day_start and started_at < v_day_start + interval '1 day'),
    'reviews_due', (select count(*) from public.review_items where user_id = v_uid and next_review_at <= now()),
    'tasks_today_total', (select count(*) from public.study_tasks
                           where user_id = v_uid and scheduled_date = p_today and status in ('planned', 'done')),
    'tasks_today_done', (select count(*) from public.study_tasks
                          where user_id = v_uid and scheduled_date = p_today and status = 'done'),
    'assessments_passed', (select count(distinct assessment_id) from public.assessment_attempts
                            where user_id = v_uid and passed),
    'competencies', (select count(*) from public.user_competencies where user_id = v_uid),
    'active_days_last_7', (select count(distinct (started_at at time zone v_tz)::date) from public.study_sessions
                            where user_id = v_uid and started_at >= v_week_start)
  ) into v_result;
  return v_result;
end;
$$;
revoke all on function public.get_dashboard_summary(date, text) from public, anon;
grant execute on function public.get_dashboard_summary(date, text) to authenticated;

-- 5) Avatar: o app não grava avatar hoje, mas a coluna é editável pelo usuário; só aceita https curto (evita URL arbitrária/gigante).
alter table public.profiles
  add constraint profiles_avatar_url_https check (avatar_url is null or (char_length(avatar_url) <= 500 and avatar_url ~* '^https://[^[:space:]]+$'));

-- 5b) Recursos de aula: o link externo precisa ser http(s) (o app também filtra, em profundidade).
alter table public.lesson_resources
  add constraint lesson_resources_url_http check (resource_url is null or resource_url ~* '^https?://[^[:space:]]+$');

-- 6) Índices nas chaves estrangeiras que ficaram sem índice: RLS por user_id (habits, study_plans, exam_subjects…), exclusão
--    em cascata de conta e junções por conteúdo. (O Performance Advisor do Supabase aponta FKs sem índice.)
create index if not exists ai_messages_user_idx on public.ai_messages (user_id);
create index if not exists assessment_attempts_assessment_idx on public.assessment_attempts (assessment_id);
create index if not exists course_modules_unit_idx on public.course_modules (unit_id);
create index if not exists diagnostic_answers_question_idx on public.diagnostic_answers (question_id);
create index if not exists exam_attempts_target_idx on public.exam_attempts (exam_target_id);
create index if not exists exam_attempts_question_fk_idx on public.exam_attempts (question_id);
create index if not exists exam_attempts_subject_idx on public.exam_attempts (subject_id);
create index if not exists exam_subjects_user_idx on public.exam_subjects (user_id);
create index if not exists exercise_attempts_exercise_idx on public.exercise_attempts (exercise_id);
create index if not exists habit_checkins_user_idx on public.habit_checkins (user_id);
create index if not exists habits_user_idx on public.habits (user_id);
create index if not exists lesson_progress_lesson_idx on public.lesson_progress (lesson_id);
create index if not exists news_bookmarks_article_idx on public.news_bookmarks (article_id);
create index if not exists news_read_history_article_idx on public.news_read_history (article_id);
create index if not exists portfolio_projects_course_idx on public.portfolio_projects (course_id);
create index if not exists practice_submissions_prompt_idx on public.practice_submissions (prompt_id);
create index if not exists review_items_lesson_idx on public.review_items (lesson_id);
create index if not exists review_logs_item_idx on public.review_logs (review_item_id);
create index if not exists study_plans_user_idx on public.study_plans (user_id);
create index if not exists study_sessions_lesson_idx on public.study_sessions (related_lesson_id);
create index if not exists study_tasks_course_idx on public.study_tasks (course_id);
create index if not exists study_tasks_lesson_idx on public.study_tasks (lesson_id);
create index if not exists study_tasks_plan_idx on public.study_tasks (plan_id);
create index if not exists study_tasks_resched_idx on public.study_tasks (rescheduled_from);
create index if not exists user_competencies_course_idx on public.user_competencies (course_id);
create index if not exists user_enrollments_course_idx on public.user_enrollments (course_id);
