import { expect, test, type Page } from '@playwright/test';

// Automated browsers keep the SVGs unless they opt in, so the rest of the suite never waits on WebGL.
async function optIn(page: Page) {
  await page.addInitScript(() => localStorage.setItem('rm-3d', 'on'));
}

async function hasWebGL(page: Page) {
  return page.evaluate(() => {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
  });
}

test('3D chakras replace the SVGs after load, decoratively', async ({ page }) => {
  await optIn(page);
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text());
  });
  await page.goto('/nope');
  test.skip(!(await hasWebGL(page)), 'No WebGL in this browser');
  const upgraded = page.locator('[data-3d="on"]');
  await expect(upgraded.first()).toBeAttached({ timeout: 20_000 });
  const canvas = page.locator('#main canvas').first();
  await expect(canvas).toBeAttached();
  // Inside an aria-hidden wrapper and not focusable or clickable.
  expect(await canvas.evaluate((c) => Boolean(c.closest('[aria-hidden="true"]')))).toBe(true);
  expect(await canvas.evaluate((c) => getComputedStyle(c).pointerEvents)).toBe('none');
  expect(errors).toEqual([]);
});

test('reduced motion keeps the SVG symbols and never creates a canvas', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await optIn(page);
  await page.goto('/nope');
  await page.waitForTimeout(3000);
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.locator('[data-3d="on"]')).toHaveCount(0);
  await ctx.close();
});

test('the WebGL code is not in any script the page HTML loads', async ({ request }) => {
  for (const route of ['/', '/about', '/campaigns/mandir-expansion-project']) {
    const html = await (await request.get(route)).text();
    const srcs = [...html.matchAll(/<script[^>]+src="([^"]+\.js)"/g)].map((m) => m[1]!);
    expect(srcs.length).toBeGreaterThan(0);
    for (const src of srcs) expect(await (await request.get(src)).text()).not.toContain('WebGLRenderer');
  }
});
