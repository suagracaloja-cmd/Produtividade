import { useMutation, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { profileService } from '@/services/profile';
import { useUserId } from '@/stores/session';
import type { Goal } from '@/types/db';

function useInvalidateGoals() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: qk.goals });
}
export function useAddGoal() {
  const uid = useUserId();
  const done = useInvalidateGoals();
  return useMutation({
    mutationFn: (g: { title: string; category: string; target_date: string | null }) => profileService.addGoal(uid!, { title: g.title.trim(), category: g.category, target_date: g.target_date }),
    onSuccess: done,
  });
}
export function useSetGoalStatus() {
  const done = useInvalidateGoals();
  return useMutation({ mutationFn: ({ id, status }: { id: string; status: Goal['status'] }) => profileService.updateGoalStatus(id, status), onSuccess: done });
}
export function useDeleteGoal() {
  const done = useInvalidateGoals();
  return useMutation({ mutationFn: (id: string) => profileService.deleteGoal(id), onSuccess: done });
}
