import { useState } from 'react';
import { P } from '../data/passages';
import { useApp } from '../state';
import { Reveal } from '../components/editorial';

/**
 * Portraits typographiques des voix du documentaire.
 * Aucun visage n'est inventé : chaque portrait est une signature graphique (initiales + ondes).
 */
const VOICES = [
  { name: 'Christophe Dejours', role: 'Psychiatre et psychanalyste, spécialiste de la psychodynamique du travail', said: 'Souffrance en France (1998) : les mécanismes sociaux qui conduisent à une tolérance croissante face à la souffrance et à l’injustice.', pid: 'A30', ref: 'dejours-1998' },
  { name: 'Jean-Jacques Rousseau', role: 'Écrivain et philosophe (1712-1778)', said: '« Que c’est un fatal présent du ciel qu’une âme sensible ! » — la citation qui a fait naître ce sujet.', pid: 'C07', ref: 'rousseau-julie' },
  { name: 'Christophe André', role: 'Psychiatre', said: 'Son article dans Le 1 hebdo, « Sommes-nous trop sensibles ? », cite Rousseau : point de départ de l’enquête.', pid: 'C07', ref: 'le1-andre' },
  { name: 'Olivia Gazalé', role: 'Philosophe', said: 'Le « mythe de la virilité » : un idéal qui devient contrainte, des preuves de force et de maîtrise de soi à fournir.', pid: 'A06', ref: 'gazale-2017' },
  { name: 'Julie Berès', role: 'Metteuse en scène', said: 'La Tendresse : de jeunes hommes face à l’injonction d’être forts, et la difficulté de reconnaître leurs faiblesses.', pid: 'A07', ref: 'beres-tendresse' },
  { name: 'Bianca Acevedo', role: 'Chercheuse en neurosciences', said: 'Des liens entre sensibilité, attention, conscience des émotions et empathie, observés en neuro-imagerie.', pid: 'A19', ref: 'acevedo-2018' },
  { name: 'Cathy Assenheim', role: 'Psychologue (neuropsychologie)', said: '« Une sensibilité plus haute que la moyenne, c’est-à-dire une réactivité extrême aux stimuli. »', pid: 'B03', ref: 'assenheim-2020' },
];

const initials = (n: string) => n.split(/[\s-]+/).map((x) => x[0]).slice(0, 2).join('');

export function Portraits() {
  const { open } = useApp();
  const [sel, setSel] = useState(0);
  const v = VOICES[sel];
  return (
    <div className="portraits">
      <div className="interactive-head">
        <span className="kicker">Portraits</span>
        <h3 className="serif">Les voix de l'enquête</h3>
        <p>Les autrices et auteurs sur lesquels s'appuient nos deux articles.</p>
      </div>
      <div className="portraits__layout">
        <ul className="portraits__list">
          {VOICES.map((x, i) => (
            <li key={x.name}>
              <button className={`portrait ${sel === i ? 'is-on' : ''}`} onClick={() => setSel(i)} aria-pressed={sel === i}>
                <span className="portrait__mark" aria-hidden="true"><span>{initials(x.name)}</span></span>
                <span className="portrait__name">{x.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <Reveal className="portraits__card" key={v.name}>
          <span className="portrait__mark portrait__mark--big" aria-hidden="true"><span>{initials(v.name)}</span></span>
          <h4 className="serif">{v.name}</h4>
          <p className="portraits__role">{v.role}</p>
          <p className="portraits__said serif">{v.said}</p>
          <div className="portraits__actions">
            <button className="btn btn--small" onClick={() => open({ type: 'note', passageId: v.pid })}>Passage {v.pid}</button>
            <button className="btn btn--small btn--ghost" onClick={() => open({ type: 'library', focus: v.ref })}>Fiche bibliographique</button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/** Se protéger ≠ devenir indifférent — uniquement des citations de nos textes */
export function ProtectCompare() {
  const { open } = useApp();
  const Q = ({ id, cut }: { id: string; cut?: string }) => (
    <li>
      <p>« {cut ?? P[id].text} »</p>
      <button className="note-marker" onClick={() => open({ type: 'note', passageId: id })}>{id}</button>
    </li>
  );
  return (
    <div className="compare">
      <div className="compare__col compare__col--protect">
        <span className="kicker">Se protéger</span>
        <ul>
          <Q id="B18" cut="Elles se sentent aussi mieux dans un environnement calme et rassurant." />
          <Q id="B19" />
          <Q id="A29" cut="On peut être touché et continuer à avancer, avoir peur et agir malgré cette peur, pleurer et rester solide." />
        </ul>
      </div>
      <div className="compare__center">
        <p className="serif">{P.A32.text}</p>
        <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A32' })}>A32</button>
      </div>
      <div className="compare__col compare__col--indiff">
        <span className="kicker">Devenir indifférent</span>
        <ul>
          <Q id="B13" cut="Face à toutes ces informations, nous devons faire comme si de rien n'était et passer outre." />
          <Q id="A15" cut="La voir sans vraiment regarder et l'entendre sans vraiment l'écouter." />
          <Q id="A35" cut="Des personnes qui voient la souffrance sans plus vraiment la regarder." />
        </ul>
      </div>
    </div>
  );
}
