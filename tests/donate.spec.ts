import { expect, test } from '@playwright/test';

test('donate guide: fund, frequency, custom amount and KindPath hand-off by keyboard', async ({ page }) => {
  await page.goto('/donate');
  const general = page.getByRole('button', { name: /General Fund/ });
  await general.focus();
  await page.keyboard.press('Enter');
  await expect(general).toHaveAttribute('aria-pressed', 'true');

  const monthly = page.getByRole('button', { name: 'Monthly' });
  await monthly.focus();
  await page.keyboard.press('Space');
  await expect(monthly).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('output')).toHaveText('51.00 every month');

  await page.getByRole('button', { name: 'Custom' }).click();
  const field = page.getByLabel('Your donation');
  await field.fill('2a51');
  await expect(field).toHaveValue('251');

  const give = page.getByRole('link', { name: 'Continue to secure giving' });
  await expect(give).toHaveAttribute('href', 'https://www.kind-path.org/give/mississauga-s-ram-mandir');
});
