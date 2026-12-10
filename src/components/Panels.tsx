import { useMemo, useState } from 'react';
import { AlertTriangle, Download, FileText, BookOpen } from 'lucide-react';
import Dialog from './Dialog';
import OceanMap from './OceanMap';
import Library from './Library';
import { useApp, scrollToId } from '../state';
import { P, PASSAGES, DOCS, type DocId } from '../data/passages';
import { CHAPTERS, EXTRA_USAGE } from '../data/chapters';
import { REFERENCES } from '../data/references';
import { ART } from '../data/art';

/** Où chaque passage est-il utilisé ? */
export function usageOf(id: string): string[] {
  const out: string[] = [];
  CHAPTERS.forEach((c) => { if (c.passages.includes(id)) out.push(`Ch. ${String(c.num).padStart(2, '0')}`); });
  Object.entries(EXTRA_USAGE).forEach(([k, v]) => { if (v.includes(id)) out.push(k); });
  return out;
}

function NotePanel({ id }: { id: string }) {
  const p = P[id];
  const { open } = useApp();
  if (!p) return null;
  const d = DOCS[p.doc];
  return (
    <div className="note">
      <span className="kicker">Note de lecture · passage {p.id}</span>
      <blockquote className="note__quote serif">« {p.text} »</blockquote>
      <dl className="note__meta">
        <dt>Document</dt><dd>{d.kind} — <em>{d.title}</em></dd>
        <dt>Rubrique</dt><dd>{p.section}</dd>
        <dt>Page du PDF</dt><dd>{p.page} / {d.pages}</dd>
        <dt>Utilisé dans</dt><dd>{usageOf(p.id).join(', ') || '—'}</dd>
      </dl>
      {p.correction && <p className="note__corr"><strong>Correction typographique :</strong> {p.correction}</p>}
      {p.alerte && (
        <p className="note__alert"><AlertTriangle size={15} aria-hidden /> <span><strong>Point de vigilance :</strong> {p.alerte}</span></p>
      )}
      <div className="note__actions">
        <button className="btn btn--small" onClick={() => open({ type: 'doc', doc: p.doc })}><BookOpen size={14} aria-hidden /> Lire le document intégral</button>
        <a className="btn btn--small btn--ghost" href={d.file} target="_blank" rel="noreferrer"><FileText size={14} aria-hidden /> PDF original</a>
      </div>
    </div>
  );
}

function DocPanel({ doc }: { doc: DocId }) {
  const d = DOCS[doc];
  const { open } = useApp();
  const list = PASSAGES.filter((p) => p.doc === doc);
  let lastSection = '';
  return (
    <article className="docreader">
      <span className="kicker">{d.kind} · document source</span>
      <h2 className="serif">{d.title}</h2>
      {d.subtitle && <p className="docreader__sub serif">{d.subtitle}</p>}
      <div className="docreader__actions">
        <a className="btn btn--small" href={d.file} target="_blank" rel="noreferrer"><FileText size={14} aria-hidden /> Ouvrir le PDF original</a>
        <a className="btn btn--small btn--ghost" href={d.file} download><Download size={14} aria-hidden /> Télécharger</a>
      </div>
      <p className="docreader__hint">Version de lecture : texte intégral, dans l'ordre du PDF, avec les corrections typographiques signalées. Cliquez sur un identifiant pour voir où le passage apparaît dans le webdocumentaire.</p>
      {doc === 'C' && (
        <figure className="docreader__fig">
          <img src={ART.carnet.src} alt={ART.carnet.alt} loading="lazy" />
          <figcaption>{ART.carnet.role}</figcaption>
        </figure>
      )}
      {list.map((p) => {
        const head = p.section !== lastSection ? p.section : null;
        lastSection = p.section;
        return (
          <div key={p.id} className={`docreader__p ${p.interne ? 'is-internal' : ''}`}>
            {head && <h3 className="docreader__section">{head}</h3>}
            <p>
              {p.text}{' '}
              <button className="note-marker" onClick={() => open({ type: 'note', passageId: p.id })}>{p.id}</button>
            </p>
          </div>
        );
      })}
    </article>
  );
}

