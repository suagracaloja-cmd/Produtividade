import { bundle } from '@content/index';
import type { Course, Lesson, Exercise as ContentExercise } from '@content/types';
import type { Exercise } from '@/types/db';

/**
 * Catálogo do modo demonstração, lido do conteúdo autoral que vai embutido no APK de preview (o mesmo de `content/`).
 * Este módulo SÓ é carregado quando `EXPO_PUBLIC_DEMO_MODE=1` (ver `src/app/_layout.tsx`): build de produção não embute conteúdo nem gabaritos.
 */
export const academies = [...bundle.academies].sort((a, b) => a.order - b.order);

export const coursesOf = (academySlug: string): Course[] =>
  bundle.courses.filter((c) => c.academy === academySlug).sort((a, b) => a.order - b.order);

export const findCourse = (slug: string): Course | undefined => bundle.courses.find((c) => c.slug === slug);

export interface FlatLesson { key: string; unit: string; module: string; lesson: Lesson }

export const lessonKey = (courseSlug: string, lessonSlug: string) => `${courseSlug}/${lessonSlug}`;

export function lessonsOf(course: Course): FlatLesson[] {
  return course.units.flatMap((u) => u.modules.flatMap((m) => m.lessons.map((l) => ({ key: lessonKey(course.slug, l.slug), unit: u.title, module: m.title, lesson: l }))));
}

export const totalMinutes = (course: Course): number => lessonsOf(course).reduce((s, x) => s + x.lesson.minutes, 0);

/** Exercício do conteúdo → formato que o `ExerciseCard` do app já consome (sem gabarito). */
export function toCardExercise(lessonId: string, ex: ContentExercise, index: number): Exercise {
  return {
    id: `${lessonId}#${index}`,
    lesson_id: lessonId,
    exercise_type: ex.type,
    question: ex.question,
    difficulty: ex.difficulty,
    display_order: index,
    options_json: ex.type === 'multiple_choice' ? ex.options : ex.type === 'matching' ? { left: ex.left, right: ex.right } : null,
    rubric_json: ex.type === 'open_response' || ex.type === 'case_study' || ex.type === 'project' ? ex.rubric : null,
  };
}
