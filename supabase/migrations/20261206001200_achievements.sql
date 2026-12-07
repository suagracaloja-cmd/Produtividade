-- OLVE · 0012 · conquistas: títulos legíveis e marcos de aulas concluídas
-- As conquistas continuam sendo concedidas SÓ pelo servidor, a partir de evidência (aulas concluídas com prática,
-- avaliação aprovada). O usuário não consegue inserir, alterar nem apagar conquistas (sem grants de escrita).

-- ---------------------------------------------------------------- 1) _award monta títulos com o NOME do curso
-- Antes: "Curso concluído: backend-fundamentals" (slug técnico) e "Avaliação aprovada" (sem dizer de qual curso).
-- A assinatura e os privilégios (revoke all) são os da migration 0004; só o corpo muda.
create or replace function public._award(p_user uuid, p_type text, p_title text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_title text := p_title;
begin
  if p_type like 'course_completed:%' then
    select 'Curso concluído: ' || c.title into v_title
      from public.courses c where c.slug = substr(p_type, length('course_completed:') + 1);
  elsif p_type like 'assessment_passed:%' then
    select 'Avaliação aprovada: ' || c.title into v_title
      from public.assessments s join public.courses c on c.id = s.course_id
      where s.id::text = substr(p_type, length('assessment_passed:') + 1);
  end if;
  insert into public.achievements (user_id, achievement_type, title)
  values (p_user, p_type, coalesce(v_title, p_title))
  on conflict (user_id, achievement_type) do nothing;
end;
$$;
revoke all on function public._award(uuid, text, text) from public, anon, authenticated;

-- Conquistas já gravadas com o título antigo passam a usar o título do curso.
update public.achievements a
   set title = 'Curso concluído: ' || c.title
  from public.courses c
 where a.achievement_type = 'course_completed:' || c.slug;
update public.achievements a
   set title = 'Avaliação aprovada: ' || c.title
  from public.assessments s join public.courses c on c.id = s.course_id
 where a.achievement_type = 'assessment_passed:' || s.id::text;

-- ---------------------------------------------------------------- 2) marcos: 10, 25, 50 e 100 aulas concluídas
-- Disparado quando uma aula passa a "concluída" (complete_lesson é a única forma: exige 60% dos exercícios corretos).
create or replace function public._lesson_milestones()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_done integer;
  v_mark integer;
begin
  select count(*) into v_done
    from public.lesson_progress lp where lp.user_id = new.user_id and lp.status = 'completed';
  foreach v_mark in array array[10, 25, 50, 100] loop
    if v_done >= v_mark then
      perform public._award(new.user_id, 'lessons_' || v_mark, v_mark || ' aulas concluídas');
    end if;
  end loop;
  return null;
end;
$$;
revoke all on function public._lesson_milestones() from public, anon, authenticated;

create trigger lesson_progress_milestones
  after insert or update of status on public.lesson_progress
  for each row when (new.status = 'completed')
  execute function public._lesson_milestones();
