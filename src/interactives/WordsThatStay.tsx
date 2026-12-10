import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { P } from '../data/passages';
import { useInView } from '../hooks/useInView';
import { useApp } from '../state';
import { audio } from '../audio/engine';

interface Word {
  w: string;
  x: number; y: number; size: number;
  intro: string;
  passages: string[];
  note?: string;
}

const WORDS: Word[] = [
  {
    w: 'Sois fort.', x: 8, y: 14, size: 3.4,
    intro: "La phrase que l'on adresse à l'enfant tombé dans la cour. Pour nos documents, c'est là que commence « un apprentissage : celui de l'endurcissement » — et une injonction que Julie Berès retrouve chez de jeunes hommes.",
    passages: ['A03', 'A04', 'A07'],
  },
  {
    w: 'Prends sur toi.', x: 58, y: 8, size: 2.6,
    intro: "Une injonction qui ne concerne pas que les hommes, et qui rejoint un monde valorisant « la maîtrise de soi et la capacité à continuer malgré tout ».",
    passages: ['A05', 'A28'],
  },
  {
    w: 'Arrête de pleurer.', x: 30, y: 36, size: 3,
    intro: "Dans nos documents, la formule exacte est « Il faut pas pleurer pour ça ». Elle dessine une idée de la force : celle de « celui qui ne pleure pas, qui encaisse et ne demande rien ».",
    passages: ['A03', 'A05', 'A33'],
    note: 'Formulation du parcours ; dans les textes : « Il faut pas pleurer pour ça ».',
  },
  {
    w: "Ce n'est rien.", x: 70, y: 40, size: 2.8,
    intro: "« Allez, sois fort, c'est rien. » Minimiser ce qui fait mal : l'un des premiers gestes appris.",
    passages: ['A03', 'A05'],
  },
  {
    w: 'Ça va.', x: 12, y: 64, size: 3.8,
    intro: "Deux mots que l'on prononce alors que tout en nous dit le contraire.",
    passages: ['A02'],
  },
  {
    w: "T'inquiète, c'était juste une blague.", x: 44, y: 62, size: 1.7,
    intro: "Une phrase vite oubliée par celui qui la prononce, et qui peut résonner des heures chez une autre personne.",
    passages: ['B01', 'B02'],
  },
  {
    w: "C'était pour rire.", x: 62, y: 82, size: 2.2,
    intro: "Des mots devenus banals, qui accompagnent parfois la violence elle-même.",
    passages: ['B13'],
  },
  {
    w: 'Passe à autre chose.', x: 6, y: 86, size: 2.2,
    intro: "« Il faut être performant, gérer ses émotions, “passer à autre chose”. »",
    passages: ['A28', 'A29'],
  },
];

export default function WordsThatStay() {
  const { reducedMotion, open } = useApp();
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const [sel, setSel] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);

  const pick = (i: number) => {
    setSel(i);
    if (!seen.includes(i)) setSeen([...seen, i]);
    audio.bubble(0.7 + i * 0.06);
  };
  const s = sel !== null ? WORDS[sel] : null;

  return (
    <div className="words" ref={ref}>
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Les mots qui restent</h3>
        <p>Des phrases entendues mille fois. Sélectionnez-les pour découvrir ce qu'en disent nos documents.</p>
        <p className="interactive-count" aria-live="polite">{seen.length} / {WORDS.length} phrases explorées</p>
      </div>

      <div className={`words__stage ${s ? 'has-selection' : ''}`}>
        <ul className="words__cloud" aria-label="Phrases à explorer">
          {WORDS.map((w, i) => (
            <li
              key={w.w}
              style={{ left: `${w.x}%`, top: `${w.y}%`, ['--size' as string]: `${w.size}rem`, ['--i' as string]: i } as React.CSSProperties}
              className={`words__item ${inView ? 'is-in' : ''} ${sel === i ? 'is-sel' : ''} ${seen.includes(i) ? 'is-seen' : ''}`}
            >
              <motion.button
                className="words__btn serif"
                onClick={() => pick(i)}
                aria-pressed={sel === i}
                initial={reducedMotion ? false : { opacity: 0, filter: 'blur(10px)' }}
                animate={inView ? { opacity: sel === null || sel === i ? 1 : 0.28, filter: 'blur(0px)' } : {}}
                transition={{ duration: 1.8, delay: sel === null && !seen.length ? i * 0.45 : 0 }}
              >
                « {w.w} »
              </motion.button>
            </li>
          ))}
        </ul>

        <AnimatePresence mode="wait">
          {s && (
            <motion.div
              key={sel}
              className="words__panel"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.6 }}
              aria-live="polite"
            >
              <button className="icon-btn words__close" onClick={() => setSel(null)} aria-label="Fermer l'explication"><X size={16} /></button>
              <p className="words__phrase serif">« {s.w} »</p>
              <p className="words__intro">{s.intro}</p>
              {s.note && <p className="muted small">{s.note}</p>}
              <div className="words__passages">
                <span className="kicker">Dans nos documents</span>
                {s.passages.map((id) => (
                  <blockquote key={id}>
                    <p>{P[id].text}</p>
                    <button className="note-marker" onClick={() => open({ type: 'note', passageId: id })}>{id}</button>
                  </blockquote>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
