import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, SciBox, MediaBlock, Reveal } from '../components/editorial';
import EmpathyWaves from '../interactives/EmpathyWaves';

export default function Chapter4() {
  return (
    <ChapterFrame num={4}>
      <div className="wrap">
        <BigQuote size="xl" pid="A22">
          Si certains détails peuvent paraître insignifiants, c'est pourtant à partir d'eux que commence l'empathie.
        </BigQuote>
      </div>

      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Observer les émotions de ses proches</p></Reveal>
        <Split aside={<SciBox refId="acevedo-2014" label="Étude de neuro-imagerie" />}>
          <Para id="A20" variant="large" />
          <Para id="A21" />
        </Split>
      </section>

      <section className="wrap interactive-wrap">
        <EmpathyWaves />
      </section>

      <section className="wrap understand">
        <Reveal className="understand__grid">
          <div className="understand__a">
            <span className="kicker">Comprendre</span>
            <p className="serif">savoir que quelqu'un souffre</p>
          </div>
          <div className="understand__sep" aria-hidden="true" />
          <div className="understand__b">
            <span className="kicker">Ressentir</span>
            <p className="serif">être attentif à son état, reconnaître son émotion, se laisser toucher</p>
          </div>
        </Reveal>
        <Block className="measure-center no-wrap">
          <Para id="A23" variant="large" />
          <Para id="B08" />
        </Block>
      </section>

      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Les chercheuses, à l'écran</p></Reveal>
        <div className="media-row">
          <MediaBlock id="sensitive-brain" />
          <MediaBlock id="acevedo-additude" compact />
        </div>
      </section>
    </ChapterFrame>
  );
}
