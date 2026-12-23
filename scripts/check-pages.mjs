import { preview, loadEnv } from 'vite';
import { chromium } from '@playwright/test';

const base = process.env.VITE_BASE_PATH || loadEnv('production', process.cwd(), 'VITE_').VITE_BASE_PATH || '/';
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const port = server.httpServer.address().port;
  await page.goto(`http://127.0.0.1:${port}${base}#collection`);
  await page.getByRole('searchbox', { name: 'Search collection' }).fill('Ashtalakshmi Temple Haram');
  const image = page.locator('.product-photo img').first();
  await image.scrollIntoViewIfNeeded();
  await image.evaluate(img => img.decode());
  const url = new URL(await image.evaluate(img => img.currentSrc));
  if (!url.pathname.startsWith(`${base}images/jewellery/`)) {
    throw new Error(`Unexpected product image path: ${url.pathname}`);
  }
  console.log(`Production gallery loaded under ${base}`);
} finally {
  await browser?.close();
  await new Promise((resolve, reject) => server.httpServer.close(error => error ? reject(error) : resolve()));
}
