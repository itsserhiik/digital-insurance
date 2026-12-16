import { expect, test } from '@playwright/test';
import { assertEnglishNavigation } from './company.spec';

const route = '/fr/en/insurance/pets';

test.describe('Pets', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Dog and cat insurance, no excess | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: "Finally, pet insurance that's the cat's whiskers! Flexible plans with no excess.",
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major pet insurance block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'Essential plan',
      'Balance plan',
      'Perfect plan',
      'Why choose Lovys for your pet?',
      'Your pet insurance essentials at a glance',
      'Comprehensive health cover for your dog or cat',
      "Boost your pet's protection",
      "Choose the plan that suits your pet's life",
      'Talk to a vet in minutes',
      'Understand your pet insurance in 5 minutes',
      'A contract for every companion',
      'Need more clarity?',
      'Quick links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

  test('shows every pet FAQ question', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('.faq-question .card-title')).toHaveText([
      'Which pets can I insure with Lovys?',
      'I have several pets to insure. How does it work?',
      'What are the waiting periods?',
      'How long does reimbursement take?',
      'If there is an accident, do you reimburse all medical costs?',
    ]);
  });

  test('uses the English navigation', async ({ page }) => {
    await assertEnglishNavigation(page, route);
  });

  test('links to the pet quote page', async ({ page }) => {
    await page.goto(route);

    const quoteLink = page
      .locator('a[href="https://go.lovys.com/en/pet/start"]')
      .filter({ hasText: /^Get my quote$/ })
      .first();
    await expect(quoteLink).toBeVisible();
    await expect(quoteLink).toHaveAttribute(
      'href',
      'https://go.lovys.com/en/pet/start',
    );
  });
});
