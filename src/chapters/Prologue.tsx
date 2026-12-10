import { P } from '../data/passages';
import { Reveal, SplitWords, Figure, Marquee } from '../components/editorial';
import OceanMap from '../components/OceanMap';
import { MoodTide } from '../interactives/Mood';

export default function Prologue() {
  return (
    <section id="prologue" className="prologue" tabIndex={-1} aria-labelledby="prologue-title">
      <div className="wrap prologue__intro">
        <Reveal><p className="kicker">Prologue · à la surface</p></Reveal>
        <span id="prologue-title">
          <SplitWords
            as="h2"
            className="prologue__question serif"
            text="Pourquoi ne sommes-nous pas tous hypersensibles dans un monde marqué par l'hyperviolence et la déshumanisation ?"
            step={60}
          />
        </span>
        <Reveal delay={300} className="prologue__sub">
          <p className="serif">Et si notre sensibilité était précisément ce qui nous empêchait de devenir indifférents ?</p>
        </Reveal>
        <Reveal delay={450} className="prologue__chapeau">
          <p className="lead">{P.A01.text}</p>
        </Reveal>
      </div>

      <section className="wrap interactive-wrap">
        <MoodTide />
      </section>

      <Figure
        art="legray"
        variant="full"
        caption="Une vague photographiée en 1857, à l'instant où elle se brise. Ce qui nous traverse ne dure parfois qu'une seconde."
      />

      <Marquee words={['peur', 'tendresse', 'colère', 'honte', 'joie', 'fatigue', 'tristesse', 'émerveillement', 'inquiétude', 'douceur']} />

      <div className="wrap prologue__map">
        <Reveal>
          <p className="kicker">Carte de l'océan intérieur</p>
          <h3 className="serif prologue__maptitle">Sept profondeurs. Descendez dans l'ordre, ou choisissez où plonger.</h3>
        </Reveal>
        <Reveal delay={200}><OceanMap /></Reveal>
      </div>
    </section>
  );
}
