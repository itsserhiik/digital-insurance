import { expect, test } from '@playwright/test';

test('links to the Lovys mobile apps', async ({ page }) => {
  await page.goto('/fr/en');

  const googlePlay = page.getByRole('link', {
    name: 'Google Play',
    exact: true,
  });
  const appStore = page.getByRole('link', {
    name: 'App Store',
    exact: true,
  });

  await googlePlay.scrollIntoViewIfNeeded();
  await expect(googlePlay).toBeVisible();
  await expect(googlePlay).toHaveAttribute(
    'href',
    'https://play.google.com/store/apps/details?id=com.lovys.lovys',
  );
  await expect(googlePlay).toHaveAttribute('target', '_blank');
  await expect(appStore).toBeVisible();
  await expect(appStore).toHaveAttribute(
    'href',
    'https://apps.apple.com/fr/app/lovys-insurance/id1484547609',
  );
  await expect(appStore).toHaveAttribute('target', '_blank');
});
