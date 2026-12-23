import { useState } from 'react';
import type { JewelryItem } from '../types';

function ProductImage({ url, srcSet, name, kind, className }: {
  url: string; srcSet?: string; name: string; kind?: JewelryItem['imageKind']; className: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="image-unavailable" role="img" aria-label={`Image unavailable for ${name}`}>Image unavailable</div>;
  return <div className={`product-image-wrap ${loaded ? 'image-loaded' : ''}`}>
    <img src={url} srcSet={fallback ? undefined : srcSet}
      sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 25vw"
      alt={`${name} — ${kind === 'render' ? 'original 3D concept render' : 'studio image'}`}
      loading="lazy" decoding="async" onLoad={() => setLoaded(true)}
      onError={() => { if (srcSet && !fallback) setFallback(true); else setFailed(true); }}
      className={`h-full w-full object-cover ${className}`} />
  </div>;
}

export function JewelryVisual({ item, className = '' }: { item: JewelryItem; className?: string }) {
  const url = item.images?.[0] ?? item.imageUrl;
  if (!url) return <div className="image-unavailable" role="img" aria-label={`Image unavailable for ${item.name}`}>Image unavailable</div>;
  return <ProductImage key={url} url={url} srcSet={item.imageSrcSet} name={item.name} kind={item.imageKind} className={className}/>;
}
