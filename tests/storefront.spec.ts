import { test, expect } from '@playwright/test';

test('browse, filter, inspect and manage a bag', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await page.getByRole('button', { name: 'Search collection' }).click();
  await expect(page.getByRole('searchbox', { name: 'Search collection' })).toBeFocused();
  await page.goto('/');
  await page.screenshot({ path: 'test-results/storefront-desktop.png' });
  await expect(page.getByRole('heading', { name: /The heirloom edit/ })).toBeVisible();
  await page.getByRole('button', { name: 'Next collection' }).click();
  await expect(page.getByRole('heading', { name: /A language of gold/ })).toBeVisible();
  await page.getByRole('button', { name: 'Explore collection', exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search collection' }).fill('Lakshmi Kasu Mala Haram');
  await expect(page.getByText('Showing 1 of 1 pieces')).toBeVisible();
  await page.getByRole('button', { name: 'Lakshmi Kasu Mala Haram', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Lakshmi Kasu Mala Haram' })).toBeVisible();
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('button', { name: 'Add to Bag', exact: true }).click();
  await page.getByRole('button', { name: 'Close product details' }).click();
  await page.getByRole('button', { name: 'Shopping bag, 2 items' }).click();
  await expect(page.getByRole('dialog', { name: 'Shopping Bag' })).toBeVisible();
  await page.getByRole('button', { name: 'Decrease quantity' }).click();
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
  await expect(page.getByText(/Customer Account|Checkout|Sign in/i).first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('account, wishlist and persistence', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Account', exact: true }).click();
  await page.getByLabel('Full Name').fill('Demo Customer');
  await page.getByLabel('Email Address', { exact: true }).fill('demo@example.test');
  await page.getByLabel('Password', { exact: true }).fill('demo123456');
  await page.getByRole('button', { name: 'Create Account', exact: true }).click();
  await expect(page.getByText(/Demo Customer/).first()).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Collections' }).click();
  await page.getByRole('button', { name: /Save to wishlist:/ }).first().click();
  await page.getByRole('banner').getByRole('button', { name: 'Wishlist', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your Wishlist' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Your Wishlist' })).toBeVisible();
  await page.getByRole('button', { name: 'Move to Bag' }).click();
  await expect(page.getByRole('dialog', { name: 'Shopping Bag' })).toBeVisible();
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
  await page.getByLabel('Full Name').fill('Demo Customer');
  await page.getByLabel('Mobile Number').fill('9876543210');
  await page.getByLabel('Postal Code').fill('600004');
  await page.getByLabel('Street Address').fill('Sample Street');
  await page.getByLabel('City').fill('Chennai');
  await page.getByRole('button', { name: /Save demo reservation/ }).click();
  await expect(page.getByRole('heading', { name: /Reservation saved/ })).toBeVisible();
  await page.getByRole('button', { name: 'View Order on Dashboard' }).click();
  await page.getByRole('button', { name: 'Sign Out' }).click();
  await page.getByRole('tab', { name: 'Sign In' }).click();
  await page.getByLabel('Email Address', { exact: true }).fill('demo@example.test');
  await page.getByLabel('Password', { exact: true }).fill('demo123456');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(page.getByText(/Demo Customer/).first()).toBeVisible();
});

test('heritage quiz and interactive studio', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Heritage Quiz' }).click();
  const answers = [0, 1, 2, 0, 1];
  for (let i = 0; i < answers.length; i++) {
    await page.locator('ol > li').nth(i).getByRole('button').nth(answers[i]).click();
  }
  await page.getByRole('button', { name: 'Submit Quiz' }).click();
  await expect(page.getByText(/5\s*\/\s*5|5 out of 5|100%/).first()).toBeVisible();
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('button', { name: 'Our Craft' }).click();
  await page.getByRole('button', { name: /Open 3D design studio/ }).click();
  await expect(page.getByRole('dialog', { name: '3D jewellery studio' })).toBeVisible();
  await expect(page.locator('.studio-canvas canvas')).toBeVisible();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await page.getByRole('button', { name: 'Reset camera' }).click();
  await page.getByRole('button', { name: 'Close 3D studio' }).click();
  await expect(page.getByRole('dialog', { name: '3D jewellery studio' })).toHaveCount(0);
});

test('filters, empty results, and mobile navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('button', { name: 'Collections' }).click();
  await page.getByRole('button', { name: 'Filters' }).click();
  await page.getByLabel('Category', { exact: true }).selectOption('Rings');
  await page.getByRole('button', { name: /Show \d+ pieces/ }).click();
  await expect(page.getByText(/Showing \d+ of \d+ pieces/)).toBeVisible();
  await page.getByRole('searchbox', { name: 'Search collection' }).fill('no-matching-piece-xyz');
  await expect(page.getByText('No matching pieces')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByText(/Showing 24 of/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('responsive layouts and catalogue photography', async ({ page }) => {
  await page.goto('/#collection');
  await expect(page.getByText(/Showing 24 of 385 pieces/)).toBeVisible();
  const photos = page.locator('.product-photo img');
  expect(await photos.count()).toBe(24);
  for (let i = 0; i < 12; i++) {
    const photo = photos.nth(i);
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  for (const width of [320, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

test('original product renders open in a switchable fullscreen gallery', async ({ page }) => {
  await page.goto('/#collection');
  await page.getByRole('searchbox', { name: 'Search collection' }).fill('Ashtalakshmi Temple Haram');
  await page.getByRole('button', { name: 'View Ashtalakshmi Temple Haram' }).click();
  await expect(page.getByRole('dialog', { name: 'Ashtalakshmi Temple Haram' })).toBeVisible();
  await page.getByRole('button', { name: 'View image 2' }).click();
  await page.getByRole('button', { name: 'Open fullscreen gallery' }).click();
  const gallery = page.getByRole('dialog', { name: /Ashtalakshmi Temple Haram image gallery/ });
  await expect(gallery).toBeVisible();
  await gallery.getByRole('button', { name: 'Next image' }).click();
  await gallery.getByRole('button', { name: 'Zoom in' }).click();
  await page.keyboard.press('Escape');
  await expect(gallery).toHaveCount(0);
  await expect(page.getByRole('dialog', { name: 'Ashtalakshmi Temple Haram' })).toBeVisible();
});

