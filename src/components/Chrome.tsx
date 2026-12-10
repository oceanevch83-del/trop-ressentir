import { useEffect, useRef } from 'react';
import { Compass, Library, Volume2, VolumeX, Settings2, FileText } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { useDepth } from '../hooks/depth';
import { useApp, scrollToId } from '../state';
import { audio } from '../audio/engine';

/** Barre supérieure + jauge de profondeur */
export default function Chrome() {
  const { open, sound, setSound, markVisited, setCurrent, reducedMotion } = useApp();
  const d = useDepth();
  const lastChapter = useRef(0);

  useEffect(() => {
    audio.setDepth(d.t);
  }, [d.t]);

  useEffect(() => {
    if (d.chapter !== lastChapter.current) {
      if (d.chapter > 0) {
        markVisited(d.chapter);
        if (lastChapter.current !== 0) audio.whoosh();
      }
      lastChapter.current = d.chapter;
      setCurrent(d.chapter);
    }
  }, [d.chapter, markVisited, setCurrent]);

  const chapter = d.chapter ? CHAPTERS[d.chapter - 1] : null;
  const visible = d.progress > 0.02;
  // Position dans le parcours (les repères de la jauge sont les chapitres)
  const journey = d.chapter ? Math.min(1, (d.chapter - 1 + d.local) / (CHAPTERS.length - 1)) : 0;

  return (
    <>
      <div className={`topbar ${visible ? 'is-visible' : ''}`}>
        <button className="topbar__brand" onClick={() => scrollToId('accueil', reducedMotion)} aria-label="Revenir à l'accueil">
          <span>TROP</span> <span>RESSENTIR</span>
        </button>
        <div className="topbar__where" aria-live="polite">
          {chapter ? (
            <>
              <span className="kicker">{chapter.kicker} · {chapter.zone}</span>
              <span className="topbar__title serif">{chapter.title}</span>
            </>
          ) : (
            <span className="kicker">Prologue</span>
          )}
        </div>
        <nav className="topbar__tools" aria-label="Outils">
          <button className="icon-btn" onClick={() => open({ type: 'map' })} aria-label="Carte de l'océan intérieur" title="Carte des chapitres">
            <Compass size={18} />
          </button>
          <button className="icon-btn" onClick={() => open({ type: 'library' })} aria-label="Bibliothèque documentaire" title="Bibliothèque">
            <Library size={18} />
          </button>
          <button className="icon-btn" onClick={() => open({ type: 'coulisses' })} aria-label="Coulisses : carnet de bord, documents et inventaire" title="Coulisses">
            <FileText size={18} />
          </button>
          <button className="icon-btn" onClick={() => setSound(!sound)} aria-pressed={sound} aria-label={sound ? 'Couper le son' : 'Activer le son'} title={sound ? 'Couper le son' : 'Activer le son'}>
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button className="icon-btn" onClick={() => open({ type: 'settings' })} aria-label="Réglages d'accessibilité" title="Réglages">
            <Settings2 size={18} />
          </button>
        </nav>
        <div className="topbar__progress" style={{ transform: `scaleX(${d.progress})` }} aria-hidden="true" />
      </div>

      <aside className={`gauge ${visible ? 'is-visible' : ''}`} aria-label="Indicateur de profondeur">
        <div className="gauge__value">
          <span className="gauge__num">{d.meters < 10 ? d.meters.toFixed(1) : Math.round(d.meters).toLocaleString('fr-FR')}</span>
          <span className="gauge__unit">m</span>
        </div>
        <div className="gauge__track">
          <div className="gauge__fill" style={{ ['--j' as string]: journey } as React.CSSProperties} />
          {CHAPTERS.map((c, i) => (
            <button
              key={c.id}
              className={`gauge__tick ${d.chapter === c.num ? 'is-current' : ''}`}
              style={{ ['--p' as string]: i / (CHAPTERS.length - 1) } as React.CSSProperties}
              onClick={() => scrollToId(c.id, reducedMotion)}
              aria-label={`Aller au ${c.kicker} : ${c.title}`}
            >
              <span className="gauge__label">{String(c.num).padStart(2, '0')} — {c.zone}</span>
            </button>
          ))}
        </div>
        <span className="gauge__zone">{chapter?.zone ?? 'Surface'}</span>
      </aside>
    </>
  );
}
