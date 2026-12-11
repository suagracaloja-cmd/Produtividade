/* Videoaulas do YouTube associadas às aulas do catálogo.
 *
 * - Os dados ficam em ./videos.data.ts (IDs conferidos um a um no YouTube; o título e o canal vêm da própria resposta do YouTube).
 * - A associação é feita pelo SLUG da aula (os módulos do banco não têm slug), então não exige migration.
 * - O app NÃO baixa nem hospeda vídeo algum: abre o vídeo no YouTube (ou, na web, só depois do toque, o player incorporado).
 * - Para conferir se os vídeos continuam no ar: npm run videos:verify. */
import { LESSON_VIDEOS, VIDEO_META } from './videos.data';

export interface VideoMeta {
  title: string;
  channel: string;
  /** Idioma falado no vídeo (a interface do app é sempre pt-BR). */
  lang: 'pt' | 'en';
}
export interface VideoRef extends VideoMeta { id: string }

/** Todo ID de vídeo do YouTube tem exatamente 11 caracteres [A-Za-z0-9_-]. */
export const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;

export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;
/** Player incorporado no domínio "sem cookies" do YouTube; só é carregado depois que a pessoa toca em "Assistir" (web). */
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1`;
export const youtubeThumbUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

function resolve(ids: readonly string[] | undefined): VideoRef[] {
  const out: VideoRef[] = [];
  for (const id of ids ?? []) {
    const meta = VIDEO_META[id];
    if (meta && YOUTUBE_ID_RE.test(id)) out.push({ id, ...meta });
  }
  return out;
}

/** Vídeos de uma aula, o mais indicado primeiro. Lista vazia quando não há vídeo adequado (a tela não mostra nada). */
export function videosForLesson(lessonSlug: string | undefined): VideoRef[] {
  return lessonSlug ? resolve(LESSON_VIDEOS[lessonSlug]) : [];
}

export { LESSON_VIDEOS, VIDEO_META };
