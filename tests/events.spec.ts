import { expect, test } from '@playwright/test';

test('events: filters, pagination and month view', async ({ page }) => {
  await page.goto('/events');
  const cards = page.locator('ul article');
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: 'Page 2' }).click();
  await expect(cards).toHaveCount(4);
  await page.getByRole('button', { name: 'Festivals' }).click();
  await expect(cards).toHaveCount(2);
  await expect(page.getByRole('navigation', { name: 'Pages' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Seniors' }).click();
  await expect(cards).toHaveCount(1);

  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByRole('button', { name: 'Month' }).click();
  await expect(page.getByText('Dates to be confirmed')).toBeVisible();
  // Every month has at least four Mondays with Shiv Poojan.
  const shiv = page.getByRole('link', { name: 'Shiv Poojan' }).filter({ visible: true });
  expect(await shiv.count()).toBeGreaterThanOrEqual(4);
  const heading = page.getByRole('heading', { level: 2 }).first();
  const before = await heading.textContent();
  await page.getByRole('button', { name: 'Next month' }).click();
  await expect(heading).not.toHaveText(before ?? '');
});

test('event details: ticket stepper, total, validation and confirmation', async ({ page }) => {
  await page.goto('/events/diwali-show');
  await expect(page.getByText('2 × [PRICE]')).toBeVisible();
  await page.getByRole('button', { name: 'More people' }).click();
  await expect(page.getByText('3 × [PRICE]')).toBeVisible();
  await page.getByRole('button', { name: 'Book now' }).click();
  await expect(page.getByText('Enter your name.')).toBeVisible();
  await page.getByLabel('Name', { exact: true }).fill('Ravi Kumar');
  await page.getByLabel('Email', { exact: true }).fill('ravi@example.com');
  await page.getByLabel('Phone').fill('905 555 0100');
  await page.getByRole('button', { name: 'Book now' }).click();
  await expect(page.getByText('Your 3 tickets have been emailed.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign up to volunteer' })).toHaveAttribute('href', '/programs#volunteer');
});

test('weekly event: .ics download with a weekly rule', async ({ page, request }) => {
  await page.goto('/events/shiv-poojan');
  await expect(page.getByRole('link', { name: 'Add to calendar' })).toHaveAttribute('href', '/events/shiv-poojan/ics');
  const res = await request.get('/events/shiv-poojan/ics');
  expect(res.headers()['content-type']).toContain('text/calendar');
  const body = await res.text();
  expect(body).toContain('RRULE:FREQ=WEEKLY;BYDAY=MO');
  expect(body).toContain('DTSTART;TZID=America/Toronto:');
  expect((await request.get('/events/diwali-show/ics')).status()).toBe(404);
});
