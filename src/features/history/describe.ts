import type { IconName } from '@/components/ui';
import { addDays, formatLongDate, formatMinutes, toLocalDate } from '@/lib/format';
import type { HistoryEvent } from '@/types/db';

export interface EventView { icon: IconName; tone: 'success' | 'warning' | 'info' | 'neutral'; label: string; title: string; subtitle: string }

const pct = (n: unknown) => `${Math.round((Number(n) || 0) * 100)}%`;

/** Texto e ícone de cada tipo de evento. O tom nunca pune: erro é "para revisar", não "falha". */
export function describeEvent(e: HistoryEvent): EventView {
  const d = e.detail ?? {};
  switch (e.kind) {
    case 'lesson_completed':
      return { icon: 'checkmark-circle', tone: 'success', label: 'Aula concluída', title: e.title, subtitle: d.minutes ? `${formatMinutes(Number(d.minutes))} de estudo` : 'Concluída' };
    case 'exercise': {
      const ctx = d.context === 'review' ? 'Revisão espaçada' : e.title;
      if (d.is_correct === true) return { icon: 'checkmark', tone: 'success', label: 'Exercício acertado', title: ctx, subtitle: pct(d.score) };
      if (d.is_correct === false) return { icon: 'refresh', tone: 'warning', label: 'Exercício para revisar', title: ctx, subtitle: pct(d.score) };
      return { icon: 'create-outline', tone: 'info', label: 'Exercício autoavaliado', title: ctx, subtitle: `Autoavaliação ${pct(d.score)}` };
    }
    case 'assessment':
      return d.passed
        ? { icon: 'ribbon', tone: 'success', label: 'Avaliação aprovada', title: e.title, subtitle: pct(d.score) }
        : { icon: 'school-outline', tone: 'warning', label: 'Avaliação feita — vale rever', title: e.title, subtitle: pct(d.score) };
    case 'study_session':
      return { icon: 'time-outline', tone: 'neutral', label: 'Sessão de estudo', title: e.title, subtitle: formatMinutes(Math.max(1, Math.round(Number(d.seconds || 0) / 60))) };
  }
}

export interface DaySection { day: string; label: string; items: HistoryEvent[] }

/** Agrupa por dia no fuso LOCAL (mantém a ordem recebida). `now` injetável para teste. */
export function groupByDay(events: HistoryEvent[], now: Date = new Date()): DaySection[] {
  const today = toLocalDate(now);
  const yesterday = addDays(today, -1);
  const out: DaySection[] = [];
  for (const ev of events) {
    const d = new Date(ev.occurred_at);
    const day = toLocalDate(d);
    let sec = out[out.length - 1];
    if (!sec || sec.day !== day) {
      sec = { day, label: day === today ? 'Hoje' : day === yesterday ? 'Ontem' : formatLongDate(d), items: [] };
      out.push(sec);
    }
    sec.items.push(ev);
  }
  return out;
}
