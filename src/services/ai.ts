import { AppError, unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type { AiConversation, AiMessage } from '@/types/db';
import { mapFunctionError } from './news';

export interface TutorReply { conversation_id: string; message: AiMessage; usage: { requests_today: number; limit: number } }

export const aiService = {
  async listConversations(): Promise<AiConversation[]> {
    return unwrap(await supabase.from('ai_conversations').select('id, title, created_at, updated_at').order('updated_at', { ascending: false }).limit(50)) ?? [];
  },
  async listMessages(conversationId: string): Promise<AiMessage[]> {
    return unwrap(await supabase.from('ai_messages').select('id, conversation_id, role, content, created_at').eq('conversation_id', conversationId).order('created_at')) ?? [];
  },
  async deleteConversation(id: string): Promise<void> {
    unwrap(await supabase.from('ai_conversations').delete().eq('id', id));
  },
  /** O histórico e o contexto de aprendizagem são montados no servidor; o app só envia o texto do usuário. */
  async send(text: string, conversationId?: string | null): Promise<TutorReply> {
    const t = text.trim();
    if (!t) throw new AppError('validation', 'Escreva uma mensagem.');
    if (t.length > 4000) throw new AppError('validation', 'Mensagem muito longa (máx. 4000 caracteres).');
    const { data, error } = await supabase.functions.invoke('ai-gateway', { body: { task: 'tutor_chat', message: t, conversation_id: conversationId ?? null } });
    if (error) throw await mapFunctionError(error);
    return data as TutorReply;
  },
};
