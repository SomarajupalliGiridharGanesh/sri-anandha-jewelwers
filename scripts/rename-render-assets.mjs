// One-time, idempotent migration from early render IDs to descriptive filenames.
import { readFile, rename, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { imageStem } from './image-names.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const items = JSON.parse(await readFile(path.join(root, 'scripts/render-catalog.json'), 'utf8'));
for (const item of items.filter(p => !p.hasPhoto && p.id !== imageStem(p))) {
  const folder = path.join(root, 'public/images/jewellery', item.category.toLowerCase().replaceAll(' ', '-'));
  for (const suffix of ['', '-angle', '-480']) {
    const old = path.join(folder, item.id + suffix + '.webp');
    const dest = path.join(folder, imageStem(item) + suffix + '.webp');
    try { await access(old); } catch { continue; }
    try { await access(dest); throw new Error(`Destination already exists: ${dest}`); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    await rename(old, dest);
  }
}
