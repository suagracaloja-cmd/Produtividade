import { useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { learningService } from '@/services/learning';
import { useUserId } from '@/stores/session';
import { computeCourseProgress, coursesInProgress } from './progress';

/** Catálogo leve (academias/cursos/unidades/módulos/aulas sem o texto). Muda raramente → cache longo. */
export function useCatalog() {
  return useQuery({ queryKey: qk.catalog, queryFn: () => learningService.getCatalog(), staleTime: 10 * 60_000 });
}
export function useEnrollments() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.enrollments, uid], queryFn: () => learningService.listEnrollments(), enabled: !!uid });
}
export function useLessonProgress() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.progress, uid], queryFn: () => learningService.listLessonProgress(), enabled: !!uid });
}

/** Junta catálogo + matrículas + progresso. `ready` só quando os três carregaram. */
export function useLearningState() {
  const catalog = useCatalog();
  const enrollments = useEnrollments();
  const progress = useLessonProgress();
  const ready = !!(catalog.data && enrollments.data && progress.data);
  const inProgress = useMemo(
    () => (ready ? coursesInProgress(catalog.data!, enrollments.data!, progress.data!) : []),
    [ready, catalog.data, enrollments.data, progress.data],
  );
  const courseProgress = (courseId: string) => {
    const course = catalog.data?.courses.find((c) => c.id === courseId);
    return course && progress.data && catalog.data ? computeCourseProgress(catalog.data, course, progress.data) : null;
  };
  return {
    catalog, enrollments, progress, ready, inProgress, courseProgress,
    isLoading: catalog.isLoading || enrollments.isLoading || progress.isLoading,
    error: catalog.error ?? enrollments.error ?? progress.error,
    refetch: () => Promise.all([catalog.refetch(), enrollments.refetch(), progress.refetch()]),
  };
}

export function useEnroll() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (courseId: string) => learningService.enroll(courseId),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: qk.enrollments }); void qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });
}
