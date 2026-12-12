import { expect, test } from '@playwright/test';

test('programs: actions and the #volunteer section', async ({ page }) => {
  await page.goto('/programs#volunteer');
  await expect(page.getByRole('heading', { name: 'Give your time as seva' })).toBeInViewport();
  await expect(page.getByRole('link', { name: 'Student volunteer form' })).toHaveAttribute('href', /docs\.google\.com\/forms/);
  await expect(page.getByRole('list', { name: 'Volunteer roles' }).getByRole('listitem')).toHaveCount(6);
});

test('gallery: album and tag filters, pagination, lightbox by keyboard', async ({ page }) => {
  await page.goto('/gallery');
  const grid = page.locator('#photos ul > li');
  await expect(grid).toHaveCount(9);
  await page.getByRole('button', { name: 'Page 2' }).click();
  await expect(grid).toHaveCount(7);

  await page.getByRole('group', { name: 'Filter photos' }).getByRole('button', { name: 'Hall' }).click();
  await expect(grid).toHaveCount(6);

  await page.getByRole('button', { name: /Seniors Dinner 2023/ }).click();
  await expect(page.getByRole('heading', { name: 'Seniors Dinner 2023', level: 2 })).toBeVisible();
  await expect(grid).toHaveCount(2);
  await page.getByRole('button', { name: 'Show all photos' }).click();

  const first = page.getByRole('button', { name: /^Open photo:/ }).first();
  await first.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText(/^1 of \d+$/)).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByText(/^2 of \d+$/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});
