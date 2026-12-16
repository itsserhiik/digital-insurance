import { expect, test } from '@playwright/test';

const route = '/fr/en/insurance/bike';

test.describe('Bike', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Bike insurance: theft, damage and liability | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toHaveText(
      /Bike insurance that protects every ride\. 100% online\./,
    );
  });

  test('shows every major bike insurance block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'How does it work?',
      'Why insure your bike with Lovys & Ulygo',
      'All bikes are covered',
      'Essential cover included in your bike insurance',
      'Optional cover',
      'Discover our top-up bike insurance',
      'Still have questions?',
      'Useful links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

});
