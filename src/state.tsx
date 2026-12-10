import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { audio } from './audio/engine';

export type Panel =
  | { type: 'map' }
  | { type: 'library'; focus?: string }
  | { type: 'settings' }
  | null;

interface AppState {
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  sound: boolean;
  setSound: (v: boolean) => void;
  volume: number;
  setVolume: (v: number) => void;
  fontScale: number;
  setFontScale: (v: number) => void;
  panel: Panel;
  open: (p: Panel) => void;
  close: () => void;
  visited: number[];
  markVisited: (n: number) => void;
  current: number;
  setCurrent: (n: number) => void;
  entered: boolean;
  setEntered: (v: boolean) => void;
  mood: string | null;
  setMood: (v: string | null) => void;
}

/** Ce que l'on ressent en arrivant : teinte la lumière de l'océan pendant tout le parcours */
export const MOODS = [
  { id: 'calme', label: 'Calme', color: '#7fd1c7', line: 'une eau tranquille' },
  { id: 'fatigue', label: 'Fatigué·e', color: '#8aa3c9', line: 'une eau lourde' },
  { id: 'inquiet', label: 'Inquiet·e', color: '#c9a86b', line: 'une eau trouble' },
  { id: 'triste', label: 'Triste', color: '#7a9bd6', line: 'une eau profonde' },
  { id: 'curieux', label: 'Curieux·se', color: '#9fe3f2', line: 'une eau claire' },
  { id: 'deborde', label: 'Débordé·e', color: '#d58f9b', line: 'une eau qui déborde' },
  { id: 'rien', label: 'Rien de particulier', color: '#b5dce8', line: 'une eau immobile' },
] as const;

const Ctx = createContext<AppState | null>(null);

const load = <T,>(k: string, d: T): T => {
  try {
    const v = localStorage.getItem('tr:' + k);
    return v === null ? d : (JSON.parse(v) as T);
  } catch {
    return d;
  }
};
const save = (k: string, v: unknown) => {
  try { localStorage.setItem('tr:' + k, JSON.stringify(v)); } catch { /* stockage indisponible */ }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const systemReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [reducedMotion, setRM] = useState<boolean>(() => load('motion', systemReduced));
  const [sound, setSoundState] = useState(false); // toujours désactivé au chargement
  const [volume, setVolumeState] = useState<number>(() => load('volume', 0.6));
  const [fontScale, setFS] = useState<number>(() => load('fs', 1));
  const [panel, setPanel] = useState<Panel>(null);
  const [visited, setVisited] = useState<number[]>(() => load('visited', []));
  const [current, setCurrent] = useState(0);
  const [entered, setEntered] = useState(false);
  const [mood, setMoodState] = useState<string | null>(null);
  const setMood = useCallback((v: string | null) => {
    setMoodState(v);
    const m = MOODS.find((x) => x.id === v);
    document.documentElement.style.setProperty('--mood', m ? m.color : 'var(--sky)');
    document.documentElement.dataset.mood = v ?? '';
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'full';
    save('motion', reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.style.setProperty('--fs', String(fontScale));
    save('fs', fontScale);
  }, [fontScale]);

  useEffect(() => {
    document.body.classList.toggle('locked', panel !== null);
  }, [panel]);

  const setSound = useCallback((v: boolean) => {
    setSoundState(v);
    void audio.setEnabled(v);
  }, []);
  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    audio.setVolume(v);
    save('volume', v);
  }, []);
  const markVisited = useCallback((n: number) => {
    setVisited((prev) => {
      if (prev.includes(n)) return prev;
      const next = [...prev, n].sort();
      save('visited', next);
      return next;
    });
  }, []);
  const open = useCallback((p: Panel) => { setPanel(p); audio.bubble(0.8); }, []);
  const close = useCallback(() => setPanel(null), []);

  const value = useMemo<AppState>(() => ({
    reducedMotion, setReducedMotion: setRM, sound, setSound, volume, setVolume,
    fontScale, setFontScale: setFS, panel, open, close, visited, markVisited,
    current, setCurrent, entered, setEntered, mood, setMood,
  }), [reducedMotion, sound, setSound, volume, setVolume, fontScale, panel, open, close, visited, markVisited, current, entered, mood, setMood]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp hors AppProvider');
  return c;
}

/** Défilement doux vers une ancre, en respectant les préférences de mouvement */
export function scrollToId(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  el.focus?.({ preventScroll: true });
}
