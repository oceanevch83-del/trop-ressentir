import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Search, ArrowLeft, Play, Headphones, Info } from 'lucide-react';
import { REFERENCES, CATEGORY_LABEL, type Reference } from '../data/references';
import { MEDIA, type MediaItem } from '../data/media';
import { ART } from '../data/art';
import { CHAPTERS } from '../data/chapters';
import { P } from '../data/passages';
import { useApp, scrollToId } from '../state';

type Entry =
  | { kind: 'ref'; id: string; cat: string; title: string; who: string; year?: string; origin: 'pdf' | 'complement'; chapters: number[]; data: Reference }
  | { kind: 'media'; id: string; cat: string; title: string; who: string; year?: string; origin: 'pdf' | 'complement'; chapters: number[]; data: MediaItem }
  | { kind: 'art'; id: string; cat: string; title: string; who: string; year?: string; origin: 'pdf' | 'complement'; chapters: number[]; data: (typeof ART)[string] };

const ART_CHAPTER: Record<string, number> = { voyageur: 1, vague: 2, cri: 3, moine: 6, impression: 7, carnet: 0 };

const VERIF: Record<string, string> = {
  verifie: 'Vérifiée',
  'a-preciser': 'À préciser',
  'non-localise': 'Non localisée',
};

const CATS = [
  { v: 'all', l: 'Tout' },
  { v: 'etude', l: 'Études' },
  { v: 'ouvrage', l: 'Ouvrages' },
  { v: 'presse', l: 'Presse' },
  { v: 'video', l: 'Vidéos' },
  { v: 'audio', l: 'Podcasts & audio' },
  { v: 'citation', l: 'Citations' },
  { v: 'spectacle', l: 'Spectacle' },
  { v: 'film', l: 'Film' },
  { v: 'image', l: 'Œuvres & images' },
  { v: 'lexique', l: 'Lexique' },
  { v: 'piste', l: 'Pistes' },
];

