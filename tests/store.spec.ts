import { expect, test } from '@playwright/test';

test('store: add to cart, change quantity, reserve for pickup', async ({ page }) => {
  await page.goto('/store');
  await page.getByRole('button', { name: 'Add to cart: Brass diya' }).click();
  await page.getByRole('button', { name: 'Add to cart: Kalash' }).click();
  await page.getByRole('button', { name: 'Add to cart: Kalash' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Kalash added to cart.' })).toBeAttached();
  await page.getByRole('button', { name: /^Cart \(3\)/ }).click();
  const cart = page.getByRole('dialog', { name: 'Your cart' });
  await expect(cart).toBeVisible();
  await cart.getByRole('button', { name: 'One fewer Brass diya' }).click();
  await expect(cart.getByText('Brass diya')).toHaveCount(0);
  await cart.getByRole('button', { name: 'Reserve for pickup' }).click();
  await expect(cart.getByText('Enter your name.')).toBeVisible();
  await cart.getByLabel('Name').fill('Asha Persaud');
  await cart.getByLabel('Phone').fill('905-555-0101');
  await cart.getByLabel('Email').fill('asha@example.com');
  await cart.getByRole('button', { name: 'Reserve for pickup' }).click();
  await expect(cart.getByText('Reservation received')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: /^Cart \(0\)/ })).toBeVisible();
});

test('contact: topic prefill, validation and success', async ({ page }) => {
  await page.goto('/contact?topic=hall');
  const form = page.getByRole('form', { name: 'Send us a message' });
  await expect(form.getByLabel('Message')).toHaveValue(/banquet hall/);
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(form.getByText('Enter your first name.')).toBeVisible();
  await form.getByLabel('First name').fill('Ravi');
  await form.getByLabel('Last name').fill('Ramdin');
  await form.getByLabel('Phone number').fill('9055550199');
  await form.getByLabel('Email').fill('ravi@example.com');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText('Message sent')).toBeVisible();
  await expect(page.getByRole('link', { name: 'admin@rammandir.ca' }).first()).toBeVisible();
});

test('unknown pages show the custom 404', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'This page could not be found' })).toBeVisible();
  await expect(page.locator('#main').getByRole('link', { name: 'Aarti timings' })).toHaveAttribute('href', '/worship/timings');
});
