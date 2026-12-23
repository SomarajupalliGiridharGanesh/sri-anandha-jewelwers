import type { JewelleryEdit } from '../data/edits';

export function LotusSeal({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 240 240" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1">
      <circle cx="120" cy="120" r="106" strokeDasharray="1 4"/>
      <circle cx="120" cy="120" r="98"/>
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30} 120 120)`}>
        <path d="M120 112 C99 96 100 73 120 44 C140 73 141 96 120 112Z"/>
        <path d="M120 108 C110 93 111 76 120 60 C129 76 130 93 120 108Z" opacity=".65"/>
        <path d="M120 44 L120 30 M116 37 L120 30 L124 37"/>
      </g>)}
      <circle cx="120" cy="120" r="16"/>
      <path d="M120 108 132 120 120 132 108 120Z"/>
    </g>
  </svg>;
}

export function EditArtwork({ edit, className = '' }: { edit: JewelleryEdit; className?: string }) {
  return <div className={`edit-artwork tone-${edit.tone} ${edit.image ? 'has-photo' : 'has-study'} ${className}`}>
    {edit.image ? <img src={edit.image} alt={edit.imageAlt ?? ''} loading="lazy" decoding="async"/> : <>
      <LotusSeal className="art-seal"/>
      <div className="art-study-label"><span>Material study</span><strong>{edit.motif}</strong><small>Collection photography pending</small></div>
    </>}
    <span className="art-frame" aria-hidden="true"/>
    {edit.imageIsRender && <span className="art-render-label">3D concept</span>}
  </div>;
}
