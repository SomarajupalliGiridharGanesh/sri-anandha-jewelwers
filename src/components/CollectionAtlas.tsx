import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { JEWELLERY_EDITS } from '../data/edits';
import { EditArtwork, LotusSeal } from './EditorialArt';

export function CollectionAtlas({ onOpenEdit }: { onOpenEdit: (slug: string) => void }) {
  const [selected, setSelected] = useState(1);
  const edit = JEWELLERY_EDITS[selected];
  return <section className="atlas-section home-reveal" id="collection-atlas">
    <div className="atlas-heading">
      <div><div className="eyebrow"><span className="eyebrow-rule"/>The collection atlas</div>
        <h2> A library of <em>traditions.</em></h2></div>
      <p>Explore the forms, finishes and stories that shape the Sri Anandha jewellery edit.</p>
    </div>
    <div className="atlas-layout">
      <div className="atlas-index">
        {JEWELLERY_EDITS.map((entry, i) => <button key={entry.slug} className={i === selected ? 'atlas-selected' : ''}
          aria-pressed={i === selected} onClick={() => setSelected(i)}>
          <span className="atlas-number">{String(i + 1).padStart(2, '0')}</span><span>{entry.shortTitle}</span><ArrowRight size={15}/>
        </button>)}
      </div>
      <div className="atlas-feature" key={edit.slug}>
        <EditArtwork edit={edit}/>
        <div className="atlas-caption"><div><div className="eyebrow light">{edit.subtitle}</div><h3>{edit.title}</h3></div>
          <button onClick={() => onOpenEdit(edit.slug)} aria-label={`Explore ${edit.title}`}><ArrowUpRight size={22}/></button>
        </div>
      </div>
    </div>
    <LotusSeal className="atlas-watermark"/>
  </section>;
}
