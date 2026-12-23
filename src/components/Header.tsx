import { useEffect, useRef, useState } from 'react';
import { Menu, X, ShoppingBag, Heart, UserRound, ArrowUpRight, Search, ChevronDown } from 'lucide-react';
import type { PageView } from '../types';
import { JEWELLERY_EDITS } from '../data/edits';

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true">
    <svg viewBox="0 0 44 48" fill="none">
      <path d="M22 2 41 24 22 46 3 24Z M22 8 35 24 22 40 9 24Z" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M14 29 22 15 30 29M17 25h10M22 11v3M22 34v4" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  </span>;
}

interface HeaderProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  cartCount: number;
  onOpenBag: () => void;
  onSearch: () => void;
  onCraft: () => void;
  onOpenEdit: (slug: string) => void;
}

export function Header({ activePage, onNavigate, cartCount, onOpenBag, onSearch, onCraft, onOpenEdit }: HeaderProps) {
  const [menu, setMenu] = useState(false);
  const [edits, setEdits] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!edits) return;
    const outside = (e: PointerEvent) => { if (!dropdown.current?.contains(e.target as Node)) setEdits(false); };
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') setEdits(false); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [edits]);
  const go = (page: PageView) => { setMenu(false); onNavigate(page); };
  const open = (slug: string) => { setEdits(false); setMenu(false); onOpenEdit(slug); };
  return <>
    <div className={`announcement ${activePage === 'home' ? 'announcement-home' : ''}`}>
      <span>South Indian jewellery · Heritage atelier</span>
      <button onClick={() => go('quiz')}>Explore the heritage quiz <ArrowUpRight size={13}/></button>
    </div>
    <header className={`site-header ${activePage === 'home' ? 'home-header' : ''}`}>
      <div className="header-inner">
        <button className="brand" onClick={() => go('home')} aria-label="Sri Anandha Jewelers home">
          <BrandMark/><span className="brand-type">Sri Anandha<span>JEWELERS</span></span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="nav-dropdown" ref={dropdown}>
            <button className={activePage === 'collection' || activePage === 'edit' ? 'current' : ''} onClick={() => { setEdits(false); go('collection'); }}>Collections</button>
            <button className="dropdown-toggle" aria-label="Show collection editions" aria-expanded={edits} onClick={() => setEdits(!edits)}><ChevronDown size={14}/></button>
            {edits && <div className="edition-menu">
              <div className="eyebrow">Collection atlas</div>
              {JEWELLERY_EDITS.map((entry, i) => <button key={entry.slug} onClick={() => open(entry.slug)}><span>{String(i + 1).padStart(2, '0')}</span>{entry.shortTitle}<ArrowUpRight size={13}/></button>)}
            </div>}
          </div>
          <button onClick={() => { setMenu(false); onCraft(); }}>Our Craft</button>
          <button className={activePage === 'quiz' ? 'current' : ''} onClick={() => go('quiz')}>Heritage Quiz</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search collection" onClick={onSearch}><Search size={20}/></button>
          <button className="icon-button desktop-action" aria-label="Wishlist" onClick={() => go('wishlist')}><Heart size={20}/></button>
          <button className="icon-button desktop-action" aria-label="Account" onClick={() => go('dashboard')}><UserRound size={20}/></button>
          <button className="bag-action" aria-label={`Shopping bag, ${cartCount} items`} onClick={onOpenBag}>
            <ShoppingBag size={20}/><span>{cartCount}</span>
          </button>
          <button className="icon-button mobile-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>
            {menu ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </div>
      {menu && <nav className="mobile-nav" aria-label="Mobile navigation">
        <button onClick={() => go('home')}>Home</button>
        <button onClick={() => go('collection')}>Collections</button>
        <details className="mobile-editions"><summary>Collection stories</summary>
          {JEWELLERY_EDITS.map(entry => <button key={entry.slug} onClick={() => open(entry.slug)}>{entry.shortTitle}</button>)}
        </details>
        <button onClick={() => { setMenu(false); onCraft(); }}>Our Craft</button>
        <button onClick={() => go('quiz')}>Heritage Quiz</button>
        <button onClick={() => go('wishlist')}>Wishlist</button>
        <button onClick={() => go('dashboard')}>Account</button>
      </nav>}
    </header>
  </>;
}
