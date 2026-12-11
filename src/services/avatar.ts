import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { AppError, toAppError, unwrap } from '@/lib/errors';
import { supabase } from '@/lib/supabase';
import type { Profile } from '@/types/db';

const BUCKET = 'avatars';
const PROFILE_COLS = 'id, full_name, avatar_url, avatar_path, avatar_updated_at, onboarding_completed_at';
/** Mesmo limite do bucket (2 MB). Depois de reduzir para 512 px a foto fica em dezenas de KB; isto só protege de um caso absurdo. */
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
/** Único caminho aceito pela política do bucket e pelo CHECK de profiles.avatar_path. */
export const avatarPath = (userId: string) => `${userId}/avatar`;

export const avatarService = {
  /** Reduz a imagem escolhida (512 px, JPEG), grava em `<uid>/avatar` (substitui a anterior) e marca o perfil. */
  async upload(userId: string, pickedUri: string): Promise<Profile> {
    let bytes: ArrayBuffer;
    try {
      const img = await manipulateAsync(pickedUri, [{ resize: { width: 512 } }], { compress: 0.8, format: SaveFormat.JPEG });
      bytes = await (await fetch(img.uri)).arrayBuffer();
    } catch (e) {
      throw new AppError('validation', 'Não foi possível ler essa imagem. Escolha outra foto.', e);
    }
    if (bytes.byteLength > AVATAR_MAX_BYTES) throw new AppError('validation', 'A imagem é grande demais. O limite é 2 MB.');
    const { error } = await supabase.storage.from(BUCKET).upload(avatarPath(userId), bytes, { contentType: 'image/jpeg', upsert: true, cacheControl: '3600' });
    if (error) throw toAppError(error);
    return unwrap(await supabase.from('profiles').update({ avatar_path: avatarPath(userId), avatar_updated_at: new Date().toISOString() }).eq('id', userId).select(PROFILE_COLS).single());
  },

  /** URL assinada de curta duração (o bucket é privado). `null` quando o arquivo não existe ou a assinatura falha. */
  async signedUrl(userId: string): Promise<string | null> {
    const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(avatarPath(userId), 3600);
    return error ? null : data.signedUrl;
  },

  /** Apaga o arquivo e limpa a marca do perfil. Também é chamado ANTES de excluir a conta (apagar a conta não remove arquivos do Storage). */
  async remove(userId: string): Promise<void> {
    const { error } = await supabase.storage.from(BUCKET).remove([avatarPath(userId)]);
    if (error) throw toAppError(error);
    unwrap(await supabase.from('profiles').update({ avatar_path: null, avatar_updated_at: null }).eq('id', userId));
  },
};
