import { createServer } from 'vite';
import { chromium } from '@playwright/test';
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { imageStem } from './image-names.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const numberArg = (key, fallback) => args.includes(key) ? Number(args[args.indexOf(key) + 1]) : fallback;
const start = numberArg('--start', 0);
const limit = numberArg('--limit', Infinity);
const preview = args.includes('--preview');
const allItems = JSON.parse(await readFile(path.join(root, 'scripts/render-catalog.json'), 'utf8'));
const duplicateIds = args.includes('--duplicates') ? new Set(
  JSON.parse(await readFile(path.join(root, 'IMAGE_VALIDATION_REPORT.json'), 'utf8'))
    .duplicateFileContents.flat().map(url => {
      const stem = path.basename(url, '.webp').replace(/-angle$/, '');
      return allItems.find(item => imageStem(item) === stem)?.id;
    }).filter(Boolean)
) : null;
const categories = args.includes('--category') ? args[args.indexOf('--category') + 1].split(',') : null;
const items = allItems.filter(item => !item.hasPhoto && (!duplicateIds || duplicateIds.has(item.id)) &&
  (!categories || categories.includes(item.category))).slice(start, start + limit);
const server = await createServer({ root, server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const port = server.httpServer.address().port;
let browser;
try {
  browser = await chromium.launch({
    channel: 'chrome', headless: true,
    args: ['--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
  });
  const page = await browser.newPage({ viewport: { width: 800, height: 800 } });
  page.on('pageerror', error => console.error(error));
  await page.goto(`http://127.0.0.1:${port}/scripts/render-preview.html`);
  await page.waitForFunction(() => typeof window.renderJewellery === 'function');
  for (const item of items) {
    const folder = preview ? path.join(root, 'test-results/render-preview') :
      path.join(root, 'public/images/jewellery', item.category.toLowerCase().replaceAll(' ', '-'));
    const front = path.join(folder, imageStem(item) + '.webp');
    const angle = path.join(folder, imageStem(item) + '-angle.webp');
    if (!preview && !args.includes('--force') && !duplicateIds && !categories) {
      try { await access(front); await access(angle); continue; } catch { /* render missing pair */ }
    }
    const index = allItems.findIndex(x => x.id === item.id);
    const images = await page.evaluate(({ item, index }) => window.renderJewellery(item, index), { item, index });
    await mkdir(folder, { recursive: true });
    await Promise.all([front, angle].map((file, i) => writeFile(file, Buffer.from(images[i].split(',')[1], 'base64'))));
    console.log('Rendered', item.id);
  }
} finally {
  await browser?.close();
  await server.close();
}
