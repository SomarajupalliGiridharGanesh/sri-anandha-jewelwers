import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { JEWELLERY_EDITS, type JewelleryEdit } from '../data/edits';
import { JEWELRY_CATALOG } from '../data/catalog';
import type { JewelryItem } from '../types';
import { EditArtwork } from './EditorialArt';
import { ProductCard } from './ProductCard';

interface Props {
  edit: JewelleryEdit;
  wishlist: string[];
  onBack: () => void;
  onOpenEdit: (slug: string) => void;
  onBrowse: (slug: string) => void;
  onSelectItem: (item: JewelryItem) => void;
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (item: JewelryItem) => void;
}
export function CollectionStoryView({ edit, wishlist, onBack, onOpenEdit, onBrowse, onSelectItem, onToggleWishlist, onQuickAdd }: Props) {
  const [limit, setLimit] = useState(8);
  const products = useMemo(() => JEWELRY_CATALOG.filter(edit.matches), [edit]);
  const next = JEWELLERY_EDITS[(JEWELLERY_EDITS.indexOf(edit) + 1) % JEWELLERY_EDITS.length];
  const index = JEWELLERY_EDITS.indexOf(edit) + 1;
  return <div className={`story-page story-${edit.slug}`}>
    <div className="story-hero">
      <EditArtwork edit={edit}/>
      <div className="story-copy">
        <button className="story-back" onClick={onBack}><ArrowLeft size={15}/> All collections</button>
        <div className="eyebrow light"><span className="eyebrow-rule"/>Collection {String(index).padStart(2, '0')}</div>
        <h1>{edit.title}</h1><p>{edit.description}</p>
        <button className="gold-button" onClick={() => onBrowse(edit.slug)}>Browse this edit <ArrowRight size={17}/></button>
      </div>
    </div>
    <section className="editorial-section story-products">
      <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-rule"/>Curated selection</div><h2>Pieces in this edit</h2></div>
        <button className="text-link" onClick={() => onBrowse(edit.slug)}>View all {products.length} <ArrowUpRight size={16}/></button></div>
      <div className="product-grid">{products.slice(0, limit).map(item => <ProductCard key={item.id} item={item}
        isWishlisted={wishlist.includes(item.id)} onSelect={onSelectItem} onToggleWishlist={onToggleWishlist} onQuickAdd={onQuickAdd}/>)}</div>
      {products.length > limit && <button className="load-more" onClick={() => setLimit(n => n + 8)}>Show more pieces</button>}
    </section>
    <button className="next-story" onClick={() => onOpenEdit(next.slug)}><span>Next collection</span><strong>{next.title}</strong><ArrowRight size={25}/></button>
  </div>;
}
