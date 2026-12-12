import { expect, test } from '@playwright/test';
import { ROUTES } from './routes';

for (const route of ROUTES) {
  test.describe(`page ${route}`, () => {
    test('one h1, a skip link and no horizontal scroll', async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('reduced motion leaves nothing hidden', async ({ browser }) => {
      const ctx = await browser.newContext({ reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(route);
      // Not 'networkidle': in production the prefetch of a missing route (/login, phase 2) can stay open.
      await page.waitForLoadState('load');
      await page.waitForTimeout(1200);
      await expect(page.locator('html')).not.toHaveClass(/lenis/);
      const hidden = await page.evaluate(
        () =>
          [...document.querySelectorAll('[data-reveal], [data-split], [data-hero-step], [data-slide]')].filter((e) => {
            const cs = getComputedStyle(e);
            return cs.opacity === '0' || cs.visibility === 'hidden';
          }).length,
      );
      expect(hidden).toBe(0);
      await ctx.close();
    });
  });
}
