import { expect, type Page } from '@playwright/test';

async function assertEnglishNavigation(page: Page, route: string, quoteHref?: string) {
  await page.goto(route);

  await expect(
    page.getByRole('link', { name: 'Personal', exact: true }),
  ).toHaveAttribute('href', route);
  await expect(
    page.getByRole('link', { name: 'Pro', exact: true }),
  ).toHaveAttribute('href', '/fr/en/pro');
  await expect(
    page
      .locator(`a[href="${route}"]`)
      .filter({ hasText: /^English$/ })
      .first(),
  ).toHaveAttribute('href', route);
  if (quoteHref) {
    await expect(
      page.getByRole('link', { name: 'Get a quote', exact: true }).first(),
    ).toHaveAttribute('href', quoteHref);
  }
}

export { assertEnglishNavigation };
