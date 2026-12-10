import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { CHAPTERS } from '../data/chapters';
import { useApp, scrollToId } from '../state';
import { useInView } from '../hooks/useInView';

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
  const anim = (d: number) => ({
    initial: reducedMotion ? false : { opacity: 0, y: 30, filter: 'blur(8px)' },
    animate: inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {},
    transition: { duration: 1.4, delay: d, ease: [0.22, 0.61, 0.36, 1] as const },
  });
  return (
    <header className="chapter__header" ref={ref}>
      <div className="chapter__num" aria-hidden="true">{String(num).padStart(2, '0')}</div>
      <div className="chapter__headtext">
        <motion.p className="kicker" {...anim(0)}>
          {c.kicker} · {c.zone} · {num < 7 ? `− ${c.depth.toLocaleString('fr-FR')} m` : 'remontée vers 0 m'}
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
