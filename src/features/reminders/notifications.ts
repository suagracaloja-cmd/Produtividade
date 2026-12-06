/**
 * Lembretes de estudo: efeitos no sistema (Android/iOS). Notificações LOCAIS: não usam FCM/APNs nem servidor.
 * `expo-notifications` só é avaliado (require sob demanda) em Android/iOS — na web o módulo nunca é executado.
 */
import { Linking, Platform } from 'react-native';
import { logger } from '@/lib/logger';
import { REMINDER_CHANNEL, planReminders, reminderContent, type ReminderInput } from './schedule';

type Notifications = typeof import('expo-notifications');
export type PermissionState = 'granted' | 'denied' | 'undetermined' | 'unsupported';

export const remindersSupported = () => Platform.OS === 'android' || Platform.OS === 'ios';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const load = async (): Promise<Notifications> => require('expo-notifications');

let handlerSet = false;
async function prepare(N: Notifications) {
  if (!handlerSet) {
    // App aberto: mostra o aviso mesmo assim, sem som nem selo.
    N.setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }) });
    handlerSet = true;
  }
  if (Platform.OS === 'android') {
    // O canal precisa existir antes do pedido de permissão (Android 13+) e do primeiro aviso.
    await N.setNotificationChannelAsync(REMINDER_CHANNEL, { name: 'Lembretes de estudo', importance: N.AndroidImportance.DEFAULT, description: 'Aviso nos seus dias de estudo, no horário que você escolher.' });
  }
}

export async function getPermission(): Promise<PermissionState> {
  if (!remindersSupported()) return 'unsupported';
  const N = await load();
  const p = await N.getPermissionsAsync();
  if (p.granted) return 'granted';
  return p.status === 'denied' && p.canAskAgain === false ? 'denied' : 'undetermined';
}

/** Mostra o pedido do sistema (só quando o usuário liga os lembretes). `true` se concedida. */
export async function requestPermission(): Promise<boolean> {
  if (!remindersSupported()) return false;
  const N = await load();
  await prepare(N);
  const p = await N.requestPermissionsAsync();
  return p.granted;
}

/** Abre os ajustes do app no sistema (onde o usuário reativa as notificações bloqueadas). */
export const openSystemSettings = () => Linking.openSettings();

// Uma sincronização por vez: duas mudanças seguidas de preferência não podem se intercalar (cancelar/agendar) e duplicar avisos.
let chain: Promise<unknown> = Promise.resolve();
const serial = <T>(fn: () => Promise<T>): Promise<T> => {
  const run = chain.then(fn, fn);
  chain = run.catch(() => undefined);
  return run;
};

/** Cancela tudo e agenda de novo conforme as preferências (idempotente). Sem permissão, não agenda nada e não pede nada. */
export function syncReminders(input: ReminderInput): Promise<{ scheduled: number; permission: PermissionState }> {
  if (!remindersSupported()) return Promise.resolve({ scheduled: 0, permission: 'unsupported' });
  return serial(async () => {
    const N = await load();
    await N.cancelAllScheduledNotificationsAsync();
    const slots = planReminders(input);
    if (slots.length === 0) return { scheduled: 0, permission: await getPermission() };
    const permission = await getPermission();
    if (permission !== 'granted') return { scheduled: 0, permission };
    await prepare(N);
    const content = reminderContent(input.dailyMinutes);
    for (const s of slots) {
      await N.scheduleNotificationAsync({
        content,
        trigger: { type: N.SchedulableTriggerInputTypes.WEEKLY, weekday: s.weekday, hour: s.hour, minute: s.minute, channelId: REMINDER_CHANNEL },
      });
    }
    logger.debug('reminders', `${slots.length} lembrete(s) agendado(s)`);
    return { scheduled: slots.length, permission };
  });
}

/** Sair da conta / excluir a conta: nenhum aviso pode continuar chegando. */
export function cancelReminders(): Promise<void> {
  if (!remindersSupported()) return Promise.resolve();
  return serial(async () => { await (await load()).cancelAllScheduledNotificationsAsync(); });
}

/** Aviso de teste em ~5 s (para o usuário conferir que as notificações funcionam neste aparelho). */
export function sendTestReminder(dailyMinutes: number): Promise<void> {
  return serial(async () => {
    const N = await load();
    await prepare(N);
    await N.scheduleNotificationAsync({
      content: { ...reminderContent(dailyMinutes), title: 'Lembrete de teste' },
      trigger: { type: N.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, channelId: REMINDER_CHANNEL },
    });
  });
}
