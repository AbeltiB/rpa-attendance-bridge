/**
 * automation-runner.ts
 * --------------------
 * Standalone entry point for running BioTime automation tasks.
 *
 * Usage:
 *   ts-node src/automation-runner.ts              # runs default task (login)
 *   ts-node src/automation-runner.ts --task=login
 *   node dist/automation-runner.js --task=login
 */

import { BioTimeClient } from './automation/biotime-client';
import { ensureScreenshotDir } from './utils/screenshot';
import { createLogger } from './utils/logger';

const log = createLogger('Runner');

// ─── Parse CLI args ──────────────────────────────────────────────────────────
function getArg(name: string, fallback: string): string {
  const prefix = `--${name}=`;
  const match = process.argv.find((a) => a.startsWith(prefix));
  return match ? match.slice(prefix.length) : fallback;
}

const TASK = getArg('task', 'login');

// ─── Task registry ───────────────────────────────────────────────────────────
type TaskFn = (client: BioTimeClient) => Promise<void>;

const TASKS: Record<string, TaskFn> = {
  login: async (client) => {
    const result = await client.login();

    if (result.success) {
      log.info(`✓ Login succeeded – ${result.message}`);
      if (result.screenshotPath) log.info(`  Screenshot: ${result.screenshotPath}`);
    } else {
      log.error(`✗ Login failed – ${result.message}`);
      if (result.screenshotPath) log.error(`  Screenshot: ${result.screenshotPath}`);
      process.exitCode = 1;
    }
  },

  // Add more tasks here as they are implemented:
  // fetchAttendance: async (client) => { ... },
  // uploadSchedule: async (client) => { ... },
};

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main(): Promise<void> {
  log.info(`Starting automation – task: "${TASK}"`);

  const taskFn = TASKS[TASK];
  if (!taskFn) {
    log.error(`Unknown task "${TASK}". Available: ${Object.keys(TASKS).join(', ')}`);
    process.exit(1);
  }

  ensureScreenshotDir();

  const client = new BioTimeClient();

  try {
    await client.init();
    await taskFn(client);
  } catch (err) {
    log.error('Unhandled error during automation', err);
    process.exitCode = 1;
  } finally {
    await client.dispose();
  }
}

main();