import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test('lists every Discover our products link', async ({ page }) => {
    await page.goto('/fr/en');

    const products = page.locator('.our-products-section');
    await expect(
      products.getByRole('heading', {
        name: 'Discover our products',
        level: 2,
      }),
    ).toBeVisible();
    await expect(products.locator('.product-link')).toHaveText([
      'Home insurance',
      'Homeowner insurance',
      'Tenant insurance',
      'Landlord insurance',
      'Mortgage insurance',
      'Rent guarantee',
      'Car insurance',
      'Bike insurance',
      'New mobility',
      'Top-up health insurance',
      'Norton Cybersecurity',
      'Smartphone insurance',
      'Dog & cat insurance',
      'Life insurance & PER',
    ]);
  });

  test('links to the home insurance page', async ({ page }) => {
    await page.goto('/fr/en');

    await expect(
      page.getByRole('link', { name: 'Home', exact: true }),
    ).toHaveAttribute('href', '/fr/en/insurance/home');

    await page.goto('/fr/en/insurance/home');
    await expect(
      page.getByRole('heading', {
        name: 'Protect your home in just a few minutes.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('links to the car insurance page', async ({ page }) => {
    await page.goto('/fr/en');

    await expect(
      page.getByRole('link', { name: 'Car', exact: true }),
    ).toHaveAttribute('href', '/fr/en/insurance/auto');

    await page.goto('/fr/en/insurance/auto');
    await expect(
      page.getByRole('heading', {
        name: 'Car insurance that adapts to the way you drive.',
        level: 1,
      }),
    ).toBeVisible();
  });
});
