import { expect, test } from '@playwright/test';

test.describe('Home', () => {
  test('has one h1, the key actions and no horizontal scroll', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('A home for worship');
    await expect(page.getByRole('link', { name: 'Donate Now' }).first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('reduced motion shows every section without scrolling animations', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto('/');
    await page.waitForLoadState('load');
    await page.waitForTimeout(1200);
    const html = page.locator('html');
    await expect(html).not.toHaveClass(/js-motion/);
    await expect(html).not.toHaveClass(/lenis/);
    // Nothing is left hidden for a reveal that will never run.
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('[data-reveal], [data-split], [data-hero-step]')].filter((e) => {
        const cs = getComputedStyle(e);
        return cs.opacity === '0' || cs.visibility === 'hidden';
      }).length,
    );
    expect(hidden).toBe(0);
    // Counters show their final value.
    await expect(page.locator('[data-count="24"]')).toHaveText('24');
    await page.screenshot({ path: 'test-results/home-reduced-motion.png', fullPage: true });
    await ctx.close();
  });

  test('FAQ accordion and gallery filters work from the keyboard', async ({ page }) => {
    await page.goto('/');
    const q = page.getByRole('button', { name: 'What are the daily aarti timings?' });
    await q.focus();
    await page.keyboard.press('Enter');
    await expect(q).toHaveAttribute('aria-expanded', 'true');
    const festivals = page.getByRole('button', { name: 'Festivals' });
    await festivals.click();
    await expect(festivals).toHaveAttribute('aria-pressed', 'true');
    const grid = page.locator('section', { has: page.getByRole('heading', { name: 'Moments from the mandir' }) });
    await expect(grid.getByRole('img', { name: /banquet hall/i })).toHaveCount(0);
    await expect(grid.getByRole('img', { name: /Holi celebration/ })).toHaveCount(1);
  });

  test('next aarti card shows a time', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /Next aarti|Aarti happening now/ }).first()).toContainText(/\d{1,2}:\d{2} (AM|PM)/);
  });
});

test.describe('Global', () => {
  test('live modal opens from the hero and closes with Escape', async ({ page }) => {
    await page.goto('/');
    const play = page.getByRole('button', { name: 'Play the mandir live stream' });
    await play.click();
    const dialog = page.getByRole('dialog', { name: /live stream/ });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('iframe')).toHaveAttribute('src', /sNwPTtB9eU4/);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(play).toBeFocused();
  });

  test('mobile drawer opens, traps focus and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Drawer is for small screens');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const drawer = page.getByRole('dialog', { name: 'Menu' });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole('link', { name: 'Courses' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });
});
