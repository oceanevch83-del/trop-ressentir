import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, SciBox, MediaBlock, Reveal, ScrollText, Marquee } from '../components/editorial';
import WordsThatStay from '../interactives/WordsThatStay';
import { HoldBreath } from '../interactives/Explore';
import { P } from '../data/passages';

export default function Chapter1() {
  return (
    <ChapterFrame num={1}>
      <div className="wrap">
        <BigQuote size="xxl">« Ça va. »</BigQuote>
      </div>
      <Block className="measure-center"><Para id="A02" variant="lead" /></Block>

      {/* La cour de récréation : le texte s'allume au rythme du scroll */}
      <ScrollText kicker="La cour de récréation" text={P.A03.text} />

      <section className="scene wrap" aria-label="L'apprentissage de l'endurcissement">
        <Split
          aside={<Figure art="main" variant="portrait" caption="Une main qui se ferme sur ce qu'elle ressent. S'endurcir, c'est d'abord serrer." />}
        >
          <Reveal className="scene__echo serif" aria-hidden="true">
            <span>« Allez,</span>
            <span>sois fort,</span>
            <span>c'est rien. »</span>
          </Reveal>
          <Para id="A04" variant="large" />
          <Para id="A05" />
        </Split>
      </section>

      <section className="wrap interactive-wrap">
        <WordsThatStay />
      </section>

      <section className="wrap interactive-wrap">
        <HoldBreath />
      </section>

      <Figure art="voyageur" variant="full" caption="Tenir debout, ne rien laisser paraître : l'image romantique d'une force qui tourne le dos. On ne voit pas son visage." />

      {/* Le mythe de la virilité */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Le mythe de la virilité</p></Reveal>
        <Split reverse aside={<SciBox refId="gazale-2017" label="À lire" />}>
          <Para id="A06" variant="large" />
        </Split>
        <div className="media-row">
          <MediaBlock id="gazale-lgl" />
          <MediaBlock id="gazale-f24" compact />
        </div>
      </section>

      {/* La Tendresse */}
      <section className="wrap stage-section">
        <Reveal><p className="kicker section-kicker">Au théâtre : La Tendresse</p></Reveal>
        <Split aside={<SciBox refId="beres-tendresse" label="Sur scène" />}>
          <Para id="A07" variant="large" />
        </Split>
        <div className="media-row">
          <MediaBlock id="tendresse-tgp" />
          <MediaBlock id="beres-orleans" compact />
        </div>
      </section>

      <Marquee tone="deep" words={['cacher sa peur', 'ravaler', 'tenir', 'encaisser', 'ne rien montrer', 'serrer les dents', 'continuer']} />

      <ScrollText kicker="Notre rapport collectif à la vulnérabilité" text={P.A08.text} art="hammershoi" />
    </ChapterFrame>
  );
}
