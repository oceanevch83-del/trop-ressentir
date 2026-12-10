import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { P } from '../data/passages';
import { FlipCard } from '../components/editorial';
import { useApp } from '../state';
import { audio } from '../audio/engine';

/**
 * Les mots qui restent — huit cartes.
 * Recto : ce que l'on entend. Verso : ce que la phrase fait à l'intérieur, et ce qu'en dit le récit.
 */
interface Word {
  w: string;
  felt: string;
  intro: string;
  quote: string;
}

const cut = (id: string, n = 190) => {
  const t = P[id]?.text ?? '';
  return t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t;
};

const WORDS: Word[] = [
  {
    w: 'Sois fort.', felt: 'Ravaler ses larmes',
    intro: "On l'adresse à l'enfant tombé dans la cour, le genou blessé, les yeux qui se remplissent de larmes.",
    quote: cut('A04'),
  },
  {
    w: 'Prends sur toi.', felt: 'Tout garder pour soi',
    intro: "Une injonction qui ne concerne pas que les hommes : maîtriser, continuer malgré tout.",
    quote: cut('A05'),
  },
  {
    w: 'Il faut pas pleurer pour ça.', felt: 'Avoir honte de ressentir',
    intro: "La force devient « celui qui ne pleure pas, qui encaisse et ne demande rien ».",
    quote: cut('A33'),
  },
  {
    w: "C'est rien.", felt: 'Douter de sa propre douleur',
    intro: "Minimiser ce qui fait mal : l'un des tout premiers gestes appris.",
    quote: cut('A03'),
  },
  {
    w: 'Ça va.', felt: 'Sourire par-dessus',
    intro: "Deux mots que l'on prononce alors que tout en nous dit le contraire.",
    quote: cut('A02'),
  },
  {
    w: "T'inquiète, c'était juste une blague.", felt: 'Rejouer la scène pendant des heures',
    intro: "Oubliée en quelques secondes par celui qui la dit. Elle résonne longtemps chez l'autre.",
    quote: cut('B02'),
  },
  {
    w: 'Passe à autre chose.', felt: "Ne plus s'autoriser à s'arrêter",
    intro: "Être performant, gérer ses émotions, avancer.",
    quote: cut('A28'),
  },
  {
    w: "C'était pour rire.", felt: 'Se sentir seul·e à avoir mal',
    intro: "Des mots devenus banals, qui accompagnent parfois la violence elle-même.",
    quote: cut('B13'),
  },
];

export default function WordsThatStay() {
  const { reducedMotion } = useApp();
  const [seen, setSeen] = useState<number[]>([]);
  const all = seen.length === WORDS.length;

  const onFlip = (i: number) => (v: boolean) => {
    if (!v || seen.includes(i)) return;
    const next = [...seen, i];
    setSeen(next);
    if (next.length === WORDS.length) setTimeout(() => audio.bloom(), 400);
  };

  return (
    <div className="words">
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Les mots qui restent</h3>
        <p>Des phrases entendues mille fois. Retournez chaque carte : derrière ce que l'on dit, il y a ce que l'on ressent.</p>
        <div className="words__meter" aria-live="polite">
          <span className="words__bar"><span style={{ width: `${(seen.length / WORDS.length) * 100}%` }} /></span>
          <span>{seen.length} / {WORDS.length} cartes retournées</span>
        </div>
      </div>

      <div className="words__grid">
        {WORDS.map((w, i) => (
          <FlipCard
            key={w.w}
            index={i}
            label={`« ${w.w} »`}
            onFlip={onFlip(i)}
            className={seen.includes(i) ? 'is-seen' : ''}
            front={
              <>
                <span className="words__ear kicker">Ce que l'on entend</span>
                <span className="words__phrase serif">« {w.w} »</span>
                <span className="words__hint">Retourner</span>
              </>
            }
            back={
              <>
                <span className="words__ear kicker">Ce que ça fait</span>
                <span className="words__felt serif">{w.felt}</span>
                <span className="words__intro">{w.intro}</span>
                <span className="words__quote">« {w.quote} »</span>
              </>
            }
          />
        ))}
      </div>

      <AnimatePresence>
        {all && (
          <motion.div
            className="words__end"
            initial={reducedMotion ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.4 }}
            role="status"
          >
            <p className="serif">Ces phrases ne disparaissent pas.</p>
            <p className="serif words__end-strong">Elles s'enfoncent.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
