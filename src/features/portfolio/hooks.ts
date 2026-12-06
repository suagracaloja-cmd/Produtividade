import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { portfolioService } from '@/services/practice';
import { useUserId } from '@/stores/session';
import type { PortfolioProject } from '@/types/db';

export function useProjects() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.portfolio, uid], queryFn: () => portfolioService.list(), enabled: !!uid });
}
export function useAddProject() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: Parameters<typeof portfolioService.add>[1]) => portfolioService.add(uid!, p),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.portfolio }),
  });
}
export function useSetProjectStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: PortfolioProject['status'] }) => portfolioService.setStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.portfolio }),
  });
}
export function useRemoveProject() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => portfolioService.remove(id), onSuccess: () => qc.invalidateQueries({ queryKey: qk.portfolio }) });
}
