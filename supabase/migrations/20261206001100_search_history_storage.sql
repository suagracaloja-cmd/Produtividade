-- OLVE · 0011 · busca de conteúdo, histórico de aprendizagem, lembretes e avatar (Storage)
-- Convenções mantidas: RLS ligado, GRANTs mínimos, funções com search_path fixo.
-- search_content e learning_history são SECURITY INVOKER: a RLS das tabelas de origem decide o que cada usuário enxerga
-- (currículo publicado; progresso só do próprio usuário). Nenhuma delas lê gabarito (exercise_keys/assessment_keys).

-- ---------------------------------------------------------------- 1) texto sem acento (busca "comunicacao" acha "Comunicação")
-- translate() troca 1 caractere por 1 caractere, então as posições do texto original são preservadas.
create or replace function public.fold_text(p_text text)
returns text
language sql
immutable
set search_path = ''
as $$
  select translate(lower(coalesce(p_text, '')),
    'áàâãäåéèêëíìîïóòôõöúùûüçñ',
    'aaaaaaeeeeiiiiooooouuuucn');
$$;

-- ---------------------------------------------------------------- 2) busca de conteúdo
-- kind: 'course' | 'lesson'. Pontuação: título (3) > objetivos/ementa/resumo (2) > corpo (1). Termos digitados são
-- tratados como TEXTO (curingas % e _ escapados); todos os termos precisam aparecer (AND), em qualquer ordem.
create or replace function public.search_content(p_query text, p_limit integer default 30)
returns table (
  kind text, id uuid, course_id uuid, academy_id uuid, title text, snippet text, score integer
)
language plpgsql
stable
set search_path = ''
as $$
declare
  v_q text := btrim(coalesce(p_query, ''));
  v_terms text[];
  v_limit integer := least(greatest(coalesce(p_limit, 30), 1), 50);
