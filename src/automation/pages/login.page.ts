import type { Page } from 'playwright';
import { config } from '../../config/config';
import { BasePage } from './base.page';

/**
 * CSS selectors for the BioTime 8.5 login page.
 *
 * BioTime 8.5 is Django-based; the default admin login form uses
 * id_username / id_password.  If your instance differs, override
 * via these constants (or move them to config later).
 */
const SELECTORS = {
  usernameInput: '#id_username',
  passwordInput: '#id_password',
  submitButton: '[type="submit"]',
  /** Any element that confirms a successful login (e.g. nav bar, dashboard heading) */
  postLoginIndicator: '.nav, #main-nav, .dashboard, [data-page="dashboard"], .user-info',
  /** Error message shown when credentials are wrong */
  errorMessage: '.alert-danger, .errorlist, .login-error, #error_explanation',
  /** CSRF token hidden field – Django requires this */
  csrfToken: '[name="csrfmiddlewaretoken"]',
} as const;

export interface LoginResult {
  success: boolean;
  message: string;
  screenshotPath: string | null;
}

export class LoginPage extends BasePage {
  private readonly loginUrl: string;

  constructor(page: Page) {
    super(page);
    this.loginUrl = `${config.biotime.url}${config.biotime.loginPath}`;
  }

  /** Navigate to the login page and take an initial screenshot */
  async open(): Promise<void> {
    await this.goto(this.loginUrl);
    this.log.info(`Login page opened – title: "${await this.title()}"`);
    await this.screenshot('01-login-page-loaded');
  }

  /**
   * Perform the full login flow.
   * Returns a structured result so callers can react without try/catch.
   */
  async login(username: string, password: string): Promise<LoginResult> {
    this.log.info(`Attempting login as "${username}"`);

    // ── 1. Wait for the form to appear ─────────────────────────────────────
    try {
      await this.waitForVisible(SELECTORS.usernameInput);
    } catch {
      const shot = await this.screenshot('02-login-form-not-found', true);
      return {
        success: false,
        message: 'Login form not found – page may have changed or URL is wrong',
        screenshotPath: shot,
      };
    }

    await this.screenshot('02-login-form-ready');

    // ── 2. Fill credentials ────────────────────────────────────────────────
    // Clear first to avoid appending to pre-filled values
    await this.page.fill(SELECTORS.usernameInput, '');
    await this.page.fill(SELECTORS.usernameInput, username);

    await this.page.fill(SELECTORS.passwordInput, '');
    await this.page.fill(SELECTORS.passwordInput, password);

    await this.screenshot('03-credentials-entered');

    // ── 3. Submit ──────────────────────────────────────────────────────────
    this.log.info('Submitting login form…');

    // Wait for navigation after click
    await Promise.all([
      this.page.waitForLoadState('networkidle'),
      this.page.click(SELECTORS.submitButton),
    ]);

    await this.screenshot('04-after-submit');

    // ── 4. Detect outcome ──────────────────────────────────────────────────
    const currentUrl = this.url;
    this.log.info(`Post-submit URL: ${currentUrl}`);

    // Still on the login page → failure
    const isStillOnLogin =
      currentUrl.includes('/accounts/login') ||
      currentUrl.includes('/login');

    if (isStillOnLogin) {
      // Try to read the error message if present
      let errorText = 'Invalid credentials or unexpected login failure';
      try {
        const el = await this.page.$(SELECTORS.errorMessage);
        if (el) {
          errorText = (await el.innerText()).trim();
        }
      } catch {
        // swallow – error element not present
      }

      const shot = await this.screenshot('04-login-failed', true);
      this.log.error(`Login failed: ${errorText}`);
      return { success: false, message: errorText, screenshotPath: shot };
    }

    // ── 5. Confirm we reached a post-login page ────────────────────────────
    const shot = await this.screenshot('05-login-success');
    this.log.info('Login successful ✓');
    return {
      success: true,
      message: `Logged in successfully. Current page: ${currentUrl}`,
      screenshotPath: shot,
    };
  }
}