import { chromium, Browser, BrowserContext, Page } from 'playwright';
import { config } from '../config/config';
import { createLogger } from '../utils/logger';

const log = createLogger('Browser');

export interface BrowserSession {
  browser: Browser;
  context: BrowserContext;
  page: Page;
}

/**
 * Launch a Chromium browser session configured from .env.
 * Always call `closeBrowserSession` in a finally block.
 */
export async function launchBrowserSession(): Promise<BrowserSession> {
  log.info(
    `Launching browser – headless=${config.browser.headless}, ` +
    `timeout=${config.browser.timeoutMs}ms, slowMo=${config.browser.slowMoMs}ms`,
  );

  const browser = await chromium.launch({
    headless: config.browser.headless,
    slowMo: config.browser.slowMoMs,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',   // important for CI / headless Linux
      '--disable-gpu',
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    // Accept self-signed / expired certs common on internal systems
    ignoreHTTPSErrors: true,
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
      'AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/120.0.0.0 Safari/537.36',
  });

  // Default navigation timeout for every page in this context
  context.setDefaultTimeout(config.browser.timeoutMs);
  context.setDefaultNavigationTimeout(config.browser.timeoutMs);

  const page = await context.newPage();

  log.info('Browser session ready');
  return { browser, context, page };
}

/**
 * Gracefully close browser & all associated contexts/pages.
 */
export async function closeBrowserSession(session: BrowserSession): Promise<void> {
  try {
    await session.context.close();
    await session.browser.close();
    log.info('Browser session closed');
  } catch (err) {
    log.error('Error while closing browser session', err);
  }
}