import { Ear, Heart, HeartHandshake, Brain } from 'lucide-react';
import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { Para, Figure, SciBox, MediaBlock, Reveal, RefLink, FlipCard, SplitWords, ScrollText } from '../components/editorial';
import UnderSurface from '../interactives/UnderSurface';
import { P } from '../data/passages';

const QUESTIONS = ['Un accident de la route ?', 'Un incendie ?', 'Un malaise ?', 'Une chute ?', "Quelqu'un est blessé ?", "Quelqu'un a peur ?", "Quelqu'un attend de l'aide ?", "Quelqu'un est peut-être en train de mourir ?"];

const DIMENSIONS = [
  { id: 'B06', name: 'Sensorielle', Icon: Ear, hint: 'La lumière, les bruits, les odeurs' },
  { id: 'B07', name: 'Émotionnelle', Icon: Heart, hint: 'Une remarque, un regard' },
  { id: 'B08', name: 'Empathique', Icon: HeartHandshake, hint: "La peine d'autrui" },
  { id: 'B09', name: 'Cognitive', Icon: Brain, hint: 'Les pensées qui tournent' },
];

export default function Chapter3() {
  return (
    <ChapterFrame num={3}>
      <div className="wrap joke">
        <SplitWords className="joke__line serif" text="« T'inquiète, c'était juste une blague. »" step={90} />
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
          <Para id="B04" variant="large" />
          <Reveal><p className="muted">Un trait de tempérament, décrit par la recherche — pas une maladie. <RefLink id="aron-1997">Les travaux d'Elaine et Arthur Aron</RefLink></p></Reveal>
          <Para id="B05" />
        </Block>
      </section>

      <section className="strata wrap" aria-label="Les visages de l'hypersensibilité">
        <Reveal><p className="kicker section-kicker">Quatre façons de ressentir plus fort · retournez les cartes</p></Reveal>
        <div className="strata__cards">
          {DIMENSIONS.map(({ id, name, Icon, hint }, i) => (
            <FlipCard
              key={id}
              index={i + 2}
              label={`Dimension ${name.toLowerCase()}`}
              className="flip--dim"
              front={
                <>
                  <span className="dim__icon" aria-hidden="true"><Icon size={34} strokeWidth={1.2} /></span>
                  <span className="dim__name serif">{name}</span>
                  <span className="dim__hint">{hint}</span>
                </>
              }
              back={<span className="dim__text serif">{P[id].text}</span>}
            />
          ))}
        </div>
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
            <Para id="B12" variant="lead" />
          </Split>
        </div>
      </section>

      <section className="wrap interactive-wrap">
        <UnderSurface />
      </section>

      <Figure art="redon" variant="full" caption="Fermer les yeux ne coupe rien : tout continue d'arriver, de l'intérieur." />

      {/* SPS */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Et si « trop ressentir » signifiait aussi remarquer davantage ?</p></Reveal>
        <Split aside={<SciBox refId="acevedo-2018" label="Revue scientifique" />}>
          <Para id="A17" variant="large" />
          <Para id="A18" />
          <Para id="A19" />
        </Split>
        <Split reverse aside={<SciBox refId="aron-1997" label="Aux origines du concept" />}>
          <Reveal className="lexicon">
            <span className="kicker">Lexique</span>
            <p>{P.B21.text}</p>
            <dl>
              <dt>Hyperesthésie</dt><dd>sensibilité exagérée aux stimulations des sens.</dd>
              <dt>Transnosographique</dt><dd>qui se retrouve dans plusieurs catégories de diagnostic, sans en définir une à elle seule.</dd>
            </dl>
          </Reveal>
        </Split>
      </section>

      <ScrollText kicker="Remarquer" text="Le ton d'une voix. Un regard qui se détourne. Un silence qui dure une seconde de trop. Ce que d'autres ne voient pas, certains ne peuvent pas ne pas le voir." art="atkins" tall={2.2} />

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
