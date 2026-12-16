import { expect, test } from '@playwright/test';

test.describe('Insurance', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto('/fr/en/insurance/home');

    await expect(page).toHaveTitle(
      'Home insurance 100% online from €3.99/month | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Protect your home in just a few minutes.',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major home insurance block', async ({ page }) => {
    await page.goto('/fr/en/insurance/home');

    await expect(page.locator('h2')).toHaveText([
      'Homeowner insurance',
      'Tenant insurance',
      'Landlord insurance',
      'Why choose Lovys home insurance?',
      'Understanding our home insurance',
      'The best cover, hand-picked for your affordable online home insurance',
      'The options that make all the difference',
      'All of this comes FREE with Lovys',
      'Choose the best home insurance for your profile.',
      'The mini-guide to finally understanding your home insurance policy',
      'Need more clarity?',
      'Useful links',
      'Need help?',
    ]);
  });

  test('shows every home insurance FAQ question', async ({ page }) => {
    await page.goto('/fr/en/insurance/home');

    await expect(page.locator('.faq-question .card-title')).toHaveText([
      'How do I work out the number of rooms and the floor area of my home?',
      'Which payment methods are accepted?',
      'How do I add a payment method?',
      'I can’t find my postal address when signing up. What should I do?',
      '24/7 assistance option: how does it work?',
    ]);
  });

  test('shows the first FAQ answer info', async ({ page }) => {
    await page.goto('/fr/en/insurance/home');

    const answer = page
      .locator('.faq-question')
      .first()
      .locator('xpath=following-sibling::*[1]');
    await expect(answer).toContainText(
      'When you take out your policy, it is essential to declare the correct number of rooms',
    );
  });
});
