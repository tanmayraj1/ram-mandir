import { expect, test } from '@playwright/test';

test('campaigns: four cards, sponsor-a-day goes to the services anchor', async ({ page }) => {
  await page.goto('/campaigns');
  await expect(page.locator('main ul article')).toHaveCount(4);
  await expect(page.getByRole('link', { name: 'Choose a date: Sponsor an Aarti or Preeti Bhoj' })).toHaveAttribute(
    'href',
    '/services#sponsor',
  );
});

test('campaign details: pledge selector and KindPath hand-off by keyboard', async ({ page }) => {
  await page.goto('/campaigns/mandir-expansion-project');
  await expect(page.getByText('A single gift to the Building Fund.')).toBeVisible();
  const two = page.getByRole('button', { name: '24 months' });
  await two.focus();
  await page.keyboard.press('Enter');
  await expect(two).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('pay it over 24 months')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Give to the Building Fund' })).toHaveAttribute(
    'href',
    'https://www.kind-path.org/give/mississauga-s-ram-mandir',
  );
  await expect(page.getByText('Pillar')).toBeVisible();
});

test('sponsor-a-day has no detail page', async ({ page }) => {
  const res = await page.goto('/campaigns/sponsor-an-aarti-or-preeti-bhoj');
  expect(res?.status()).toBe(404);
});
