import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { NewsArticle } from '@/types/db';
import { qk } from '@/lib/query-client';
import { newsService } from '@/services/news';
import { useUserId } from '@/stores/session';

export function useLatestNews(limit = 5) {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.news({ latest: limit }), uid], queryFn: () => newsService.listArticles({ limit }), enabled: !!uid, staleTime: 60_000 });
}
export function useNewsStatus() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.newsStatus, uid], queryFn: () => newsService.getStatus(), enabled: !!uid, staleTime: 60_000 });
}


export const NEWS_CATEGORIES = [
  { id: null, label: 'Todas' }, { id: 'brasil', label: 'Brasil' }, { id: 'politica', label: 'Política' }, { id: 'economia', label: 'Economia' },
  { id: 'mundo', label: 'Mundo' }, { id: 'tecnologia', label: 'Tecnologia' }, { id: 'ciencia', label: 'Ciência' }, { id: 'educacao', label: 'Educação' },
] as const;
const PAGE = 20;

/** Feed paginado por data de publicação REAL (cursor = published_at do último item). */
export function useNewsFeed(opts: { category: string | null; search: string; ids?: string[] }) {
  const uid = useUserId();
  return useInfiniteQuery({
    queryKey: [...qk.news({ c: opts.category, s: opts.search, ids: opts.ids }), uid],
    enabled: !!uid && (!opts.ids || opts.ids.length > 0),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) => newsService.listArticles({ category: opts.category, search: opts.search, ids: opts.ids, limit: PAGE, before: pageParam }),
    getNextPageParam: (last: NewsArticle[]) => (last.length === PAGE ? last[last.length - 1]!.published_at : undefined),
    staleTime: 60_000,
  });
}
export function useSources() {
  const uid = useUserId();
  return useQuery({ queryKey: ['news-sources', uid], queryFn: () => newsService.listSources(), enabled: !!uid, staleTime: 5 * 60_000 });
}
export function useBookmarks() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.bookmarks, uid], queryFn: () => newsService.listBookmarkIds(), enabled: !!uid });
}
export function useToggleBookmark() {
  const uid = useUserId();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, on }: { id: string; on: boolean }) => newsService.setBookmark(uid!, id, on),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.bookmarks }),
  });
}
export function useArticle(id: string) {
  return useQuery({ queryKey: [...qk.news({ article: id })], queryFn: () => newsService.getArticle(id), enabled: !!id });
}
export function useSummary(id: string) {
  return useQuery({ queryKey: qk.summary(id), queryFn: () => newsService.getSummary(id), enabled: !!id });
}
