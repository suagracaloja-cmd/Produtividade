import { QueryClient } from '@tanstack/react-query';
import { isPermanent } from './errors';
import { logger } from './logger';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        gcTime: 10 * 60_000,
        refetchOnWindowFocus: false,
        // só tenta de novo em falha de rede/transitória; erros de permissão/validação não melhoram com retry
        retry: (count, err) => !isPermanent(err) && count < 2,
      },
      mutations: { onError: (e) => logger.warn('mutation', e) },
    },
  });
}

/** Chaves de consulta centralizadas (evita strings soltas e facilita invalidação). */
export const qk = {
  catalog: ['catalog'] as const,
  enrollments: ['enrollments'] as const,
  progress: ['lesson-progress'] as const,
  lesson: (id: string) => ['lesson', id] as const,
  exercises: (lessonId: string) => ['exercises', lessonId] as const,
  assessment: (courseId: string) => ['assessment', courseId] as const,
  attempt: (id: string) => ['assessment-attempt', id] as const,
  competencies: ['competencies'] as const,
  achievements: ['achievements'] as const,
  dashboard: (day: string) => ['dashboard', day] as const,
  tasks: (from: string, to: string) => ['tasks', from, to] as const,
  tasksAll: ['tasks'] as const,
  reviews: ['reviews'] as const,
  sessions: (since: string) => ['sessions', since] as const,
  profile: ['profile'] as const,
  prefs: ['prefs'] as const,
  goals: ['goals'] as const,
  news: (key: unknown) => ['news', key] as const,
  newsAll: ['news'] as const,
  newsStatus: ['news-status'] as const,
  bookmarks: ['bookmarks'] as const,
  topics: ['topics'] as const,
  summary: (id: string) => ['news-summary', id] as const,
  exams: ['exams'] as const,
  diag: ['diagnostic'] as const,
  practice: (kind: string) => ['practice', kind] as const,
  habits: ['habits'] as const,
  journal: ['journal'] as const,
  portfolio: ['portfolio'] as const,
  ai: ['ai'] as const,
};
