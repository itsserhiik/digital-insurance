import { expect, test } from '@playwright/test';

test.describe('Help', () => {
  test('lists every Need help option', async ({ page }) => {
    await page.goto('/fr/en');

    const help = page.locator('#contacts');
    await expect(
      help.getByRole('heading', { name: 'Need help?', level: 2 }),
    ).toBeVisible();
    await expect(help.locator('.support-card .card-title')).toHaveText([
      'Write to us',
      'Talk to an expert',
      'Client space',
    ]);
    await expect(
      help.getByRole('link', { name: 'support@lovys.com', exact: true }),
    ).toHaveAttribute('href', 'mailto:support@lovys.com');
    await expect(
      help.getByRole('link', { name: 'Talk to an expert', exact: true }),
    ).toHaveAttribute('href', '#');
    await expect(
      help.getByRole('link', { name: 'Log in', exact: true }),
    ).toHaveAttribute('href', 'https://go.lovys.com/en/auth/dashboard');
  });

});
