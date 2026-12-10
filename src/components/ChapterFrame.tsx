import { useEffect, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { CHAPTERS } from '../data/chapters';
import { useApp, scrollToId } from '../state';
import { useInView, useScrollVar } from '../hooks/useInView';

export function ChapterFrame({ num, children, className = '' }: { num: number; children: ReactNode; className?: string }) {
  const c = CHAPTERS[num - 1];
  return (
    <section id={c.id} className={`chapter chapter--${num} ${className}`} tabIndex={-1} aria-labelledby={`${c.id}-title`}>
      <ChapterHeader num={num} />
      {children}
      <ChapterNav num={num} />
    </section>
  );
}

function ChapterHeader({ num }: { num: number }) {
  const c = CHAPTERS[num - 1];
  const { reducedMotion } = useApp();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const scrollRef = useScrollVar<HTMLDivElement>(reducedMotion);
  const prevDepth = num > 1 ? CHAPTERS[num - 2].depth : 0;
  const [shown, setShown] = useState(reducedMotion ? c.depth : prevDepth);
  // Le compteur de profondeur défile jusqu'à la profondeur du chapitre
  useEffect(() => {
    if (!inView || reducedMotion) { if (reducedMotion) setShown(c.depth); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 2200);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(Math.round(prevDepth + (c.depth - prevDepth) * e));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, c.depth, prevDepth]);
  const anim = (d: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 30, filter: 'blur(8px)' },
    animate: inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 1.4, delay: d, ease: [0.22, 0.61, 0.36, 1] as const },
  });
  return (
    <header className={`chapter__header ${inView ? 'is-in' : ''}`} ref={ref}>
      <div className="chapter__numwrap" ref={scrollRef} aria-hidden="true">
        <div className="chapter__num">{String(num).padStart(2, '0')}</div>
      </div>
      <div className="chapter__headtext">
        <div className="chapter__meter" aria-hidden="true">
          <span className="chapter__meterval">{num < 7 ? `− ${shown.toLocaleString('fr-FR')}` : '↑ 0'}</span>
          <span className="chapter__meterunit">mètres</span>
        </div>
        <motion.p className="kicker" {...anim(0)}>
          {c.kicker} · {c.zone}
        </motion.p>
        <motion.h2 id={`${c.id}-title`} className="chapter__title serif" {...anim(0.2)}>{c.title}</motion.h2>
        <motion.p className="chapter__theme" {...anim(0.45)}>{c.theme}</motion.p>
        <motion.ul className="chapter__themes" {...anim(0.65)} aria-label="Thèmes du chapitre">
          {c.themes.map((t) => <li key={t}>{t}</li>)}
        </motion.ul>
      </div>
      <div className="chapter__depthline" aria-hidden="true" />
    </header>
  );
}

function ChapterNav({ num }: { num: number }) {
  const { open, reducedMotion } = useApp();
  const prev = CHAPTERS[num - 2];
  const next = CHAPTERS[num];
  return (
    <nav className="chapnav" aria-label="Navigation entre chapitres">
      {prev ? (
        <button className="chapnav__btn" onClick={() => scrollToId(prev.id, reducedMotion)}>
          <ArrowLeft size={16} aria-hidden />
          <span><span className="kicker">Remonter</span><span className="serif">{prev.title}</span></span>
        </button>
      ) : <span />}
      <button className="btn btn--small" onClick={() => open({ type: 'map' })}>
        <Compass size={14} aria-hidden /> Carte
      </button>
      {next ? (
        <button className="chapnav__btn chapnav__btn--next" onClick={() => scrollToId(next.id, reducedMotion)}>
          <span><span className="kicker">{next.num === 7 ? 'Remonter à la surface' : 'Descendre'}</span><span className="serif">{next.title}</span></span>
          <ArrowRight size={16} aria-hidden />
        </button>
      ) : (
        <button className="chapnav__btn chapnav__btn--next" onClick={() => scrollToId('fin', reducedMotion)}>
          <span><span className="kicker">Fin</span><span className="serif">Crédits et sources</span></span>
          <ArrowRight size={16} aria-hidden />
        </button>
      )}
    </nav>
  );
}

/** Mise en page asymétrique : texte + colonne latérale */
export function Split({ children, aside, reverse = false }: { children: ReactNode; aside: ReactNode; reverse?: boolean }) {
  return (
    <div className={`split ${reverse ? 'split--reverse' : ''}`}>
      <div className="split__main prose">{children}</div>
      <div className="split__aside">{aside}</div>
    </div>
  );
}

export function Block({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`wrap block prose ${className}`}>{children}</div>;
}
