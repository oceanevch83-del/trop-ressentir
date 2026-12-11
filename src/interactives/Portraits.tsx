import { useState } from 'react';
import { P } from '../data/passages';
import { useApp } from '../state';
import { Reveal } from '../components/editorial';

/**
 * Portraits typographiques des voix du documentaire.
 * Aucun visage n'est inventé : chaque portrait est une signature graphique (initiales + ondes).
 */
const VOICES = [
  { name: 'Christophe Dejours', role: 'Psychiatre et psychanalyste', pid: 'A30', ref: 'dejours-1998' },
  { name: 'Olivia Gazalé', role: 'Philosophe', pid: 'A06', ref: 'gazale-2017' },
  { name: 'Julie Berès', role: 'Metteuse en scène', pid: 'A07', ref: 'beres-tendresse' },
  { name: 'Bianca Acevedo', role: 'Chercheuse en neurosciences', pid: 'A19', ref: 'acevedo-2018' },
  { name: 'Cathy Assenheim', role: 'Psychologue', pid: 'B03', ref: 'assenheim-2020' },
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
        <h3 className="serif">Les voix citées dans nos articles</h3>
        <p>Choisissez un nom pour relire ce que nos articles en disent.</p>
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
          <p className="portraits__said serif">{P[v.pid].text}</p>
          <div className="portraits__actions">
            <button className="btn btn--small btn--ghost" onClick={() => open({ type: 'library', focus: v.ref })}>Fiche bibliographique</button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
