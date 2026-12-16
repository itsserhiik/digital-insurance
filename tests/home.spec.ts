import { expect, test } from '@playwright/test';

test.describe('Home', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto('/fr/en');

    await expect(page).toHaveTitle(
      'Lovys — 100% online insurance, simple and fairly priced',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', { name: 'Home insurance', level: 1 }),
    ).toBeVisible();
  });

  test('shows every major page block', async ({ page }) => {
    await page.goto('/fr/en');

    await expect(page.locator('h2')).toHaveText([
      'Car insurance',
      'Health insurance',
      'Dog & cat insurance',
      'Life is simpler when your insurance and your everyday life finally speak the same language.',
      'Because your trust has to be earned, we rely on the strongest insurance partners on the market.',
      /50,000.*Rated 4 out of 5 stars/,
      'Lovys in the press',
      'Why Lovys insurance and not another?',
      'Discover our products',
      'Need a clearer picture?',
      'Need help?',
    ]);
  });
});
