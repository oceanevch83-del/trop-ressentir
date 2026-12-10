import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { ART } from '../data/art';
import { audio } from '../audio/engine';

/**
 * Explorer une œuvre en plein écran : molette ou pincement pour zoomer,
 * glisser pour se déplacer, double-clic pour zoomer sur un détail, Échap pour fermer.
 */
export default function Lightbox({ art, onClose }: { art: string; onClose: () => void }) {
  const a = ART[art];
  const [z, setZ] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    back.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    document.body.classList.add('locked');
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === '+' || e.key === '=') zoom(1.4);
      if (e.key === '-') zoom(1 / 1.4);
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('keydown', key);
      document.body.classList.remove('locked');
      back.current?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zoom = (k: number) => {
    setZ((v) => {
      const n = Math.min(6, Math.max(1, v * k));
      if (n === 1) setPos({ x: 0, y: 0 });
      return n;
    });
    audio.tick();
  };

  if (!a) return null;
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Explorer l'œuvre : ${a.title}`}>
      <div
        className={`lightbox__stage ${z > 1 ? 'is-zoomed' : ''}`}
        onWheel={(e) => zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15)}
        onDoubleClick={() => (z > 1 ? (setZ(1), setPos({ x: 0, y: 0 })) : zoom(2.5))}
        onPointerDown={(e) => {
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
        }}
        onPointerMove={(e) => {
          if (!pointers.current.has(e.pointerId)) return;
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (pointers.current.size === 2) {
            const [p1, p2] = [...pointers.current.values()];
            const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (pinch.current) zoom(d / pinch.current);
            pinch.current = d;
            return;
          }
          if (drag.current && z > 1) setPos({ x: drag.current.px + e.clientX - drag.current.x, y: drag.current.py + e.clientY - drag.current.y });
        }}
        onPointerUp={(e) => { pointers.current.delete(e.pointerId); pinch.current = null; drag.current = null; }}
        onPointerCancel={(e) => { pointers.current.delete(e.pointerId); pinch.current = null; drag.current = null; }}
      >
        <img src={a.src} alt={a.alt} draggable={false} style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${z})` }} />
      </div>
      <div className="lightbox__bar">
        <div className="lightbox__info">
          <p className="serif"><em>{a.title}</em></p>
          <p className="small">{a.artist}, {a.date} · {a.collection} · {a.license}</p>
          <p className="lightbox__role">{a.role}</p>
          <p className="lightbox__hint">Molette ou pincement pour zoomer · glisser pour explorer · double-clic sur un détail</p>
        </div>
        <div className="lightbox__tools">
          <button className="icon-btn" onClick={() => zoom(1 / 1.4)} aria-label="Dézoomer"><ZoomOut size={18} /></button>
          <span className="lightbox__z" aria-live="polite">{Math.round(z * 100)} %</span>
          <button className="icon-btn" onClick={() => zoom(1.4)} aria-label="Zoomer"><ZoomIn size={18} /></button>
          <button className="icon-btn" onClick={() => { setZ(1); setPos({ x: 0, y: 0 }); }} aria-label="Vue entière"><Maximize2 size={17} /></button>
          <button className="icon-btn" ref={closeRef} onClick={onClose} aria-label="Fermer l'œuvre"><X size={18} /></button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
