import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Ear, Sun, HeartPulse, Users, ScanEye, Wind, Volume2 } from 'lucide-react';
import { P } from '../data/passages';
import { useApp } from '../state';
import { audio } from '../audio/engine';

interface Zone {
  key: string; label: string; icon: typeof Ear; x: number; y: number;
  title: string; text: string; passages: string[];
}

const ZONES: Zone[] = [
  { key: 'sons', label: 'Les sons', icon: Ear, x: 18, y: 22, title: 'Les sons',
    text: "Une sirène sous la fenêtre, en plein cours. Pour la plupart, un bruit de ville ; pour une personne hypersensible, un son qui devient strident, puis une pensée qui ne s'arrête plus.",
    passages: ['B10', 'B11', 'B12'] },
  { key: 'lumiere', label: 'La lumière', icon: Sun, x: 80, y: 18, title: 'La lumière et les sens',
    text: "La dimension sensorielle : la lumière trop vive, les bruits, les odeurs. Les chercheurs parlent de sensibilité au traitement sensoriel.",
    passages: ['B06', 'A18'] },
  { key: 'emotions', label: 'Les émotions', icon: HeartPulse, x: 86, y: 62, title: 'Les émotions',
    text: "La dimension émotionnelle : une remarque, un regard, une tension dans une pièce. Des stimuli internes aussi : pensées, croyances, émotions.",
    passages: ['B07', 'B03'] },
  { key: 'social', label: 'Les interactions', icon: Users, x: 60, y: 88, title: 'Les interactions sociales',
    text: "Le ton de la voix, le regard, le silence qui a suivi : tout est analysé, repassé dans la tête, ressenti encore et encore.",
    passages: ['B01', 'B02'] },
  { key: 'details', label: 'Les détails', icon: ScanEye, x: 10, y: 70, title: "Les détails de l'environnement",
    text: "Tout observer, tout analyser, voir les détails et les sous-entendus que d'autres ne remarquent pas.",
    passages: ['B09', 'A22'] },
];

const FRAGMENTS = ['gênant', 'désagréable', 'irritant', 'strident', 'agressif', 'insoutenable', 'Un accident ?', 'Un incendie ?', 'Un malaise ?', 'Une chute ?', 'Quelqu’un a peur ?', 'Quelqu’un attend de l’aide ?', 'la lumière trop vive', 'une remarque', 'un regard', 'le silence qui a suivi', 'les odeurs', 'une tension dans la pièce'];

