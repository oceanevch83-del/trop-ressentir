import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { P } from '../data/passages';
import { REF } from '../data/references';
import { useApp } from '../state';
import { audio } from '../audio/engine';
import { oceanFx } from '../components/OceanCanvas';

/* ═════════════════════════════════════════════════════════════
   RETENIR — rester appuyé pour « tenir ». Ce que coûte l'endurcissement.
   ═════════════════════════════════════════════════════════════ */

const HOLD_MS = 9000;
const SPOTS = [[6, 12], [62, 10], [10, 72], [66, 78], [4, 42], [70, 44], [30, 4], [34, 86]];
const INJ = ['Allez, sois fort.', 'Il faut pas pleurer pour ça.', "C'est rien.", 'Prends sur toi.', 'Ça va.', 'Passe à autre chose.', "T'inquiète.", "C'était pour rire."];

export function HoldBreath() {
  const { reducedMotion } = useApp();
  const [p, setP] = useState(0); // 0 → 1
  const [state, setState] = useState<'idle' | 'holding' | 'released' | 'held'>('idle');
  const raf = useRef(0);
  const t0 = useRef(0);
  const holding = useRef(false);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => () => { cancelAnimationFrame(raf.current); audio.setHeart(0); }, []);

  const start = () => {
    if (holding.current || state === 'held') return;
    holding.current = true;
    setState('holding');
    t0.current = performance.now() - p * HOLD_MS;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0.current) / HOLD_MS);
      setP(k);
      audio.setHeart(64 + Math.round(k * 76));
      if (k >= 1) { finish(true); return; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const finish = (complete: boolean) => {
    if (!holding.current) return;
    holding.current = false;
    cancelAnimationFrame(raf.current);
    audio.setHeart(0);
    const r = btn.current?.getBoundingClientRect();
    if (complete) {
      setState('held');
      audio.bloom();
    } else {
      setState('released');
      audio.whoosh(true);
      if (r) oceanFx.burst(r.left + r.width / 2, r.top + r.height / 2, 40);
      setP(0);
    }
  };

  const reset = () => { setState('idle'); setP(0); };
  const shown = Math.floor(p * INJ.length * 1.05);

  return (
    <div className={`hold hold--${state}`} style={{ ['--p' as string]: p } as CSSProperties}>
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Retenir</h3>
        <p>Restez appuyé·e sur le cercle (ou maintenez la barre d'espace) et tenez, aussi longtemps que vous pouvez. Lâchez quand vous voulez.</p>
      </div>

      <div className="hold__stage">
        <div className="hold__voices" aria-hidden="true">
          {INJ.slice(0, shown).map((w, i) => (
            <span key={w} className="hold__voice serif" style={{ ['--i' as string]: i, left: `${SPOTS[i][0]}%`, top: `${SPOTS[i][1]}%` } as CSSProperties}>« {w} »</span>
          ))}
        </div>

        <button
          ref={btn}
          className="hold__btn"
          onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); start(); }}
          onPointerUp={() => finish(false)}
          onPointerLeave={() => finish(false)}
          onPointerCancel={() => finish(false)}
          onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }}
          onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') finish(false); }}
          onContextMenu={(e) => e.preventDefault()}
          disabled={state === 'held'}
          aria-label="Rester appuyé pour retenir ce que vous ressentez"
        >
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="92" className="hold__track" />
            <circle cx="100" cy="100" r="92" className="hold__ring" style={{ strokeDashoffset: 578 * (1 - p) }} />
          </svg>
          <span className="hold__label">
            {state === 'holding' ? 'Tenez…' : state === 'held' ? 'Tenu.' : 'Retenir'}
          </span>
        </button>
      </div>

      <div className="hold__result" aria-live="polite">
        <AnimatePresence mode="wait">
          {state === 'released' && (
            <motion.div key="rel" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p className="serif hold__big">Vous avez lâché.</p>
              <p>« On peut être touché et continuer à avancer, avoir peur et agir malgré cette peur, pleurer et rester solide. »</p>
              <button className="btn btn--small" onClick={reset}>Recommencer</button>
            </motion.div>
          )}
          {state === 'held' && (
            <motion.div key="held" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
              <p className="serif hold__big">Vous avez tenu. Neuf secondes.</p>
              <p>« {P.A05.text.split('.')[0]}. »</p>
              <button className="btn btn--small" onClick={reset}>Recommencer</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   SE PROTÉGER ↔ DEVENIR INDIFFÉRENT — un curseur à faire glisser
   ═════════════════════════════════════════════════════════════ */

const PROTECT = [
  'Elles se sentent aussi mieux dans un environnement calme et rassurant.',
  P.B19?.text ?? '',
  'On peut être touché et continuer à avancer, avoir peur et agir malgré cette peur, pleurer et rester solide.',
];
const NUMB = [
  "Face à toutes ces informations, nous devons faire comme si de rien n'était et passer outre.",
  "La voir sans vraiment regarder et l'entendre sans vraiment l'écouter.",
  'Des personnes qui voient la souffrance sans plus vraiment la regarder.',
];

export function ProtectSlider() {
  const [v, setV] = useState(25); // 0 = se protéger, 100 = indifférence
  const last = useRef(25);
  useEffect(() => () => audio.setNumb(0), []);
  const k = v / 100;
  const side = v < 45 ? 'protect' : v > 55 ? 'numb' : 'mid';

  const change = (n: number) => {
    setV(n);
    audio.setNumb(Math.max(0, (n - 40) / 60));
    if (Math.abs(n - last.current) >= 10) { audio.tick(); last.current = n; }
  };

  return (
    <div className={`protect protect--${side}`} style={{ ['--k' as string]: k } as CSSProperties}>
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Se protéger, ou ne plus rien sentir</h3>
        <p>{P.A32.text} Faites glisser le curseur et observez ce qui arrive aux autres, autour de la silhouette. Avec le son, écoutez aussi le monde s'étouffer.</p>
      </div>

      <div className="protect__scene" aria-hidden="true">
        <svg viewBox="0 0 600 300">
          {/* Les autres : ils émettent des ondes */}
          {[80, 520, 150, 450].map((x, i) => (
            <g key={i} className="protect__other" style={{ ['--d' as string]: `${i * 0.7}s` } as CSSProperties}>
              <circle cx={x} cy={i % 2 ? 90 : 210} r="14" />
              {[0, 1, 2].map((r) => <circle key={r} className="protect__wave" cx={x} cy={i % 2 ? 90 : 210} r={30 + r * 40} style={{ animationDelay: `${i * 0.7 + r * 0.5}s` }} />)}
            </g>
          ))}
          {/* La bulle de protection : elle filtre sans couper */}
          <circle cx="300" cy="150" r={110 - k * 40} className="protect__bubble" />
          {/* La carapace de l'indifférence */}
          <circle cx="300" cy="150" r="62" className="protect__shell" />
          <path className="protect__self" d="M300 102c-13 0-22 10-22 23 0 11 6 20 15 23v6c-21 3-37 17-41 37-2 7 4 13 11 13h74c7 0 13-6 11-13-4-20-20-34-41-37v-6c9-3 15-12 15-23 0-13-9-23-22-23z" />
        </svg>
      </div>

      <div className="protect__control">
        <span className="kicker">Se protéger</span>
        <input
          type="range" min={0} max={100} value={v}
          onChange={(e) => change(Number(e.target.value))}
          aria-label="De se protéger à devenir indifférent"
          aria-valuetext={side === 'protect' ? 'Se protéger' : side === 'numb' ? 'Devenir indifférent' : 'Entre les deux'}
        />
        <span className="kicker">Devenir indifférent</span>
      </div>

      <div className="protect__quotes" aria-live="polite">
        {(side === 'numb' ? NUMB : PROTECT).map((q) => <p key={q} className="serif">« {q} »</p>)}
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════════════════════
   FRISE — les sources citées dans nos deux articles, avec leurs mots
   ═════════════════════════════════════════════════════════════ */

const EVENTS: { ref: string; line: string }[] = [
  { ref: 'dejours-1998', line: "« Une forme de tolérance croissante face à la souffrance et à l'injustice. »" },
  { ref: 'guo-2013', line: "« Une exposition à des contenus violents peut diminuer certaines réactions empathiques face à la douleur d'autrui. »" },
  { ref: 'acevedo-2014', line: "« Une activité plus importante dans certaines régions cérébrales impliquées dans l'attention, la conscience et le traitement des émotions. »" },
  { ref: 'gazale-2017', line: '« Cet idéal peut devenir une contrainte. »' },
  { ref: 'acevedo-2018', line: "« Des liens entre cette sensibilité, l'attention, la conscience des émotions et certains processus liés à l'empathie. »" },
  { ref: 'assenheim-2020', line: '« Une réactivité extrême aux stimuli. »' },
  { ref: 'li-2023', line: '« Davantage influencés par leur environnement dans le développement de comportements prosociaux. »' },
];

export function Timeline() {
  const { open } = useApp();
  const track = useRef<HTMLOListElement>(null);
  const [cur, setCur] = useState(0);
  const drag = useRef<{ x: number; s: number; moved: boolean } | null>(null);
  const items = EVENTS.filter((e) => REF[e.ref]);

  const go = (i: number) => {
    const n = Math.max(0, Math.min(items.length - 1, i));
    const el = track.current?.children[n] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setCur(n);
    audio.chime(330 * Math.pow(2, [0, 2, 4, 7, 9, 12][n % 6] / 12), 0.06);
  };

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    const on = () => {
      const mid = t.scrollLeft + t.clientWidth / 2;
      let best = 0, d = Infinity;
      [...t.children].forEach((c, i) => {
        const el = c as HTMLElement;
        const dd = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
        if (dd < d) { d = dd; best = i; }
      });
      setCur(best);
    };
    t.addEventListener('scroll', on, { passive: true });
    return () => t.removeEventListener('scroll', on);
  }, []);

  return (
    <div className="timeline">
      <div className="interactive-head">
        <span className="kicker">Frise</span>
        <h3 className="serif">Les sources de nos articles, de 1998 à 2023</h3>
        <p>Faites glisser la frise, ou utilisez les flèches. Chaque date ouvre sa fiche.</p>
      </div>
      <div className="timeline__years" aria-hidden="true">
        <span style={{ ['--x' as string]: cur / (items.length - 1) } as CSSProperties}>{REF[items[cur].ref].year}</span>
      </div>
      <ol
        className="timeline__track"
        ref={track}
        tabIndex={0}
        aria-label="Frise chronologique"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } }}
        onPointerDown={(e) => { if (e.pointerType === 'mouse') drag.current = { x: e.clientX, s: track.current!.scrollLeft, moved: false }; }}
        onPointerMove={(e) => { if (drag.current) { const dx = e.clientX - drag.current.x; if (Math.abs(dx) > 4) drag.current.moved = true; track.current!.scrollLeft = drag.current.s - dx; } }}
        onPointerUp={() => { setTimeout(() => { drag.current = null; }, 0); }}
        onPointerLeave={() => { drag.current = null; }}
      >
        {items.map((e, i) => {
          const r = REF[e.ref];
          return (
            <li key={e.ref} className={`timeline__item ${i === cur ? 'is-cur' : ''}`}>
              <button
                className="timeline__card"
                onClick={() => { if (drag.current?.moved) return; open({ type: 'library', focus: e.ref }); }}
                onFocus={() => setCur(i)}
              >
                <span className="timeline__year serif">{r.year}</span>
                <span className="timeline__dot" aria-hidden="true" />
                <span className="timeline__who">{r.authors.split(',')[0].replace(/ \(.*\)/, '')}</span>
                <span className="timeline__line serif">{e.line}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="timeline__nav">
        <button className="icon-btn" onClick={() => go(cur - 1)} aria-label="Date précédente" disabled={cur === 0}><ChevronLeft size={18} /></button>
        <span className="timeline__count">{cur + 1} / {items.length}</span>
        <button className="icon-btn" onClick={() => go(cur + 1)} aria-label="Date suivante" disabled={cur === items.length - 1}><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}
