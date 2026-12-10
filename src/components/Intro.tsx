import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Compass, Library, Headphones, VolumeX } from 'lucide-react';
import { useApp, scrollToId } from '../state';
import { audio } from '../audio/engine';

/**
 * Introduction cinématographique : l'océan (fond génératif) occupe l'écran,
 * le titre apparaît lettre à lettre, puis la phrase d'accroche et l'invitation à plonger.
 */
export default function Intro() {
  const { reducedMotion, open, setSound, setEntered } = useApp();
  const [diving, setDiving] = useState(false);
  const [stage, setStage] = useState(reducedMotion ? 3 : 0);

  useEffect(() => {
    if (reducedMotion) { setStage(3); return; }
    const ts = [setTimeout(() => setStage(1), 600), setTimeout(() => setStage(2), 2600), setTimeout(() => setStage(3), 4200)];
    return () => ts.forEach(clearTimeout);
  }, [reducedMotion]);

  const dive = (withSound: boolean) => {
    setSound(withSound);
    if (withSound) setTimeout(() => audio.whoosh(), 120);
    setEntered(true);
    if (reducedMotion) { scrollToId('prologue', true); return; }
    setDiving(true);
    setTimeout(() => scrollToId('prologue', true), 900);
    setTimeout(() => setDiving(false), 2200);
  };

  const word = (w: string, delay: number) => (
    <span className="intro__word" aria-hidden="true">
      {w.split('').map((ch, i) => (
        <motion.span
          key={i}
          initial={reducedMotion ? false : { opacity: 0, y: 40, filter: 'blur(14px)' }}
          animate={stage >= 1 ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1.6, delay: delay + i * 0.09, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );

  return (
    <header className="intro" id="accueil">
      <div className="intro__veil" aria-hidden="true" />
      <div className="intro__content">
        <p className="kicker intro__kicker">Un webdocumentaire sur l'hypersensibilité</p>
        <h1 className="intro__title" aria-label="Trop ressentir">
          {word('TROP', 0)}
          {word('RESSENTIR', 0.5)}
        </h1>
        <motion.p
          className="intro__tagline serif"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={stage >= 2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.8 }}
        >
          « Il y a ceux qui apprennent à ne plus rien ressentir.
          <br />
          Et ceux qui n'y arrivent pas. »
        </motion.p>
        <motion.div
          className="intro__actions"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={stage >= 3 ? { opacity: 1 } : {}}
          transition={{ duration: 1.4 }}
        >
          <div className="intro__dive">
          <button className="btn btn--primary intro__cta" onClick={() => dive(true)}>
            <Headphones size={17} aria-hidden /> Plonger dans l'expérience <ChevronDown size={16} aria-hidden />
          </button>
          <button className="btn btn--ghost intro__silent" onClick={() => dive(false)}>
            <VolumeX size={15} aria-hidden /> Plonger en silence
          </button>
          </div>
          <div className="intro__secondary">
            <button className="btn btn--ghost btn--small" onClick={() => open({ type: 'map' })}>
              <Compass size={15} aria-hidden /> Accès direct aux chapitres
            </button>
            <button className="btn btn--ghost btn--small" onClick={() => open({ type: 'library' })}>
              <Library size={15} aria-hidden /> Bibliothèque
            </button>
          </div>
          <p className="intro__note">Avec le son : houle, battements de cœur, nappes qui changent à chaque profondeur. Casque conseillé, volume du téléphone monté. Vous pourrez couper le son à tout moment.</p>
        </motion.div>
      </div>
      <div className="intro__scrollhint" aria-hidden="true"><span /></div>

      <AnimatePresence>
        {diving && (
          <motion.div
            className="dive"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            aria-hidden="true"
          >
            {Array.from({ length: 28 }).map((_, i) => (
              <motion.span
                key={i}
                className="dive__bubble"
                style={{ left: `${(i * 37) % 100}%`, width: 6 + (i % 5) * 5, height: 6 + (i % 5) * 5 }}
                initial={{ y: '110vh', opacity: 0 }}
                animate={{ y: '-20vh', opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.6 + (i % 4) * 0.3, delay: (i % 7) * 0.06, ease: 'easeOut' }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
