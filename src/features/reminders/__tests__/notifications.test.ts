import { Platform } from 'react-native';
import { cancelReminders, getPermission, remindersSupported, requestPermission, sendTestReminder, syncReminders } from '../notifications';

const mockN = {
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  setNotificationChannelAsync: jest.fn(async () => null),
  setNotificationHandler: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(async () => undefined),
  scheduleNotificationAsync: jest.fn(async () => 'id'),
  AndroidImportance: { DEFAULT: 5 },
  SchedulableTriggerInputTypes: { WEEKLY: 'weekly', TIME_INTERVAL: 'timeInterval' },
};
jest.mock('expo-notifications', () => mockN);


const granted = { granted: true, status: 'granted', canAskAgain: true };
const input = { enabled: true, studyDays: [1, 3], reminderMinutes: 20 * 60, dailyMinutes: 45 };

beforeEach(() => {
  jest.clearAllMocks();
  mockN.getPermissionsAsync.mockResolvedValue(granted);
  mockN.requestPermissionsAsync.mockResolvedValue(granted);
});

describe('syncReminders', () => {
  it('cancela os antigos e agenda um lembrete semanal por dia de estudo', async () => {
    const r = await syncReminders(input);
    expect(r).toEqual({ scheduled: 2, permission: 'granted' });
    expect(mockN.cancelAllScheduledNotificationsAsync).toHaveBeenCalledTimes(1);
    expect(mockN.scheduleNotificationAsync).toHaveBeenCalledTimes(2);
    expect(mockN.scheduleNotificationAsync).toHaveBeenNthCalledWith(1, expect.objectContaining({
      content: { title: 'Hora de estudar', body: 'Separe 45 min para o seu plano de hoje no OLVE.' },
      trigger: { type: 'weekly', weekday: 2, hour: 20, minute: 0, channelId: 'study-reminders' },
    }));
    expect(mockN.scheduleNotificationAsync.mock.calls.map((c: any) => c[0].trigger.weekday)).toEqual([2, 4]);
  });

  it('desativado: só cancela (nada agendado, nenhuma permissão pedida)', async () => {
    const r = await syncReminders({ ...input, enabled: false });
    expect(r.scheduled).toBe(0);
    expect(mockN.cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
    expect(mockN.scheduleNotificationAsync).not.toHaveBeenCalled();
    expect(mockN.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('sem permissão: não agenda e não abre o pedido do sistema', async () => {
    mockN.getPermissionsAsync.mockResolvedValue({ granted: false, status: 'denied', canAskAgain: false });
    expect(await syncReminders(input)).toEqual({ scheduled: 0, permission: 'denied' });
    expect(mockN.scheduleNotificationAsync).not.toHaveBeenCalled();
    expect(mockN.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  it('duas sincronizações seguidas não se intercalam (sem avisos duplicados)', async () => {
    const order: string[] = [];
    mockN.cancelAllScheduledNotificationsAsync.mockImplementation(async () => { order.push('cancel'); await new Promise((r) => setTimeout(r, 5)); });
    mockN.scheduleNotificationAsync.mockImplementation(async () => { order.push('schedule'); return 'id'; });
    await Promise.all([syncReminders({ ...input, studyDays: [1] }), syncReminders({ ...input, studyDays: [2] })]);
    expect(order).toEqual(['cancel', 'schedule', 'cancel', 'schedule']);
  });

  it('um erro não trava as próximas sincronizações', async () => {
    mockN.cancelAllScheduledNotificationsAsync.mockRejectedValueOnce(new Error('falha'));
    await expect(syncReminders(input)).rejects.toThrow('falha');
    await expect(syncReminders(input)).resolves.toMatchObject({ scheduled: 2 });
  });
});

describe('permissão e cancelamento', () => {
  it('getPermission distingue concedida, indefinida e bloqueada', async () => {
    expect(await getPermission()).toBe('granted');
    mockN.getPermissionsAsync.mockResolvedValue({ granted: false, status: 'undetermined', canAskAgain: true });
    expect(await getPermission()).toBe('undetermined');
    mockN.getPermissionsAsync.mockResolvedValue({ granted: false, status: 'denied', canAskAgain: false });
    expect(await getPermission()).toBe('denied');
  });
  it('requestPermission devolve se foi concedida', async () => {
    expect(await requestPermission()).toBe(true);
    mockN.requestPermissionsAsync.mockResolvedValue({ granted: false, status: 'denied', canAskAgain: false });
    expect(await requestPermission()).toBe(false);
  });
  it('cancelReminders remove todos os agendamentos', async () => {
    await cancelReminders();
    expect(mockN.cancelAllScheduledNotificationsAsync).toHaveBeenCalledTimes(1);
  });
  it('lembrete de teste chega em ~5 s no canal do app', async () => {
    await sendTestReminder(30);
    expect(mockN.scheduleNotificationAsync).toHaveBeenCalledWith(expect.objectContaining({
      content: expect.objectContaining({ title: 'Lembrete de teste' }),
      trigger: { type: 'timeInterval', seconds: 5, channelId: 'study-reminders' },
    }));
  });
});

describe('plataformas', () => {
  it('Android cria o canal "Lembretes de estudo" antes de pedir permissão', async () => {
    jest.replaceProperty(Platform, 'OS', 'android');
    await requestPermission();
    expect(mockN.setNotificationChannelAsync).toHaveBeenCalledWith('study-reminders', expect.objectContaining({ name: 'Lembretes de estudo', importance: 5 }));
    expect(mockN.setNotificationChannelAsync.mock.invocationCallOrder[0]).toBeLessThan(mockN.requestPermissionsAsync.mock.invocationCallOrder[0]!);
    jest.restoreAllMocks();
  });
  it('web: sem suporte, sem carregar nem chamar o módulo nativo', async () => {
    jest.replaceProperty(Platform, 'OS', 'web');
    expect(remindersSupported()).toBe(false);
    expect(await getPermission()).toBe('unsupported');
    expect(await syncReminders(input)).toEqual({ scheduled: 0, permission: 'unsupported' });
    await cancelReminders();
    expect(await requestPermission()).toBe(false);
    expect(mockN.cancelAllScheduledNotificationsAsync).not.toHaveBeenCalled();
    jest.restoreAllMocks();
  });
});
