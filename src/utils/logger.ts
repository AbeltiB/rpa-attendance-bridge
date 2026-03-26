import config from '../config';

export class Logger {
  private logLevel: string;
  private logDir: string;

  constructor() {
    this.logLevel = config.logLevel;
    this.logDir = config.logDir;
  }

  private getTimestamp(): string {
    return new Date().toISOString();
  }

  private formatMessage(level: string, message: string): string {
    return `[${this.getTimestamp()}] [${level.toUpperCase()}] ${message}`;
  }

  info(message: string): void {
    if (['info', 'debug', 'warn', 'error'].includes(this.logLevel.toLowerCase())) {
      console.log(this.formatMessage('info', message));
    }
  }

  warn(message: string): void {
    if (['warn', 'error'].includes(this.logLevel.toLowerCase())) {
      console.warn(this.formatMessage('warn', message));
    }
  }

  error(message: string): void {
    console.error(this.formatMessage('error', message));
  }

  debug(message: string): void {
    if (this.logLevel.toLowerCase() === 'debug') {
      console.log(this.formatMessage('debug', message));
    }
  }
}

export const logger = new Logger();
