import { expect, test } from '@playwright/test';

test.describe('Business', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto('/fr/en/pro');

    await expect(page).toHaveTitle('Business insurance with Quartz | Lovys');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Insure your business, simply.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major pro page block', async ({ page }) => {
    await page.goto('/fr/en/pro');

    await expect(page.locator('h2')).toHaveText([
      'Professional liability (RC Pro)',
      'Business multi-risk insurance (MRP)',
      'Business legal protection',
      'Cyber insurance',
      "Directors' liability (D&O)",
      'Group health insurance',
      'Group income protection',
      'Why choose Quartz?',
      'Cover for every risk your business faces',
      'How does it work?',
      'Lovys partners with Quartz, a broker specialising in business insurance, to protect your business.',
      'Need a clearer picture?',
    ]);
  });

  test('shows every pro FAQ question', async ({ page }) => {
    await page.goto('/fr/en/pro');

    await expect(page.locator('.faq-question .card-title')).toHaveText([
      'Is professional liability insurance mandatory?',
      'What happens after I send my request?',
      'How much does it cost?',
      'What information should I have ready?',
      'Can I also cover my employees?',
    ]);
  });

  test('shows every Send my request link', async ({ page }) => {
    await page.goto('/fr/en/pro');

    const requestLinks = page.getByRole('link', {
      name: 'Send my request',
      exact: true,
    });
    await expect(requestLinks).toHaveCount(8);
    for (let index = 0; index < 8; index += 1) {
      await expect(requestLinks.nth(index)).toHaveAttribute('href', '#hero');
    }
  });
});
