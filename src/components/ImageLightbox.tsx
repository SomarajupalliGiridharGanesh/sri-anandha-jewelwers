import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useDialog } from '../hooks/useDialog';

export function ImageLightbox({ images, name, initial, onClose }: {
  images: string[]; name: string; initial: number; onClose: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const [zoom, setZoom] = useState(false);
  const dialog = useDialog<HTMLDivElement>(true, onClose);
  const move = (direction: number) => { setIndex(i => (i + direction + images.length) % images.length); setZoom(false); };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        setIndex(i => (i + (event.key === 'ArrowRight' ? 1 : -1) + images.length) % images.length);
        setZoom(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length]);
  return createPortal(<div className="image-lightbox" ref={dialog} role="dialog" aria-modal="true" aria-label={`${name} image gallery`}>
    <div className="lightbox-toolbar"><span>{name} · {index + 1} / {images.length}</span>
      <button aria-label="Close fullscreen gallery" onClick={onClose}><X size={22}/></button></div>
    <div className={`lightbox-stage ${zoom ? 'lightbox-zoom' : ''}`}><img key={images[index]} src={images[index]} alt={`${name}, view ${index + 1}`}/></div>
    <div className="lightbox-controls">
      {images.length > 1 && <button aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={20}/></button>}
      <button aria-label={zoom ? 'Zoom out' : 'Zoom in'} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut size={20}/> : <ZoomIn size={20}/>}</button>
      {images.length > 1 && <button aria-label="Next image" onClick={() => move(1)}><ArrowRight size={20}/></button>}
    </div>
  </div>, document.body);
}
