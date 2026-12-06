import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { diagnosticService } from '@/services/practice';
import { useUserId } from '@/stores/session';

export function useDiagnosticQuestions() {
  return useQuery({ queryKey: [...qk.diag, 'questions'], queryFn: () => diagnosticService.listQuestions(), staleTime: 30 * 60_000 });
}
export function useDiagnosticAnswers() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.diag, 'answers', uid], queryFn: () => diagnosticService.listAnswers(), enabled: !!uid });
}
export function useDiagnosticSummary() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.diag, 'summary', uid], queryFn: () => diagnosticService.summary(), enabled: !!uid });
}
export function useAnswerDiagnostic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ questionId, selected }: { questionId: string; selected: string }) => diagnosticService.answer(questionId, selected),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.diag }),
  });
}
