import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root regardless of CWD
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function optionalEnv(key: string, fallback: string): string {
  return process.env[key] ?? fallback;
}

function optionalInt(key: string, fallback: number): number {
  const raw = process.env[key];
  if (!raw) return fallback;
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed)) {
    throw new Error(`Environment variable ${key} must be an integer, got: "${raw}"`);
  }
  return parsed;
}

export const config = {
  biotime: {
    url: optionalEnv('BIOTIME_URL', 'http://196.189.101.55:8084'),
    username: requireEnv('BIOTIME_USERNAME'),
    password: requireEnv('BIOTIME_PASSWORD'),

    /** BioTime login path – unlikely to change but configurable just in case */
    loginPath: optionalEnv('BIOTIME_LOGIN_PATH', '/accounts/login/'),
  },

  browser: {
    headless: optionalEnv('HEADLESS', 'true') !== 'false',
    timeoutMs: optionalInt('BROWSER_TIMEOUT_MS', 30_000),
    slowMoMs: optionalInt('SLOW_MO_MS', 0),
  },

  screenshots: {
    dir: path.resolve(optionalEnv('SCREENSHOT_DIR', './screenshots')),
    /**
     * 'always'   – capture after every significant action
     * 'on-error' – capture only when something goes wrong
     * 'never'    – disable entirely
     */
    mode: optionalEnv('SCREENSHOT_MODE', 'always') as 'always' | 'on-error' | 'never',
  },

  server: {
    port: optionalInt('PORT', 3000),
    nodeEnv: optionalEnv('NODE_ENV', 'development'),
  },

  scheduler: {
    attendanceCron: optionalEnv('ATTENDANCE_CRON', ''),
  },
} as const;

export type AppConfig = typeof config;