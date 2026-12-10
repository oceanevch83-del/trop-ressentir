import { ArrowUp, Library, FileText, Compass } from 'lucide-react';
import { Reveal } from '../components/editorial';
import { useApp, scrollToId } from '../state';
import { ART } from '../data/art';

export default function Fin() {
  const { open, reducedMotion } = useApp();
  return (
    <footer id="fin" className="fin" tabIndex={-1}>
      <div className="wrap">
        <Reveal className="fin__top">
          <p className="kicker">Surface · 0 m</p>
          <h2 className="serif">TROP RESSENTIR</h2>
          <p className="fin__sub serif">Et si notre sensibilité était précisément ce qui nous empêchait de devenir indifférents ?</p>
          <div className="fin__actions">
            <button className="btn btn--primary" onClick={() => scrollToId('accueil', reducedMotion)}><ArrowUp size={15} aria-hidden /> Revenir au début</button>
            <button className="btn" onClick={() => open({ type: 'map' })}><Compass size={15} aria-hidden /> Carte</button>
            <button className="btn" onClick={() => open({ type: 'library' })}><Library size={15} aria-hidden /> Bibliothèque</button>
            <button className="btn" onClick={() => open({ type: 'coulisses' })}><FileText size={15} aria-hidden /> Coulisses & inventaire</button>
          </div>
        </Reveal>

        <div className="credits">
          <Reveal className="credits__col">
            <h3 className="kicker">Écriture et enquête</h3>
            <p>Amandine Habay<br />Océane Viola–Chotteau</p>
            <p className="muted small">Master 2 — semestre 1. Deux articles et un carnet de bord, à l'origine de chaque passage de ce documentaire.</p>
          </Reveal>
          <Reveal className="credits__col" delay={120}>
            <h3 className="kicker">Images</h3>
            <ul>
              {Object.values(ART).map((a) => (
                <li key={a.id}><em>{a.title}</em> — {a.artist}, {a.date}. {a.license}. <a href={a.sourceUrl} target="_blank" rel="noreferrer">Source</a></li>
              ))}
              <li>Fonds océaniques, particules, silhouettes et cartes : illustrations génératives originales.</li>
            </ul>
          </Reveal>
          <Reveal className="credits__col" delay={240}>
            <h3 className="kicker">Son et médias</h3>
            <p>Ambiance sonore générée en direct (Web Audio), désactivée par défaut. Vidéos et audios intégrés depuis YouTube en mode « sans cookie », chargés uniquement à la demande ; droits réservés à leurs auteurs et diffuseurs.</p>
            <h3 className="kicker">Avertissement</h3>
            <p className="small">Ce webdocumentaire est un travail journalistique. Il ne constitue ni un test, ni un diagnostic, ni un avis médical.</p>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
