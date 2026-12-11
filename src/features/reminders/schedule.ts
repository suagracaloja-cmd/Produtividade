/**
 * Lembretes de estudo (locais): lógica PURA de agendamento, sem acesso ao sistema. Quem agenda de fato é `notifications.ts`.
 * Tudo acontece no aparelho (notificações locais): nenhum dado sai dele e não é preciso servidor de push nem credencial externa.
 */
import { formatMinutes } from '@/lib/format';

/** `weekday` no padrão do expo-notifications: 1 = domingo … 7 = sábado (o app guarda 0 = domingo … 6 = sábado). */
export interface ReminderSlot { weekday: number; hour: number; minute: number }
export interface ReminderInput { enabled: boolean; studyDays: number[]; reminderMinutes: number; dailyMinutes: number }

export const REMINDER_CHANNEL = 'study-reminders';
/** Horários oferecidos na tela (minutos desde 00:00). O banco aceita qualquer valor 0–1439; a tela oferece estes. */
export const REMINDER_TIMES: readonly number[] = [7 * 60, 12 * 60, 18 * 60, 20 * 60, 21 * 60 + 30];
export const DEFAULT_REMINDER_MINUTES = 20 * 60;

const pad = (n: number) => String(n).padStart(2, '0');
export const clockLabel = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

/** Um lembrete semanal por dia de estudo, no horário escolhido. Entradas inválidas são ignoradas (sem exceção). */
export function planReminders({ enabled, studyDays, reminderMinutes }: Pick<ReminderInput, 'enabled' | 'studyDays' | 'reminderMinutes'>): ReminderSlot[] {
  if (!enabled) return [];
  const minutes = Number.isFinite(reminderMinutes) ? Math.min(1439, Math.max(0, Math.trunc(reminderMinutes))) : DEFAULT_REMINDER_MINUTES;
  const days = [...new Set(studyDays.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))].sort((a, b) => a - b);
  return days.map((d) => ({ weekday: d + 1, hour: Math.floor(minutes / 60), minute: minutes % 60 }));
}

/** Texto genérico (nada pessoal na tela de bloqueio). */
export function reminderContent(dailyMinutes: number): { title: string; body: string } {
  return {
    title: 'Hora de estudar',
    body: dailyMinutes > 0 ? `Separe ${formatMinutes(dailyMinutes)} para o seu plano de hoje no OLVE.` : 'Seu plano de hoje no OLVE está esperando.',
  };
}
