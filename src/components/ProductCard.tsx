import { Heart, ArrowUpRight } from 'lucide-react';
import type { JewelryItem } from '../types';
import { formatInr } from '../data/catalog';
import { JewelryVisual } from './JewelryVisual';

interface ProductCardProps {
  item: JewelryItem;
  isWishlisted: boolean;
  onSelect: (item: JewelryItem) => void;
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (item: JewelryItem) => void;
}
export function ProductCard({ item, isWishlisted, onSelect, onToggleWishlist, onQuickAdd }: ProductCardProps) {
  return <article className="product-card">
    <div className="product-photo">
      <button className="product-image-button" onClick={() => onSelect(item)} aria-label={`View ${item.name}`}><JewelryVisual item={item}/></button>
      {item.imageUrl && <span className="photo-label">{item.imageKind === 'render' ? '3D concept' : 'Studio study'}</span>}
      <button className={`heart-button ${isWishlisted ? 'saved' : ''}`} aria-label={`${isWishlisted ? 'Remove from' : 'Save to'} wishlist: ${item.name}`} aria-pressed={isWishlisted} onClick={() => onToggleWishlist(item.id)}>
        <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'}/>
      </button>
    </div>
    <div className="product-info">
      <div className="product-kicker">{item.collection ?? item.category}</div>
      <button className="product-name" onClick={() => onSelect(item)}>{item.name}</button>
      <div className="product-bottom"><span>{formatInr(item.priceInr)}</span>
        <button onClick={() => onQuickAdd(item)} aria-label={`Add ${item.name} to bag`}>Add to bag <ArrowUpRight size={14}/></button>
      </div>
    </div>
  </article>;
}
