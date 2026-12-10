import Dialog from './Dialog';
import OceanMap from './OceanMap';
import Library from './Library';
import { useApp, scrollToId } from '../state';
import { audio } from '../audio/engine';

const loadAmb = () => { try { return Number(localStorage.getItem('tr:amb') ?? 0.55); } catch { return 0.55; } };

function Settings() {
  const { reducedMotion, setReducedMotion, sound, setSound, volume, setVolume, fontScale, setFontScale } = useApp();
  return (
    <div className="settings">
      <span className="kicker">Réglages</span>
      <h2 className="serif">Adapter l'expérience</h2>
      <p>Ce documentaire ne doit jamais imposer une expérience sensorielle agressive. Ajustez-le librement.</p>
      <div className="setting">
        <div><strong>Animations réduites</strong><p>Supprime les mouvements, le parallax et les apparitions animées. Tous les contenus restent accessibles.</p></div>
        <button className={`switch ${reducedMotion ? 'is-on' : ''}`} role="switch" aria-checked={reducedMotion} onClick={() => setReducedMotion(!reducedMotion)} aria-label="Animations réduites"><span /></button>
      </div>
      <div className="setting">
        <div><strong>Ambiance sonore</strong><p>Houle, battements de cœur, nappes qui changent à chaque profondeur. Casque conseillé. Le son se coupe automatiquement quand une vidéo démarre. Sur iPhone, montez le volume du téléphone.</p></div>
        <button className={`switch ${sound ? 'is-on' : ''}`} role="switch" aria-checked={sound} onClick={() => setSound(!sound)} aria-label="Ambiance sonore"><span /></button>
      </div>
      <div className="setting">
        <label htmlFor="amb"><strong>Ambiance de fond</strong><p>La houle et les nappes. Les petits sons (cartes, bulles, cœur) restent devant.</p></label>
        <input id="amb" type="range" min={0} max={1} step={0.05} defaultValue={loadAmb()} onChange={(e) => { const v = Number(e.target.value); audio.setAmbience(v); try { localStorage.setItem('tr:amb', String(v)); } catch { /* indisponible */ } }} />
      </div>
      <div className="setting">
        <label htmlFor="vol"><strong>Volume général</strong></label>
        <input id="vol" type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
      </div>
      <div className="setting">
        <label htmlFor="fs"><strong>Taille du texte</strong></label>
        <input id="fs" type="range" min={0.9} max={1.3} step={0.05} value={fontScale} onChange={(e) => setFontScale(Number(e.target.value))} />
      </div>
      <p className="muted">Navigation au clavier : Tab pour parcourir, Entrée pour activer, Échap pour fermer un panneau.</p>
    </div>
  );
}

export default function Panels() {
  const { panel, close, reducedMotion } = useApp();
  const t = panel?.type;
  return (
    <>
      <Dialog open={t === 'map'} onClose={close} label="Carte de l'océan intérieur" variant="full">
        <div className="mapdialog">
          <span className="kicker">Carte de l'océan intérieur</span>
          <h2 className="serif">Choisir une profondeur</h2>
          <OceanMap inDialog />
          <div className="mapdialog__extra">
            <button className="btn btn--small btn--ghost" onClick={() => { close(); setTimeout(() => scrollToId('prologue', reducedMotion), 250); }}>Prologue</button>
            <button className="btn btn--small btn--ghost" onClick={() => { close(); setTimeout(() => scrollToId('fin', reducedMotion), 250); }}>Crédits & fin</button>
          </div>
        </div>
      </Dialog>
      <Dialog open={t === 'library'} onClose={close} label="Bibliothèque documentaire" variant="full">
        <Library focus={panel?.type === 'library' ? panel.focus : undefined} />
      </Dialog>
      <Dialog open={t === 'settings'} onClose={close} label="Réglages">
        <Settings />
      </Dialog>
    </>
  );
}

