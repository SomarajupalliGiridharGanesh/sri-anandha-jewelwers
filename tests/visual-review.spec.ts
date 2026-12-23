import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

test('review the gallery, collection stories and responsive pages', async ({ page }) => {
  test.setTimeout(120000);
  await mkdir('test-results/visual-review', { recursive: true });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /The heirloom edit/ })).toBeVisible();
  await page.screenshot({ path: 'test-results/visual-review/home-desktop.png', animations: 'disabled' });
  const atlas = page.locator('.atlas-section');
  await atlas.scrollIntoViewIfNeeded();
  await expect(atlas).toHaveCSS('opacity', '1');
  await atlas.screenshot({ path: 'test-results/visual-review/atlas.png', animations: 'disabled' });
  await atlas.getByRole('button', { name: 'Explore Temple jewellery' }).click();
  await expect(page.getByRole('heading', { name: 'Temple jewellery', exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/visual-review/story.png', animations: 'disabled' });
  await page.getByRole('button', { name: 'Browse this edit' }).click();
  await expect(page.getByRole('heading', { name: 'Temple jewellery', exact: true })).toBeVisible();
  await page.screenshot({ path: 'test-results/visual-review/collection.png', animations: 'disabled' });
  await page.locator('.product-card').first().getByRole('button', { name: /^View / }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.screenshot({ path: 'test-results/visual-review/product.png', animations: 'disabled' });
  await page.keyboard.press('Escape');
  for (const route of ['wishlist', 'dashboard', 'quiz', 'checkout', 'blueprint']) {
    await page.goto(`/#${route}`);
    await expect(page.locator('main h1').first()).toBeVisible();
    await page.screenshot({ path: `test-results/visual-review/${route}.png`, animations: 'disabled' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1440);
  }
  await page.goto('/');
  const showcase = page.locator('.studio-showcase');
  await showcase.scrollIntoViewIfNeeded();
  await expect(showcase.locator('canvas')).toBeVisible();
  await showcase.screenshot({ path: 'test-results/visual-review/studio.png', animations: 'disabled' });
  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.locator('footer').screenshot({ path: 'test-results/visual-review/footer.png', animations: 'disabled' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.screenshot({ path: 'test-results/visual-review/home-mobile.png', animations: 'disabled' });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
