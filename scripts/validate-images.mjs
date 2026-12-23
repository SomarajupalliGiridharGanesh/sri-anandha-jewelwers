import { createServer } from 'vite';
import { chromium } from '@playwright/test';
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const server = await createServer({ root, server: { host: '127.0.0.1', port: 0 } });
await server.listen();
let browser;
try {
  const { JEWELRY_CATALOG: catalog } = await server.ssrLoadModule('/src/data/catalog.ts');
  const paths = [...new Set(catalog.flatMap(p => [p.imageUrl, ...(p.images ?? []),
    ...(p.imageSrcSet?.split(',').map(entry => entry.trim().split(/\s+/)[0]) ?? [])]).filter(Boolean))];
  const brokenPaths = [], categoryMismatches = [], hashes = new Map();
  for (const url of paths) {
    const file = url.startsWith('/src/') ? path.join(root, url.slice(1)) : path.join(root, 'public', url.slice(1));
    try {
      const data = await readFile(file);
      const hash = createHash('sha256').update(data).digest('hex');
      hashes.set(hash, [...(hashes.get(hash) ?? []), url]);
    } catch { brokenPaths.push(url); }
  }
  for (const p of catalog.filter(p => p.imageKind === 'render')) {
    const folder = p.category.toLowerCase().replaceAll(' ', '-');
    if (!p.imageUrl?.startsWith(`/images/jewellery/${folder}/`)) categoryMismatches.push(p.id);
  }
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/scripts/validate-images.html`);
  const loadFailures = [];
  for (let i = 0; i < paths.length; i += 24) {
    const failures = await page.evaluate(async urls => (await Promise.all(urls.map(async url => {
      try {
        const image = new Image(); image.src = url; await image.decode();
        return image.naturalWidth && image.naturalHeight ? null : url;
      } catch { return url; }
    }))).filter(Boolean), paths.slice(i, i + 24));
    loadFailures.push(...failures);
  }
  async function countFiles(dir) {
    let count = 0;
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) count += await countFiles(file);
      else if (/\.(webp|jpe?g|png)$/i.test(entry.name) && (await stat(file)).size) count++;
    }
    return count;
  }
  const invalid = new Set([...brokenPaths, ...loadFailures]);
  const valid = catalog.filter(p => p.imageUrl && !invalid.has(p.imageUrl));
  const duplicates = [...hashes.values()].filter(group => group.length > 1);
  const report = {
    totalProducts: catalog.length,
    actualImageFiles: await countFiles(path.join(root, 'public/images/jewellery')) +
      await countFiles(path.join(root, 'src/assets/images')),
    distinctMappedImagePaths: paths.length,
    productsWithValidImages: valid.length,
    productsMissingImages: catalog.filter(p => !p.imageUrl || invalid.has(p.imageUrl)).map(p => p.id),
    original3DConceptProducts: catalog.filter(p => p.imageKind === 'render').length,
    existingStudioImageProducts: catalog.filter(p => p.imageKind === 'photograph').length,
    productsWithMultipleViews: catalog.filter(p => (p.images?.length ?? 0) > 1).length,
    brokenImagePaths: brokenPaths, browserDecodeFailures: loadFailures,
    categoryMappingMismatches: categoryMismatches, duplicateFileContents: duplicates,
    notes: [
      'Image files include source and responsive derivatives. Mapped paths count unique URLs used by product galleries.',
      '3D renders are original concept imagery, not photographs of physical stock.',
      'Category folder checks verify mapping structure. Named motifs and existing studio images still require human visual review.',
      'Rights to pre-existing studio images were not independently verified.'
    ]
  };
  await writeFile(path.join(root, 'IMAGE_VALIDATION_REPORT.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ ...report, productsMissingImages: report.productsMissingImages.length,
    brokenImagePaths: brokenPaths.length, browserDecodeFailures: loadFailures.length,
    categoryMappingMismatches: categoryMismatches.length, duplicateFileContents: duplicates.length }, null, 2));
  if (invalid.size || valid.length !== catalog.length || categoryMismatches.length || duplicates.length) process.exitCode = 1;
} finally {
  await browser?.close();
  await server.close();
}
