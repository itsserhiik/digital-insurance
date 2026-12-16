import { expect, test } from '@playwright/test';

const route = '/fr/en/insurance/home/tenant';

test.describe('Tenant', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Tenant home insurance 100% online | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Everything you need to know about tenant home insurance',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every tenant profile', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h3:not(.footer)').nth(0)).toHaveText(
      'Furnished home insurance',
    );
    await expect(page.locator('h3:not(.footer)').nth(1)).toHaveText(
      'Houses and flats let unfurnished',
    );
    await expect(page.locator('h3:not(.footer)').nth(2)).toHaveText(
      'Holiday lets',
    );
  });

  test('links to the tenant quote page', async ({ page }) => {
    await page.goto(route);

    const quoteLink = page.getByRole('link', {
      name: 'Get a quote',
      exact: true,
    });
    await expect(quoteLink).toBeVisible();
    await expect(quoteLink).toHaveAttribute(
      'href',
      'https://go.lovys.com/en/quote/habitation/start',
    );
  });

  test('links to related home insurance pages', async ({ page }) => {
    await page.goto(route);

    const discoverLinks = page.getByRole('link', {
      name: 'Discover',
      exact: true,
    });
    await expect(discoverLinks.nth(0)).toHaveAttribute(
      'href',
      '/fr/en/insurance/home',
    );
    await expect(discoverLinks.nth(1)).toHaveAttribute(
      'href',
      '/fr/en/insurance/home/owner',
    );
  });
});
