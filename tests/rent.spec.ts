import { expect, test } from '@playwright/test';
import { assertEnglishNavigation } from './company.spec';

const route = '/fr/en/insurance/rent-guarantee';
const quoteHref =
  'https://moncompte.service.mila.care/onboarding/gli/owner?dst=365189';

test.describe('Rent', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Rent guarantee insurance for landlords | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Secure your rental income with complete peace of mind, in partnership with Mila.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major rent guarantee block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'Why do landlords choose our rent guarantee insurance?',
      'Understand rent guarantee insurance in just a few minutes',
      'What your rent guarantee insurance really covers',
      'All of this is included in our rent guarantee insurance',
      "Need a clearer picture? It's all here.",
      'Useful links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

  test('uses the English navigation', async ({ page }) => {
    await assertEnglishNavigation(page, route, quoteHref);
  });

  test('shows the rent guarantee quote link', async ({ page }) => {
    await page.goto(route);

    const quoteLink = page.getByRole('link', {
      name: 'Get a quote',
      exact: true,
    });
    await expect(quoteLink).toBeVisible();
    await expect(quoteLink).toHaveAttribute('href', quoteHref);
    await expect(quoteLink).toHaveAttribute(
      'href',
      /[?&]dst=365189(?:&|$)/,
    );
  });
});
