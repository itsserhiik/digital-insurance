import { expect, test } from '@playwright/test';

const route = '/fr/en/partners';

test.describe('Partners', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Become a partner: brokers and platforms | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Grow your business with Lovys.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major partners block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      "Why Europe's largest companies partner with Lovys",
      'How does it work?',
      'What we guarantee you',
      "Let's talk partnership: let's build something solid together.",
      'Discover our products',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveText([
      'HOME',
      'Mobility',
      'HEALTH',
      'Everyday life',
      'pet',
      'Savings',
    ]);
  });
});
