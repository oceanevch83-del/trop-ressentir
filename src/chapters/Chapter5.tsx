import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, SciBox, Reveal } from '../components/editorial';
import EmotionToAction from '../interactives/EmotionToAction';

export default function Chapter5() {
  return (
    <ChapterFrame num={5}>
      <Block className="measure-center">
        <Reveal><p className="kicker section-kicker">De l'émotion à l'altruisme</p></Reveal>
        <Para id="A24" variant="lead" />
        <Para id="A25" />
      </Block>

      <section className="wrap interactive-wrap">
        <EmotionToAction />
      </section>

      <section className="wrap">
        <Split aside={<SciBox refId="li-2023" label="L'étude de 2023" />}>
          <Para id="A26" variant="large" />
        </Split>
      </section>

      <div className="wrap">
        <BigQuote size="xl" align="right" pid="A27">
          Ressentir, remarquer, comprendre et parfois agir.
        </BigQuote>
      </div>

      <Block className="measure-center">
        <Para id="A21" />
      </Block>
    </ChapterFrame>
  );
}
