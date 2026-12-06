/** Logger central. Nunca registra e-mails, tokens ou senhas. */
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const TOKEN = /(eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,})|(sk-[A-Za-z0-9_-]{16,})/g;

export const redact = (s: string) => s.replace(EMAIL, '[email]').replace(TOKEN, '[token]');

type Level = 'debug' | 'info' | 'warn' | 'error';
const sink: { fn: (level: Level, scope: string, message: string) => void } = {
  fn: (level, scope, message) => {
    if (typeof __DEV__ !== 'undefined' && !__DEV__ && level === 'debug') return;
    // eslint-disable-next-line no-console
    (console[level] ?? console.log)(`[olve:${scope}] ${message}`);
  },
};
export const setLogSink = (fn: typeof sink.fn) => { sink.fn = fn; };

function fmt(v: unknown): string {
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (typeof v === 'string') return v;
  try { return JSON.stringify(v); } catch { return String(v); }
}
export const logger = {
  debug: (scope: string, v: unknown) => sink.fn('debug', scope, redact(fmt(v))),
  info: (scope: string, v: unknown) => sink.fn('info', scope, redact(fmt(v))),
  warn: (scope: string, v: unknown) => sink.fn('warn', scope, redact(fmt(v))),
  error: (scope: string, v: unknown) => sink.fn('error', scope, redact(fmt(v))),
};
