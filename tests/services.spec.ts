import { expect, test } from '@playwright/test';

test('about: journey and leadership render, video opens the live modal', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { name: 'Our journey' })).toBeVisible();
  await expect(page.getByText('Pt. Roopnauth Sharma')).toBeVisible();
  await page.getByRole('button', { name: 'Watch the mandir live stream' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('services: #sponsor preselects the sponsor option; request validates and confirms', async ({ page }) => {
  await page.goto('/services#sponsor');
  const service = page.getByLabel('Service');
  await expect(service).toHaveValue('Sponsor an Aarti or Preeti Bhoj');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Choose a preferred date.')).toBeVisible();
  await service.selectOption('Havan');
  await page.getByLabel('Preferred date').fill('2027-01-20');
  await page.getByLabel('Name', { exact: true }).fill('Meera Singh');
  await page.getByLabel('Email', { exact: true }).fill('meera@example.com');
  await page.getByLabel('Phone').fill('9055550100');
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Request received')).toBeVisible();
});

test('facilities: amenities, five ashes sites and the #ashes anchor', async ({ page }) => {
  await page.goto('/facilities#ashes');
  await expect(page.getByRole('list', { name: 'Amenities' }).getByRole('listitem')).toHaveCount(6);
  await expect(page.locator('#ashes ol > li h3')).toHaveCount(6);
  await expect(page.getByRole('heading', { name: 'Approved sites for the disposition of ashes' })).toBeInViewport();
});
