import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Send } from 'lucide-react';
import { MOODS, useApp } from '../state';
import { audio } from '../audio/engine';
import { oceanFx } from '../components/OceanCanvas';

const burstFrom = (el: HTMLElement | null, n = 18) => {
  if (!el) return;
  const r = el.getBoundingClientRect();
  oceanFx.burst(r.left + r.width / 2, r.top + r.height / 2, n);
};

/**
 * Avant de plonger : ce que l'on ressent, là, maintenant.
 * Le choix teinte la lumière de l'océan pendant tout le parcours. Rien n'est enregistré ni interprété.
 */
export function MoodTide() {
  const { mood, setMood, reducedMotion } = useApp();
  const m = MOODS.find((x) => x.id === mood);
  return (
    <div className="mood">
      <p className="kicker">Avant de plonger</p>
      <h3 className="mood__q serif">Qu'est-ce que vous ressentez, là, maintenant&nbsp;?</h3>
      <p className="mood__sub">Choisissez une eau. Sa couleur vous accompagnera jusqu'au fond. Ce n'est pas un test : rien n'est enregistré, rien n'est interprété.</p>
      <div className="mood__bubbles" role="radiogroup" aria-label="Ce que vous ressentez">
        {MOODS.map((x, i) => (
          <motion.button
            key={x.id}
            role="radio"
            aria-checked={mood === x.id}
            className={`mood__b ${mood === x.id ? 'is-on' : ''}`}
            style={{ ['--c' as string]: x.color, ['--i' as string]: i } as React.CSSProperties}
            onPointerEnter={() => audio.tick()}
            onClick={(e) => {
              setMood(x.id);
              audio.chime(330 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14][i] / 12), 0.12);
              burstFrom(e.currentTarget, 16);
            }}
            whileHover={reducedMotion ? undefined : { scale: 1.08 }}
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
          >
            <span className="mood__dot" aria-hidden="true" />
            {x.label}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {m && (
          <motion.p
            key={m.id}
            className="mood__answer serif"
            initial={reducedMotion ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            aria-live="polite"
          >
            Vous plongez avec {m.line}. Regardez : la lumière a déjà changé.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const KEY = 'tr:surface-words';
const loadWords = (): string[] => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') as string[]; } catch { return []; }
};

/**
 * À la remontée : retrouver ce que l'on ressentait en arrivant, et laisser un mot à la surface.
 * Les mots restent sur cet appareil uniquement.
 */
export function SurfaceRelease() {
  const { mood, setMood, reducedMotion } = useApp();
  const first = useRef<string | null>(null);
  const [now, setNow] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [words, setWords] = useState<string[]>(loadWords);
  const [rising, setRising] = useState<{ id: number; w: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (first.current === null && mood) first.current = mood; }, [mood]);
  const start = MOODS.find((x) => x.id === (first.current ?? mood));
  const after = MOODS.find((x) => x.id === now);

  const release = () => {
    const w = text.trim().slice(0, 40);
    if (!w) return;
    const next = [w, ...words].slice(0, 24);
    setWords(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* stockage indisponible */ }
    setRising((r) => [...r, { id: Date.now(), w }]);
    setText('');
    burstFrom(inputRef.current, 26);
    audio.bloom();
  };

  return (
    <div className="surface">
      <div className="surface__then">
        <p className="kicker">Retour à la surface</p>
        {start ? (
          <p className="serif surface__recall">
            Vous êtes arrivé·e avec <span style={{ color: start.color }}>{start.line}</span> — {start.label.toLowerCase()}.
          </p>
        ) : (
          <p className="serif surface__recall">Vous avez traversé sept profondeurs.</p>
        )}
        <h3 className="serif surface__q">Et maintenant&nbsp;?</h3>
        <div className="mood__bubbles mood__bubbles--small" role="radiogroup" aria-label="Ce que vous ressentez maintenant">
          {MOODS.map((x, i) => (
            <button
              key={x.id}
              role="radio"
              aria-checked={now === x.id}
              className={`mood__b ${now === x.id ? 'is-on' : ''}`}
              style={{ ['--c' as string]: x.color, ['--i' as string]: i } as React.CSSProperties}
              onPointerEnter={() => audio.tick()}
              onClick={(e) => { setNow(x.id); setMood(x.id); audio.chime(392 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14][i] / 12), 0.12); burstFrom(e.currentTarget, 12); }}
            >
              <span className="mood__dot" aria-hidden="true" />{x.label}
            </button>
          ))}
        </div>
        {after && start && (
          <p className="surface__diff" aria-live="polite">
            {after.id === start.id
              ? "La même eau qu'au départ. Ce que l'on ressent n'a pas besoin de changer pour compter."
              : `De ${start.line} à ${after.line}. Ce qui bouge en nous, c'est déjà ressentir.`}
          </p>
        )}
      </div>

      <div className="surface__leave">
        <label htmlFor="surface-word" className="serif surface__q2">Laissez un mot à la surface.</label>
        <p className="muted small">Un mot pour ce que vous emportez. Il remontera comme une bulle. Il reste sur cet appareil, personne d'autre ne le lit.</p>
        <form className="surface__form" onSubmit={(e) => { e.preventDefault(); release(); }}>
          <input id="surface-word" ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} maxLength={40} placeholder="tendresse, colère, rien, merci…" autoComplete="off" />
          <button type="submit" className="btn btn--primary" disabled={!text.trim()}><Send size={15} aria-hidden /> Libérer</button>
        </form>
        <div className="surface__sky" aria-label="Vos mots laissés à la surface">
          {words.map((w, i) => (
            <span key={w + i} className="surface__word serif" style={{ ['--i' as string]: i } as React.CSSProperties}>{w}</span>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {!reducedMotion && rising.map((r) => (
          <motion.span
            key={r.id}
            className="surface__rise serif"
            initial={{ opacity: 0, y: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 1, 0], y: -window.innerHeight * 0.8, scale: 1.3, x: [0, 20, -16, 8] }}
            transition={{ duration: 4.5, ease: 'easeOut' }}
            onAnimationComplete={() => setRising((x) => x.filter((y) => y.id !== r.id))}
            aria-hidden="true"
          >
            {r.w}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