begin
  if char_length(v_q) < 2 then
    raise exception 'olve:invalid_input' using errcode = 'P0001', detail = 'Digite ao menos 2 caracteres.';
  end if;
  if char_length(v_q) > 80 then
    raise exception 'olve:invalid_input' using errcode = 'P0001', detail = 'Busca longa demais (máx. 80 caracteres).';
  end if;
  -- até 5 termos; cada um escapado para LIKE
  select array_agg('%' || replace(replace(replace(t, '\', '\\'), '%', '\%'), '_', '\_') || '%')
    into v_terms
    from (select t from unnest(regexp_split_to_array(public.fold_text(v_q), '\s+')) as t where t <> '' limit 5) s;

  return query
  with course_hits as (
    select 'course'::text as kind, c.id, c.id as course_id, c.academy_id, c.title,
           left(c.description, 160) as snippet,
           (case when public.fold_text(c.title) like all (v_terms) then 3 else 0 end
            + case when public.fold_text(coalesce(c.syllabus, '') || ' ' || c.description || ' ' || array_to_string(c.objectives, ' ')) like all (v_terms) then 2 else 0 end) as score
      from public.courses c
     where public.fold_text(c.title || ' ' || c.description || ' ' || coalesce(c.syllabus, '') || ' ' || array_to_string(c.objectives, ' ')) like all (v_terms)
  ),
  lesson_hits as (
    select 'lesson'::text as kind, l.id, m.course_id, c.academy_id, l.title,
           coalesce(
             nullif(
               substr(l.content,
                      greatest(position((split_part(public.fold_text(v_q), ' ', 1)) in public.fold_text(l.content)) - 40, 1), 140),
               ''),
             left(l.title, 140)) as snippet,
           (case when public.fold_text(l.title) like all (v_terms) then 3 else 0 end
            + case when public.fold_text(coalesce(l.summary, '') || ' ' || array_to_string(l.objectives, ' ')) like all (v_terms) then 2 else 0 end
            + case when public.fold_text(l.content) like all (v_terms) then 1 else 0 end) as score
      from public.lessons l
      join public.course_modules m on m.id = l.module_id
      join public.courses c on c.id = m.course_id
     where public.fold_text(l.title || ' ' || coalesce(l.summary, '') || ' ' || array_to_string(l.objectives, ' ') || ' ' || l.content)
           like all (v_terms)
  )
  select h.kind, h.id, h.course_id, h.academy_id, h.title, h.snippet, h.score
    from (select * from course_hits union all select * from lesson_hits) h
   order by h.score desc, (h.kind = 'course') desc, h.title
   limit v_limit;
end;
$$;
revoke all on function public.search_content(text, integer) from public, anon;
grant execute on function public.search_content(text, integer) to authenticated;

-- ---------------------------------------------------------------- 3) histórico de aprendizagem (linha do tempo do próprio usuário)
-- kind: lesson_completed | exercise | assessment | study_session. `detail` traz números para a tela (sem respostas nem gabarito).
create or replace function public.learning_history(p_before timestamptz default null, p_limit integer default 30)
returns table (
  kind text, occurred_at timestamptz, ref_id uuid, course_id uuid, title text, detail jsonb
)
language plpgsql
stable
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_before timestamptz := coalesce(p_before, now() + interval '1 day');
  v_limit integer := least(greatest(coalesce(p_limit, 30), 1), 100);
begin
  if v_uid is null then
    raise exception 'olve:not_authenticated' using errcode = 'P0001';
  end if;

  return query
  select e.kind, e.occurred_at, e.ref_id, e.course_id, e.title, e.detail
    from (
      select 'lesson_completed'::text as kind, lp.completed_at as occurred_at, lp.lesson_id as ref_id, m.course_id, l.title,
             jsonb_build_object('minutes', l.estimated_minutes) as detail
        from public.lesson_progress lp
        join public.lessons l on l.id = lp.lesson_id
        join public.course_modules m on m.id = l.module_id
       where lp.user_id = v_uid and lp.status = 'completed' and lp.completed_at is not null and lp.completed_at < v_before
      union all
      select 'exercise', ea.attempted_at, ea.exercise_id, m.course_id, l.title,
             jsonb_build_object('is_correct', ea.is_correct, 'score', ea.score, 'method', ea.grading_method, 'context', ea.context)
        from public.exercise_attempts ea
        join public.exercises x on x.id = ea.exercise_id
        join public.lessons l on l.id = x.lesson_id
        join public.course_modules m on m.id = l.module_id
       where ea.user_id = v_uid and ea.attempted_at < v_before
      union all
      select 'assessment', aa.completed_at, aa.assessment_id, a.course_id, a.title,
             jsonb_build_object('score', aa.score, 'passed', aa.passed)
        from public.assessment_attempts aa
        join public.assessments a on a.id = aa.assessment_id
       where aa.user_id = v_uid and aa.completed_at < v_before
      union all
      select 'study_session', ss.started_at, ss.id, null::uuid, ss.category,
             jsonb_build_object('seconds', ss.duration_seconds)
        from public.study_sessions ss
       where ss.user_id = v_uid and ss.started_at < v_before
    ) e
   order by e.occurred_at desc, e.kind, e.ref_id
   limit v_limit;
end;
$$;
revoke all on function public.learning_history(timestamptz, integer) from public, anon;
grant execute on function public.learning_history(timestamptz, integer) to authenticated;

-- ---------------------------------------------------------------- 4) lembrete de estudo (horário escolhido pelo usuário)
alter table public.user_preferences
  add column reminder_minutes integer not null default 1200
  check (reminder_minutes between 0 and 1439);  -- minutos desde 00:00 no fuso do aparelho (padrão 20:00)
grant update (reminder_minutes) on public.user_preferences to authenticated;

-- ---------------------------------------------------------------- 5) Storage: avatar do perfil
-- profiles.avatar_path = caminho do objeto no bucket (sempre "<uid>/avatar"; o CHECK impede apontar para o arquivo de outro usuário).
-- avatar_updated_at serve de versão (o app renova a URL assinada quando muda). avatar_url (https) segue sem uso.
alter table public.profiles
  add column avatar_path text,
  add column avatar_updated_at timestamptz,
  add constraint profiles_avatar_path_own check (avatar_path is null or avatar_path = id::text || '/avatar');
grant update (avatar_path, avatar_updated_at) on public.profiles to authenticated;

-- Bucket PRIVADO (o app usa URL assinada de curta duração), 1 arquivo por usuário em "<uid>/avatar", máx. 2 MB, só imagem.
-- O cliente só enxerga/grava a própria pasta; storage.objects já vem com RLS ligado no Supabase.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 2097152, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = false, file_size_limit = 2097152, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

create policy avatars_select_own on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy avatars_insert_own on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and name = (select auth.uid())::text || '/avatar');
create policy avatars_update_own on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatars' and name = (select auth.uid())::text || '/avatar');
create policy avatars_delete_own on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
