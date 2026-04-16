type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

const LEVEL_ORDER: Record<LogLevel, number> = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3,
};

const MIN_LEVEL: LogLevel =
  (process.env['LOG_LEVEL']?.toUpperCase() as LogLevel | undefined) ?? 'INFO';

function shouldLog(level: LogLevel): boolean {
  return LEVEL_ORDER[level] >= LEVEL_ORDER[MIN_LEVEL];
}

function format(level: LogLevel, context: string, message: string): string {
  const ts = new Date().toISOString();
  return `[${ts}] [${level.padEnd(5)}] [${context}] ${message}`;
}

export function createLogger(context: string) {
  return {
    debug: (msg: string) => {
      if (shouldLog('DEBUG')) console.debug(format('DEBUG', context, msg));
    },
    info: (msg: string) => {
      if (shouldLog('INFO')) console.info(format('INFO', context, msg));
    },
    warn: (msg: string) => {
      if (shouldLog('WARN')) console.warn(format('WARN', context, msg));
    },
    error: (msg: string, err?: unknown) => {
      if (!shouldLog('ERROR')) return;
      console.error(format('ERROR', context, msg));
      if (err instanceof Error) {
        console.error(err.stack ?? err.message);
      } else if (err !== undefined) {
        console.error(err);
      }
    },
  };
}

export type Logger = ReturnType<typeof createLogger>;