function Coulisses() {
  const { open } = useApp();
  const [tab, setTab] = useState<'carnet' | 'inventaire' | 'verif'>('carnet');
  const alerts = PASSAGES.filter((p) => p.alerte);
  const refIssues = REFERENCES.filter((r) => r.verification !== 'verifie');
  const covered = PASSAGES.filter((p) => usageOf(p.id).length > 0).length;
  const inChapters = useMemo(() => PASSAGES.filter((p) => !p.interne && CHAPTERS.some((c) => c.passages.includes(p.id))).length, []);
  const publicCount = PASSAGES.filter((p) => !p.interne && p.doc !== 'C').length;

  return (
    <div className="coulisses">
      <span className="kicker">Coulisses</span>
      <h2 className="serif">Comment ce documentaire a été fabriqué</h2>
      <div className="tabs" role="tablist" aria-label="Sections des coulisses">
        {([['carnet', 'Carnet de bord'], ['inventaire', 'Inventaire éditorial'], ['verif', 'Points à vérifier']] as const).map(([k, l]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={`tab ${tab === k ? 'is-on' : ''}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === 'carnet' && (
        <div role="tabpanel" className="coulisses__carnet">
          <figure className="coulisses__photo">
            <img src={ART.carnet.src} alt={ART.carnet.alt} loading="lazy" />
            <figcaption>Photographie du carnet de bord — {ART.carnet.role}</figcaption>
          </figure>
          <div className="coulisses__text">
            <p className="coulisses__authors">Carnet de bord — Amandine Habay, Océane Viola–Chotteau</p>
            {['C01', 'C02', 'C03', 'C04', 'C05'].map((id) => (
              <p key={id}>{P[id].text} <button className="note-marker" onClick={() => open({ type: 'note', passageId: id })}>{id}</button></p>
            ))}
            <p className="coulisses__angle serif">« {P.C06.text} »</p>
            {['C07', 'C08'].map((id) => (
              <p key={id}>{P[id].text} <button className="note-marker" onClick={() => open({ type: 'note', passageId: id })}>{id}</button></p>
            ))}
            <h3>Les deux articles</h3>
            <p>Chacune a écrit un article à partir de l'angle commun. Le webdocumentaire les tresse chapitre après chapitre ; les deux textes restent lisibles en intégralité :</p>
            <div className="coulisses__docs">
              {(['A', 'B', 'C'] as DocId[]).map((k) => (
                <button key={k} className="doccard" onClick={() => open({ type: 'doc', doc: k })}>
                  <span className="kicker">{DOCS[k].kind}</span>
                  <span className="serif">{DOCS[k].title}</span>
                  {DOCS[k].subtitle && <span className="doccard__sub">{DOCS[k].subtitle}</span>}
                </button>
              ))}
            </div>
            <h3>Notes de travail</h3>
            <ul className="coulisses__notes">
              {['B00', 'A37', 'B22'].map((id) => <li key={id}>{P[id].text} <span className="muted">({id})</span></li>)}
            </ul>
            <p className="muted">Le carnet évoque une présentation sous forme de Genially : ce webdocumentaire en propose une architecture développée, chapitre par chapitre.</p>
          </div>
        </div>
      )}

      {tab === 'inventaire' && (
        <div role="tabpanel">
          <p className="coulisses__stat">
            <strong>{covered} / {PASSAGES.length}</strong> passages des trois PDF sont intégrés au webdocumentaire.
            {' '}<strong>{inChapters}</strong> d'entre eux sont mis en scène dans les chapitres ({publicCount} passages publiables dans les deux articles), les autres (carnet de bord, notes de travail) dans les coulisses.
          </p>
          <div className="table-wrap">
            <table className="inventory">
              <caption className="sr-only">Inventaire des passages et de leur intégration</caption>
              <thead><tr><th>ID</th><th>Document</th><th>Rubrique</th><th>Début du passage</th><th>Intégré dans</th><th>Note</th></tr></thead>
              <tbody>
                {PASSAGES.map((p) => (
                  <tr key={p.id}>
                    <td><button className="note-marker" onClick={() => open({ type: 'note', passageId: p.id })}>{p.id}</button></td>
                    <td>{p.doc === 'A' ? 'Article 1' : p.doc === 'B' ? 'Article 2' : 'Carnet'} · p.{p.page}</td>
                    <td>{p.section}</td>
                    <td>{p.text.slice(0, 80)}…</td>
                    <td>{usageOf(p.id).join(', ')}</td>
                    <td>{p.alerte ? '⚠ vigilance' : p.correction ? 'corrigé' : p.interne ? 'note interne' : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'verif' && (
        <div role="tabpanel" className="coulisses__verif">
          <p>Nous signalons ici les informations manquantes, incertaines ou à corriger dans les documents d'origine. Rien n'a été inventé pour combler ces manques.</p>
          <h3>Dans les textes</h3>
          <ul>
            {alerts.map((p) => (
              <li key={p.id}><button className="note-marker" onClick={() => open({ type: 'note', passageId: p.id })}>{p.id}</button> {p.alerte}</li>
            ))}
          </ul>
          <h3>Dans les références</h3>
          <ul>
            {refIssues.map((r) => (
              <li key={r.id}><button className="linkish" onClick={() => open({ type: 'library', focus: r.id })}>{r.title}</button> — {r.verificationNote}</li>
            ))}
          </ul>
          <h3>Médias</h3>
          <ul>
            <li>Aucun témoignage audio original n'était fourni. Les témoignages proviennent de reportages vérifiés (RTS, France Télévisions) et sont présentés comme tels.</li>
            <li>Le podcast enregistré le 11 décembre (mentionné dans les notes) dispose d'un emplacement réservé dans l'épilogue.</li>
            <li>La source France Culture sur Olivia Gazalé n'a pas pu être identifiée ; deux entretiens vidéo vérifiés la remplacent, clairement signalés.</li>
            <li>Photographies documentaires : faute de banque d'images aux droits vérifiables, l'imagerie repose sur des œuvres du domaine public et des illustrations génératives originales.</li>
          </ul>
        </div>
      )}
    </div>
  );
}

function Settings() {
  const { reducedMotion, setReducedMotion, sound, setSound, volume, setVolume, fontScale, setFontScale } = useApp();
  return (
    <div className="settings">
      <span className="kicker">Réglages</span>
      <h2 className="serif">Adapter l'expérience</h2>
      <p>Ce documentaire ne doit jamais imposer une expérience sensorielle agressive. Ajustez-le librement.</p>
      <div className="setting">
        <div><strong>Animations réduites</strong><p>Supprime les mouvements, le parallax et les apparitions animées. Tous les contenus restent accessibles.</p></div>
        <button className={`switch ${reducedMotion ? 'is-on' : ''}`} role="switch" aria-checked={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)} aria-label="Animations réduites"><span /></button>
      </div>
      <div className="setting">
        <div><strong>Ambiance sonore</strong><p>Désactivée par défaut. Le son se coupe automatiquement quand une vidéo démarre.</p></div>
        <button className={`switch ${sound ? 'is-on' : ''}`} role="switch" aria-checked={sound} onClick={() => setSound(!sound)} aria-label="Ambiance sonore"><span /></button>
      </div>
      <div className="setting">
        <label htmlFor="vol"><strong>Volume</strong></label>
        <input id="vol" type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
      </div>
      <div className="setting">
        <label htmlFor="fs"><strong>Taille du texte</strong></label>
        <input id="fs" type="range" min={0.9} max={1.3} step={0.05} value={fontScale} onChange={(e) => setFontScale(Number(e.target.value))} />
      </div>
      <p className="muted">Navigation au clavier : Tab pour parcourir, Entrée pour activer, Échap pour fermer un panneau.</p>
    </div>
  );
}

export default function Panels() {
  const { panel, close, reducedMotion } = useApp();
  const t = panel?.type;
  return (
    <>
      <Dialog open={t === 'map'} onClose={close} label="Carte de l'océan intérieur" variant="full">
        <div className="mapdialog">
          <span className="kicker">Carte de l'océan intérieur</span>
          <h2 className="serif">Choisir une profondeur</h2>
          <OceanMap inDialog />
          <div className="mapdialog__extra">
            <button className="btn btn--small btn--ghost" onClick={() => { close(); setTimeout(() => scrollToId('prologue', reducedMotion), 250); }}>Prologue</button>
            <button className="btn btn--small btn--ghost" onClick={() => { close(); setTimeout(() => scrollToId('fin', reducedMotion), 250); }}>Crédits & fin</button>
          </div>
        </div>
      </Dialog>
      <Dialog open={t === 'library'} onClose={close} label="Bibliothèque documentaire" variant="full">
        <Library focus={panel?.type === 'library' ? panel.focus : undefined} />
      </Dialog>
      <Dialog open={t === 'note'} onClose={close} label="Note de lecture">
        {panel?.type === 'note' && <NotePanel id={panel.passageId} />}
      </Dialog>
      <Dialog open={t === 'doc'} onClose={close} label="Document source">
        {panel?.type === 'doc' && <DocPanel doc={panel.doc} />}
      </Dialog>
      <Dialog open={t === 'coulisses'} onClose={close} label="Coulisses" variant="full">
        <Coulisses />
      </Dialog>
      <Dialog open={t === 'settings'} onClose={close} label="Réglages">
        <Settings />
      </Dialog>
    </>
  );
}

