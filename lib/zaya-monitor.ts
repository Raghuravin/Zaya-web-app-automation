import { chromium, Browser, Page } from 'playwright';
import { sendTeamsNotification } from './teams-notifier';

interface MonitorResult {
  success: boolean;
  timestamp: string;
  errors: string[];
  details: Record<string, any>;
}

class ZayaMonitor {
  private email: string;
  private password: string;
  private loginUrl: string = 'https://zaya.vultus.com/login';
  private baseUrl: string = 'https://zaya.vultus.com';

  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }

  async run(): Promise<MonitorResult> {
    const result: MonitorResult = {
      success: false,
      timestamp: new Date().toISOString(),
      errors: [],
      details: {},
    };

    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
      console.log('[Zaya Monitor] Starting Playwright automation...');
      
      // Launch browser
      browser = await chromium.launch({
        headless: true,
      });

      page = await browser.newPage();
      
      // Set viewport and timeout
      await page.setViewportSize({ width: 1280, height: 720 });
      page.setDefaultTimeout(30000);
      page.setDefaultNavigationTimeout(30000);

      console.log('[Zaya Monitor] Navigating to login page...');
      
      // Navigate to login page
      await page.goto(this.loginUrl, { waitUntil: 'networkidle' });
      result.details.loginPageLoaded = true;

      // Check for login form errors
      const loginErrorElement = await page.$('[role="alert"]');
      if (loginErrorElement) {
        const errorText = await loginErrorElement.textContent();
        result.errors.push(`Login page error: ${errorText}`);
      }

      console.log('[Zaya Monitor] Entering credentials...');
      
      // Fill in email
      await page.fill('input[type="email"]', this.email);
      await page.fill('input[type="password"]', this.password);

      console.log('[Zaya Monitor] Submitting login form...');
      
      // Click submit button
      const submitButton = await page.$('button[type="submit"]');
      if (!submitButton) {
        throw new Error('Submit button not found on login page');
      }
      
      await submitButton.click();

      // Wait for navigation after login
      try {
        await page.waitForURL(`${this.baseUrl}/**`, { timeout: 15000 });
        console.log('[Zaya Monitor] Successfully logged in');
        result.details.loggedIn = true;
      } catch (error) {
        result.errors.push('Login timeout - redirect did not occur');
        throw new Error('Login failed - page did not redirect after submission');
      }

      // Check for login errors after redirect
      const authError = await page.$('[data-testid="auth-error"]');
      if (authError) {
        const errorText = await authError.textContent();
        result.errors.push(`Authentication error: ${errorText}`);
        throw new Error(`Auth error detected: ${errorText}`);
      }

      console.log('[Zaya Monitor] Waiting for dashboard to load...');
      
      // Wait for dashboard to be visible
      await page.waitForSelector('body', { state: 'visible', timeout: 15000 });
      
      // Wait for content to load
      await page.waitForLoadState('networkidle');
      result.details.dashboardLoaded = true;
      console.log('[Zaya Monitor] Dashboard loaded successfully');

      // Check for any visible error messages on the dashboard
      const errorMessages = await page.$$('.error, [role="alert"], .alert-danger');
      if (errorMessages.length > 0) {
        for (const errorMsg of errorMessages) {
          const text = await errorMsg.textContent();
          if (text && text.trim()) {
            result.errors.push(`Dashboard error: ${text.trim()}`);
          }
        }
      }

      result.success = result.errors.length === 0;
      console.log('[Zaya Monitor] Automation completed', { success: result.success, errors: result.errors });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      result.errors.push(errorMessage);
      result.success = false;
      console.error('[Zaya Monitor] Automation failed:', errorMessage);
    } finally {
      if (page) {
        await page.close();
      }
      if (browser) {
        await browser.close();
      }
    }

    return result;
  }
}

export async function runZayaMonitor(): Promise<MonitorResult> {
  const email = process.env.ZAYA_EMAIL;
  const password = process.env.ZAYA_PASSWORD;

  if (!email || !password) {
    const result: MonitorResult = {
      success: false,
      timestamp: new Date().toISOString(),
      errors: ['Missing ZAYA_EMAIL or ZAYA_PASSWORD environment variables'],
      details: {},
    };

    await sendTeamsNotification({
      title: 'Zaya Monitoring — check failed (configuration)',
      description: 'Missing ZAYA_EMAIL or ZAYA_PASSWORD; monitor did not run.',
      status: 'error',
      timestamp: result.timestamp,
      details: { outcome: 'FAILED', reason: 'missing-env-vars' },
    });

    return result;
  }

  const monitor = new ZayaMonitor(email, password);
  const result = await monitor.run();

  // One Teams card per check — always notify, success or failure
  const status = result.success ? 'success' : 'error';
  await sendTeamsNotification({
    title: result.success
      ? 'Zaya Monitoring — check passed'
      : 'Zaya Monitoring — check failed',
    description: result.success
      ? 'Login and dashboard loaded successfully.'
      : `Monitoring finished with ${result.errors.length} error(s).`,
    status,
    timestamp: result.timestamp,
    details: {
      outcome: result.success ? 'PASSED' : 'FAILED',
      ...result.details,
      ...(result.errors.length > 0 ? { errors: result.errors.join(' | ') } : {}),
    },
  });

  return result;
}
