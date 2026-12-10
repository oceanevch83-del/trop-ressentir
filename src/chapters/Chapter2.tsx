import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, SciBox, MediaBlock, Reveal } from '../components/editorial';
import IndifferenceScroll from '../interactives/IndifferenceScroll';
import { P } from '../data/passages';
import { useApp } from '../state';

export default function Chapter2() {
  const { open } = useApp();
  return (
    <ChapterFrame num={2}>
      <div className="wrap surface-lines" aria-hidden="true"><span /><span /><span /></div>

      <Block className="measure-center">
        <Reveal><p className="kicker section-kicker">Quand la souffrance devient ordinaire</p></Reveal>
        <Para id="A09" variant="lead" />
        <Para id="A10" />
      </Block>

      <Figure art="vague" variant="inset" caption="La surface agitée — les barques dans la vague, et au loin une montagne immobile." strength={30} />

      <Block className="measure-center">
        <Para id="A11" variant="large" />
      </Block>

      <section className="wrap interactive-wrap">
        <IndifferenceScroll />
      </section>

      <div className="wrap">
        <BigQuote size="xl" align="center" pid="A15">La voir sans vraiment regarder et l'entendre sans vraiment l'écouter.</BigQuote>
      </div>
      <Block className="measure-center"><Para id="A15" /></Block>

      {/* La recherche */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Ce que dit la recherche</p></Reveal>
        <Split aside={<SciBox refId="guo-2013" label="Étude citée — à corriger" />}>
          <Para id="A12" />
          <Para id="A13" />
          <Para id="A14" variant="large" />
        </Split>
        <Split reverse aside={<SciBox refId="gao-2017" label="Pour nuancer" />}>
          <Reveal className="research-note">
            <p>
              Les mécanismes de désensibilisation restent débattus. Dans l'étude de 2013, une courte exposition à des contenus violents réduit l'activation de régions associées à l'empathie pour la douleur. Une autre étude, en 2017, ne retrouve pas cet effet chez des joueurs exposés de longue date à des jeux vidéo violents. C'est exactement la prudence que demande notre article : la question ne se résume pas à l'idée que « voir de la violence rend insensible ».
            </p>
          </Reveal>
        </Split>
      </section>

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
          <Reveal><button className="note-marker" onClick={() => open({ type: 'note', passageId: 'B16' })}>B16</button></Reveal>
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
          <p className="serif">{P.A16.text} <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A16' })}>A16</button></p>
          <span className="kicker">On plonge.</span>
        </Reveal>
      </div>
    </ChapterFrame>
  );
}
