import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, SciBox, MediaBlock, Interlude, Reveal } from '../components/editorial';
import WordsThatStay from '../interactives/WordsThatStay';
import { P } from '../data/passages';
import { useApp } from '../state';

export default function Chapter1() {
  const { open } = useApp();
  return (
    <ChapterFrame num={1}>
      <div className="wrap">
        <BigQuote size="xxl" pid="A02">« Ça va. »</BigQuote>
      </div>
      <Block className="measure-center"><Para id="A02" variant="lead" /></Block>

      {/* La scène de la cour de récréation */}
      <section className="scene wrap" aria-label="La cour de récréation">
        <Split
          aside={
            <Reveal className="scene__echo serif" aria-hidden="true">
              <span>« Allez,</span>
              <span>sois fort,</span>
              <span>c'est rien. »</span>
            </Reveal>
          }
        >
          <Para id="A03" variant="large" />
          <Para id="A04" />
          <Para id="A05" />
        </Split>
      </section>

      <Figure art="voyageur" variant="full" caption="Tenir debout, ne rien laisser paraître : l'image romantique d'une force qui tourne le dos. On ne voit pas son visage." />

      {/* Le mythe de la virilité */}
      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Le mythe de la virilité</p></Reveal>
        <Split reverse aside={<SciBox refId="gazale-2017" label="Ouvrage cité" />}>
          <Para id="A06" />
          <Reveal className="alt-source">
            <p>
              <strong>Source introuvable, alternative identifiée.</strong> L'article cite France Culture sans préciser l'émission.
              Faute de l'avoir localisée, nous proposons deux entretiens vérifiés avec Olivia Gazalé.{' '}
              <button className="linkish" onClick={() => open({ type: 'library', focus: 'france-culture-gazale' })}>Voir la fiche</button>
            </p>
          </Reveal>
        </Split>
        <div className="media-row">
          <MediaBlock id="gazale-lgl" />
          <MediaBlock id="gazale-f24" compact />
        </div>
      </section>

      {/* La Tendresse */}
      <section className="wrap stage-section">
        <Reveal><p className="kicker section-kicker">Au théâtre : La Tendresse</p></Reveal>
        <Split aside={<SciBox refId="beres-tendresse" label="Spectacle cité" />}>
          <Para id="A07" variant="large" />
        </Split>
        <div className="media-row">
          <MediaBlock id="tendresse-tgp" />
          <MediaBlock id="beres-orleans" compact />
        </div>
      </section>

      <section className="wrap interactive-wrap">
        <WordsThatStay />
      </section>

      <Interlude>
        <p className="kicker">Notre rapport collectif à la vulnérabilité</p>
        <p className="interlude__text serif">
          {P.A08.text}
          <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A08' })}>A08</button>
        </p>
      </Interlude>
    </ChapterFrame>
  );
}
