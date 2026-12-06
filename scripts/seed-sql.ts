import { createHash } from 'node:crypto';
import type { ContentBundle } from '../content/validate';
import { isAuto } from '../content/validate';
import type { Course, Exercise } from '../content/types';

/** UUID v5 (SHA-1) determinístico: o mesmo slug gera sempre o mesmo id → seed idempotente, progresso preservado. */
const NAMESPACE = '6f1b6c2e-4d52-5a0e-9a53-2a4a1c0e0b11';
export function uuidV5(name: string, namespace = NAMESPACE): string {
  const ns = Buffer.from(namespace.replace(/-/g, ''), 'hex');
  const h = createHash('sha1').update(ns).update(name).digest();
  h[6] = (h[6]! & 0x0f) | 0x50;
  h[8] = (h[8]! & 0x3f) | 0x80;
  const x = h.subarray(0, 16).toString('hex');
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}`;
}

export const q = (v: string | null | undefined) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
export const j = (v: unknown) => `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
export const arr = (v: string[]) => (v.length ? `array[${v.map(q).join(',')}]::text[]` : `'{}'::text[]`);

export function exerciseParts(e: Exercise): { options: unknown; rubric: unknown; key: unknown; explanation: string } {
  switch (e.type) {
    case 'multiple_choice':
      return { options: e.options, rubric: null, key: { correct: e.correct }, explanation: e.explanation };
    case 'true_false':
      return { options: null, rubric: null, key: { correct: e.correct }, explanation: e.explanation };
    case 'matching':
      return { options: { left: e.left, right: e.right }, rubric: null, key: { pairs: e.pairs }, explanation: e.explanation };
    case 'problem_solving':
      return { options: null, rubric: null, key: { accepted: e.accepted, numeric: e.numeric ?? false, tolerance: e.tolerance ?? 0 }, explanation: e.explanation };
    default:
      return { options: null, rubric: e.rubric, key: { model_answer: e.modelAnswer, criteria: e.rubric }, explanation: e.modelAnswer };
  }
}

