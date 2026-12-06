-- OLVE · 0005 · revisão espaçada (SM-2), planejamento e sessões de estudo

create table public.review_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  ease_factor numeric(4, 2) not null default 2.50 check (ease_factor >= 1.30),
  review_interval integer not null default 0 check (review_interval >= 0),   -- dias
  repetitions integer not null default 0 check (repetitions >= 0),
  lapses integer not null default 0 check (lapses >= 0),
  last_reviewed_at timestamptz,
  next_review_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);
create index review_items_due_idx on public.review_items (user_id, next_review_at);

create table public.review_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  review_item_id uuid not null references public.review_items (id) on delete cascade,
  quality smallint not null check (quality between 0 and 5),
  interval_before integer not null,
  interval_after integer not null,
  reviewed_at timestamptz not null default now()
);
create index review_logs_user_idx on public.review_logs (user_id, reviewed_at desc);

create table public.study_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 160),
  start_date date not null,
  end_date date not null,
  status text not null default 'active' check (status in ('active', 'completed', 'archived')),
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);

create table public.study_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan_id uuid references public.study_plans (id) on delete set null,
  title text not null check (char_length(title) between 1 and 200),
  category text not null,                      -- slug da academia ou 'review' / 'other'
  scheduled_date date not null,                -- dia local do usuário
  scheduled_at timestamptz,
  estimated_minutes integer not null check (estimated_minutes between 1 and 600),
  status text not null default 'planned' check (status in ('planned', 'done', 'rescheduled', 'skipped')),
  completed_at timestamptz,
  rescheduled_from uuid references public.study_tasks (id) on delete set null,
  source text not null default 'manual' check (source in ('manual', 'suggested')),
  lesson_id uuid references public.lessons (id) on delete set null,
  course_id uuid references public.courses (id) on delete set null,
  created_at timestamptz not null default now()
);
create index study_tasks_day_idx on public.study_tasks (user_id, scheduled_date, status);

create table public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  category text not null,
  started_at timestamptz not null,
  ended_at timestamptz not null,
  duration_seconds integer not null check (duration_seconds between 1 and 14400),
  related_lesson_id uuid references public.lessons (id) on delete set null,
  created_at timestamptz not null default now(),
  check (ended_at >= started_at),
  -- não aceita duração maior que o tempo real decorrido (folga de 2 s)
  check (duration_seconds <= extract(epoch from (ended_at - started_at)) + 2)
);
create index study_sessions_user_idx on public.study_sessions (user_id, started_at desc);

alter table public.review_items enable row level security;
alter table public.review_logs enable row level security;
alter table public.study_plans enable row level security;
alter table public.study_tasks enable row level security;
alter table public.study_sessions enable row level security;

create policy review_items_select_own on public.review_items for select to authenticated using (user_id = (select auth.uid()));
create policy review_logs_select_own on public.review_logs for select to authenticated using (user_id = (select auth.uid()));

create policy plans_all_own_select on public.study_plans for select to authenticated using (user_id = (select auth.uid()));
create policy plans_insert_own on public.study_plans for insert to authenticated with check (user_id = (select auth.uid()));
create policy plans_update_own on public.study_plans for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy plans_delete_own on public.study_plans for delete to authenticated using (user_id = (select auth.uid()));

create policy tasks_select_own on public.study_tasks for select to authenticated using (user_id = (select auth.uid()));
create policy tasks_insert_own on public.study_tasks for insert to authenticated with check (user_id = (select auth.uid()));
create policy tasks_update_own on public.study_tasks for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy tasks_delete_own on public.study_tasks for delete to authenticated using (user_id = (select auth.uid()));

create policy sessions_select_own on public.study_sessions for select to authenticated using (user_id = (select auth.uid()));
create policy sessions_insert_own on public.study_sessions for insert to authenticated with check (user_id = (select auth.uid()));

revoke all on public.review_items, public.review_logs, public.study_plans, public.study_tasks, public.study_sessions
  from anon, authenticated;
