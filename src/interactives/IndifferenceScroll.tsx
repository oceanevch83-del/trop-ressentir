import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Play, Pause, RotateCcw, SkipForward, Heart, MessageCircle, Share2 } from 'lucide-react';
import { useApp } from '../state';
import { audio } from '../audio/engine';

/**
 * Faux fil d'actualité — entièrement fictif, composé pour l'expérience à partir
 * de l'énumération de l'article : « une guerre, un attentat, une personne qui pleure,
 * quelqu'un qui a été agressé. Puis on fait défiler… une recette, une vidéo à but humoristique. »
 * Aucune image réelle : les contenus sensibles sont représentés par des aplats floutés.
 */
type Kind = 'Information' | 'Violence' | 'Divertissement' | 'Publicité' | 'Témoignage' | 'Souffrance';
interface Post { kind: Kind; label: string; text: string; hue: number; sensitive?: boolean }

const POSTS: Post[] = [
  { kind: 'Information', label: 'Actualité · en direct', text: 'Une guerre : nouvelle nuit de frappes, le bilan s’alourdit.', hue: 205, sensitive: true },
  { kind: 'Divertissement', label: 'Vidéo humoristique', text: 'Il essaie de faire un saut périlleux. Ça ne se passe pas comme prévu.', hue: 45 },
  { kind: 'Publicité', label: 'Sponsorisé', text: '−40 % sur toute la collection. Aujourd’hui seulement.', hue: 330 },
  { kind: 'Violence', label: 'Vidéo · contenu sensible', text: 'Un attentat filmé par un passant. Image floutée.', hue: 0, sensitive: true },
  { kind: 'Divertissement', label: 'Recette', text: 'Le gâteau au chocolat en 5 minutes, sans four.', hue: 25 },
  { kind: 'Témoignage', label: 'Témoignage', text: 'Une jeune femme raconte avoir été agressée dans la rue.', hue: 260 },
  { kind: 'Souffrance', label: 'Vidéo', text: 'Une personne pleure devant ce qu’il reste de sa maison.', hue: 210, sensitive: true },
  { kind: 'Publicité', label: 'Sponsorisé', text: 'Votre nouvelle application de méditation. Essai gratuit.', hue: 170 },
  { kind: 'Divertissement', label: 'Tendance', text: 'Le chien qui refuse de sortir sous la pluie.', hue: 50 },
  { kind: 'Information', label: 'Actualité', text: 'Harcèlement : une adolescente de 14 ans, une enquête ouverte.', hue: 220, sensitive: true },
  { kind: 'Divertissement', label: 'Défi', text: 'Le nouveau challenge que tout le monde essaie cette semaine.', hue: 60 },
  { kind: 'Violence', label: 'Vidéo · contenu sensible', text: 'Une bagarre filmée à la sortie d’un lycée. Les rires derrière la caméra.', hue: 355, sensitive: true },
  { kind: 'Publicité', label: 'Sponsorisé', text: 'Le smartphone qui capture chaque détail.', hue: 300 },
  { kind: 'Souffrance', label: 'Appel à l’aide', text: 'Des familles déplacées attendent de l’eau et des soins.', hue: 200, sensitive: true },
  { kind: 'Divertissement', label: 'Recette', text: 'Trois façons de cuisiner les pâtes que vous ne connaissiez pas.', hue: 30 },
  { kind: 'Information', label: 'Actualité · en direct', text: 'Un attentat : les secours sont sur place.', hue: 210, sensitive: true },
];

const TOTAL_MS = 16000;

