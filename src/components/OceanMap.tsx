import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { useApp, scrollToId } from '../state';
import { audio } from '../audio/engine';

/**
 * Carte de l'océan intérieur : topographie émotionnelle abstraite.
 * Courbes de niveau générées, chaque chapitre est une zone de profondeur.
 */
function contours(seed: number) {
  // Courbes concentriques déformées autour de plusieurs « fosses »
  const pits = [
    { x: 62, y: 58, r: 1 },
    { x: 28, y: 72, r: 0.7 },
    { x: 80, y: 30, r: 0.5 },
  ];
  const paths: { d: string; o: number }[] = [];
  pits.forEach((pit, pi) => {
    const rings = pi === 0 ? 11 : 6;
    for (let k = 1; k <= rings; k++) {
      const R = k * 4.4 * pit.r + 2;
      let d = '';
      const steps = 72;
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        const wob =
          1 +
          0.12 * Math.sin(a * 3 + seed + k * 0.6 + pi) +
          0.07 * Math.sin(a * 5 - seed * 0.7 + k * 0.3) +
          0.04 * Math.cos(a * 7 + pi);
        const x = pit.x + Math.cos(a) * R * wob * 1.35;
        const y = pit.y + Math.sin(a) * R * wob * 0.85;
        d += (s ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
      }
      paths.push({ d: d + 'Z', o: 0.08 + (k / rings) * 0.12 * (pi === 0 ? 1 : 0.7) });
    }
  });
  return paths;
}

export default function OceanMap({ inDialog = false }: { inDialog?: boolean }) {
  const { visited, current, close, reducedMotion } = useApp();
  const [hover, setHover] = useState<number>(current || 1);
  const rings = useMemo(() => contours(1.7), []);
  const active = CHAPTERS[(hover || 1) - 1];

  const go = (id: string) => {
    audio.bubble(1.2);
    if (inDialog) close();
    setTimeout(() => scrollToId(id, reducedMotion), inDialog ? 250 : 0);
  };

  const path = CHAPTERS.map((c, i) => `${i ? 'L' : 'M'}${c.map.x} ${c.map.y}`).join(' ');

  return (
    <div className={`oceanmap ${inDialog ? 'oceanmap--dialog' : ''}`}>
      <div className="oceanmap__canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="oceanmap__svg" aria-hidden="true">
          <defs>
            <radialGradient id="pitglow" cx="62%" cy="58%" r="45%">
              <stop offset="0%" stopColor="#061426" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#123B60" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#pitglow)" />
          {rings.map((r, i) => (
            <path key={i} d={r.d} fill="none" stroke="#B5DCE8" strokeOpacity={r.o} strokeWidth="0.18" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={path} fill="none" stroke="#65AFC7" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" className="oceanmap__route" />
        </svg>

        <ol className="oceanmap__nodes">
          {CHAPTERS.map((c) => {
            const isVisited = visited.includes(c.num);
            const isCurrent = current === c.num;
            return (
              <li key={c.id} style={{ left: `${c.map.x}%`, top: `${c.map.y}%` }}>
                <button
                  className={`node ${isVisited ? 'is-visited' : ''} ${isCurrent ? 'is-current' : ''} ${hover === c.num ? 'is-hover' : ''}`}
                  onMouseEnter={() => setHover(c.num)}
                  onFocus={() => setHover(c.num)}
                  onClick={() => go(c.id)}
                  aria-label={`${c.kicker} — ${c.title}. Zone : ${c.zone}.${isVisited ? ' Déjà exploré.' : ''}${isCurrent ? ' Vous êtes ici.' : ''}`}
                >
                  <span className="node__dot">{isVisited ? <Check size={11} aria-hidden /> : c.num}</span>
                  <span className="node__label">
                    <span className="node__zone">{c.zone}</span>
                    <span className="node__title">{c.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="oceanmap__panel" aria-live="polite">
        <span className="kicker">{active.kicker} · {active.zone}{active.num < 7 ? ` · ${active.depth.toLocaleString('fr-FR')} m` : ' · retour à 0 m'}</span>
        <h3 className="serif">{active.title}</h3>
        <p>{active.theme}</p>
        <ul className="oceanmap__themes">
          {active.themes.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p className="oceanmap__interactive">Expérience : <strong>{active.interactive}</strong></p>
        <button className="btn btn--primary btn--small" onClick={() => go(active.id)}>
          Plonger ici <ArrowRight size={14} aria-hidden />
        </button>
        <p className="oceanmap__progress">
          {visited.length} / {CHAPTERS.length} zones explorées
        </p>
      </div>
    </div>
  );
}
