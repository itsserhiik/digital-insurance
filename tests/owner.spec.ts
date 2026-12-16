import { expect, test } from '@playwright/test';

test.describe('Owner', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto('/fr/en/insurance/home/owner');

    await expect(page).toHaveTitle('Home insurance for homeowners | Lovys');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Homeowners: which home insurance should you choose?',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major homeowner block', async ({ page }) => {
    await page.goto('/fr/en/insurance/home/owner');

    await expect(page.locator('h2')).toContainText([
      'Our homeowner insurance',
      "Why you'll love Lovys (yes, really)",
      'The essential cover of our homeowner insurance',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveText([
      'Your home is in a co-owned building',
      'You live in a house',
      'Average price of homeowner insurance: how much does it cost?',
      'Does comprehensive co-ownership insurance replace homeowner insurance?',
      'What obligations and risks must homeowner insurance cover?',
      'What are the consequences if you choose not to take out civil liability or property damage cover?',
    ]);
  });
});
