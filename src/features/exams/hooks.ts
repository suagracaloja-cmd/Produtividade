import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { examsService } from '@/services/exams';
import { useUserId } from '@/stores/session';
import type { ExamTarget } from '@/types/db';
import type { ExamTargetValues } from './schemas';

export function useTargets() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.exams, 'targets', uid], queryFn: () => examsService.listTargets(), enabled: !!uid });
}
export function useTarget(id: string) {
  return useQuery({ queryKey: [...qk.exams, 'target', id], queryFn: () => examsService.getTarget(id) });
}
export function useSubjects(targetId: string) {
  return useQuery({ queryKey: [...qk.exams, 'subjects', targetId], queryFn: () => examsService.listSubjects(targetId) });
}
export function useDisciplineCounts() {
  return useQuery({ queryKey: [...qk.exams, 'counts'], queryFn: () => examsService.listDisciplineCounts(), staleTime: 5 * 60_000 });
}
export function useExamStats(targetId?: string | null) {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.exams, 'stats', targetId ?? 'all', uid], queryFn: () => examsService.stats(targetId), enabled: !!uid });
}
export function useErrorNotebook(targetId?: string | null) {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.exams, 'errors', targetId ?? 'all', uid], queryFn: () => examsService.errorNotebook(targetId), enabled: !!uid });
}
export function useCreateTarget() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: ExamTargetValues): Promise<ExamTarget> => examsService.createTarget(uid!, v),
    onSuccess: () => qc.invalidateQueries({ queryKey: [...qk.exams, 'targets'] }),
  });
}
export function useDeleteTarget() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => examsService.deleteTarget(id), onSuccess: () => qc.invalidateQueries({ queryKey: qk.exams }) });
}
export function useAddSubject(targetId: string) {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (s: { name: string; discipline_key?: string | null }) => examsService.addSubject(uid!, { exam_target_id: targetId, ...s }),
    onSuccess: () => qc.invalidateQueries({ queryKey: [...qk.exams, 'subjects', targetId] }),
  });
}
export function useDeleteSubject(targetId: string) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => examsService.deleteSubject(id), onSuccess: () => qc.invalidateQueries({ queryKey: [...qk.exams, 'subjects', targetId] }) });
}
export function useInvalidateExamStats() {
  const qc = useQueryClient();
  return () => Promise.all([qc.invalidateQueries({ queryKey: [...qk.exams, 'stats'] }), qc.invalidateQueries({ queryKey: [...qk.exams, 'errors'] })]);
}
