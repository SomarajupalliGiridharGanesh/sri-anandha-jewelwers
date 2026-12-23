export function imageStem(item) {
  if (!item.id.startsWith('study-')) return item.id;
  const name = item.name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${name}-${item.sku.toLowerCase()}`;
}
