import { expect, test } from '@playwright/test';

function profileLink(page, name, href) {
  return page
    .locator(`a[href="${href}"]`)
    .filter({ hasText: new RegExp(`^${name}$`) })
    .first();
}

test.describe('Navigation Owner', () => {
  test('links to every home profile page', async ({ page }) => {
    await page.goto('/fr/en/insurance/home/owner');

    const profiles = [
      { name: 'Homeowner', href: '/fr/en/insurance/home/owner' },
      { name: 'Tenant', href: '/fr/en/insurance/home/tenant' },
      {
        name: 'Landlord',
        href: '/fr/en/insurance/home/owner/landlord',
      },
    ];

    for (const { name, href } of profiles) {
      await expect(profileLink(page, name, href)).toHaveAttribute(
        'href',
        href,
      );
    }
  });

  test('links to the quote and related offers', async ({ page }) => {
    await page.goto('/fr/en/insurance/home/owner');

    await expect(
      page.getByRole('link', { name: 'Get my quote', exact: true }).first(),
    ).toHaveAttribute(
      'href',
      'https://go.lovys.com/en/quote/habitation/start',
    );

    const offerHeading = page.getByRole('heading', {
      name: 'Discover all our home insurance offers',
      exact: true,
    });
    const offers = offerHeading.locator(
      'xpath=ancestor::section[1]//a[contains(@class, "secondary-button")]',
    );
    await expect(offers).toHaveCount(2);
    await expect(offers.nth(0)).toHaveAttribute(
      'href',
      '/fr/en/insurance/home/owner/landlord',
    );
    await expect(offers.nth(1)).toHaveAttribute(
      'href',
      '/fr/en/insurance/mortgage',
    );
  });
});
