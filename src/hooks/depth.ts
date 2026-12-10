import { useSyncExternalStore } from 'react';
import { CHAPTERS } from '../data/chapters';

export interface DepthState {
  /** profondeur symbolique en mètres */
  meters: number;
  /** profondeur normalisée 0 (surface) → 1 (abysse) */
  t: number;
  /** chapitre courant (0 = prologue) */
  chapter: number;
  /** progression dans le chapitre courant 0 → 1 */
  local: number;
  /** progression globale dans la page */
  progress: number;
}

const MAX = 4000;
let state: DepthState = { meters: 0, t: 0, chapter: 0, local: 0, progress: 0 };
const listeners = new Set<() => void>();
let ticking = false;
let started = false;

const norm = (m: number) => Math.log10(1 + m) / Math.log10(1 + MAX);

function compute() {
  ticking = false;
  const y = window.scrollY + window.innerHeight * 0.45;
  let chapter = 0;
  let local = 0;
  let meters = 0;
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    const el = document.getElementById(CHAPTERS[i].id);
    if (!el) continue;
    const top = el.offsetTop;
    if (y >= top) {
      const h = el.offsetHeight || 1;
      local = Math.min(1, Math.max(0, (y - top) / h));
      chapter = i + 1;
      if (y > top + h && i === CHAPTERS.length - 1) {
        meters = 0; // après l'épilogue : retour à la surface
        local = 1;
      } else if (i === CHAPTERS.length - 1) {
        meters = CHAPTERS[i].depth * Math.pow(1 - local, 1.3);
      } else {
        const a = CHAPTERS[i].depth;
        const b = CHAPTERS[i + 1].depth;
        meters = a + (b - a) * local;
      }
      break;
    }
  }
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docH > 0 ? Math.min(1, window.scrollY / docH) : 0;
  const next = { meters, t: norm(meters), chapter, local, progress };
  if (
    Math.abs(next.meters - state.meters) > 0.5 ||
    next.chapter !== state.chapter ||
    Math.abs(next.progress - state.progress) > 0.002
  ) {
    state = next;
    listeners.forEach((l) => l());
  }
}

function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(compute);
  }
}

export function startDepth() {
  if (started) return;
  started = true;
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  compute();
}

export function getDepth() {
  return state;
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useDepth() {
  return useSyncExternalStore(subscribe, getDepth, getDepth);
}

export function subscribeDepth(l: () => void) {
  return subscribe(l);
}
