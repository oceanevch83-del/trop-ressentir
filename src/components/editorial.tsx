import { useState, type CSSProperties, type ReactNode } from 'react';
import { BookOpen, ExternalLink, FlaskConical, Play, Headphones, Captions, Info } from 'lucide-react';
import { P } from '../data/passages';
import { REF } from '../data/references';
import { ART } from '../data/art';
import { MEDIA_BY_ID } from '../data/media';
import { useInView, useParallax } from '../hooks/useInView';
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

/* ───────── Paragraphe issu des documents, avec note de lecture ───────── */
export function Para({ id, className = '', variant = 'body', delay = 0 }: {
  id: string; className?: string; variant?: 'body' | 'lead' | 'large'; delay?: number;
}) {
  const { open } = useApp();
  const p = P[id];
  if (!p) return null;
  const cls = variant === 'lead' ? 'lead' : variant === 'large' ? 'para-large' : '';
  return (
    <Reveal delay={delay} className={`para ${className}`}>
      <p className={cls}>
        {p.text}
        <button
          className={`note-marker ${p.alerte ? 'has-alert' : ''}`}
          onClick={() => open({ type: 'note', passageId: id })}
          aria-label={`Note de lecture : source du passage ${id}${p.alerte ? ' (point de vigilance)' : ''}`}
          title={p.alerte ? 'Source et point de vigilance' : 'Source du passage'}
        >
          {id}
        </button>
      </p>
    </Reveal>
  );
}

/* ───────── Citation géante ───────── */
export function BigQuote({ children, cite, pid, size = 'xl', align = 'left' }: {
  children: ReactNode; cite?: string; pid?: string; size?: 'lg' | 'xl' | 'xxl'; align?: 'left' | 'center' | 'right';
}) {
  const { open } = useApp();
  return (
    <Reveal as="blockquote" className={`bigquote bigquote--${size} bigquote--${align}`}>
      <p>{children}</p>
      {(cite || pid) && (
        <footer>
          {cite && <span>{cite}</span>}
          {pid && (
            <button className="linkish" onClick={() => open({ type: 'note', passageId: pid })}>
              source : passage {pid}
            </button>
          )}
        </footer>
      )}
    </Reveal>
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
export function SciBox({ refId, label = 'Encadré scientifique', children }: { refId: string; label?: string; children?: ReactNode }) {
  const r = REF[refId];
  const { open } = useApp();
  if (!r) return null;
  return (
    <Reveal as="aside" className="scibox">
      <div className="scibox__head">
        <FlaskConical size={16} aria-hidden />
        <span className="kicker">{label}</span>
        {r.origin === 'complement' && <span className="tag tag--complement">Recherche complémentaire</span>}
        {r.origin === 'pdf' && <span className="tag">Cité dans nos documents</span>}
      </div>
      <h4 className="serif">{r.title}</h4>
      <p className="scibox__meta">{r.authors}{r.year ? ` (${r.year})` : ''}{r.publication ? ` — ${r.publication}` : ''}</p>
      {children ? <div className="scibox__body">{children}</div> : <p className="scibox__body">{r.context}</p>}
      {r.verificationNote && (
        <p className={`scibox__verif scibox__verif--${r.verification}`}>
          <Info size={14} aria-hidden /> {r.verificationNote}
        </p>
      )}
      <div className="scibox__actions">
        <button className="btn btn--small" onClick={() => open({ type: 'library', focus: refId })}>
          <BookOpen size={14} aria-hidden /> Fiche complète
        </button>
        {r.url && (
          <a className="btn btn--small btn--ghost" href={r.url} target="_blank" rel="noreferrer">
            {r.doi ? `DOI ${r.doi}` : 'Source'} <ExternalLink size={13} aria-hidden />
          </a>
        )}
      </div>
    </Reveal>
  );
}

/* ───────── Œuvre / image avec légende et crédits ───────── */
export function Figure({ art, variant = 'inset', caption, strength = 40 }: {
  art: string; variant?: 'inset' | 'full' | 'portrait' | 'mask'; caption?: ReactNode; strength?: number;
}) {
  const a = ART[art];
  const { reducedMotion } = useApp();
  const [ref, y] = useParallax<HTMLDivElement>(strength, reducedMotion || variant === 'portrait');
  if (!a) return null;
  return (
    <Reveal as="figure" className={`figure figure--${variant}`}>
      <div className="figure__frame" ref={ref}>
        <img
          src={a.src}
          alt={a.alt}
          loading="lazy"
          decoding="async"
          style={{ transform: `translate3d(0, ${y}px, 0) scale(${variant === 'portrait' ? 1 : 1.12})` }}
        />
      </div>
      <figcaption>
        {caption && <span className="figure__role">{caption}</span>}
        <span className="figure__credit">
          <em>{a.title}</em>, {a.artist}, {a.date}. {a.collection}. {a.license} —{' '}
          <a href={a.sourceUrl} target="_blank" rel="noreferrer">source</a>
        </span>
      </figcaption>
    </Reveal>
  );
}

/* ───────── Média intégré (chargement à la demande, sans cookie) ───────── */
export function MediaBlock({ id, compact = false }: { id: string; compact?: boolean }) {
  const m = MEDIA_BY_ID[id];
  const [playing, setPlaying] = useState(false);
  if (!m) return null;

  if (m.kind === 'placeholder') {
    return (
      <Reveal className="media media--placeholder">
        <div className="media__placeholder">
          <Headphones size={28} aria-hidden />
          <span className="tag tag--warn">Emplacement réservé — contenu non disponible</span>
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
          <iframe
            src={src}
            title={m.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            className="media__poster"
            onClick={() => { setPlaying(true); audio.setEnabled(false); }}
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
        <p className="media__a11y"><Captions size={14} aria-hidden /> Sous-titres : activés par défaut dans le lecteur lorsqu'ils existent (bouton CC). Transcription : disponible sur YouTube via « Afficher la transcription ».</p>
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
