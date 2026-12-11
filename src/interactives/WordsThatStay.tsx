import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FlipCard } from '../components/editorial';
import { useApp } from '../state';
import { audio } from '../audio/engine';

/**
 * Les mots qui restent — huit cartes.
 * Recto : ce que l'on entend. Verso : uniquement des extraits de nos deux articles.
 */
interface Word {
  w: string;
  /** Extrait court (article) */
  felt: string;
  /** Phrase de contexte (article) */
  quote: string;
}

const WORDS: Word[] = [
  { w: 'Sois fort.', felt: 'Alors, il ravale ses larmes et se relève.',
    quote: "Cette scène, qui paraît pourtant banale, raconte le début d'un apprentissage : celui de l'endurcissement." },
  { w: 'Prends sur toi.', felt: 'On apprend à ne pas montrer sa peur, à cacher sa tristesse.',
    quote: 'Ces injonctions ne concernent pas uniquement les hommes.' },
  { w: 'Il faut pas pleurer pour ça.', felt: 'Celui qui ne pleure pas, qui encaisse et ne demande rien.',
    quote: "Mais il existe une autre forme de force : reconnaître ce qui nous atteint, accepter sa vulnérabilité et rester attentif à celle des autres." },
  { w: "C'est rien.", felt: 'Minimiser ce qui nous fait mal.',
    quote: "Il a mal, et pourtant quelqu'un lui dit « Allez, sois fort, c'est rien »." },
  { w: 'Ça va.', felt: 'Alors que tout en nous dit le contraire.',
    quote: "Pour ne pas déranger, ou simplement parce qu'on a appris qu'il fallait continuer même quand quelque chose en nous voulait s'arrêter." },
  { w: "T'inquiète, c'était juste une blague.", felt: 'Elle peut résonner pendant des heures.',
    quote: 'Le ton de la voix, le regard, le silence qui a suivi : tout est analysé, repassé dans la tête, ressenti encore et encore.' },
  { w: 'Passe à autre chose.', felt: 'La capacité à continuer malgré tout.',
    quote: 'Mais être sensible ne signifie pas être incapable de faire face.' },
  { w: "C'était pour rire.", felt: "Faire comme si de rien n'était et passer outre.",
    quote: "Elle souffre de la violence qu'elle voit, mais aussi de ne pas pouvoir exprimer ce qu'elle ressent." },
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
                <span className="words__felt serif">«&nbsp;{w.felt}&nbsp;»</span>
                <span className="words__quote">{w.quote}</span>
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
            <p className="serif">Avec le temps, on apprend à ne pas montrer sa peur, à cacher sa tristesse et à minimiser ce qui nous fait mal.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
