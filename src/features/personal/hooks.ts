import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addDays, toLocalDate } from '@/lib/format';
import { qk } from '@/lib/query-client';
import { personalService } from '@/services/practice';
import { useUserId } from '@/stores/session';
import type { Habit, JournalEntry } from '@/types/db';

export function useHabits() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.habits, 'list', uid], queryFn: () => personalService.listHabits(), enabled: !!uid });
}
export function useCheckins(today: string = toLocalDate()) {
  const uid = useUserId();
  const since = addDays(today, -6);
  return useQuery({ queryKey: [...qk.habits, 'checkins', since, uid], queryFn: () => personalService.listCheckins(since), enabled: !!uid });
}
export function useAddHabit() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (h: { title: string; description?: string; cadence?: Habit['cadence']; target_per_period?: number }) => personalService.addHabit(uid!, h),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.habits }),
  });
}
export function useArchiveHabit() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => personalService.archiveHabit(id), onSuccess: () => qc.invalidateQueries({ queryKey: qk.habits }) });
}
export function useToggleCheckin() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ habitId, date, on }: { habitId: string; date: string; on: boolean }) => personalService.setCheckin(uid!, habitId, date, on),
    onSuccess: () => qc.invalidateQueries({ queryKey: [...qk.habits, 'checkins'] }),
  });
}
export function useJournal(type?: JournalEntry['entry_type']) {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.journal, type ?? 'all', uid], queryFn: () => personalService.listJournal(type), enabled: !!uid });
}
export function useAddJournal() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (e: { entry_type: JournalEntry['entry_type']; entry_date: string; title?: string; body: string }) => personalService.addJournal(uid!, e),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.journal }),
  });
}
export function useDeleteJournal() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => personalService.deleteJournal(id), onSuccess: () => qc.invalidateQueries({ queryKey: qk.journal }) });
}
