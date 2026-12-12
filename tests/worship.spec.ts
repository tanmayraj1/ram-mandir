import { expect, test } from '@playwright/test';

test('timings: today is highlighted in America/Toronto', async ({ page }) => {
  // 2026-12-14 01:00 UTC is still Sunday 13 December in Toronto.
  await page.clock.setFixedTime(new Date('2026-12-14T01:00:00Z'));
  await page.goto('/worship/timings');
  const today = page.locator('li[aria-current="date"]');
  await expect(today).toHaveCount(1);
  await expect(today.getByRole('heading')).toHaveText('Sunday');
  await expect(today).toContainText('Today');
});

test('timings: map loads only on request', async ({ page }) => {
  await page.goto('/worship/timings');
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.getByRole('button', { name: 'Show the map' }).click();
  await expect(page.locator('iframe[title^="Map of"]')).toBeAttached();
});

test('live: lite embed, today streams, offering link and prayer request', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-14T15:00:00Z')); // Monday 10:00 AM Toronto
  await page.goto('/live');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(page.getByText('8:00 AM · Ended')).toBeVisible();
  await expect(page.getByText('12:00 PM · Upcoming')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Make an offering' })).toHaveAttribute('href', /kind-path\.org/);
  await page.getByRole('button', { name: /Play the/ }).click();
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/sNwPTtB9eU4"]')).toBeAttached();

  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Write the names and occasion for the sankalp.')).toBeVisible();
  await page.getByLabel('Name and occasion').fill('Sharma family, Diwali');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Request sent')).toBeVisible();
});
