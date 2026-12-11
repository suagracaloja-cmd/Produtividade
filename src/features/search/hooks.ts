import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebounced } from '@/lib/useDebounced';
import { learningService } from '@/services/learning';
import { isSearchable, normalizeQuery } from './query';

/** Busca com debounce. `pending` = o usuário ainda está digitando (o termo debounced ainda não alcançou o texto). */
export function useSearch(raw: string) {
  const typed = normalizeQuery(raw);
  const term = useDebounced(typed, 350);
  const enabled = isSearchable(term);
  const q = useQuery({
    queryKey: ['search', term],
    queryFn: () => learningService.searchContent(term),
    enabled,
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  });
  return { ...q, term, enabled, pending: isSearchable(typed) && typed !== term };
}
