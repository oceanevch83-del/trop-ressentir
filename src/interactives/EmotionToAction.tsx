import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { P } from '../data/passages';
import { REF } from '../data/references';
import { useApp } from '../state';
import { audio } from '../audio/engine';

const STEPS = [
  {
    key: 'percevoir', label: 'Percevoir',
    head: "Une sensibilité accrue au traitement des informations",
    passages: ['A18', 'A19'], ref: 'acevedo-2018',
  },
  {
    key: 'ressentir', label: 'Ressentir',
    head: 'Des émotions des proches, vues dans le cerveau',
    passages: ['A20'], ref: 'acevedo-2014',
  },
  {
    key: 'comprendre', label: 'Comprendre',
    head: "Comprendre que quelqu'un souffre ne suffit pas",
    passages: ['A23'], ref: undefined,
  },
  {
    key: 'agir', label: 'Agir',
    head: 'Des comportements prosociaux',
    passages: ['A25', 'A26'], ref: 'li-2023',
  },
] as const;

function Dots({ n, label }: { n: number; label: string }) {
  return (
    <figure className="dots" aria-label={`${label} : ${n} enfants`}>
      <div className="dots__grid" aria-hidden="true">
        {Array.from({ length: n }).map((_, i) => <span key={i} style={{ animationDelay: `${i * 6}ms` }} />)}
      </div>
      <figcaption><strong>{n}</strong> {label}</figcaption>
    </figure>
  );
}

export default function EmotionToAction() {
  const { open, reducedMotion } = useApp();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const step = STEPS[i];

  // « Laisser l'émotion avancer » : l'orbe traverse les étapes toute seule
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (i < STEPS.length - 1) { setI(i + 1); audio.chime(392 * Math.pow(2, [0, 4, 7, 12][i + 1] / 12), 0.1); }
      else { setPlaying(false); audio.bloom(); }
    }, reducedMotion ? 1500 : 4200);
    return () => clearTimeout(id);
  }, [playing, i, reducedMotion]);

  return (
    <div className="flow">
      <div className="interactive-head">
        <span className="kicker">Visualisation interactive</span>
        <h3 className="serif">Percevoir → Ressentir → Comprendre → Agir</h3>
        <p>« La sensibilité peut donc devenir une ressource : ressentir, remarquer, comprendre et parfois agir. » Suivez une émotion, étape par étape.</p>
      </div>

      <div className="flow__track" role="tablist" aria-label="Étapes">
        <svg className="flow__line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M60 20 H690" className="flow__path" />
          <path d="M690 20 H940" className="flow__path flow__path--maybe" />
        </svg>
        {STEPS.map((s, k) => (
          <button
            key={s.key}
            role="tab"
            aria-selected={i === k}
            className={`flow__node ${i === k ? 'is-on' : ''} ${k <= i ? 'is-past' : ''}`}
            onClick={() => { setPlaying(false); setI(k); audio.bubble(0.8 + k * 0.2); }}
          >
            <span className="flow__n">{k + 1}</span>
            <span className="flow__label">{s.label}</span>
          </button>
        ))}
        <span className="flow__maybe" aria-hidden="true">parfois</span>
        <span className="flow__orb" aria-hidden="true" style={{ ['--pos' as string]: i } as React.CSSProperties} />
      </div>
      <div className="flow__play">
        <button className="btn btn--small" onClick={() => { if (!playing) { setI(0); audio.chime(392, 0.1); } setPlaying(!playing); }} aria-pressed={playing}>
          {playing ? 'Arrêter' : "Laisser l'émotion avancer"}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step.key}
          className="flow__panel"
          role="tabpanel"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flow__text">
            <span className="kicker">Étape {i + 1} · {step.label}</span>
            <h4 className="serif">{step.head}</h4>
            {step.passages.map((id) => (
              <p key={id}>{P[id].text}</p>
            ))}
            {step.key === 'agir' && (
              <p className="flow__nuance">
                À noter : selon le résumé de l'étude, les enfants très sensibles sont surtout plus réceptifs à l'influence d'une parentalité négative et de retours négatifs observés. Être « davantage influencé par son environnement » vaut donc dans les deux sens.
              </p>
            )}
          </div>
          <div className="flow__aside">
            {step.key === 'agir' ? (
              <div className="flow__data">
                <span className="kicker">Journal of Experimental Psychology: General, 2023</span>
                <p className="small">Enfants de 3 à 6 ans, deux échantillons indépendants :</p>
                <div className="flow__dots">
                  <Dots n={120} label="enfants — étude 1" />
                  <Dots n={151} label="enfants — étude 2" />
                </div>
              </div>
            ) : step.key === 'comprendre' ? (
              <div className="flow__compare">
                <div><span className="kicker">Comprendre</span><p>savoir que quelqu'un souffre</p></div>
                <div className="flow__plus" aria-hidden="true">+</div>
                <div><span className="kicker">Ressentir</span><p>être attentif à son état, reconnaître son émotion, se laisser toucher</p></div>
              </div>
            ) : null}
            {step.ref && (
              <button className="flow__ref" onClick={() => open({ type: 'library', focus: step.ref })}>
                <span className="kicker">Référence</span>
                <span className="serif">{REF[step.ref].title}</span>
                <span className="small">{REF[step.ref].authors} ({REF[step.ref].year})</span>
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="flow__warning">
        <strong>La sensibilité ne garantit pas automatiquement l'altruisme.</strong>
        <p>« L'hypersensibilité n'est donc ni une faiblesse à corriger, ni une qualité magique : elle ne rend pas automatiquement plus empathique ou plus altruiste. »</p>
      </div>
    </div>
  );
}
