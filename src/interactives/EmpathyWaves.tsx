import { useEffect, useRef, useState } from 'react';
import { Radio, RotateCcw } from 'lucide-react';
import { P } from '../data/passages';
import { useApp } from '../state';
import { audio } from '../audio/engine';

const PEOPLE = [
  { x: 90, label: 'Une émotion', stage: 'Le départ', text: "Quelqu'un souffre, quelque part. Une onde part de lui.", passages: [] as string[] },
  { x: 290, label: 'Percevoir', stage: 'Percevoir', text: "Remarquer. Les détails d'abord — ceux qui peuvent paraître insignifiants.", passages: ['A22'] },
  { x: 490, label: 'Être touché', stage: 'Émotion', text: "Ressentir la peine d'autrui comme si elle était la sienne, parfois sans même connaître la personne.", passages: ['B08'] },
  { x: 690, label: 'Comprendre', stage: 'Compréhension', text: "Comprendre n'est pas ressentir : l'empathie ne s'arrête pas à savoir que quelqu'un souffre.", passages: ['A23'] },
  { x: 890, label: 'Agir', stage: 'Action', text: "Parfois, se laisser suffisamment toucher pour avoir envie d'agir.", passages: ['A24'] },
];

export default function EmpathyWaves() {
  const { reducedMotion, open } = useApp();
  const [r, setR] = useState(0);
  const [running, setRunning] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const raf = useRef(0);
  const MAXR = 900;

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const emit = () => {
    cancelAnimationFrame(raf.current);
    audio.bubble(0.6);
    if (reducedMotion) { setR(MAXR); setSel(1); return; }
    setRunning(true);
    const start = performance.now();
    const loop = (now: number) => {
      const p = Math.min(1, (now - start) / 6500);
      const val = MAXR * (1 - Math.pow(1 - p, 1.6));
      setR(val);
      if (p < 1) raf.current = requestAnimationFrame(loop);
      else setRunning(false);
    };
    raf.current = requestAnimationFrame(loop);
  };

  const reached = PEOPLE.map((p) => r >= p.x - PEOPLE[0].x - 10);

  useEffect(() => {
    // Ouvre automatiquement la dernière étape atteinte pendant la propagation
    const last = reached.lastIndexOf(true);
    if (running && last > 0) { setSel(last); audio.bubble(0.8 + last * 0.15); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reached.filter(Boolean).length]);

  const s = sel !== null ? PEOPLE[sel] : null;

  return (
    <div className="waves">
      <div className="interactive-head">
        <span className="kicker">Expérience interactive</span>
        <h3 className="serif">Les ondes de l'empathie</h3>
        <p>Une émotion se propage. À chaque contact, une étape : percevoir, être touché, comprendre — et parfois agir.</p>
      </div>

      <div className="waves__stage">
        <svg viewBox="0 0 980 320" className="waves__svg" role="img" aria-label="Une onde se propage d'une silhouette à l'autre">
          <defs>
            <linearGradient id="wv" x1="0" x2="1">
              <stop offset="0" stopColor="#B5DCE8" stopOpacity="0.8" />
              <stop offset="1" stopColor="#65AFC7" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <line x1="40" x2="940" y1="250" y2="250" stroke="#B5DCE8" strokeOpacity="0.15" />
          {[0, 1, 2, 3].map((k) => {
            const rr = Math.max(0, r - k * 70);
            return rr > 0 ? (
              <circle key={k} cx={PEOPLE[0].x} cy={170} r={rr} fill="none" stroke="url(#wv)" strokeWidth={1.4 - k * 0.25} opacity={Math.max(0, 0.7 - rr / MAXR * 0.5 - k * 0.12)} />
            ) : null;
          })}
          {PEOPLE.map((p, i) => (
            <g key={i} className={`waves__person ${reached[i] && r > 0 ? 'is-reached' : ''} ${sel === i ? 'is-sel' : ''}`} transform={`translate(${p.x} 170)`}>
              <circle r="46" className="waves__halo" />
              <path d="M0 -62c-13 0-22 10-22 23 0 11 6 20 15 23v6c-21 3-37 17-41 37-1 7 4 13 11 13h74c7 0 12-6 11-13-4-20-20-34-41-37v-6c9-3 15-12 15-23 0-13-9-23-22-23z" className="waves__body" />
            </g>
          ))}
        </svg>
        <ol className="waves__buttons">
          {PEOPLE.map((p, i) => (
            <li key={i} style={{ left: `${(p.x / 980) * 100}%` }}>
              <button
                className={`waves__btn ${reached[i] && r > 0 ? 'is-reached' : ''} ${sel === i ? 'is-sel' : ''}`}
                onClick={() => { setSel(i); audio.bubble(1); }}
                disabled={!(reached[i] && r > 0) && i !== 0}
                aria-pressed={sel === i}
              >
                <span className="waves__idx">{i}</span> {p.label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="waves__controls">
        <button className="btn btn--primary" onClick={emit} disabled={running}>
          {r > 0 ? <><RotateCcw size={15} aria-hidden /> Émettre une nouvelle onde</> : <><Radio size={15} aria-hidden /> Émettre une onde</>}
        </button>
      </div>

      <div className="waves__card" aria-live="polite">
        {s ? (
          <>
            <span className="kicker">{s.stage}</span>
            <h4 className="serif">{s.label}</h4>
            <p>{s.text}</p>
            {s.passages.map((id) => (
              <blockquote key={id}><p>{P[id].text}</p><button className="note-marker" onClick={() => open({ type: 'note', passageId: id })}>{id}</button></blockquote>
            ))}
            {sel === 4 && (
              <p className="waves__caveat">« Cela ne signifie pas forcément qu'une personne hypersensible est plus généreuse ou plus empathique — ce n'est pas une garantie de bonté. » <button className="note-marker" onClick={() => open({ type: 'note', passageId: 'A21' })}>A21</button></p>
            )}
          </>
        ) : (
          <p className="muted">Émettez une onde, puis sélectionnez chaque silhouette touchée.</p>
        )}
      </div>
    </div>
  );
}
