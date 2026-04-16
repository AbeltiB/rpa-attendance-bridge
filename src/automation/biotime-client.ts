import { launchBrowserSession, closeBrowserSession, BrowserSession } from './browser';
import { LoginPage, LoginResult } from './pages/login.page';
import { config } from '../config/config';
import { createLogger } from '../utils/logger';

const log = createLogger('BioTimeClient');

/**
 * High-level client that owns a browser session and exposes
 * named tasks (login, fetchAttendance, uploadSchedule, …).
 *
 * Usage:
 *   const client = new BioTimeClient();
 *   await client.init();
 *   await client.login();
 *   // … do work …
 *   await client.dispose();
 */
export class BioTimeClient {
  private session: BrowserSession | null = null;

  /** Launch the browser and prepare the session */
  async init(): Promise<void> {
    if (this.session) {
      log.warn('init() called on an already-active session – ignoring');
      return;
    }
    this.session = await launchBrowserSession();
  }

  /** Close the browser – always call this in a finally block */
  async dispose(): Promise<void> {
    if (!this.session) return;
    await closeBrowserSession(this.session);
    this.session = null;
  }

  /** Ensure init() has been called */
  private requireSession(): BrowserSession {
    if (!this.session) {
      throw new Error('BioTimeClient is not initialised. Call init() first.');
    }
    return this.session;
  }

  // ─── Tasks ──────────────────────────────────────────────────────────────

  /**
   * Log in to BioTime using credentials from config/.env.
   * Throws if the session is not initialised.
   */
  async login(): Promise<LoginResult> {
    const { page } = this.requireSession();
    const loginPage = new LoginPage(page);

    await loginPage.open();
    return loginPage.login(config.biotime.username, config.biotime.password);
  }

  // ─── Placeholders for future tasks ──────────────────────────────────────

  /**
   * TODO – Phase 2
   * Navigate to the attendance report, select the date range,
   * export the file, and return the local download path.
   */
  async fetchAttendance(_dateFrom: string, _dateTo: string): Promise<string> {
    this.requireSession();
    throw new Error('fetchAttendance is not yet implemented');
  }

  /**
   * TODO – Phase 3
   * Upload a shift schedule CSV/Excel file to BioTime.
   */
  async uploadSchedule(_filePath: string): Promise<void> {
    this.requireSession();
    throw new Error('uploadSchedule is not yet implemented');
  }
}