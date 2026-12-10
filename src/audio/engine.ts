/**
 * Moteur sonore génératif (Web Audio API) — aucune piste externe.
 * Ambiance aquatique : bruit brun filtré, houle lente, drone grave.
 * Ne démarre jamais seul : uniquement après une action volontaire (toggle son).
 */
class OceanAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private swell: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private started = false;
  private volume = 0.6;
  enabled = false;

  private ensure() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);
    return ctx;
  }

  private buildAmbience() {
    const ctx = this.ctx!;
    // Bruit brun
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.2;
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 900;
    this.filter.Q.value = 0.4;

    this.swell = ctx.createGain();
    this.swell.gain.value = 0.55;

    // Houle : LFO très lent sur le gain
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.25;
    lfo.connect(lfoGain).connect(this.swell.gain);

    src.connect(this.filter).connect(this.swell).connect(this.master!);

    // Drone grave
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.035;
    [55, 82.4].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      o.detune.value = i ? 6 : -4;
      o.connect(this.droneGain!);
      o.start();
    });
    this.droneGain.connect(this.master!);

    src.start();
    lfo.start();
    this.started = true;
  }

  async setEnabled(on: boolean) {
    this.enabled = on;
    if (on) {
      const ctx = this.ensure();
      if (ctx.state === 'suspended') await ctx.resume();
      if (!this.started) this.buildAmbience();
      this.master!.gain.cancelScheduledValues(ctx.currentTime);
      this.master!.gain.setTargetAtTime(this.volume * 0.5, ctx.currentTime, 1.2);
    } else if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4);
    }
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.enabled && this.ctx && this.master) {
      this.master.gain.setTargetAtTime(v * 0.5, this.ctx.currentTime, 0.3);
    }
  }

  /** 0 = surface, 1 = abysse : le son s'assourdit avec la profondeur */
  setDepth(t: number) {
    if (!this.ctx || !this.filter || !this.droneGain) return;
    const f = 1400 * Math.pow(1 - t, 1.6) + 260;
    this.filter.frequency.setTargetAtTime(f, this.ctx.currentTime, 1.5);
    this.droneGain.gain.setTargetAtTime(0.02 + t * 0.05, this.ctx.currentTime, 2);
  }

  /** Petite bulle : retour sonore discret des interactions */
  bubble(pitch = 1) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(380 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(900 * pitch, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.3);
  }

  /** Transition entre chapitres : souffle filtré qui descend */
  whoosh() {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ctx.createBufferSource();
    s.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(1800, t);
    f.frequency.exponentialRampToValueAtTime(220, t + 1.8);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
    s.connect(f).connect(g).connect(this.master);
    s.start(t);
  }

  /**
   * Sirène lointaine et douce (chapitre 3), jamais forte :
   * deux tons alternés, filtrés, avec effet d'approche puis d'éloignement.
   */
  siren(duration = 5) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    for (let i = 0; i < duration * 1.5; i++) {
      o.frequency.setValueAtTime(i % 2 ? 587 : 440, t + i / 1.5);
    }
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + duration * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    o.connect(f).connect(g).connect(this.master);
    o.start(t);
    o.stop(t + duration + 0.1);
  }
}

export const audio = new OceanAudio();
