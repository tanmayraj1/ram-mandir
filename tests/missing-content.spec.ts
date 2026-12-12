import { expect, test } from '@playwright/test';

test('missing content page: lists placeholders in development, 404 in production', async ({ page }) => {
  const res = await page.goto('/_missing-content');
  if (res?.status() === 404) {
    await expect(page.getByRole('heading', { name: 'This page could not be found' })).toBeVisible();
    return;
  }
  await expect(page.getByText(/\d+ placeholders in \d+ files/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /content\/site\.ts/ })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'charityNumber', exact: false }).first()).toBeVisible();
});