export default function IndifferenceScroll() {
  const { reducedMotion } = useApp();
  const [phase, setPhase] = useState<'idle' | 'running' | 'paused' | 'stopped'>('idle');
  const [offset, setOffset] = useState(0);
  const [step, setStep] = useState(0);
  const startRef = useRef(0);
  const elapsedRef = useRef(0);
  const raf = useRef(0);
  const ITEM = 132;

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const tick = (now: number) => {
    const elapsed = elapsedRef.current + (now - startRef.current);
    const p = Math.min(1, elapsed / TOTAL_MS);
    // Accélération : le temps accordé à chaque contenu se réduit
    const dist = (Math.pow(p, 2.2) * 34 + p * 4) * ITEM;
    setOffset(dist);
    if (p >= 1) {
      elapsedRef.current = TOTAL_MS;
      setPhase('stopped');
      audio.whoosh();
      return;
    }
    raf.current = requestAnimationFrame(tick);
  };

  const run = () => {
    if (reducedMotion) { setPhase('running'); return; }
    startRef.current = performance.now();
    setPhase('running');
    raf.current = requestAnimationFrame(tick);
  };
  const pause = () => {
    cancelAnimationFrame(raf.current);
    elapsedRef.current += performance.now() - startRef.current;
    setPhase('paused');
  };
  const reset = () => {
    cancelAnimationFrame(raf.current);
    elapsedRef.current = 0;
    setOffset(0);
    setStep(0);
    setPhase('idle');
  };
  const skip = () => { cancelAnimationFrame(raf.current); elapsedRef.current = TOTAL_MS; setOffset(38 * ITEM); setPhase('stopped'); };

  // Mode « animations réduites » : défilement pas à pas
  const nextStep = () => {
    const n = step + 1;
    setStep(n);
    setOffset(n * ITEM);
    audio.bubble(1.4);
    if (n >= 14) setPhase('stopped');
  };

  const seen = Math.min(48, Math.floor(offset / ITEM) + 1);
  const p = Math.min(1, elapsedRef.current / TOTAL_MS);
  const secondsPer = phase === 'idle' ? 4 : Math.max(0.3, 4 * (1 - Math.min(1, offset / (ITEM * 38))) + 0.3);

  return (
    <div className="feed">
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Le scroll de l'indifférence</h3>
        <p>Un fil d'actualité qui défile de plus en plus vite. Information, violence, divertissement, publicité, témoignage : tout se succède.</p>
        <p className="muted small">Fil fictif, composé pour l'expérience. Aucune image réelle ; les contenus sensibles sont floutés et décrits.</p>
      </div>

      <div className="feed__layout">
        <div className={`feed__phone ${phase === 'stopped' ? 'is-stopped' : ''}`}>
          <div className="feed__notch" aria-hidden="true" />
          <div className="feed__viewport" aria-hidden={phase === 'stopped'}>
            <ul className="feed__list" style={{ transform: `translate3d(0, ${-offset}px, 0)` }}>
              {Array.from({ length: 3 }).flatMap((_, r) =>
                POSTS.map((post, i) => (
                  <li key={`${r}-${i}`} className={`post post--${post.kind}`} style={{ height: ITEM - 12 }}>
                    <div
                      className={`post__media ${post.sensitive ? 'is-sensitive' : ''}`}
                      style={{ background: `linear-gradient(135deg, hsl(${post.hue} 45% 32%), hsl(${(post.hue + 40) % 360} 40% 18%))` }}
                    >
                      {post.sensitive && <span className="post__blur">Contenu sensible</span>}
                    </div>
                    <div className="post__body">
                      <span className="post__label">{post.label}</span>
                      <p>{post.text}</p>
                      <span className="post__actions" aria-hidden="true"><Heart size={12} /><MessageCircle size={12} /><Share2 size={12} /></span>
                    </div>
                  </li>
                )),
              )}
            </ul>
          </div>

          <AnimatePresence>
            {phase === 'stopped' && (
              <motion.div
                className="feed__stop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reducedMotion ? 0 : 1.6 }}
                role="status"
              >
                <p className="serif">Quand tout devient visible, est-ce que tout devient encore perceptible ?</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="feed__side">
          <div className="feed__stats" aria-live="off">
            <div><span className="feed__num">{seen}</span><span>contenus vus</span></div>
            <div><span className="feed__num">{secondsPer.toFixed(1)} s</span><span>d'attention par contenu</span></div>
            <div className="feed__bar"><span style={{ transform: `scaleX(${reducedMotion ? Math.min(1, step / 14) : p})` }} /></div>
          </div>
          <div className="feed__controls">
            {phase === 'idle' && <button className="btn btn--primary" onClick={run}><Play size={15} aria-hidden /> Lancer le fil</button>}
            {phase === 'running' && !reducedMotion && <button className="btn" onClick={pause}><Pause size={15} aria-hidden /> Pause</button>}
            {phase === 'running' && reducedMotion && <button className="btn btn--primary" onClick={nextStep}><SkipForward size={15} aria-hidden /> Contenu suivant</button>}
            {phase === 'paused' && <button className="btn btn--primary" onClick={() => { startRef.current = performance.now(); setPhase('running'); raf.current = requestAnimationFrame(tick); }}><Play size={15} aria-hidden /> Reprendre</button>}
            {(phase === 'running' || phase === 'paused') && <button className="btn btn--ghost btn--small" onClick={skip}>Aller à la fin</button>}
            {phase === 'stopped' && <button className="btn" onClick={reset}><RotateCcw size={15} aria-hidden /> Recommencer</button>}
          </div>
          <ul className="feed__legend" aria-label="Types de contenus">
            {(['Information', 'Violence', 'Divertissement', 'Publicité', 'Témoignage', 'Souffrance'] as Kind[]).map((k) => (
              <li key={k} className={`legend--${k}`}>{k}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
