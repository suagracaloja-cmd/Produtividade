import { useCallback, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AppState } from 'react-native';
import { usePreferences } from '@/features/auth/hooks';
import { logger } from '@/lib/logger';
import { getPermission, remindersSupported, syncReminders, type PermissionState } from './notifications';
import { DEFAULT_REMINDER_MINUTES } from './schedule';

/** Mantém os lembretes agendados de acordo com as preferências salvas (roda na área autenticada; a cada abertura reagenda). */
export function useReminderSync() {
  const d = usePreferences().data;
  const enabled = d?.notifications_enabled ?? false;
  const daysKey = d?.preferred_study_days.join(',') ?? '';
  const minutes = d?.reminder_minutes ?? DEFAULT_REMINDER_MINUTES;
  const daily = d?.daily_available_minutes ?? 0;
  const ready = !!d;
  useEffect(() => {
    if (!ready || !remindersSupported()) return;
    const studyDays = daysKey ? daysKey.split(',').map(Number) : [];
    syncReminders({ enabled, studyDays, reminderMinutes: minutes, dailyMinutes: daily })
      .catch((e) => logger.warn('reminders', e));
  }, [ready, enabled, daysKey, minutes, daily]);
}

/** Estado da permissão de notificações do sistema; atualiza quando o app volta ao primeiro plano (ex.: depois dos ajustes do Android). */
export function useNotificationPermission() {
  const q = useQuery({ queryKey: ['notification-permission'], queryFn: getPermission, enabled: remindersSupported(), staleTime: 0, gcTime: 0 });
  const { refetch } = q;
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') void refetch(); });
    return () => sub.remove();
  }, [refetch]);
  const refresh = useCallback(async () => (await refetch()).data ?? null, [refetch]);
  return { state: (q.data ?? null) as PermissionState | null, refresh };
}
