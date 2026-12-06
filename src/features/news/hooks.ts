import { useQuery } from '@tanstack/react-query';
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
