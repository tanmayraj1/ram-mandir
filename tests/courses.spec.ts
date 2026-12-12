import { expect, test } from '@playwright/test';

test('courses: filters really filter and announce the count', async ({ page }) => {
  await page.goto('/courses');
  const cards = page.locator('article');
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: 'Music', exact: true }).click();
  await expect(cards).toHaveCount(3);
  await page.getByRole('button', { name: 'Dance' }).click();
  await expect(cards).toHaveCount(1);
  await expect(cards.first()).toContainText('Kathak');
  await page.getByRole('button', { name: 'Online only' }).click();
  await expect(cards).toHaveCount(5);
  await expect(page.getByRole('status').filter({ hasText: 'Showing 5 classes' })).toBeAttached();
  await page.getByRole('button', { name: 'All classes' }).click();
  await expect(cards).toHaveCount(6);
});

test('course details: batches table, validation, success state and Google Form fallback', async ({ page }) => {
  await page.goto('/courses/tabla');
  await expect(page.getByRole('table')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Register with the Google Form' })).toHaveAttribute(
    'href',
    /docs\.google\.com\/forms/,
  );
  await page.getByRole('button', { name: 'Enroll and pay' }).click();
  await expect(page.getByText("Enter the student's name.")).toBeVisible();

  await page.getByRole('button', { name: 'At the mandir' }).click();
  await page.getByLabel('Student name').fill('Asha Patel');
  await page.getByLabel('Student age').fill('9');
  await page.getByLabel('Parent or student email').fill('parent@example.com');
  await page.getByLabel('Phone').fill('905-555-0100');
  await page.getByRole('button', { name: 'Enroll and pay' }).click();
  await expect(page.getByText('Enrollment received')).toBeVisible();
  await expect(page.getByText('See you at the mandir.')).toBeVisible();
});

test('course details: unknown slug is a 404', async ({ page }) => {
  const res = await page.goto('/courses/nope');
  expect(res?.status()).toBe(404);
});
