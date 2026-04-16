import fs from 'fs';
import path from 'path';
import type { Page } from 'playwright';
import { config } from '../config/config';
import { createLogger } from './logger';

const log = createLogger('Screenshot');

/** Ensure the screenshot directory exists */
export function ensureScreenshotDir(): void {
  if (!fs.existsSync(config.screenshots.dir)) {
    fs.mkdirSync(config.screenshots.dir, { recursive: true });
    log.info(`Created screenshot directory: ${config.screenshots.dir}`);
  }
}

/**
 * Build a timestamped, sanitised file path for a screenshot.
 * e.g.  screenshots/20250101T120000-login-success.png
 */
function buildPath(label: string): string {
  const ts = new Date()
    .toISOString()
    .replace(/[:.]/g, '-')
    .replace('T', 'T')
    .slice(0, 19);            // 2025-01-01T12-00-00
  const safe = label.replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();
  return path.join(config.screenshots.dir, `${ts}-${safe}.png`);
}

/**
 * Capture a full-page screenshot.
 *
 * @param page    Playwright Page
 * @param label   Human-readable label used in the filename
 * @param isError Set true when capturing due to an error (respects SCREENSHOT_MODE)
 * @returns       Absolute path to the saved file, or null if skipped
 */
export async function takeScreenshot(
  page: Page,
  label: string,
  isError = false,
): Promise<string | null> {
  const { mode } = config.screenshots;

  if (mode === 'never') return null;
  if (mode === 'on-error' && !isError) return null;

  ensureScreenshotDir();

  const filePath = buildPath(label);

  try {
    await page.screenshot({ path: filePath, fullPage: true });
    log.info(`Screenshot saved → ${filePath}`);
    return filePath;
  } catch (err) {
    log.error('Failed to save screenshot', err);
    return null;
  }
}