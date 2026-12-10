import { P } from '../data/passages';
import { Reveal } from '../components/editorial';
import OceanMap from '../components/OceanMap';
import { useApp } from '../state';

export default function Prologue() {
  const { open } = useApp();
  return (
    <section id="prologue" className="prologue" tabIndex={-1} aria-labelledby="prologue-title">
      <div className="wrap prologue__intro">
        <Reveal><p className="kicker">Prologue · à la surface</p></Reveal>
        <Reveal delay={150}>
          <h2 id="prologue-title" className="prologue__question serif">
            Pourquoi ne sommes-nous pas tous hypersensibles dans un monde marqué par l'hyperviolence et la déshumanisation ?
          </h2>
        </Reveal>
        <Reveal delay={300} className="prologue__sub">
          <p className="serif">Et si notre sensibilité était précisément ce qui nous empêchait de devenir indifférents ?</p>
        </Reveal>
        <Reveal delay={450} className="prologue__chapeau">
          <p className="lead">
            {P.A01.text}
            <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A01' })}>A01</button>
          </p>
        </Reveal>
        <Reveal delay={600} className="prologue__how">
          <p>
            Ce webdocumentaire tresse deux articles écrits à partir d'un même angle et d'un carnet de bord.
            Chaque passage issu de nos textes porte un identifiant discret (<span className="note-marker note-marker--static">A01</span>) :
            sélectionnez-le pour voir sa source, sa page et nos notes de vérification.
          </p>
          <p>
            Sept zones de profondeur vous attendent. Vous pouvez descendre dans l'ordre, ou choisir votre point de plongée sur la carte.
          </p>
        </Reveal>
      </div>

      <div className="wrap prologue__map">
        <Reveal>
          <p className="kicker">Carte de l'océan intérieur</p>
          <h3 className="serif prologue__maptitle">Une topographie des émotions</h3>
        </Reveal>
        <Reveal delay={200}><OceanMap /></Reveal>
      </div>
    </section>
  );
}
