import { expect, test } from '@playwright/test';
import { assertEnglishNavigation } from './company.spec';

const route = '/fr/en/insurance/new-mobility';

test.describe('Mobility', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'E-scooter and new mobility insurance | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Discover the best protection for your e-scooter, electric unicycle or hoverboard.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major new mobility block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'Why insure your new mobility vehicle with Lovys & Ulygo',
      'We cover all types of new mobility vehicles',
      'The essential cover in your new mobility insurance',
      'Optional cover',
      "Ride free. We'll take care of the rest.",
      'Still have questions?',
      'Useful links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

  test('uses the English navigation', async ({ page }) => {
    await assertEnglishNavigation(
      page,
      route,
      'https://ulygo.fr/devis/p/edpm/lovys',
    );
  });
});
