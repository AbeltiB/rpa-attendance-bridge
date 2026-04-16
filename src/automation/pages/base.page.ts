import type { Page } from 'playwright';
import { takeScreenshot } from '../../utils/screenshot';
import { createLogger } from '../../utils/logger';

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly log = createLogger(this.constructor.name);

  constructor(page: Page) {
    this.page = page;
  }

  /** Navigate to an absolute URL and wait for network idle */
  protected async goto(url: string): Promise<void> {
    this.log.info(`Navigating to ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  /** Wait for a selector to be visible */
  protected async waitForVisible(selector: string, timeoutMs?: number): Promise<void> {
    this.log.debug(`Waiting for selector: ${selector}`);
    await this.page.waitForSelector(selector, {
      state: 'visible',
      ...(timeoutMs ? { timeout: timeoutMs } : {}),
    });
  }

  /** Capture a named screenshot */
  async screenshot(label: string, isError = false): Promise<string | null> {
    return takeScreenshot(this.page, label, isError);
  }

  /** Current page URL */
  get url(): string {
    return this.page.url();
  }

  /** Page title */
  async title(): Promise<string> {
    return this.page.title();
  }
}