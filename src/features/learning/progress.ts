import type { Catalog } from '@/services/learning';
import type { Course, Enrollment, LessonLite, LessonProgress } from '@/types/db';

/** Aulas de um curso na ordem pedagógica: unidade → módulo → aula. */
export function orderedLessons(catalog: Catalog, courseId: string): LessonLite[] {
  const unitOrder = new Map(catalog.units.filter((u) => u.course_id === courseId).map((u) => [u.id, u.display_order]));
  const modules = catalog.modules
    .filter((m) => m.course_id === courseId)
    .sort((a, b) => (unitOrder.get(a.unit_id ?? '') ?? 0) - (unitOrder.get(b.unit_id ?? '') ?? 0) || a.display_order - b.display_order);
  const out: LessonLite[] = [];
  for (const m of modules) {
    out.push(...catalog.lessons.filter((l) => l.module_id === m.id).sort((a, b) => a.display_order - b.display_order));
  }
  return out;
}

export interface CourseProgress {
  course: Course;
  lessonsTotal: number;
  lessonsDone: number;
  /** 0–100, inteiro */
  percent: number;
  nextLesson: LessonLite | null;
  minutesLeft: number;
  started: boolean;
}

export function computeCourseProgress(catalog: Catalog, course: Course, progress: LessonProgress[]): CourseProgress {
  const lessons = orderedLessons(catalog, course.id);
  const done = new Set(progress.filter((p) => p.status === 'completed').map((p) => p.lesson_id));
  const started = new Set(progress.map((p) => p.lesson_id));
  const remaining = lessons.filter((l) => !done.has(l.id));
  const lessonsDone = lessons.length - remaining.length;
  return {
    course,
    lessonsTotal: lessons.length,
    lessonsDone,
    percent: lessons.length ? Math.round((lessonsDone / lessons.length) * 100) : 0,
    nextLesson: remaining[0] ?? null,
    minutesLeft: remaining.reduce((s, l) => s + l.estimated_minutes, 0),
    started: lessons.some((l) => started.has(l.id)),
  };
}

/** Cursos em andamento: matriculados (ativos), ordenados pelo que foi iniciado/mais recente. */
export function coursesInProgress(catalog: Catalog, enrollments: Enrollment[], progress: LessonProgress[]): CourseProgress[] {
  const byId = new Map(catalog.courses.map((c) => [c.id, c]));
  return enrollments
    .filter((e) => e.status === 'active')
    .map((e) => byId.get(e.course_id))
    .filter((c): c is Course => !!c)
    .map((c) => computeCourseProgress(catalog, c, progress))
    .filter((p) => p.lessonsTotal > 0 && p.lessonsDone < p.lessonsTotal);
}

/** Candidatas para o planejador: próximas aulas dos cursos ativos (até `perCourse` por curso), com a categoria da academia. */
export function planningCandidates(catalog: Catalog, enrollments: Enrollment[], progress: LessonProgress[], perCourse = 3) {
  const academy = new Map(catalog.academies.map((a) => [a.id, a.slug]));
  const out: { lessonId: string; courseId: string; title: string; courseTitle: string; category: string; minutes: number }[] = [];
  for (const p of coursesInProgress(catalog, enrollments, progress)) {
    const done = new Set(progress.filter((x) => x.status === 'completed').map((x) => x.lesson_id));
    const next = orderedLessons(catalog, p.course.id).filter((l) => !done.has(l.id)).slice(0, perCourse);
    for (const l of next) {
      out.push({ lessonId: l.id, courseId: p.course.id, title: l.title, courseTitle: p.course.title, category: academy.get(p.course.academy_id) ?? 'intellectual', minutes: l.estimated_minutes });
    }
  }
  return out;
}
