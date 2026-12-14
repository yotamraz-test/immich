import { Route } from '#lib/route.ts';
import { expect, test } from '#test/medium/fixtures.ts';

const unauthorized = { status: 401, json: { message: 'Incorrect email or password', statusCode: 401 } };

test.describe('login page', () => {
  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
  });

  test.afterEach(async ({ page }) => {
    await page.unrouteAll();
  });

  test('renders the logo, heading and password form', async ({ page }) => {
    await page.goto(Route.login());

    await expect(page.getByRole('heading', { level: 1, name: 'login' })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Immich logo' }).first()).toBeVisible();
    await expect(page.locator('input#email')).toHaveAttribute('type', 'email');
    await expect(page.locator('input#email')).toHaveAttribute('autocomplete', 'email');
    await expect(page.locator('input#email')).toHaveAttribute('required', '');
    await expect(page.locator('input#password')).toHaveAttribute('type', 'password');
    await expect(page.locator('input#password')).toHaveAttribute('required', '');
    await expect(page.getByRole('button', { name: 'to_login' })).toBeEnabled();
    await expect(page.getByRole('button', { name: 'to_login' })).toHaveAttribute('type', 'submit');
  });

  test('card is centered and capped at max-w-xl on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(Route.login());
    const box = await page
      .locator('form')
      .locator('xpath=ancestor::div[contains(@class,"max-w-xl") or contains(@class,"rounded")][1]')
      .boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(580);
    expect(box!.width).toBeGreaterThan(400);
    const center = box!.x + box!.width / 2;
    expect(Math.abs(center - 640)).toBeLessThan(10);
  });

  test('submits email and password to the login endpoint', async ({ page, api, logger }) => {
    api.on({ login: () => unauthorized });
    await page.goto(Route.login());

    await page.locator('input#email').fill('user@immich.app');
    await page.locator('input#password').fill('secret-pass');
    await page.getByRole('button', { name: 'to_login' }).click();

    await expect(page.getByText('Incorrect email or password')).toBeVisible();
    expect(api.login).toHaveBeenCalledWith({ body: { email: 'user@immich.app', password: 'secret-pass' } });
    expect(logger.error).toHaveBeenCalledWith(/401/);
  });

  test('shows the server error alert and keeps entered values on failed login', async ({ page, api, logger }) => {
    api.on({ login: () => unauthorized });
    await page.goto(Route.login());

    await page.locator('input#email').fill('user@immich.app');
    await page.locator('input#password').fill('wrong');
    await page.getByRole('button', { name: 'to_login' }).click();

    await expect(page.getByText('Incorrect email or password')).toBeVisible();
    await expect(page.locator('input#email')).toHaveValue('user@immich.app');
    await expect(page.locator('input#password')).toHaveValue('wrong');
    await expect(page.getByRole('button', { name: 'to_login' })).toBeEnabled();
    await expect(page).toHaveURL(new RegExp(`${Route.login()}$`));
    expect(api.login).toHaveBeenCalledWith({ body: { email: 'user@immich.app', password: 'wrong' } });
    expect(logger.error).toHaveBeenCalledWith(/401/);
  });

  test('error alert can be dismissed', async ({ page, api, logger }) => {
    api.on({ login: () => unauthorized });
    await page.goto(Route.login());
    await page.locator('input#email').fill('a@b.co');
    await page.locator('input#password').fill('x');
    await page.getByRole('button', { name: 'to_login' }).click();
    const text = page.getByText('Incorrect email or password');
    await expect(text).toBeVisible();

    await page.locator('form > :first-child').getByRole('button').click();

    await expect(text).toBeHidden();
    expect(api.login).toHaveBeenCalled();
    expect(logger.error).toHaveBeenCalledWith(/401/);
  });

  test('button is disabled while the login request is pending', async ({ page, api, logger }) => {
    let release!: () => void;
    const gate = new Promise<void>((resolve) => (release = resolve));
    api.on({
      login: async () => {
        await gate;
        return unauthorized;
      },
    });
    await page.goto(Route.login());
    await page.locator('input#email').fill('a@b.co');
    await page.locator('input#password').fill('x');
    await page.getByRole('button', { name: 'to_login' }).click();

    await expect(page.getByRole('button', { name: 'to_login' })).toBeDisabled();
    release();
    await expect(page.getByText('Incorrect email or password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'to_login' })).toBeEnabled();
    expect(api.login).toHaveBeenCalled();
    expect(logger.error).toHaveBeenCalledWith(/401/);
  });

  test('password visibility toggle reveals the password', async ({ page }) => {
    await page.goto(Route.login());
    await page.locator('input#password').fill('hunter2');
    await page.locator('input#password').locator('xpath=following::button[1]').click();
    await expect(page.locator('input#password')).toHaveAttribute('type', 'text');
  });

  test('server login page message is shown', async ({ page, data }) => {
    data.publicConfig.server.loginPageMessage = 'Welcome to <b>Test</b> server';
    await page.goto(Route.login());
    await expect(page.getByText('Welcome to')).toBeVisible();
    await expect(page.locator('b', { hasText: 'Test' })).toBeVisible();
  });

  test('oauth only: no form, primary oauth button', async ({ page, data, app }) => {
    data.publicConfig.oauth.enabled = true;
    data.publicConfig.passwordLogin.enabled = false;
    data.publicConfig.passkey.enabled = false;
    await page.goto(Route.login());

    await expect(app.login.oauthButton).toBeVisible();
    await expect(page.locator('input#email')).toHaveCount(0);
    await expect(page.locator('hr')).toHaveCount(0);
  });

  test('password and oauth: divider and oauth button below the form', async ({ page, data, app }) => {
    data.publicConfig.oauth.enabled = true;
    data.publicConfig.passkey.enabled = false;
    await page.goto(Route.login());

    await expect(page.locator('input#email')).toBeVisible();
    await expect(page.locator('hr')).toHaveCount(1);
    await expect(app.login.oauthButton).toBeVisible();
  });

  test('shows passkey button with password login', async ({ page, data, app }) => {
    data.publicConfig.passkey.enabled = true;
    await page.goto(Route.login());

    await expect(app.login.passkeyButton).toBeVisible();
    await expect(page.locator('input#email')).toBeVisible();
  });

  test('all methods disabled shows warning', async ({ page, data }) => {
    data.publicConfig.passwordLogin.enabled = false;
    data.publicConfig.oauth.enabled = false;
    data.publicConfig.passkey.enabled = false;
    await page.goto(Route.login());
    await expect(page.getByText('login_has_been_disabled')).toBeVisible();
    await expect(page.locator('form')).toHaveCount(0);
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`${theme} theme applies the matching class and background`, async ({ page }) => {
      await page.addInitScript(
        (value) =>
          location.protocol.startsWith('http') && localStorage.setItem('immich-ui-theme', JSON.stringify(value)),
        theme,
      );
      await page.goto(Route.login());
      await expect(page.getByRole('heading', { level: 1, name: 'login' })).toBeVisible();

      await expect(page.locator('html')).toHaveClass(new RegExp(String.raw`\b${theme}\b`));
      await expect(page.locator('html')).not.toHaveClass(
        new RegExp(String.raw`\b${theme === 'dark' ? 'light' : 'dark'}\b`),
      );
      const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      if (theme === 'dark') {
        expect(bg).toBe('oklch(0 0 0)');
      } else {
        expect(bg).not.toBe('oklch(0 0 0)');
      }
    });
  }

  test('mobile width: card fills width and nothing overflows horizontally', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto(Route.login());
    await expect(page.getByRole('heading', { level: 1, name: 'login' })).toBeVisible();

    const email = await page.locator('input#email').boundingBox();
    const button = await page.getByRole('button', { name: 'to_login' }).boundingBox();
    expect(email!.width).toBeGreaterThan(250);
    expect(button!.width).toBeGreaterThan(250);
    expect(email!.x + email!.width).toBeLessThanOrEqual(375);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
