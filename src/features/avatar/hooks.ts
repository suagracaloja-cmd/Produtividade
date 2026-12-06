import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { avatarService } from '@/services/avatar';
import { useUserId } from '@/stores/session';
import type { Profile } from '@/types/db';

/** URL assinada do avatar. A chave inclui `avatar_updated_at`: trocar a foto renova a URL; sem avatar não há requisição. */
export function useAvatarUrl(profile: Profile | null | undefined) {
  const uid = useUserId();
  return useQuery({
    queryKey: ['avatar', uid, profile?.avatar_updated_at ?? null],
    queryFn: () => avatarService.signedUrl(uid!),
    enabled: !!uid && !!profile?.avatar_path,
    staleTime: 50 * 60_000, // a URL vale 60 min
  });
}

export function useUploadAvatar() {
  const uid = useUserId()!;
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (uri: string) => avatarService.upload(uid, uri),
    onSuccess: (profile) => { qc.setQueryData([...qk.profile, uid], profile); },
  });
}

export function useRemoveAvatar() {
  const uid = useUserId()!;
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => avatarService.remove(uid),
    onSuccess: () => { void qc.invalidateQueries({ queryKey: [...qk.profile, uid] }); },
  });
}
