import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Play } from 'lucide-react';
import { HERO_IMAGE, HERO_IMAGE_SRCSET, JEWELRY_CATALOG } from '../data/catalog';
import type { JewelryItem, PageView } from '../types';
import { ProductCard } from './ProductCard';
import { CollectionAtlas } from './CollectionAtlas';
import { LotusSeal } from './EditorialArt';

const StudioViewer = lazy(() => import('./StudioViewer'));
interface HomeViewProps {
  wishlist: string[];
  onNavigate: (page: PageView) => void;
  onSelectItem: (item: JewelryItem) => void;
  onToggleWishlist: (id: string) => void;
  onQuickAdd: (item: JewelryItem) => void;
  onOpenEdit: (slug: string) => void;
}

const photographed = JEWELRY_CATALOG.filter(p => p.imageUrl);
const slides = [
  { eyebrow: 'The bridal collection', title: 'The heirloom edit', accent: 'for your forever.', image: HERO_IMAGE, description: 'Discover the artistry of South Indian jewellery, from sculpted temple gold to the finest bridal details.' },
  { eyebrow: 'The temple collection', title: 'A language of gold', accent: 'through generations.', image: photographed.find(p => p.category === 'Chokers')?.imageUrl, description: 'Explore sculptural collars and intricate motifs inspired by the South Indian temple tradition.' },
  { eyebrow: 'The festive collection', title: 'A little ceremony', accent: 'every day.', image: photographed.find(p => p.category === 'Earrings')?.imageUrl, description: 'Celebrate the movement and detail of traditional jhumkas and statement earrings.' }
];

