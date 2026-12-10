import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BookOpen, ExternalLink, FlaskConical, Play, Headphones, Captions, RotateCcw, Search } from 'lucide-react';
import Lightbox from './Lightbox';
import { P } from '../data/passages';
import { REF } from '../data/references';
import { ART } from '../data/art';
import { MEDIA_BY_ID } from '../data/media';
import { useInView, useScrollVar } from '../hooks/useInView';
import { useApp } from '../state';
import { audio } from '../audio/engine';

/* ───────── Apparition au scroll ───────── */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', style }: {
  children: ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'figure' | 'aside' | 'blockquote'; style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

/* ───────── Texte qui monte mot à mot ───────── */
export function SplitWords({ text, className = '', as: Tag = 'p', step = 55, delay = 0 }: {
  text: string; className?: string; as?: 'p' | 'h2' | 'h3' | 'span'; step?: number; delay?: number;
}) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.2 });
  const words = text.split(/\s+/);
  return (
    <Tag ref={ref as never} className={`sw ${inView ? 'is-in' : ''} ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="sw__w" style={{ transitionDelay: `${delay + i * step}ms` }}>
          {w}{i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/* ───────── Paragraphe du récit ───────── */
export function Para({ id, className = '', variant = 'body', delay = 0 }: {
  id: string; className?: string; variant?: 'body' | 'lead' | 'large'; delay?: number;
}) {
  const p = P[id];
  if (!p) return null;
  const cls = variant === 'lead' ? 'lead' : variant === 'large' ? 'para-large' : '';
  return (
    <Reveal delay={delay} className={`para ${className}`}>
      <p className={cls}>{p.text}</p>
    </Reveal>
  );
}

/* ───────── Citation géante, révélée mot à mot ───────── */
export function BigQuote({ children, cite, size = 'xl', align = 'left' }: {
  children: string; cite?: string; size?: 'lg' | 'xl' | 'xxl'; align?: 'left' | 'center' | 'right';
}) {
  return (
    <blockquote className={`bigquote bigquote--${size} bigquote--${align}`}>
      <SplitWords text={children} step={size === 'xxl' ? 120 : 70} />
      {cite && <Reveal as="div" delay={400}><footer><span>{cite}</span></footer></Reveal>}
    </blockquote>
  );
}

/* ───────── Texte qui s'illumine au fil du scroll (section épinglée) ───────── */
export function ScrollText({ text, kicker, art, tall = 2.6 }: { text: string; kicker?: string; art?: string; tall?: number }) {
  const { reducedMotion } = useApp();
  const ref = useRef<HTMLElement>(null);
  const words = text.split(/\s+/);
  const lit = useRef(-1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) { el.style.setProperty('--q', '1'); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(1, r.height - vh);
      const q = Math.min(1, Math.max(0, -r.top / span));
      el.style.setProperty('--q', (q * 1.15).toFixed(4));
      const n = Math.floor(q * 1.15 * words.length);
      // Petite note quand une nouvelle ligne de mots s'allume
      if (n !== lit.current && n % 6 === 0 && n > 0 && n <= words.length) audio.chime(660 + (n % 4) * 110, 0.025);
      lit.current = n;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, [reducedMotion, words.length]);

  const a = art ? ART[art] : null;
  return (
    <section ref={ref} className={`scrolltext ${a ? 'has-art' : ''}`} style={{ height: reducedMotion ? 'auto' : `${tall * 100}vh` }}>
      <div className="scrolltext__sticky">
        {a && <img className="scrolltext__art" src={a.src} alt="" aria-hidden="true" loading="lazy" />}
        <div className="scrolltext__inner">
          {kicker && <p className="kicker">{kicker}</p>}
          <p className="scrolltext__text serif" aria-label={text}>
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" style={{ ['--wi' as string]: i / words.length } as CSSProperties}>{w} </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Bandeau de mots qui glisse avec le scroll ───────── */
export function Marquee({ words, tone = 'light' }: { words: string[]; tone?: 'light' | 'deep' }) {
  const { reducedMotion } = useApp();
  const ref = useScrollVar<HTMLDivElement>(reducedMotion);
  const row = [...words, ...words, ...words];
  return (
    <div className={`marquee marquee--${tone}`} ref={ref} aria-hidden="true">
      <div className="marquee__row marquee__row--a">{row.map((w, i) => <span key={i} className="serif">{w}</span>)}</div>
      <div className="marquee__row marquee__row--b">{row.slice().reverse().map((w, i) => <span key={i}>{w}</span>)}</div>
    </div>
  );
}

/* ───────── Carte qui se retourne ───────── */
export function FlipCard({ front, back, label, index = 0, onFlip, className = '' }: {
  front: ReactNode; back: ReactNode; label: string; index?: number; onFlip?: (flipped: boolean) => void; className?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useApp();
  const toggle = () => {
    const v = !flipped;
    setFlipped(v);
    audio.flip(index);
    onFlip?.(v);
  };
  const tilt = (e: React.PointerEvent) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
  };
  const reset = () => { ref.current?.style.setProperty('--rx', '0deg'); ref.current?.style.setProperty('--ry', '0deg'); };
  return (
    <div className={`flip ${flipped ? 'is-flipped' : ''} ${className}`} ref={ref} onPointerMove={tilt} onPointerLeave={reset} style={{ ['--i' as string]: index } as CSSProperties}>
      <button className="flip__btn" onClick={toggle} aria-pressed={flipped} aria-label={`${label} — ${flipped ? 'retourner la carte' : 'retourner pour découvrir'}`} onPointerEnter={() => audio.tick()}>
        <span className="flip__inner">
          <span className="flip__face flip__front" aria-hidden={flipped}>{front}</span>
          <span className="flip__face flip__back" aria-hidden={!flipped}>
            {back}
            <span className="flip__again"><RotateCcw size={13} aria-hidden /> retourner</span>
          </span>
        </span>
      </button>
    </div>
  );
}

/* ───────── Lien vers une référence de la bibliothèque ───────── */
export function RefLink({ id, children }: { id: string; children: ReactNode }) {
  const { open } = useApp();
  return (
    <button className="reflink" onClick={() => open({ type: 'library', focus: id })} aria-label={`Ouvrir la fiche : ${REF[id]?.title ?? id}`}>
      {children}
    </button>
  );
}

/* ───────── Encadré scientifique ───────── */
export function SciBox({ refId, label = 'Ce que dit la recherche', children }: { refId: string; label?: string; children?: ReactNode }) {
  const r = REF[refId];
  const { open } = useApp();
  if (!r) return null;
  return (
    <Reveal as="aside" className="scibox">
      <div className="scibox__head">
        <FlaskConical size={16} aria-hidden />
        <span className="kicker">{label}</span>
      </div>
      <h4 className="serif">{r.title}</h4>
      <p className="scibox__meta">{r.authors}{r.year ? ` (${r.year})` : ''}{r.publication ? ` — ${r.publication}` : ''}</p>
      {children ? <div className="scibox__body">{children}</div> : <p className="scibox__body">{r.context}</p>}
      <div className="scibox__actions">
        <button className="btn btn--small" onClick={() => open({ type: 'library', focus: refId })}>
          <BookOpen size={14} aria-hidden /> Fiche complète
        </button>
        {r.url && (
          <a className="btn btn--small btn--ghost" href={r.url} target="_blank" rel="noreferrer">
            {r.doi ? 'Lire l\'étude' : 'Source'} <ExternalLink size={13} aria-hidden />
          </a>
        )}
      </div>
    </Reveal>
  );
}

/* ───────── Œuvre / image : révélée en volet, zoom lent au scroll ───────── */
export function Figure({ art, variant = 'inset', caption }: {
  art: string; variant?: 'inset' | 'full' | 'portrait' | 'mask'; caption?: ReactNode; strength?: number;
}) {
  const a = ART[art];
  const { reducedMotion } = useApp();
  const ref = useScrollVar<HTMLElement>(reducedMotion);
  const [open, setOpen] = useState(false);
  if (!a) return null;
  return (
    <figure className={`figure figure--${variant}`} ref={ref as never}>
      <button
        className="figure__frame"
        onClick={() => { setOpen(true); audio.chime(523.25, 0.06); }}
        onPointerEnter={() => audio.tick()}
        aria-label={`Explorer l'œuvre en plein écran : ${a.title}, ${a.artist}`}
      >
        <img src={a.src} alt={a.alt} loading="lazy" decoding="async" />
        <span className="figure__explore" aria-hidden="true"><Search size={14} /> Explorer l'œuvre</span>
      </button>
      {open && <Lightbox art={art} onClose={() => setOpen(false)} />}
      <figcaption>
        {caption && <span className="figure__role">{caption}</span>}
        <span className="figure__credit">
          <em>{a.title}</em>, {a.artist}, {a.date}. {a.collection}. {a.license} —{' '}
          <a href={a.sourceUrl} target="_blank" rel="noreferrer">source</a>
        </span>
      </figcaption>
    </figure>
  );
}

