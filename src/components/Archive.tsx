import { useState } from 'react';
import { FileSearch, X } from 'lucide-react';
import { Reveal } from './editorial';
import { useApp } from '../state';

/**
 * Documents d'archive issus de la photographie du carnet de bord.
 * Les transcriptions sont partielles et signalées comme telles.
 */
export function ArchiveLe1() {
  const { open } = useApp();
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <div className="archive">
      <Reveal className="archive__head">
        <span className="kicker">Archive · photographiée dans le carnet de bord</span>
        <h3 className="serif">Le 1 hebdo, n° 530 — « Sommes-nous trop sensibles ? »</h3>
        <p>Mercredi 29 janvier 2025. Le numéro qui a décidé du sujet. En une, une lettre d'Alfred Dreyfus à sa femme ; au sommaire, le regard du psychiatre Christophe André.</p>
      </Reveal>
      <div className="archive__grid">
        <Reveal className="archive__doc">
          <button className="archive__thumb" onClick={() => setZoom('media/archives/le1-530-dreyfus.jpg')} aria-label="Agrandir la colonne « Ce qu'écrivait Alfred Dreyfus à sa femme »">
            <img src="media/archives/le1-530-dreyfus.jpg" alt="Colonne du 1 hebdo : « Ce qu'écrivait Alfred Dreyfus à sa femme »" loading="lazy" />
            <span><FileSearch size={14} aria-hidden /> Agrandir</span>
          </button>
          <div className="archive__text">
            <span className="kicker">Ce qu'écrivait Alfred Dreyfus à sa femme</span>
            <blockquote className="serif">
              « Si c'est de la sensiblerie, oui cent mille fois [oui] ; si c'est de la sensibilité, non il faut [la] lui laisser, mais y joindre l'énergie, [la] volonté persévérante. Et je m'explique : la sensiblerie est une faiblesse […] »
            </blockquote>
            <p className="small muted">Lettre à Lucie Dreyfus, îles du Salut, 16 juillet 1898, publiée dans <em>Lettres d'un innocent</em>, Stock, 1898. Transcription partielle depuis la photographie : les mots entre crochets sont restitués, la suite de la colonne est coupée.</p>
            <button className="linkish small" onClick={() => open({ type: 'library', focus: 'dreyfus-1898' })}>Fiche de la référence</button>
          </div>
        </Reveal>
        <Reveal className="archive__doc archive__doc--sommaire" delay={200}>
          <button className="archive__thumb" onClick={() => setZoom('media/archives/le1-530-sommaire.jpg')} aria-label="Agrandir le sommaire du 1 hebdo n° 530">
            <img src="media/archives/le1-530-sommaire.jpg" alt="Sommaire du 1 hebdo n° 530" loading="lazy" />
            <span><FileSearch size={14} aria-hidden /> Agrandir</span>
          </button>
          <ul className="archive__toc">
            <li><strong>Hypersensible ou ultranombriliste ?</strong> Le regard du psychiatre Christophe André</li>
            <li><strong>Le miroir déformant de l'empathie</strong> L'éclairage de la neuroscientifique Samah Karaki</li>
            <li><strong>Comment la société modèle nos émotions</strong> Entretien avec l'historien Hervé Mazurel</li>
            <li><strong>Une jeunesse si fragile ?</strong> Entretien avec la sociologue Anne Muxel</li>
          </ul>
          <button className="linkish small" onClick={() => open({ type: 'library', focus: 'le1-530' })}>Fiche du numéro</button>
        </Reveal>
      </div>

      {zoom && (
        <div className="archive__zoom" role="dialog" aria-modal="true" aria-label="Archive agrandie" onClick={() => setZoom(null)}>
          <button className="icon-btn archive__zoomclose" onClick={() => setZoom(null)} aria-label="Fermer" autoFocus><X size={18} /></button>
          <img src={zoom} alt="Archive agrandie" />
        </div>
      )}
    </div>
  );
}
