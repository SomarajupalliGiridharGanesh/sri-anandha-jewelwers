import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { BrandMark } from './Header';
import { LotusSeal } from './EditorialArt';
import { brandConfig } from '../data/brandConfig';
import { useDialog } from '../hooks/useDialog';
import type { PageView } from '../types';

interface Props {
  onNavigate: (page: PageView) => void;
  onCraft: () => void;
  onOpenEdit: (slug: string) => void;
}
type Info = 'support' | 'privacy' | 'terms';
const newsletterKey = 'sri_anandha_journal_interest';
function readInterest() {
  try { return localStorage.getItem(newsletterKey) ?? ''; } catch { return ''; }
}
export function Footer({ onNavigate, onCraft, onOpenEdit }: Props) {
  const [saved, setSaved] = useState(readInterest);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [info, setInfo] = useState<Info | null>(null);
  const dialog = useDialog<HTMLDivElement>(!!info, () => setInfo(null));
  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    const address = email.trim().toLowerCase();
    try {
      localStorage.setItem(newsletterKey, address);
      setSaved(address);
      setEmail('');
      setMessage('Journal interest saved on this device.');
    } catch { setMessage('This browser could not save your preference.'); }
  };
  const unsubscribe = () => {
    try { localStorage.removeItem(newsletterKey); } catch { /* storage unavailable */ }
    setSaved(''); setMessage('Journal preference removed.');
  };
  return <footer className="site-footer">
    <div className="footer-journal">
      <div><div className="eyebrow light"><span className="eyebrow-rule"/>The Sri Anandha journal</div>
        <h2>Notes from the <em>atelier.</em></h2>
        <p>Save your interest in collection stories and craft notes.</p></div>
      <div className="journal-form">
        {saved ? <div className="journal-saved"><span>Interest saved for {saved}</span><button onClick={unsubscribe}>Remove</button></div> :
          <form onSubmit={subscribe}><label htmlFor="journal-email">Email address</label><div>
            <input id="journal-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address"/>
            <button aria-label="Save journal interest" type="submit"><ArrowRight size={19}/></button>
          </div></form>}
        <p>Demo preference stored locally. No emails are sent.</p>
        {message && <p role="status">{message}</p>}
      </div>
    </div>
    <div className="footer-main">
      <div className="footer-brand">
        <div className="brand"><BrandMark/><span className="brand-type">Sri Anandha<span>JEWELERS</span></span></div>
        <p>South Indian jewellery, studied through its forms, motifs and craft traditions.</p>
      </div>
      <div><h3>Collections</h3>
        <button onClick={() => onOpenEdit('bridal')}>Bridal edit <ArrowUpRight size={13}/></button>
        <button onClick={() => onOpenEdit('temple')}>Temple jewellery <ArrowUpRight size={13}/></button>
        <button onClick={() => onNavigate('collection')}>All collections <ArrowUpRight size={13}/></button>
      </div>
      <div><h3>Explore</h3>
        <button onClick={onCraft}>Our craft <ArrowUpRight size={13}/></button>
        <button onClick={() => onNavigate('quiz')}>Heritage quiz <ArrowUpRight size={13}/></button>
        <button onClick={() => onNavigate('dashboard')}>Your account <ArrowUpRight size={13}/></button>
        <button onClick={() => onNavigate('blueprint')}>Architecture blueprint <ArrowUpRight size={13}/></button>
      </div>
      <div><h3>Client services</h3>
        <button onClick={() => setInfo('support')}>Customer support <ArrowUpRight size={13}/></button>
        {brandConfig.email && <a href={`mailto:${brandConfig.email}`}>{brandConfig.email}</a>}
        {brandConfig.phone && <a href={`tel:${brandConfig.phone}`}>{brandConfig.phone}</a>}
        {brandConfig.socials.map(s => <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label} <ArrowUpRight size={13}/></a>)}
        {!brandConfig.email && !brandConfig.phone && <p>Contact details can be added by the store.</p>}
      </div>
      <LotusSeal className="footer-seal"/>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Sri Anandha Jewelers</span>
      <div><button onClick={() => setInfo('privacy')}>Privacy</button><button onClick={() => setInfo('terms')}>Terms</button></div>
      <span>Demonstration storefront</span></div>
    {info && <div className="info-overlay" ref={dialog} role="dialog" aria-modal="true" aria-label={info === 'support' ? 'Customer support' : info === 'privacy' ? 'Privacy information' : 'Terms information'}>
      <div className="info-panel"><button className="icon-button info-close" aria-label="Close information" onClick={() => setInfo(null)}><X size={20}/></button>
        <div className="eyebrow"><span className="eyebrow-rule"/>Client services</div>
        {info === 'support' ? <><h2>Customer support</h2>
          <details open><summary>How does reservation work?</summary><p>Checkout saves a demonstration reservation in this browser. No payment is collected or shipment arranged.</p></details>
          <details><summary>Where are my saved pieces?</summary><p>Sign in to your local account and open Wishlist from the navigation.</p></details>
          <p>{brandConfig.email ? `Contact ${brandConfig.email} for assistance.` : 'Store contact details have not been configured.'}</p></> :
          info === 'privacy' ? <><h2>Privacy information</h2><p>Account details, saved pieces, reservations and journal interest are stored in this browser. Clearing browser storage removes them.</p></> :
            <><h2>Demonstration terms</h2><p>Catalogue details, prices and availability are illustrative. This site does not process payments or fulfil orders. Commercial terms must be supplied by the store before launch.</p></>}
      </div>
    </div>}
  </footer>;
}
