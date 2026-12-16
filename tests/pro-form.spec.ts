import { expect, test } from '@playwright/test';

test.describe('Pro Form', () => {
  test('shows the embedded request fields', async ({ page }) => {
    await page.goto('/fr/en/pro');

    const form = page.frameLocator('iframe[title="Quartz partner form"]');
    await expect(
      form.getByText('Votre entreprise', { exact: true }),
    ).toBeVisible();
    await expect(
      form.locator('input[name^="downshift-"]'),
    ).toBeVisible();
    await expect(form.locator('input[name="turnover"]')).toBeVisible();
    await expect(form.locator('textarea[name="activity"]')).toBeVisible();
    await expect(
      form.getByRole('button', { name: 'Suivant', exact: true }),
    ).toBeVisible();
  });

  test('accepts request info without sending it', async ({ page }) => {
    await page.goto('/fr/en/pro');

    const form = page.frameLocator('iframe[title="Quartz partner form"]');
    const company = form.locator('input[name^="downshift-"]');
    const turnover = form.locator('input[name="turnover"]');
    const activity = form.locator('textarea[name="activity"]');

    await turnover.waitFor({ state: 'visible', timeout: 15000 });
    await company.fill('Lovys');
    await activity.fill('Insurance services');
    await turnover.fill('100000');

    await expect(company).toHaveValue('Lovys');
    await expect(activity).toHaveValue('Insurance services');
    await expect(turnover).toHaveValue('100 000');
    await expect(page).toHaveURL(/\/fr\/en\/pro$/);
  });
});
