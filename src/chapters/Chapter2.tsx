import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, SciBox, MediaBlock, Reveal, ScrollText } from '../components/editorial';
import IndifferenceScroll from '../interactives/IndifferenceScroll';
import { P } from '../data/passages';

export default function Chapter2() {
  return (
    <ChapterFrame num={2}>
      <div className="wrap surface-lines" aria-hidden="true"><span /><span /><span /></div>

      <Block className="measure-center">
        <Reveal><p className="kicker section-kicker">Quand la souffrance devient ordinaire</p></Reveal>
        <Para id="A09" variant="lead" />
        <Para id="A10" />
      </Block>

      <Figure art="trombe" variant="inset" />

      <section className="wrap interactive-wrap">
        <IndifferenceScroll />
      </section>

      <ScrollText kicker="Ni cruels, ni insensibles" text={P.A11.text} />

      <div className="wrap">
        <BigQuote size="xl" align="center">La voir sans vraiment regarder et l'entendre sans vraiment l'écouter.</BigQuote>
      </div>
      <Block className="measure-center"><Para id="A15" /></Block>

      {/* La recherche */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Ce que dit la recherche</p></Reveal>
        <Split aside={<SciBox refId="guo-2013" label="L'étude de 2013" />}>
          <Para id="A12" />
          <Para id="A13" />
          <Para id="A14" variant="large" />
        </Split>
      </section>

      <Figure art="mediterranee" variant="full" />

      {/* Un monde qui ne ressent plus */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Un monde qui ne ressent plus</p></Reveal>
        <Block className="measure-center no-wrap">
          <Para id="B13" variant="large" />
          <Para id="B14" />
          <Para id="B15" />
        </Block>
      </section>

      <section className="trap">
        <div className="wrap trap__inner">
          <Reveal><p className="trap__title serif">Le piège est double.</p></Reveal>
          <div className="trap__cols">
            <Reveal className="trap__col">
              <span className="kicker">Ne pas détourner le regard</span>
              <p>Très sensibles à la souffrance des autres, les personnes hypersensibles ressentent souvent le besoin de s'informer et de ne pas détourner le regard.</p>
            </Reveal>
            <Reveal className="trap__col" delay={250}>
              <span className="kicker">S'y épuiser</span>
              <p>Mais elles s'exposent ainsi à des images qui les épuisent, jusqu'à ressentir de la fatigue, de l'irritabilité, des troubles du sommeil, un sentiment d'impuissance…</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="media-row">
          <MediaBlock id="zdnet-fatigue" />
          <MediaBlock id="arte-detox" compact />
        </div>
      </section>

      <div className="wrap transition-line">
        <Reveal>
          <p className="serif">{P.A16.text}</p>
          <span className="kicker">On plonge.</span>
        </Reveal>
      </div>
    </ChapterFrame>
  );
}
