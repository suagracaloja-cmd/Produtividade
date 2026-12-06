import { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import { logger } from '@/lib/logger';
import { planningService } from '@/services/planning';
import { useUserId } from '@/stores/session';

const MIN_SECONDS = 20;
const MAX_SECONDS = 2 * 60 * 60; // limite por sessão: evita inflar o tempo se a tela ficar aberta e esquecida

/** Registra o tempo REAL em que a aula ficou em primeiro plano (grava ao sair da tela ou ao ir para segundo plano). */
export function useStudyTimer(opts: { category: string | undefined; lessonId: string; enabled?: boolean }) {
  const uid = useUserId();
  const startRef = useRef<number | null>(null);
  const { category, lessonId, enabled = true } = opts;

  useEffect(() => {
    if (!enabled || !uid || !category) return;
    startRef.current = Date.now();

    const flush = () => {
      const start = startRef.current;
      startRef.current = null;
      if (!start) return;
      const seconds = Math.min(Math.round((Date.now() - start) / 1000), MAX_SECONDS);
      if (seconds < MIN_SECONDS) return;
      planningService
        .recordSession(uid, { category, started_at: new Date(start).toISOString(), ended_at: new Date(start + seconds * 1000).toISOString(), duration_seconds: seconds, related_lesson_id: lessonId })
        .catch((e) => logger.warn('study-timer', e));
    };
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') startRef.current ??= Date.now();
      else flush();
    });
    return () => { sub.remove(); flush(); };
  }, [uid, category, lessonId, enabled]);
}