export function curriculumSql(b: ContentBundle): string {
  const out: string[] = ['-- GERADO por scripts/build-seed.ts a partir de content/. NÃO EDITE À MÃO.', 'begin;'];

  for (const a of b.academies) {
    out.push(`insert into public.academies (id, slug, name, description, category, icon, display_order, is_active) values (${q(uuidV5(`academy:${a.slug}`))}, ${q(a.slug)}, ${q(a.name)}, ${q(a.description)}, ${q(a.category)}, ${q(a.icon)}, ${a.order}, true)
on conflict (id) do update set name = excluded.name, description = excluded.description, category = excluded.category, icon = excluded.icon, display_order = excluded.display_order;`);
  }

  for (const c of b.courses) {
    const cid = uuidV5(`course:${c.slug}`);
    const minutes = c.units.flatMap((u) => u.modules.flatMap((m) => m.lessons)).reduce((s, l) => s + l.minutes, 0);
    out.push(`insert into public.courses (id, academy_id, slug, title, description, syllabus, objectives, difficulty, level_code, estimated_minutes, display_order, status, published_at) values (${q(cid)}, ${q(uuidV5(`academy:${c.academy}`))}, ${q(c.slug)}, ${q(c.title)}, ${q(c.description)}, ${q(c.syllabus)}, ${arr(c.objectives)}, ${q(c.difficulty)}, ${q(c.levelCode)}, ${minutes}, ${c.order}, 'published', now())
on conflict (id) do update set title = excluded.title, description = excluded.description, syllabus = excluded.syllabus, objectives = excluded.objectives, difficulty = excluded.difficulty, level_code = excluded.level_code, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, status = 'published';`);

    c.units.forEach((u, ui) => {
      const uid = uuidV5(`unit:${c.slug}:${ui}`);
      out.push(`insert into public.course_units (id, course_id, title, description, display_order) values (${q(uid)}, ${q(cid)}, ${q(u.title)}, ${q(u.description)}, ${ui + 1})
on conflict (id) do update set title = excluded.title, description = excluded.description, display_order = excluded.display_order;`);
      u.modules.forEach((m, mi) => {
        const mid = uuidV5(`module:${c.slug}:${m.slug}`);
        out.push(`insert into public.course_modules (id, course_id, unit_id, title, description, display_order) values (${q(mid)}, ${q(cid)}, ${q(uid)}, ${q(m.title)}, ${q(m.description)}, ${mi + 1})
on conflict (id) do update set unit_id = excluded.unit_id, title = excluded.title, description = excluded.description, display_order = excluded.display_order;`);
        m.lessons.forEach((l, li) => {
          const lid = uuidV5(`lesson:${l.slug}`);
          out.push(`insert into public.lessons (id, module_id, slug, title, objectives, prerequisites, content, examples, practical_application, summary, estimated_minutes, display_order, references_json) values (${q(lid)}, ${q(mid)}, ${q(l.slug)}, ${q(l.title)}, ${arr(l.objectives)}, ${arr(l.prerequisites)}, ${q(l.content)}, ${q(l.examples)}, ${q(l.practice)}, ${q(l.summary)}, ${l.minutes}, ${li + 1}, ${j(l.references)})
on conflict (id) do update set module_id = excluded.module_id, title = excluded.title, objectives = excluded.objectives, prerequisites = excluded.prerequisites, content = excluded.content, examples = excluded.examples, practical_application = excluded.practical_application, summary = excluded.summary, estimated_minutes = excluded.estimated_minutes, display_order = excluded.display_order, references_json = excluded.references_json;`);
          l.exercises.forEach((e, ei) => {
            const eid = uuidV5(`exercise:${l.slug}:${ei}`);
            const p = exerciseParts(e);
            out.push(`insert into public.exercises (id, lesson_id, exercise_type, question, options_json, rubric_json, difficulty, display_order) values (${q(eid)}, ${q(lid)}, ${q(e.type)}, ${q(e.question)}, ${p.options == null ? 'null' : j(p.options)}, ${p.rubric == null ? 'null' : j(p.rubric)}, ${e.difficulty ?? 1}, ${ei + 1})
on conflict (id) do update set exercise_type = excluded.exercise_type, question = excluded.question, options_json = excluded.options_json, rubric_json = excluded.rubric_json, difficulty = excluded.difficulty, display_order = excluded.display_order;
insert into public.exercise_keys (exercise_id, answer_key, explanation) values (${q(eid)}, ${j(p.key)}, ${q(p.explanation)})
on conflict (exercise_id) do update set answer_key = excluded.answer_key, explanation = excluded.explanation;`);
          });
        });
      });
    });

    // avaliação do curso (perguntas públicas sem gabarito + chaves separadas)
    const aid = uuidV5(`assessment:${c.assessment.slug}`);
    const publicQs: unknown[] = [];
    const keys: Record<string, unknown> = {};
    c.assessment.questions.forEach((e, i) => {
      const id = `q${i + 1}`;
      const p = exerciseParts(e as Exercise);
      publicQs.push({ id, exercise_type: e.type, question: e.question, options_json: p.options });
      keys[id] = { answer_key: p.key, explanation: p.explanation };
    });
    out.push(`insert into public.assessments (id, course_id, slug, title, description, passing_score, questions_json) values (${q(aid)}, ${q(cid)}, ${q(c.assessment.slug)}, ${q(c.assessment.title)}, ${q(`Avaliação final de ${c.title}`)}, ${c.assessment.passingScore}, ${j(publicQs)})
on conflict (id) do update set title = excluded.title, passing_score = excluded.passing_score, questions_json = excluded.questions_json;
insert into public.assessment_keys (assessment_id, keys_json) values (${q(aid)}, ${j(keys)})
on conflict (assessment_id) do update set keys_json = excluded.keys_json;`);
  }
  out.push('commit;');
  return out.join('\n\n') + '\n';
}

