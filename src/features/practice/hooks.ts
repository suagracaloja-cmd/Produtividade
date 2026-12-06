import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { practiceService } from '@/services/practice';
import { useUserId } from '@/stores/session';
import type { PracticePrompt } from '@/types/db';

export function usePrompts(kind: PracticePrompt['kind']) {
  return useQuery({ queryKey: qk.practice(kind), queryFn: () => practiceService.listPrompts(kind), staleTime: 10 * 60_000 });
}
export function useSubmissions() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.practice('submissions'), uid], queryFn: () => practiceService.listSubmissions(), enabled: !!uid });
}
export function useSubmitPractice() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (s: { prompt_id: string; answer_text: string; self_scores_json: Record<string, number> }) => practiceService.submit(uid!, s),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.practice('submissions') }),
  });
}
export function useRequestFeedback() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (submissionId: string) => practiceService.requestFeedback(submissionId),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.practice('submissions') }),
  });
}
