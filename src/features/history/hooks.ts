import { useInfiniteQuery } from '@tanstack/react-query';
import { learningService } from '@/services/learning';
import { useUserId } from '@/stores/session';

export const HISTORY_PAGE = 30;

/** Linha do tempo paginada por data: cada página pede os eventos anteriores ao último já carregado. */
export function useHistory() {
  const uid = useUserId();
  return useInfiniteQuery({
    queryKey: ['history', uid],
    enabled: !!uid,
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) => learningService.listHistory(pageParam, HISTORY_PAGE),
    getNextPageParam: (last) => (last.length === HISTORY_PAGE ? last[last.length - 1]!.occurred_at : undefined),
  });
}
