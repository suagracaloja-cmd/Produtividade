import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { qk } from '@/lib/query-client';
import { aiService } from '@/services/ai';
import { useUserId } from '@/stores/session';

export function useConversations() {
  const uid = useUserId();
  return useQuery({ queryKey: [...qk.ai, 'conversations', uid], queryFn: () => aiService.listConversations(), enabled: !!uid });
}
export function useConversationMessages(id: string | null) {
  return useQuery({ queryKey: [...qk.ai, 'messages', id], queryFn: () => aiService.listMessages(id!), enabled: !!id });
}
export function useSendTutor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ text, conversationId }: { text: string; conversationId: string | null }) => aiService.send(text, conversationId),
    onSuccess: (reply) => {
      void qc.invalidateQueries({ queryKey: [...qk.ai, 'messages', reply.conversation_id] });
      void qc.invalidateQueries({ queryKey: [...qk.ai, 'conversations'] });
    },
  });
}
export function useDeleteConversation() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: string) => aiService.deleteConversation(id), onSuccess: () => qc.invalidateQueries({ queryKey: qk.ai }) });
}