export function referenceSql(b: ContentBundle, extra: { concepts: any[]; readings: any[]; cases: any[]; sources: any[] }): string {
  const out: string[] = ['-- GERADO por scripts/build-seed.ts a partir de content/. NÃO EDITE À MÃO.', 'begin;'];
  for (const d of b.diagnostic) {
    const id = uuidV5(`diag:${d.slug}`);
    out.push(`insert into public.diagnostic_questions (id, slug, area, level_hint, question, options_json, display_order) values (${q(id)}, ${q(d.slug)}, ${q(d.area)}, ${q(d.levelHint)}, ${q(d.question)}, ${j(d.options)}, 0)
on conflict (id) do update set area = excluded.area, level_hint = excluded.level_hint, question = excluded.question, options_json = excluded.options_json;
insert into public.diagnostic_keys (question_id, correct_option, explanation) values (${q(id)}, ${q(d.correct)}, ${q(d.explanation)})
on conflict (question_id) do update set correct_option = excluded.correct_option, explanation = excluded.explanation;`);
  }
  for (const e of b.examQuestions) {
    const id = uuidV5(`exam:${e.key}`);
    out.push(`insert into public.exam_questions (id, discipline_key, topic, statement, options_json, source_type, difficulty) values (${q(id)}, ${q(e.discipline)}, ${q(e.topic)}, ${q(e.statement)}, ${j(e.options)}, 'authored', ${e.difficulty ?? 1})
on conflict (id) do update set discipline_key = excluded.discipline_key, topic = excluded.topic, statement = excluded.statement, options_json = excluded.options_json, difficulty = excluded.difficulty;
insert into public.exam_question_keys (question_id, correct_answer, explanation) values (${q(id)}, ${q(e.correct)}, ${q(e.explanation)})
on conflict (question_id) do update set correct_answer = excluded.correct_answer, explanation = excluded.explanation;`);
  }
  b.practice.forEach((p, i) => {
    out.push(`insert into public.practice_prompts (id, slug, kind, track, language, title, prompt, guidance, criteria_json, model_outline, difficulty, display_order) values (${q(uuidV5(`practice:${p.slug}`))}, ${q(p.slug)}, ${q(p.kind)}, ${q(p.track)}, ${q(p.language)}, ${q(p.title)}, ${q(p.prompt)}, ${q(p.guidance)}, ${j(p.criteria)}, ${q(p.modelOutline)}, ${p.difficulty ?? 1}, ${i + 1})
on conflict (id) do update set track = excluded.track, title = excluded.title, prompt = excluded.prompt, guidance = excluded.guidance, criteria_json = excluded.criteria_json, model_outline = excluded.model_outline, difficulty = excluded.difficulty, display_order = excluded.display_order;`);
  });
  for (const c of extra.concepts) {
    out.push(`insert into public.political_concepts (id, term, definition, historical_context, related_concepts_json, references_json) values (${q(uuidV5(`concept:${c.term}`))}, ${q(c.term)}, ${q(c.definition)}, ${q(c.historicalContext)}, ${j(c.related)}, ${j(c.references)})
on conflict (id) do update set definition = excluded.definition, historical_context = excluded.historical_context, related_concepts_json = excluded.related_concepts_json, references_json = excluded.references_json;`);
  }
  for (const r of extra.readings) {
    out.push(`insert into public.political_readings (id, title, author, description, source_url, reading_type, publication_date) values (${q(uuidV5(`reading:${r.title}:${r.author}`))}, ${q(r.title)}, ${q(r.author)}, ${q(r.description)}, ${q(r.sourceUrl)}, ${q(r.type)}, ${q(r.publicationDate)})
on conflict (id) do update set description = excluded.description, source_url = excluded.source_url, reading_type = excluded.reading_type, publication_date = excluded.publication_date;`);
  }
  for (const c of extra.cases) {
    out.push(`insert into public.political_case_studies (id, title, historical_period, description, perspectives_json, references_json) values (${q(uuidV5(`case:${c.title}`))}, ${q(c.title)}, ${q(c.period)}, ${q(c.description)}, ${j(c.perspectives)}, ${j(c.references)})
on conflict (id) do update set historical_period = excluded.historical_period, description = excluded.description, perspectives_json = excluded.perspectives_json, references_json = excluded.references_json;`);
  }
  for (const s of extra.sources) {
    out.push(`insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values (${q(uuidV5(`source:${s.slug}`))}, ${q(s.slug)}, ${q(s.name)}, ${q(s.baseUrl)}, ${q(s.feedUrl)}, ${q(s.category)}, ${q(s.language)}, ${s.minIntervalMinutes}, ${q(s.licenseNote)})
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;`);
  }
  out.push('commit;');
  return out.join('\n\n') + '\n';
}

export { isAuto };
export type { Course };
