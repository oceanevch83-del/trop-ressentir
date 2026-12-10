import { ChapterFrame, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, MediaBlock, Reveal } from '../components/editorial';
import { useApp } from '../state';

export default function Chapter7() {
  const { open } = useApp();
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

      <Figure art="impression" variant="full" caption="La lumière revient à la surface de l'eau. Une impression — littéralement, ce qui nous a touchés." strength={25} />

      <Block className="measure-center">
        <Para id="A35" variant="large" />
        <Para id="B20" />
      </Block>

      <section className="finale">
        <div className="wrap">
          <Reveal className="finale__text">
            <p className="serif">
              Peut-être que la véritable force n'est donc pas de réussir à ne plus rien ressentir.
            </p>
            <p className="serif finale__strong">
              C'est de ressentir encore, et de faire de cette sensibilité quelque chose qui nous rapproche.
            </p>
            <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A36' })}>A36</button>
          </Reveal>
          <Reveal className="finale__echo" delay={300}>
            <p>Et si ressentir trop fort n'était pas une faiblesse, mais une manière de rester humain ?</p>
            <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A01' })}>A01</button>
          </Reveal>
        </div>
      </section>

      <section className="wrap">
        <MediaBlock id="podcast-equipe" />
      </section>
    </ChapterFrame>
  );
}
