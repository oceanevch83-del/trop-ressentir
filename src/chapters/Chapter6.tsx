import { ChapterFrame, Split, Block } from '../components/ChapterFrame';
import { BigQuote, Para, Figure, SciBox, MediaBlock, Reveal, ScrollText } from '../components/editorial';
import { Portraits } from '../interactives/Portraits';
import { ProtectSlider, Timeline } from '../interactives/Explore';
import { P } from '../data/passages';

export default function Chapter6() {
  return (
    <ChapterFrame num={6} className="chapter--calm">
      <div className="wrap epigraph">
        <BigQuote size="lg" align="center" cite="Jean-Jacques Rousseau, Julie ou la Nouvelle Héloïse (1761), lettre XXVI">
          « Ô Julie ! Que c'est un fatal présent du ciel qu'une âme sensible ! Celui qui l'a reçu doit s'attendre à n'avoir que peine et douleur sur la terre. »
        </BigQuote>
        <Reveal className="epigraph__note">
          <p>Deux siècles et demi plus tard, la question demeure : la sensibilité est-elle un fardeau — ou autre chose ?</p>
        </Reveal>
      </div>

      <section className="wrap interactive-wrap">
        <Timeline />
      </section>

      <Block className="measure-center">
        <Reveal><p className="kicker section-kicker">La sensibilité contre l'endurcissement</p></Reveal>
        <Para id="A28" variant="lead" />
        <Para id="A29" variant="large" />
      </Block>

      <Figure art="moine" variant="full" caption="Une silhouette minuscule face à l'immensité. Ni fuite, ni indifférence : rester là, et regarder." />

      <section className="wrap">
        <Split aside={<SciBox refId="dejours-1998" label="À lire" />}>
          <Para id="A30" variant="large" />
          <Para id="A31" />
        </Split>
        <div className="media-row">
          <MediaBlock id="dejours-cairn" />
          <MediaBlock id="dejours-souffrance" compact />
        </div>
      </section>

      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Le regard des autres</p></Reveal>
        <Block className="measure-center no-wrap">
          <Para id="B17" variant="large" />
          <Para id="B18" />
          <Para id="B19" />
        </Block>
      </section>

      <ScrollText kicker="Se protéger" text={P.A32.text} art="courbet" tall={2} />

      <section className="wrap interactive-wrap">
        <ProtectSlider />
      </section>

      <section className="wrap interactive-wrap">
        <Portraits />
      </section>

      <section className="wrap">
        <Reveal><p className="kicker section-kicker">Témoignages et paroles</p></Reveal>
        <div className="media-row">
          <MediaBlock id="cca-force" />
          <MediaBlock id="inter-vivre" compact />
        </div>
      </section>
    </ChapterFrame>
  );
}