grant select on public.review_items, public.review_logs, public.study_sessions to authenticated;
grant insert on public.study_sessions to authenticated;
grant select, insert, update, delete on public.study_plans, public.study_tasks to authenticated;

-- SM-2: qualidade 0..5 (≥3 = lembrou). Histórico preservado em review_logs.
create or replace function public.sm2_next(p_quality integer, p_repetitions integer, p_interval integer, p_ease numeric)
returns table (repetitions integer, review_interval integer, ease_factor numeric, lapsed boolean)
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_ease numeric;
begin
  if p_quality < 0 or p_quality > 5 then
    raise exception 'olve:invalid_quality' using errcode = 'P0001';
  end if;
  v_ease := greatest(1.30, p_ease + (0.1 - (5 - p_quality) * (0.08 + (5 - p_quality) * 0.02)));
  if p_quality < 3 then
    return query select 0, 1, v_ease, true;
  else
    return query select
      p_repetitions + 1,
      case p_repetitions when 0 then 1 when 1 then 6 else greatest(1, round(p_interval * p_ease)::integer) end,
      v_ease,
      false;
  end if;
end;
$$;
revoke all on function public.sm2_next(integer, integer, integer, numeric) from public, anon;
grant execute on function public.sm2_next(integer, integer, integer, numeric) to authenticated;

create or replace function public.grade_review(p_item_id uuid, p_quality integer)
returns public.review_items
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
  v_item public.review_items;
  v_n record;
begin
  select * into v_item from public.review_items where id = p_item_id and user_id = v_uid for update;
  if v_item.id is null then
    raise exception 'olve:review_not_found' using errcode = 'P0001';
  end if;
  select * into v_n from public.sm2_next(p_quality, v_item.repetitions, v_item.review_interval, v_item.ease_factor);
  insert into public.review_logs (user_id, review_item_id, quality, interval_before, interval_after)
  values (v_uid, v_item.id, p_quality, v_item.review_interval, v_n.review_interval);
  update public.review_items set
    repetitions = v_n.repetitions,
    review_interval = v_n.review_interval,
    ease_factor = v_n.ease_factor,
    lapses = lapses + case when v_n.lapsed then 1 else 0 end,
    last_reviewed_at = now(),
    next_review_at = now() + make_interval(days => v_n.review_interval)
  where id = v_item.id
  returning * into v_item;
  return v_item;
end;
$$;
revoke all on function public.grade_review(uuid, integer) from public, anon;
grant execute on function public.grade_review(uuid, integer) to authenticated;

-- "Reorganizar meu dia": mantém o histórico (tarefa original vira 'rescheduled') e cria uma nova.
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

-- Resumo do dashboard: agregações REAIS (SECURITY INVOKER → respeita a RLS do usuário).
create or replace function public.get_dashboard_summary(p_today date default current_date)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_uid uuid := public.require_user();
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
                               where user_id = v_uid and started_at >= p_today::timestamptz),
    'reviews_due', (select count(*) from public.review_items where user_id = v_uid and next_review_at <= now()),
    'tasks_today_total', (select count(*) from public.study_tasks
                           where user_id = v_uid and scheduled_date = p_today and status in ('planned', 'done')),
    'tasks_today_done', (select count(*) from public.study_tasks
                          where user_id = v_uid and scheduled_date = p_today and status = 'done'),
    'assessments_passed', (select count(distinct assessment_id) from public.assessment_attempts
                            where user_id = v_uid and passed),
    'competencies', (select count(*) from public.user_competencies where user_id = v_uid),
    'active_days_last_7', (select count(distinct (started_at at time zone 'UTC')::date) from public.study_sessions
                            where user_id = v_uid and started_at >= now() - interval '7 days')
  ) into v_result;
  return v_result;
end;
$$;
revoke all on function public.get_dashboard_summary(date) from public, anon;
grant execute on function public.get_dashboard_summary(date) to authenticated;