/* ───────── Média intégré (chargement à la demande, sans cookie) ───────── */
export function MediaBlock({ id, compact = false }: { id: string; compact?: boolean }) {
  const m = MEDIA_BY_ID[id];
  const { setSound } = useApp();
  const [playing, setPlaying] = useState(false);
  if (!m) return null;

  if (m.kind === 'placeholder') {
    return (
      <Reveal className="media media--placeholder">
        <div className="media__placeholder">
          <Headphones size={28} aria-hidden />
          <span className="tag tag--warn">Bientôt disponible</span>
          <h4 className="serif">{m.title}</h4>
          <p>{m.author}</p>
          <p className="media__context">{m.context}</p>
        </div>
      </Reveal>
    );
  }

  const thumb = `https://i.ytimg.com/vi/${m.youtubeId}/hqdefault.jpg`;
  const src = `https://www.youtube-nocookie.com/embed/${m.youtubeId}?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=fr&hl=fr&modestbranding=1`;
  return (
    <Reveal className={`media ${compact ? 'media--compact' : ''} media--${m.kind}`}>
      <div className="media__player">
        {playing ? (
          <iframe src={src} title={m.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
        ) : (
          <button
            className="media__poster"
            onClick={() => { setPlaying(true); setSound(false); }}
            onPointerEnter={() => audio.tick()}
            aria-label={`Lire : ${m.title} (${m.author}). Le lecteur YouTube se charge au clic.`}
          >
            <img src={thumb} alt="" loading="lazy" />
            <span className="media__play">{m.kind === 'audio' ? <Headphones size={26} /> : <Play size={26} />}</span>
            <span className="media__badge">{m.kind === 'audio' ? 'Podcast / audio' : 'Vidéo'} · {m.duration}</span>
          </button>
        )}
      </div>
      <div className="media__info">
        <span className="kicker">{m.kind === 'audio' ? 'Écouter' : 'Regarder'}</span>
        <h4 className="serif">{m.title}</h4>
        <p className="media__author">{m.author} — {m.source}</p>
        <p className="media__context">{m.context}</p>
        <p className="media__a11y"><Captions size={14} aria-hidden /> Sous-titres activés par défaut lorsqu'ils existent ; transcription disponible sur YouTube.</p>
        <a href={m.url} target="_blank" rel="noreferrer" className="media__link">Ouvrir sur YouTube <ExternalLink size={12} aria-hidden /></a>
      </div>
    </Reveal>
  );
}

/* ───────── Interlude plein écran ───────── */
export function Interlude({ children, tone = 'deep' }: { children: ReactNode; tone?: 'deep' | 'light' | 'calm' }) {
  return (
    <section className={`interlude interlude--${tone}`}>
      <Reveal className="interlude__inner">{children}</Reveal>
    </section>
  );
}