export function HomeView({ wishlist, onNavigate, onSelectItem, onToggleWishlist, onQuickAdd, onOpenEdit }: HomeViewProps) {
  const [slide, setSlide] = useState(0);
  const [viewer, setViewer] = useState(false);
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (hero.current) {
          const shift = Math.min(24, Math.max(0, window.scrollY * 0.045));
          hero.current.style.setProperty('--hero-shift', `${shift}px`);
        }
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sections = document.querySelectorAll<HTMLElement>('.home-reveal');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08 });
    sections.forEach(section => {
      if (section.getBoundingClientRect().top > window.innerHeight) {
        section.classList.add('reveal-pending');
        observer.observe(section);
      }
    });
    return () => { observer.disconnect(); sections.forEach(s => s.classList.remove('reveal-pending')); };
  }, []);
  const current = slides[slide];
  return <>
    <section className="hero" ref={hero} aria-label="Featured collections">
      <div className="hero-photo" key={current.image}>
        <img src={current.image} srcSet={slide === 0 ? HERO_IMAGE_SRCSET : undefined} sizes="(max-width: 700px) 110vw, 100vw" alt="" fetchPriority={slide === 0 ? 'high' : 'auto'} decoding="async"/>
      </div>
      <div className="hero-shade"/>
      <div className="hero-light" aria-hidden="true"/>
      <div className="hero-imprint" aria-hidden="true"><LotusSeal/><span>THE HERITAGE GALLERY</span></div>
      <div className="hero-content" key={current.title}>
        <div className="eyebrow light"><span className="eyebrow-rule"/>{current.eyebrow}</div>
        <h1>{current.title}<em>{current.accent}</em></h1>
        <p>{current.description}</p>
        <button className="gold-button" onClick={() => onNavigate('collection')}>Explore collection <ArrowRight size={17}/></button>
      </div>
      <div className="hero-controls">
        <span className="slide-number">0{slide + 1} <span>/</span> 0{slides.length}</span>
        <div className="slide-track">{slides.map((_, i) => <button key={i} aria-label={`Show slide ${i + 1}`} aria-current={i === slide ? 'true' : undefined} className={i === slide ? 'selected' : ''} onClick={() => setSlide(i)}/>)}</div>
        <button aria-label="Previous collection" onClick={() => setSlide((slide + slides.length - 1) % slides.length)}><ArrowLeft size={17}/></button>
        <button aria-label="Next collection" onClick={() => setSlide((slide + 1) % slides.length)}><ArrowRight size={17}/></button>
      </div>
      <button className="hero-scroll" onClick={() => document.getElementById('collection-atlas')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
        <span>Discover the atlas</span><span className="scroll-line"/>
      </button>
    </section>
    <CollectionAtlas onOpenEdit={onOpenEdit}/>
    <section className="featured-section home-reveal">
      <div className="editorial-section">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-rule"/>The signature selection · Demo edit</div><h2>Best sellers</h2></div>
          <button className="text-link" onClick={() => onNavigate('collection')}>Explore all pieces <ArrowUpRight size={17}/></button>
        </div>
        <div className="featured-composition">{JEWELRY_CATALOG.filter(p => p.featured).slice(0, 4).map((item, i) =>
          <div key={item.id} className={i === 0 ? 'feature-lead' : 'feature-support'}><ProductCard item={item} isWishlisted={wishlist.includes(item.id)} onSelect={onSelectItem} onToggleWishlist={onToggleWishlist} onQuickAdd={onQuickAdd}/></div>
        )}</div>
      </div>
    </section>
    <section className="editorial-section arrivals-section home-reveal">
      <div className="section-heading">
        <div><div className="eyebrow"><span className="eyebrow-rule"/>Recent additions · Demo edit</div><h2>New arrivals</h2></div>
        <button className="text-link" onClick={() => onNavigate('collection')}>Browse the archive <ArrowUpRight size={17}/></button>
      </div>
      <div className="product-grid">{JEWELRY_CATALOG.filter(p => p.tags?.includes('New arrival')).map(item =>
        <ProductCard key={item.id} item={item} isWishlisted={wishlist.includes(item.id)} onSelect={onSelectItem} onToggleWishlist={onToggleWishlist} onQuickAdd={onQuickAdd}/>
      )}</div>
    </section>
    <section id="our-craft" className="craft-section home-reveal">
      <div className="craft-image"><img src={photographed.find(p => p.category === 'Harams')?.imageUrl} alt="Detail of a heritage coin necklace" loading="lazy"/></div>
      <div className="craft-copy">
        <div className="eyebrow light"><span className="eyebrow-rule"/>The craft</div>
        <h2>Stories held in every detail.</h2>
        <p>From the rhythm of coin links to the curves of a lotus, South Indian jewellery carries a rich visual language. Explore the motifs that inspire this edit.</p>
        <button className="text-link light-link" onClick={() => onNavigate('quiz')}>Discover the heritage quiz <ArrowRight size={16}/></button>
      </div>
    </section>
    <StudioShowcase onOpen={() => setViewer(true)} paused={viewer}/>
    {viewer && <Suspense fallback={<div className="viewer-loading" role="status">Loading 3D studio… <button onClick={() => setViewer(false)}>Cancel</button></div>}>
      <StudioViewer onClose={() => setViewer(false)}/>
    </Suspense>}
  </>;
}

function StudioShowcase({ onOpen, paused }: { onOpen: () => void; paused: boolean }) {
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stage.current) return;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: '200px' });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  return <section className="studio-showcase">
    <div className="showcase-copy"><div className="eyebrow light"><span className="eyebrow-rule"/>The digital atelier</div>
      <h2>Form in <em>three dimensions.</em></h2>
      <p>Turn a gold and ruby ring study in the light. Explore its setting and silhouette from every angle.</p>
      <button className="viewer-trigger" onClick={onOpen}><Box size={17}/> Open 3D design studio <Play size={14}/></button>
    </div>
    <div className="showcase-stage" ref={stage}>
      {visible && !paused ? <Suspense fallback={<div className="stage-loading">Preparing the 3D study…</div>}>
        <StudioViewer inline onClose={() => {}}/>
      </Suspense> : <div className="stage-loading"><LotusSeal/> <span>3D ring study</span></div>}
    </div>
  </section>;
}
