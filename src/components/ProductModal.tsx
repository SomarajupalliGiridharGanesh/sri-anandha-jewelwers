import { useState, useEffect, lazy, Suspense } from 'react';
import { Box, Check, Heart, Minus, Plus, X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { JewelryItem } from '../types';
import { formatInr, JEWELRY_CATALOG } from '../data/catalog';
import { JewelryVisual } from './JewelryVisual';
import { useDialog } from '../hooks/useDialog';
import { LotusSeal } from './EditorialArt';
import { ImageLightbox } from './ImageLightbox';

const StudioViewer = lazy(() => import('./StudioViewer'));

interface ProductModalProps {
  item: JewelryItem | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (productId: string, variant: string, quantity: number) => void;
  onSelectItem: (item: JewelryItem) => void;
}

export function ProductModal({
  item,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onSelectItem
}: ProductModalProps) {
  const [variant, setVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [studioOpen, setStudioOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const dialog = useDialog<HTMLDivElement>(Boolean(item), onClose);

  useEffect(() => {
    if (item) {
      setVariant(item.lengthOptions[0] ?? 'Standard');
      setQuantity(1);
      setAddedFeedback(false);
      setImageIndex(0);
      setStudioOpen(false);
      setZoomed(false);
      setLightbox(false);
    }
  }, [item]);

  if (!item) return null;
  const images = item.images?.length ? item.images : item.imageUrl ? [item.imageUrl] : [];
  const related = JEWELRY_CATALOG.filter(p => p.category === item.category && p.id !== item.id && p.imageUrl).slice(0, 3);

  const handleAdd = () => {
    onAddToCart(item.id, variant, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (<>
    <div
      ref={dialog}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="fixed inset-0 bg-charcoal/55 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="dialog-panel relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-ivory shadow-2xl">
        <button
          type="button"
          aria-label="Close product details"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-ivory/90 text-charcoal transition-colors hover:bg-ivory hover:text-maroon"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 md:items-stretch">
          <div className="modal-visual bg-linen md:col-span-6">
            <div className={`modal-gallery aspect-[4/4.2] overflow-hidden ${zoomed ? 'gallery-zoomed' : ''}`}>
              <div className="gallery-image" key={imageIndex}><JewelryVisual item={{ ...item, imageUrl: images[imageIndex], images: undefined, imageSrcSet: imageIndex === 0 ? item.imageSrcSet : undefined }}/></div>
              {images.length > 0 && <button className="gallery-zoom" aria-label={zoomed ? 'Zoom out of image' : 'Zoom in to image'} onClick={() => setZoomed(!zoomed)}>
                {zoomed ? <ZoomOut size={18}/> : <ZoomIn size={18}/>}</button>}
              {images.length > 0 && <button className="gallery-fullscreen" aria-label="Open fullscreen gallery" onClick={() => setLightbox(true)}><Maximize2 size={17}/></button>}
            </div>
            {images.length > 1 && <div className="gallery-thumbnails flex gap-2 p-3">{images.map((url, i) =>
              <button key={url} aria-label={`View image ${i + 1}`} aria-pressed={i === imageIndex} onClick={() => { setImageIndex(i); setZoomed(false); }} className="h-16 w-16 border border-hairline">
                <img src={url} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover"/>
              </button>)}</div>}
            {item.modelUrl && <button className="viewer-trigger m-4" onClick={() => setStudioOpen(true)}><Box size={16}/> View in 3D</button>}
            <div className="gallery-caption"><LotusSeal className="gallery-seal"/>
              <div><span>Studio study · {item.sku}</span><p>{item.craft}</p></div>
            </div>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <p className="text-xs text-stone-muted">
                <span>{item.category}</span>
                <span aria-hidden="true"> · </span>
                <span className="font-mono">{item.sku}</span>
                <span aria-hidden="true"> · </span>
                <span>{item.availability}</span>
              </p>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-3xl font-semibold leading-tight text-charcoal"
              >
                {item.name}
              </h2>

              <p className="mt-3 font-mono text-2xl font-medium text-maroon tabular-nums">
                {formatInr(item.priceInr)}
              </p>
              {item.demonstration && <p className="mt-2 text-xs text-stone-muted">Demonstration design · Price and availability are illustrative.</p>}
              <p className="mt-1 text-xs text-stone-muted tabular-nums">
                {item.purity} · Approx. gross weight {item.weightGrams.toFixed(1)} g · Excl. 3% GST
              </p>

              <p className="mt-5 text-sm leading-relaxed text-espresso">
                {item.description}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-stone-muted">
                <strong className="font-semibold text-charcoal">Heritage note:</strong>{' '}
                {item.symbolism}
              </p>

              <dl className="mt-5 space-y-2 border-t border-hairline pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-muted">Atelier</dt>
                  <dd className="text-right font-medium text-charcoal">{item.origin}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-muted">Craft</dt>
                  <dd className="text-right font-medium text-charcoal">{item.craft}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-stone-muted">Gemstones</dt>
                  <dd className="text-right font-medium text-charcoal">{item.stones}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-xs font-medium text-charcoal">Select Length / Size</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.lengthOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setVariant(opt)}
                      className={`cursor-pointer border px-3 py-2 text-xs font-medium transition-colors ${
                        variant === opt
                          ? 'border-maroon bg-maroon text-ivory'
                          : 'border-hairline bg-ivory text-charcoal hover:border-charcoal'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-hairline pt-5">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 items-center border border-hairline bg-ivory">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-full w-10 cursor-pointer items-center justify-center text-charcoal hover:bg-linen"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[2.25rem] text-center font-mono text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    className="inline-flex h-full w-10 cursor-pointer items-center justify-center text-charcoal hover:bg-linen"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 bg-maroon px-6 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-maroon-dark"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Added to Bag
                    </>
                  ) : (
                    'Add to Bag'
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => onToggleWishlist(item.id)}
                className={`inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 border text-xs font-medium tracking-wide transition-colors ${
                  isWishlisted
                    ? 'border-maroon bg-linen text-maroon'
                    : 'border-hairline bg-transparent text-charcoal hover:border-charcoal'
                }`}
              >
                <Heart
                  className="h-4 w-4"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
              </button>
            </div>
          </div>
        </div>
        {related.length > 0 && <div className="border-t border-hairline p-5">
          <h3 className="font-display text-2xl">Related pieces</h3>
          <div className="mt-3 flex gap-3">{related.map(p => <button key={p.id} onClick={() => onSelectItem(p)} className="flex flex-1 items-center gap-2 text-left text-xs text-stone-muted">
            <img src={p.imageUrl} alt="" className="h-12 w-12 object-cover"/>{p.name}
          </button>)}</div>
        </div>}
      </div>
    </div>
    {lightbox && <ImageLightbox images={images} name={item.name} initial={imageIndex} onClose={() => setLightbox(false)}/>}
    {studioOpen && item.modelUrl && <Suspense fallback={<div className="viewer-loading">Loading 3D studio…</div>}>
      <StudioViewer modelUrl={item.modelUrl} onClose={() => setStudioOpen(false)}/>
    </Suspense>}
  </>);
}