export default function Library({ focus }: { focus?: string }) {
  const { close, reducedMotion } = useApp();
  const [cat, setCat] = useState('all');
  const [origin, setOrigin] = useState<'all' | 'pdf' | 'complement'>('all');
  const [chapter, setChapter] = useState<number>(0);
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<string | null>(focus ?? null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (focus) setSelected(focus); }, [focus]);
  useEffect(() => { if (selected) detailRef.current?.focus(); }, [selected]);

  const entries = useMemo<Entry[]>(() => [
    ...REFERENCES.map((r): Entry => ({ kind: 'ref', id: r.id, cat: r.cat, title: r.title, who: r.authors, year: r.year, origin: r.origin, chapters: r.chapters, data: r })),
    ...MEDIA.filter((m) => m.kind !== 'placeholder').map((m): Entry => ({ kind: 'media', id: m.id, cat: m.kind === 'audio' ? 'audio' : 'video', title: m.title, who: m.author, origin: 'complement', chapters: [m.chapter], data: m })),
    ...Object.values(ART).map((a): Entry => ({ kind: 'art', id: 'art-' + a.id, cat: 'image', title: a.title, who: a.artist, year: a.date, origin: a.id === 'carnet' ? 'pdf' : 'complement', chapters: ART_CHAPTER[a.id] ? [ART_CHAPTER[a.id]] : [], data: a })),
  ], []);

  const list = entries.filter((e) =>
    (cat === 'all' || e.cat === cat) &&
    (origin === 'all' || e.origin === origin) &&
    (!chapter || e.chapters.includes(chapter)) &&
    (!q || (e.title + ' ' + e.who).toLowerCase().includes(q.toLowerCase())),
  );

  const sel = entries.find((e) => e.id === selected);
  const catLabel = (e: Entry) => e.kind === 'ref' ? CATEGORY_LABEL[e.data.cat] : e.kind === 'media' ? (e.cat === 'audio' ? 'Podcast / audio' : 'Vidéo') : 'Œuvre / image';

  const goChapter = (n: number) => {
    close();
    setTimeout(() => scrollToId(CHAPTERS[n - 1].id, reducedMotion), 250);
  };

  return (
    <div className="library">
      <header className="library__head">
        <span className="kicker">Bibliothèque documentaire</span>
        <h2 className="serif">Les sources du récit</h2>
        <p>Références issues de nos documents et recherches complémentaires, distinguées et vérifiées. Chaque fiche renvoie aux chapitres concernés.</p>
      </header>

      <div className="library__filters" role="group" aria-label="Filtres">
        <label className="library__search">
          <Search size={15} aria-hidden />
          <span className="sr-only">Rechercher</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un auteur, un titre…" data-autofocus />
        </label>
        <div className="chips" role="radiogroup" aria-label="Catégorie">
          {CATS.map((c) => (
            <button key={c.v} role="radio" aria-checked={cat === c.v} className={`chip ${cat === c.v ? 'is-on' : ''}`} onClick={() => setCat(c.v)}>{c.l}</button>
          ))}
        </div>
        <div className="library__selects">
          <label>
            Provenance
            <select value={origin} onChange={(e) => setOrigin(e.target.value as typeof origin)}>
              <option value="all">Toutes</option>
              <option value="pdf">Issues de nos PDF</option>
              <option value="complement">Recherches complémentaires</option>
            </select>
          </label>
          <label>
            Chapitre
            <select value={chapter} onChange={(e) => setChapter(Number(e.target.value))}>
              <option value={0}>Tous</option>
              {CHAPTERS.map((c) => <option key={c.num} value={c.num}>{String(c.num).padStart(2, '0')} — {c.title}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className={`library__body ${sel ? 'has-detail' : ''}`}>
        <ul className="library__list" aria-label={`${list.length} résultats`}>
          {list.map((e) => (
            <li key={e.id}>
              <button className={`libitem ${selected === e.id ? 'is-on' : ''}`} onClick={() => setSelected(e.id)}>
                <span className="libitem__cat">{catLabel(e)}</span>
                <span className="libitem__title serif">{e.title}</span>
                <span className="libitem__who">{e.who}{e.year ? ` · ${e.year}` : ''}</span>
                <span className="libitem__tags">
                  <span className={`tag ${e.origin === 'pdf' ? '' : 'tag--complement'}`}>{e.origin === 'pdf' ? 'Nos PDF' : 'Complément'}</span>
                  {e.kind === 'ref' && e.data.verification !== 'verifie' && <span className="tag tag--warn">{VERIF[e.data.verification]}</span>}
                  {e.chapters.map((n) => <span key={n} className="tag tag--ch">Ch. {String(n).padStart(2, '0')}</span>)}
                </span>
              </button>
            </li>
          ))}
          {!list.length && <li className="library__empty">Aucune ressource ne correspond à ces filtres.</li>}
        </ul>

        {sel && (
          <div className="library__detail" ref={detailRef} tabIndex={-1} aria-label="Fiche détaillée">
            <button className="btn btn--ghost btn--small library__back" onClick={() => setSelected(null)}>
              <ArrowLeft size={14} aria-hidden /> Retour à la liste
            </button>
            <span className="kicker">{catLabel(sel)}</span>
            <h3 className="serif">{sel.title}</h3>
            <p className="library__who">{sel.who}{sel.year ? ` — ${sel.year}` : ''}</p>

            {sel.kind === 'ref' && (
              <>
                {sel.data.publication && <p><strong>Publication :</strong> {sel.data.publication}</p>}
                {sel.data.details && <p><strong>Détails :</strong> {sel.data.details}</p>}
                {sel.data.doi && <p><strong>DOI :</strong> {sel.data.doi}</p>}
                <p><strong>Dans le récit :</strong> {sel.data.context}</p>
                <p className={`verif verif--${sel.data.verification}`}>
                  <Info size={14} aria-hidden /> <strong>{VERIF[sel.data.verification]}.</strong> {sel.data.verificationNote ?? 'Informations bibliographiques contrôlées.'}
                </p>
                {sel.data.passages?.length ? (
                  <div className="library__passages">
                    <strong>Passages de nos documents :</strong>
                    {sel.data.passages.map((pid) => P[pid] && (
                      <blockquote key={pid}><p>« {P[pid].text} »</p><cite>{pid} — {P[pid].section}</cite></blockquote>
                    ))}
                  </div>
                ) : null}
                {sel.data.url && (
                  <a className="btn btn--small" href={sel.data.url} target="_blank" rel="noreferrer">Consulter la source <ExternalLink size={13} aria-hidden /></a>
                )}
              </>
            )}
            {sel.kind === 'media' && (
              <>
                <p><strong>Média :</strong> {sel.data.source} · {sel.data.duration}</p>
                <p><strong>Dans le récit :</strong> {sel.data.context}</p>
                <p className="verif verif--verifie"><Info size={14} aria-hidden /> {sel.data.verified}</p>
                <a className="btn btn--small" href={sel.data.url} target="_blank" rel="noreferrer">
                  {sel.data.kind === 'audio' ? <Headphones size={13} aria-hidden /> : <Play size={13} aria-hidden />} Ouvrir sur YouTube <ExternalLink size={13} aria-hidden />
                </a>
              </>
            )}
            {sel.kind === 'art' && (
              <>
                <img className="library__img" src={sel.data.src} alt={sel.data.alt} loading="lazy" />
                <p><strong>Collection :</strong> {sel.data.collection}</p>
                <p><strong>Droits :</strong> {sel.data.license}</p>
                <p><strong>Fonction narrative :</strong> {sel.data.role}</p>
                <a className="btn btn--small" href={sel.data.sourceUrl} target="_blank" rel="noreferrer">Source <ExternalLink size={13} aria-hidden /></a>
              </>
            )}
            {sel.chapters.length > 0 && (
              <div className="library__chapters">
                <strong>Chapitres liés :</strong>
                {sel.chapters.map((n) => (
                  <button key={n} className="chip" onClick={() => goChapter(n)}>{String(n).padStart(2, '0')} — {CHAPTERS[n - 1].title}</button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
