import { useEffect, useRef } from 'react';
import { getDepth, subscribeDepth } from '../hooks/depth';
import { useApp } from '../state';

/**
 * Fond océanique génératif, fixe derrière tout le documentaire :
 * dégradé dépendant de la profondeur, rais de lumière, neige marine et bulles.
 * Respecte « animations réduites » (une image fixe par changement de profondeur).
 */
type Rgb = [number, number, number];
const hex = (h: string): Rgb => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const css = (c: Rgb, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

// Palette : surface → abysse
const TOP = [hex('#246c93'), hex('#23658A'), hex('#123B60'), hex('#0B2440'), hex('#061426')];
const BOTTOM = [hex('#123B60'), hex('#0B2440'), hex('#0B2440'), hex('#061426'), hex('#030c18')];
const ramp = (stops: Rgb[], t: number) => {
  const x = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1);
  const i = Math.floor(x);
  return mix(stops[i], stops[i + 1], x - i);
};

interface Mote { x: number; y: number; r: number; vx: number; vy: number; a: number; bubble: boolean; ph: number }

export default function OceanCanvas({ intensity = 1 }: { intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useApp();
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d', { alpha: false })!;
    let w = 0, h = 0, dpr = 1;
    let motes: Mote[] = [];
    let raf = 0;
    let smoothT = getDepth().t;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, (w * h) / 11000));
      motes = Array.from({ length: count }, () => spawn(true));
    };
    const spawn = (anywhere = false): Mote => {
      const bubble = Math.random() < 0.18;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 10,
        r: bubble ? 1 + Math.random() * 2.6 : 0.4 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.12,
        vy: bubble ? -(0.25 + Math.random() * 0.5) : -(0.03 + Math.random() * 0.12),
        a: 0.15 + Math.random() * 0.5,
        bubble,
        ph: Math.random() * Math.PI * 2,
      };
    };

    const draw = (time: number) => {
      const target = getDepth().t;
      smoothT += (target - smoothT) * (reducedMotion ? 1 : 0.04);
      const t = smoothT;
      const I = intensityRef.current;

      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, css(ramp(TOP, t)));
      g.addColorStop(1, css(ramp(BOTTOM, t)));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Rais de lumière : forts près de la surface, s'éteignent en profondeur
      const light = Math.pow(1 - t, 2.2) * I;
      if (light > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const rays = 7;
        for (let i = 0; i < rays; i++) {
          const sway = reducedMotion ? 0 : Math.sin(time * 0.00012 + i * 1.7) * 60;
          const x0 = (w / rays) * i + w * 0.08 + sway;
          const spread = 90 + (i % 3) * 70;
          const rg = ctx.createLinearGradient(0, 0, 0, h * 0.95);
          const a = (0.05 + (i % 2) * 0.035) * light;
          rg.addColorStop(0, `rgba(181,220,232,${a})`);
          rg.addColorStop(0.6, `rgba(101,175,199,${a * 0.35})`);
          rg.addColorStop(1, 'rgba(101,175,199,0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(x0 - 20, -10);
          ctx.lineTo(x0 + 30, -10);
          ctx.lineTo(x0 + spread + 160, h);
          ctx.lineTo(x0 - spread + 140, h);
          ctx.closePath();
          ctx.fill();
        }
        // Halo de surface
        const halo = ctx.createRadialGradient(w * 0.5, -h * 0.25, 10, w * 0.5, -h * 0.25, h * 1.1);
        halo.addColorStop(0, `rgba(234,245,247,${0.22 * light})`);
        halo.addColorStop(1, 'rgba(234,245,247,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // Lueur des profondeurs (bioluminescence discrète)
      if (t > 0.6) {
        const glow = ctx.createRadialGradient(w * 0.75, h * 0.8, 0, w * 0.75, h * 0.8, h * 0.7);
        glow.addColorStop(0, `rgba(101,175,199,${(t - 0.6) * 0.12})`);
        glow.addColorStop(1, 'rgba(101,175,199,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      }

      // Particules
      for (const m of motes) {
        if (!reducedMotion) {
          m.x += m.vx + Math.sin(time * 0.0006 + m.ph) * 0.08;
          m.y += m.vy;
          if (m.y < -10 || m.x < -10 || m.x > w + 10) Object.assign(m, spawn());
        }
        const alpha = m.a * (0.35 + t * 0.65);
        if (m.bubble) {
          ctx.strokeStyle = `rgba(181,220,232,${alpha * 0.8})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(234,245,247,${alpha * 0.7})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Vignettage
      const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.8);
      v.addColorStop(0, 'rgba(3,10,20,0)');
      v.addColorStop(1, 'rgba(3,10,20,0.55)');
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);
    let unsub: (() => void) | undefined;
    if (reducedMotion) {
      draw(0);
      unsub = subscribeDepth(() => draw(0));
    } else {
      raf = requestAnimationFrame(loop);
    }
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reducedMotion) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      unsub?.();
    };
  }, [reducedMotion]);

  return <canvas ref={ref} className="ocean-canvas" aria-hidden="true" />;
}
