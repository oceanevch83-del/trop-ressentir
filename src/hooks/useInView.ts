import { useEffect, useRef, useState } from 'react';

export function useInView<T extends Element>(opts: { once?: boolean; threshold?: number; rootMargin?: string } = {}) {
  const { once = true, threshold = 0.15, rootMargin = '0px 0px -8% 0px' } = opts;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold, rootMargin]);
  return [ref, inView] as const;
}

/** Parallax doux : renvoie un décalage en px selon la position de l'élément dans la fenêtre */
export function useParallax<T extends HTMLElement>(strength = 40, disabled = false) {
  const ref = useRef<T>(null);
  const [y, setY] = useState(0);
  useEffect(() => {
    if (disabled) { setY(0); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const center = r.top + r.height / 2 - window.innerHeight / 2;
      setY((-center / window.innerHeight) * strength);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [strength, disabled]);
  return [ref, y] as const;
}

/**
 * Progression d'un élément dans la fenêtre : 0 quand son haut atteint le bas de l'écran,
 * 1 quand son bas quitte le haut. Écrit directement une variable CSS (--sp) pour éviter
 * un rendu React à chaque image ; le callback facultatif reçoit la valeur.
 */
export function useScrollVar<T extends HTMLElement>(disabled = false, cb?: (p: number) => void) {
  const ref = useRef<T>(null);
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (disabled) { el.style.setProperty('--sp', '1'); cbRef.current?.(1); return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh)));
      el.style.setProperty('--sp', p.toFixed(4));
      cbRef.current?.(p);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [disabled]);
  return ref;
}
