import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, LayoutGrid, List, X } from 'lucide-react';
import { CATEGORIES, JEWELRY_CATALOG } from '../data/catalog';
import type { JewelryItem } from '../types';
import { ProductCard } from './ProductCard';
import { findEdit } from '../data/edits';
import { useDialog } from '../hooks/useDialog';

interface Props {
  wishlist: string[];
  initialCategory: string;
  initialSearch: string;
  initialEdit: string;
  onSelectItem: (item: JewelryItem) => void;
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (item: JewelryItem) => void;
}
const values = (list: (string | undefined)[]) => [...new Set(list.filter((v): v is string => !!v))].sort();
const collections = values(JEWELRY_CATALOG.map(p => p.collection));
const subcategories = values(JEWELRY_CATALOG.map(p => p.subcategory));
const materials = values(JEWELRY_CATALOG.map(p => p.purity));
const stones = ['No stones', 'Ruby / red', 'Emerald / green', 'Pearl', 'Clear / diamond', 'Multicolor', 'Other'];
function stoneGroup(text: string) {
  const s = text.toLowerCase();
  if (/no stones|plain/.test(s)) return 'No stones';
  if (/ruby|red|kemp/.test(s)) return 'Ruby / red';
  if (/emerald|green/.test(s)) return 'Emerald / green';
  if (/pearl/.test(s)) return 'Pearl';
  if (/clear|diamond|polki/.test(s)) return 'Clear / diamond';
  if (/nine|navaratna|multi/.test(s)) return 'Multicolor';
  return 'Other';
}
export function CollectionView({ wishlist, initialCategory, initialSearch, initialEdit, onSelectItem, onToggleWishlist, onQuickAdd }: Props) {
  const [category, setCategory] = useState(initialCategory || 'All');
  const [query, setQuery] = useState(initialSearch);
  const [sub, setSub] = useState('All');
  const [material, setMaterial] = useState('All');
  const [stone, setStone] = useState('All');
  const [collection, setCollection] = useState('All');
  const [occasion, setOccasion] = useState('All');
  const [edit, setEdit] = useState('All');
  const [story, setStory] = useState(initialEdit);
  const [availability, setAvailability] = useState('All');
  const [price, setPrice] = useState('All');
  const [sort, setSort] = useState('Featured');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterDialog = useDialog<HTMLElement>(filtersOpen, () => setFiltersOpen(false));
  useEffect(() => {
    const media = window.matchMedia('(min-width: 701px)');
    const closeOnDesktop = () => { if (media.matches) setFiltersOpen(false); };
    media.addEventListener('change', closeOnDesktop);
    return () => media.removeEventListener('change', closeOnDesktop);
  }, []);
  const [limit, setLimit] = useState(24);
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    const storyEdit = findEdit(story);
    const list = JEWELRY_CATALOG.filter(p =>
      (!storyEdit || storyEdit.matches(p)) &&
      (category === 'All' || p.category === category) &&
      (sub === 'All' || p.subcategory === sub) &&
      (material === 'All' || p.purity === material) &&
      (stone === 'All' || stoneGroup(p.stones) === stone) &&
      (collection === 'All' || p.collection === collection) &&
      (occasion === 'All' || p.tags?.includes(occasion)) &&
      (edit === 'All' || (edit === 'Featured' ? p.featured : p.tags?.includes(edit))) &&
      (availability === 'All' || p.availability === availability) &&
      (price === 'All' || (price === 'Under ₹50,000' ? p.priceInr < 50000 : price === '₹50,000–₹2,00,000' ? p.priceInr >= 50000 && p.priceInr <= 200000 : p.priceInr > 200000)) &&
      (!q || [p.name, p.sku, p.category, p.subcategory, p.craft, p.stones, p.purity, p.collection, ...(p.tags ?? [])].join(' ').toLowerCase().includes(q))
    );
    if (sort === 'Price: low to high') list.sort((a,b) => a.priceInr - b.priceInr);
    if (sort === 'Price: high to low') list.sort((a,b) => b.priceInr - a.priceInr);
    if (sort === 'Weight: high to low') list.sort((a,b) => b.weightGrams - a.weightGrams);
    if (sort === 'Design studies') list.sort((a,b) => Number(b.id.startsWith('study-')) - Number(a.id.startsWith('study-')));
    return list;
  }, [category, query, sub, material, stone, collection, occasion, edit, story, availability, price, sort]);
  const reset = () => {
    setCategory('All'); setQuery(''); setSub('All'); setMaterial('All'); setStone('All');
    setCollection('All'); setOccasion('All'); setEdit('All'); setStory(''); setAvailability('All'); setPrice('All'); setLimit(24);
  };
  const select = (label: string, value: string, options: readonly string[], setter: (v: string) => void) =>
    <label className="filter-field"><span>{label}</span><select aria-label={label} value={value} onChange={e => { setter(e.target.value); setLimit(24); }}>
      {['All', ...options.filter(o => o !== 'All')].map(o => <option key={o}>{o}</option>)}
    </select></label>;
  return <section className="collection-page">
    <div className="collection-title"><div className="eyebrow"><span className="eyebrow-rule"/>The jewellery archive</div>
      <h1>{findEdit(story)?.title ?? 'Collections'}</h1><p>Explore heritage forms and contemporary design studies. All prices and availability are for demonstration.</p>
      {story && <button className="text-link mt-3" onClick={() => setStory('')}>Show all collections ×</button>}
    </div>
    <div className="collection-toolbar">
      <div className="collection-search"><Search size={18}/><input aria-label="Search collection" type="search" placeholder="Search motifs, materials, or SKU" value={query} onChange={e => { setQuery(e.target.value); setLimit(24); }}/></div>
      <button className="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={17}/> Filters</button>
      <div className="layout-switch">
        <button aria-label="Grid view" aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}><LayoutGrid size={17}/></button>
        <button aria-label="List view" aria-pressed={layout === 'list'} onClick={() => setLayout('list')}><List size={17}/></button>
      </div>
      <select aria-label="Sort collection" value={sort} onChange={e => setSort(e.target.value)}>
        {['Featured', 'Price: low to high', 'Price: high to low', 'Weight: high to low', 'Design studies'].map(s => <option key={s}>{s}</option>)}
      </select>
    </div>
    <div className="collection-body">
      {filtersOpen && <div className="filter-scrim" aria-hidden="true" onClick={() => setFiltersOpen(false)}/>}
      <aside ref={filterDialog} role={filtersOpen ? 'dialog' : undefined} aria-modal={filtersOpen || undefined}
        aria-label="Collection filters" className={`filter-sidebar ${filtersOpen ? 'filters-open' : ''}`}>
        <div className="filter-heading"><h2>Refine by</h2><button onClick={reset}>Clear all</button><button className="filter-close" aria-label="Close filters" onClick={() => setFiltersOpen(false)}><X size={18}/></button></div>
        {select('Category', category, CATEGORIES, setCategory)}
        {select('Subcategory', sub, subcategories, setSub)}
        {select('Price', price, ['Under ₹50,000', '₹50,000–₹2,00,000', 'Above ₹2,00,000'], setPrice)}
        {select('Material / purity', material, materials, setMaterial)}
        {select('Stone palette', stone, stones, setStone)}
        {select('Collection', collection, collections, setCollection)}
        {select('Occasion', occasion, ['Everyday', 'Ceremony', 'Bridal'], setOccasion)}
        {select('Edit', edit, ['Featured', 'New arrival', 'Best seller'], setEdit)}
        {select('Availability (demo)', availability, ['In Stock', 'Made to Order', 'Single Heirloom Piece'], setAvailability)}
        <button className="apply-filters" onClick={() => setFiltersOpen(false)}>Show {filtered.length} pieces</button>
      </aside>
      <div className="collection-results">
        <p className="result-count">Showing {Math.min(limit, filtered.length)} of {filtered.length} pieces</p>
        {filtered.length ? <div className={layout === 'grid' ? 'product-grid collection-grid' : 'product-list'}>
          {filtered.slice(0, limit).map(item => <ProductCard key={item.id} item={item} isWishlisted={wishlist.includes(item.id)} onSelect={onSelectItem} onToggleWishlist={onToggleWishlist} onQuickAdd={onQuickAdd}/>)}
        </div> : <div className="empty-results"><h2>No matching pieces</h2><p>Try a different search or clear the filters.</p><button className="gold-button" onClick={reset}>Clear filters</button></div>}
        {filtered.length > limit && <button className="load-more" onClick={() => setLimit(n => n + 24)}>Load more pieces</button>}
      </div>
    </div>
  </section>;
}
