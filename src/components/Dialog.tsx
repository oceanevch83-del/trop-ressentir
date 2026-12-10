import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../state';

export default function Dialog({ open, onClose, label, children, variant = 'side' }: {
  open: boolean; onClose: () => void; label: string; children: ReactNode; variant?: 'side' | 'full' | 'center';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useApp();

  useEffect(() => {
    if (!open) return;
    prev.current = document.activeElement as HTMLElement;
    const t = setTimeout(() => {
      const el = ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? ref.current?.querySelector<HTMLElement>('button, a, input, select');
      el?.focus();
    }, 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      prev.current?.focus?.();
    };
  }, [open, onClose]);

  const d = reducedMotion ? 0 : 0.5;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={`dialog dialog--${variant}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: d * 0.8 }}
        >
          <div className="dialog__backdrop" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="dialog__panel"
            initial={variant === 'side' ? { x: 40, opacity: 0 } : { y: 24, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={variant === 'side' ? { x: 40, opacity: 0 } : { y: 24, opacity: 0 }}
            transition={{ duration: d, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <button className="icon-btn dialog__close" onClick={onClose} aria-label="Fermer">
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
