import { expect, test } from '@playwright/test';
import { assertEnglishNavigation } from './company.spec';

const route = '/fr/en/insurance/auto';

test.describe('Car', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Car insurance 100% online, no commitment | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Car insurance that adapts to the way you drive.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major auto insurance block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'Third Party Only',
      'Third Party, Fire & Theft',
      'Fully Comprehensive',
      'Why is it easier to drive with our car insurance?',
      'Discover our online car insurance',
      'The essential cover included in your car insurance',
      'Options that make all the difference',
      'Choose car insurance that matches the way you drive',
      'Protection that adapts to your needs',
      'Understand your car insurance in 5 minutes flat',
      'Need more clarity? Start here.',
      'Useful links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

  test('uses the English navigation', async ({ page }) => {
    await assertEnglishNavigation(page, route);
  });

  test('links to the auto quote page', async ({ page }) => {
    await page.goto(route);

    const quoteLink = page.getByRole('link', {
      name: 'Get my quote',
      exact: true,
    });
    await expect(quoteLink.first()).toBeVisible();
    await expect(quoteLink.first()).toHaveAttribute(
      'href',
      'https://go.lovys.com/en/auto/vehicle-details/plate',
    );
  });
});