export default function UnderSurface() {
  const { reducedMotion, sound } = useApp();
  const [zone, setZone] = useState<string | null>(null);
  const [load, setLoad] = useState(0); // 0 → 1 : accumulation
  const [mode, setMode] = useState<'idle' | 'building' | 'breathing' | 'calm'>('idle');
  const [breath, setBreath] = useState<'in' | 'out'>('in');
  const timers = useRef<number[]>([]);

  useEffect(() => () => { timers.current.forEach(clearTimeout); audio.setHeart(0); }, []);

  const accumulate = () => {
    timers.current.forEach(clearTimeout);
    setMode('building');
    if (sound) audio.siren(6);
    const steps = 18;
    for (let i = 1; i <= steps; i++) {
      timers.current.push(window.setTimeout(() => {
        setLoad(i / steps);
        audio.setHeart(62 + Math.round((i / steps) * 70));
        if (i % 3 === 0) audio.bubble(0.5 + i / steps, 0.08);
      }, i * (reducedMotion ? 120 : 480)));
    }
    timers.current.push(window.setTimeout(() => breathe(), steps * (reducedMotion ? 120 : 480) + 1500));
  };

  const breathe = () => {
    timers.current.forEach(clearTimeout);
    setMode('breathing');
    setLoad(0);
    audio.setHeart(120);
    // 3 cycles : inspirer 4 s, expirer 6 s
    let t = 0;
    for (let c = 0; c < 3; c++) {
      timers.current.push(window.setTimeout(() => setBreath('in'), t));
      t += 4000;
      timers.current.push(window.setTimeout(() => setBreath('out'), t));
      t += 6000;
    }
    // Le cœur ralentit à chaque expiration
    [0, 1, 2].forEach((c) => timers.current.push(window.setTimeout(() => audio.setHeart([104, 82, 66][c]), c * 10000 + 4000)));
    timers.current.push(window.setTimeout(() => { setMode('calm'); audio.setHeart(0); audio.bloom(); }, t));
  };

  const z = ZONES.find((x) => x.key === zone);
  const visibleFragments = Math.floor(load * FRAGMENTS.length);

  return (
    <div className="under">
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Sous la surface</h3>
        <p>Une silhouette, et ce qui l'entoure. Explorez chaque source de stimuli, puis laissez-les s'accumuler — avant de reprendre votre souffle.</p>
        <p className="under__disclaimer">Cette expérience n'est ni un test ni un diagnostic. Elle donne à éprouver ce que décrit ce chapitre.</p>
      </div>

      <div className="under__layout">
        <div className={`under__stage mode-${mode}`} style={{ ['--load' as string]: load, ['--beat' as string]: `${60 / (62 + load * 70)}s` } as React.CSSProperties}>
          <svg viewBox="0 0 400 400" className="under__svg" aria-hidden="true">
            <defs>
              <radialGradient id="body-glow" cx="50%" cy="45%" r="50%">
                <stop offset="0%" stopColor="#65AFC7" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#65AFC7" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="200" cy="200" r="170" fill="url(#body-glow)" />
            {/* Ondes des stimuli */}
            {ZONES.map((zn, i) => (
              <g key={zn.key} className="under__rings" style={{ ['--d' as string]: `${i * 0.6}s` } as React.CSSProperties}>
                {[0, 1, 2].map((k) => (
                  <circle key={k} cx={zn.x * 4} cy={zn.y * 4} r={20 + k * 26} className={`ring ring-${k}`} style={{ opacity: 0.08 + load * 0.35 - k * 0.05 }} />
                ))}
              </g>
            ))}
            {/* Silhouette */}
            <g className="under__body">
              <path d="M200 92c-26 0-44 21-44 47 0 22 13 40 30 46v12c-42 6-74 34-82 74-3 14 7 27 21 27h150c14 0 24-13 21-27-8-40-40-68-82-74v-12c17-6 30-24 30-46 0-26-18-47-44-47z" />
            </g>
            {/* Respiration */}
            {mode === 'breathing' && (
              <circle cx="200" cy="215" r="60" className={`under__breath under__breath--${breath}`} />
            )}
          </svg>

          {/* Fragments de pensée issus de l'article */}
          <div className="under__fragments" aria-hidden="true">
            {FRAGMENTS.slice(0, visibleFragments).map((f, i) => (
              <span key={f} style={{ left: `${(i * 53) % 86 + 4}%`, top: `${(i * 37) % 80 + 8}%`, animationDelay: `${i * 0.2}s` }}>{f}</span>
            ))}
          </div>

          {ZONES.map((zn) => {
            const Icon = zn.icon;
            return (
              <button
                key={zn.key}
                className={`under__hot ${zone === zn.key ? 'is-on' : ''}`}
                style={{ left: `${zn.x}%`, top: `${zn.y}%` }}
                onClick={() => { setZone(zn.key); audio.bubble(1.1); }}
                aria-pressed={zone === zn.key}
              >
                <Icon size={18} aria-hidden />
                <span>{zn.label}</span>
              </button>
            );
          })}

          <AnimatePresence>
            {mode === 'breathing' && (
              <motion.p className="under__breathtext serif" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-live="polite">
                {breath === 'in' ? 'Inspirez…' : 'Expirez…'}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="under__side">
          <div className="under__controls">
            {(mode === 'idle' || mode === 'calm') && (
              <button className="btn btn--primary" onClick={accumulate}><Volume2 size={15} aria-hidden /> Laisser les stimuli s'accumuler</button>
            )}
            {mode === 'building' && (
              <button className="btn btn--primary" onClick={breathe}><Wind size={15} aria-hidden /> Respirer maintenant</button>
            )}
            {mode === 'breathing' && <p className="muted">Respiration guidée : trois cycles, environ trente secondes.</p>}
            {mode === 'calm' && (
              <p className="under__calm serif">« Elles se sentent aussi mieux dans un environnement calme et rassurant. »</p>
            )}
            <p className="muted small">{sound ? "Avec le son : une sirène lointaine, volontairement douce, et un cœur qui s'accélère puis ralentit avec votre souffle." : "Activez le son (en haut à droite) pour entendre le cœur s'accélérer puis ralentir."}</p>
          </div>

          <AnimatePresence mode="wait">
            {z ? (
              <motion.div key={z.key} className="under__card" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} aria-live="polite">
                <span className="kicker">{z.label}</span>
                <h4 className="serif">{z.title}</h4>
                <p>{z.text}</p>
                {z.passages.map((id) => (
                  <blockquote key={id}><p>{P[id].text}</p></blockquote>
                ))}
              </motion.div>
            ) : (
              <motion.p key="hint" className="under__hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                Sélectionnez une zone autour de la silhouette : les sons, la lumière, les émotions, les interactions, les détails.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
