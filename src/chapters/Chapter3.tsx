import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { Para, Figure, SciBox, MediaBlock, Reveal, RefLink } from '../components/editorial';
import UnderSurface from '../interactives/UnderSurface';
import { P } from '../data/passages';
import { useApp } from '../state';
import { AlertTriangle, ExternalLink } from 'lucide-react';

const QUESTIONS = ['Un accident de la route ?', 'Un incendie ?', 'Un malaise ?', 'Une chute ?', "Quelqu'un est blessé ?", "Quelqu'un a peur ?", "Quelqu'un attend de l'aide ?", "Quelqu'un est peut-être en train de mourir ?"];

const DIMENSIONS = [
  { id: 'B06', name: 'Sensorielle', depth: 'strate 1' },
  { id: 'B07', name: 'Émotionnelle', depth: 'strate 2' },
  { id: 'B08', name: 'Empathique', label: '« cognitive » dans le texte', depth: 'strate 3' },
  { id: 'B09', name: 'Cognitive', depth: 'strate 4' },
];

export default function Chapter3() {
  const { open } = useApp();
  return (
    <ChapterFrame num={3}>
      <div className="wrap joke">
        <Reveal><p className="joke__line serif">« T'inquiète, c'était juste une blague. »</p></Reveal>
        <Block className="measure-center no-wrap">
          <Para id="B01" />
          <Para id="B02" variant="lead" />
        </Block>
      </div>

      {/* Définir */}
      <section className="wrap definition">
        <Reveal className="definition__card">
          <span className="kicker">Définition</span>
          <p className="definition__text serif">« Une sensibilité plus haute que la moyenne, c'est-à-dire une réactivité extrême aux stimuli, qu'ils soient internes (pensée, croyance, émotion) et/ou externes. »</p>
          <p className="definition__src">— <RefLink id="assenheim-2020">Cathy Assenheim, <em>Mon cerveau est hyper</em>, 2020</RefLink></p>
        </Reveal>
        <Block className="measure-center no-wrap">
          <Para id="B03" />
          <Para id="B04" />
          <Reveal className="alert-inline">
            <AlertTriangle size={15} aria-hidden />
            <p>Ce chiffre n'est pas sourcé dans nos documents. La recherche fondatrice d'Elaine et Arthur Aron situe plutôt ce trait autour de 15 à 20 % de la population, et le décrit comme un trait de tempérament, non comme une maladie. <RefLink id="aron-1997">Voir la référence</RefLink></p>
          </Reveal>
          <Para id="B05" />
        </Block>
      </section>

      <section className="strata wrap" aria-label="Les dimensions de l'hypersensibilité">
        {DIMENSIONS.map((d, i) => (
          <Reveal key={d.id} className={`stratum stratum--${i}`} delay={i * 120}>
            <span className="stratum__depth">{d.depth}</span>
            <h4 className="serif">{d.name}{d.label && <small> · {d.label}</small>}</h4>
            <p>{P[d.id].text} <button className="note-marker has-alert-if" onClick={() => open({ type: 'note', passageId: d.id })}>{d.id}</button></p>
          </Reveal>
        ))}
        <Reveal className="strata__note">
          <p className="muted small">Le texte annonce « trois grandes dimensions » mais en décrit quatre, et emploie deux fois le mot « cognitive ». Nous conservons les quatre descriptions et nommons la troisième « empathique », ce qu'elle décrit.</p>
        </Reveal>
      </section>

      {/* La sirène */}
      <section className="siren" aria-label="La sirène des pompiers">
        <div className="wrap siren__inner">
          <Split aside={<Figure art="cri" variant="portrait" caption="Munch écrivait avoir senti « un cri infini traverser la nature ». Une perception qui déborde." />}>
            <Reveal><p className="kicker section-kicker">L'expérience de la sirène</p></Reveal>
            <Para id="B10" variant="large" />
            <Reveal><p className="siren__then serif">Puis vient la pensée : si les secours passent, c'est qu'il se passe quelque chose de grave.</p></Reveal>
            <div className="siren__questions" aria-label="Les pensées qui s'enchaînent">
              {QUESTIONS.map((q, i) => (
                <Reveal key={q} as="div" delay={i * 160} className="siren__q" style={{ ['--i' as string]: i } as React.CSSProperties}>
                  <span className="serif">{q}</span>
                </Reveal>
              ))}
            </div>
            <Reveal><button className="note-marker" onClick={() => open({ type: 'note', passageId: 'B11' })}>B11</button></Reveal>
            <Para id="B12" variant="lead" />
          </Split>
        </div>
      </section>

      <section className="wrap interactive-wrap">
        <UnderSurface />
      </section>

      {/* SPS */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Et si « trop ressentir » signifiait aussi remarquer davantage ?</p></Reveal>
        <Split aside={<SciBox refId="acevedo-2018" label="Revue scientifique citée" />}>
          <Para id="A17" variant="large" />
          <Para id="A18" />
          <Para id="A19" />
        </Split>
        <Split reverse aside={<SciBox refId="aron-1997" label="Aux origines du concept" />}>
          <Reveal className="lexicon">
            <span className="kicker">Lexique · pour le webdocumentaire</span>
            <p>{P.B21.text} <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'B21' })}>B21</button></p>
            <dl>
              <dt>Hyperesthésie</dt><dd>sensibilité exagérée aux stimulations des sens.</dd>
              <dt>Transnosographique</dt><dd>qui se retrouve dans plusieurs catégories de diagnostic, sans en définir une à elle seule.</dd>
            </dl>
            <p className="small">
              Les deux liens de la note d'origine :{' '}
              <a href="https://dictionnaire.lerobert.com/synonymes/hypersensibilite" target="_blank" rel="noreferrer">Le Robert — synonymes <ExternalLink size={11} aria-hidden /></a>{' · '}
              <a href="https://www.synonymo.fr/synonyme/hypersensibilit%C3%A9" target="_blank" rel="noreferrer">Synonymo <ExternalLink size={11} aria-hidden /></a>
            </p>
            <p className="muted small">Les définitions de ces deux termes sont des ajouts éditoriaux, sans source médicale dans nos documents.</p>
          </Reveal>
        </Split>
      </section>

      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Écouter, regarder</p></Reveal>
        <div className="media-row">
          <MediaBlock id="rts-ressentir" />
          <MediaBlock id="tedx-michelon" compact />
        </div>
        <div className="media-row media-row--single">
          <MediaBlock id="clobert-cerveau" compact />
        </div>
      </section>
    </ChapterFrame>
  );
}
