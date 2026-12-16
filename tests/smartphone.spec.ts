import { expect, test } from '@playwright/test';
import { assertEnglishNavigation } from './company.spec';

const route = '/fr/en/insurance/smartphone';

test.describe('Smartphone', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Smartphone insurance — covered in 5 minutes | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1')).toHaveText(
      /Phone insurance.*that protects your precious\./,
    );
  });

  test('shows every major smartphone block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'Why choose Lovys smartphone insurance',
      'Protect your smartphone in under 5 minutes',
      'Essential cover for your smartphone',
      'Complete your protection',
      'Need more clarity? Start here.',
      'Quick links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

  test('uses the English navigation', async ({ page }) => {
    await assertEnglishNavigation(page, route);
  });

  test('links to the smartphone quote section', async ({ page }) => {
    await page.goto(route);

    const quoteLink = page.getByRole('link', {
      name: 'Get a quote',
      exact: true,
    });
    await expect(quoteLink).toBeVisible();
    await expect(quoteLink).toHaveAttribute('href', '#hero');
  });
});
