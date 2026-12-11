import { ChapterFrame, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, Reveal, ScrollText } from '../components/editorial';
import { SurfaceRelease } from '../interactives/Mood';
import { P } from '../data/passages';

export default function Chapter7() {
  return (
    <ChapterFrame num={7} className="chapter--rise">
      <div className="wrap">
        <BigQuote size="xxl" align="center">Et si ressentir était une forme de résistance ?</BigQuote>
      </div>

      <Block className="measure-center">
        <Reveal><p className="kicker section-kicker">Peut-être qu'être fort, c'est aussi ressentir</p></Reveal>
        <Para id="A33" variant="lead" />
        <Para id="A34" />
      </Block>

      <Figure art="impression" variant="full" />

      <Block className="measure-center">
        <Para id="A35" variant="large" />
        <Para id="B20" />
      </Block>

      <ScrollText text={P.A36.text} tall={2.4} />

      <section className="finale">
        <div className="wrap">
          <Reveal className="finale__echo">
            <p>Et si ressentir trop fort n'était pas une faiblesse, mais une manière de rester humain ?</p>
          </Reveal>
        </div>
      </section>

      <section className="wrap interactive-wrap">
        <SurfaceRelease />
      </section>
    </ChapterFrame>
  );
}
