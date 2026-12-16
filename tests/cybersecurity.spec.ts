import { expect, test } from '@playwright/test';

const route = '/fr/en/insurance/cybersecurity';

test.describe('Cybersecurity', () => {
  test('shows the English page identity', async ({ page }) => {
    await page.goto(route);

    await expect(page).toHaveTitle(
      'Norton 360 cybersecurity: antivirus and VPN | Lovys',
    );
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(
      page.getByRole('heading', {
        name: 'Stronger online protection: antivirus, VPN and AI scam detection',
        level: 1,
      }),
    ).toBeVisible();
  });

  test('shows every major cybersecurity block', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('h2')).toHaveText([
      'Standard Plan',
      'Deluxe Plan',
      'Why activate Norton with Lovys',
      'Choose the protection that fits your needs',
      'Complete protection, whatever you do online.',
      'A VPN included in your plan',
      'Scam protection. Always included.',
      'Norton has protected the devices of millions of people worldwide for over 30 years. Lovys gives you simple access to it, with a single point of contact for your policy.',
      'Norton support on your side',
      'They use Norton every day.',
      'Your Norton questions',
      'Quick links',
      'Need help?',
    ]);
    await expect(page.locator('h3:not(.footer)')).toHaveCount(0);
  });

  test('shows every Norton plan link', async ({ page }) => {
    await page.goto(route);

    const planLinks = page.locator(
      'a[href="https://go.lovys.com/en/cybersecurity/quote"]',
    );
    await expect(planLinks).toHaveCount(7);
    for (let index = 0; index < 7; index += 1) {
      await expect(planLinks.nth(index)).toHaveText('Activate Norton');
    }
  });

  test('shows every Norton FAQ question', async ({ page }) => {
    await page.goto(route);

    await expect(page.locator('.faq-question .card-title')).toHaveText([
      'How do I activate Norton?',
      'What does Norton protection include?',
      "Standard or Deluxe: what's the difference?",
      'Which devices does Norton work on?',
      'Will Norton slow down my computer?',
    ]);
  });
});
