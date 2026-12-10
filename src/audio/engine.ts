/**
 * Moteur sonore génératif (Web Audio API) — aucune piste externe.
 *
 * Couches permanentes : houle (bruit brun dont le filtre « respire » comme des vagues),
 * bulles aléatoires, nappe harmonique qui change d'accord à chaque chapitre.
 * Couches propres à certains chapitres : rumeur d'écrans (ch. 2), battement de cœur (ch. 3),
 * chants graves lointains dans les profondeurs (ch. 4–6).
 *
 * Ne démarre jamais seul : uniquement après un choix explicite de la personne.
 * Sur iPhone, l'interrupteur silencieux coupe Web Audio : on bascule la session audio
 * en mode « lecture » (audioSession + élément <audio> muet en boucle) au moment du clic.
 */

type Chord = number[];

/** Accords (fréquences en Hz) de la nappe, du rivage à la remontée */
const CHORDS: Record<number, Chord> = {
  0: [110, 164.81, 220, 277.18],        // surface — la majeur ouvert
  1: [98, 146.83, 196, 246.94],         // rivage — sol, un peu retenu
  2: [87.31, 130.81, 207.65, 261.63],   // surface agitée — fa avec tension
  3: [73.42, 110, 174.61, 220],         // crépuscule — ré mineur
  4: [65.41, 98, 155.56, 233.08],       // courants — do mineur 7
  5: [61.74, 92.5, 146.83, 220],        // abysses — si, suspendu
  6: [55, 82.41, 130.81, 164.81],       // fond calme — la mineur, très grave
  7: [82.41, 123.47, 207.65, 329.63],   // remontée — mi majeur, lumineux
};

class OceanAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private comp: DynamicsCompressorNode | null = null;
  private waveFilter: BiquadFilterNode | null = null;
  private waveGain: GainNode | null = null;
  private underFilter: BiquadFilterNode | null = null;
  /** Deux bus séparés : l'ambiance reste en retrait, les petits sons passent devant */
  private ambBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private ambLevel = (() => { try { return Number(localStorage.getItem('tr:amb') ?? 0.55); } catch { return 0.55; } })();
  private padGain: GainNode | null = null;
  private padOsc: OscillatorNode[] = [];
  private murmurGain: GainNode | null = null;
  private heartGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private started = false;
  private volume = 0.7;
  private chapter = 0;
  private depth = 0;
  private numb = 0;
  private timers: number[] = [];
  private heartRate = 0; // battements par minute, 0 = arrêt
  private heartTimer = 0;
  private unlockEl: HTMLAudioElement | null = null;
  enabled = false;

  /* ───────── Mise en route ───────── */

  private ensure() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC({ latencyHint: 'interactive' });
    this.ctx = ctx;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -18;
    this.comp.ratio.value = 3;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 512;
    this.master.connect(this.comp).connect(this.analyser).connect(ctx.destination);
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = 1.15;
    this.sfxBus.connect(this.master);
    return ctx;
  }

  /** iOS : sortir du mode « sonnerie » pour que l'interrupteur silencieux ne coupe pas tout */
  private unlockIOS() {
    try {
      const nav = navigator as unknown as { audioSession?: { type: string } };
      if (nav.audioSession) nav.audioSession.type = 'playback';
    } catch { /* non pris en charge */ }
    if (this.unlockEl) return;
    try {
      // WAV muet très court, joué en boucle
      const sr = 8000, n = 800;
      const buf = new ArrayBuffer(44 + n * 2);
      const v = new DataView(buf);
      const w = (o: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
      w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      w(36, 'data'); v.setUint32(40, n * 2, true);
      const el = new Audio(URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
      el.loop = true;
      el.setAttribute('playsinline', '');
      void el.play().catch(() => undefined);
      this.unlockEl = el;
    } catch { /* ignoré */ }
  }

  private noise(seconds = 6, kind: 'brown' | 'pink' = 'brown') {
    const ctx = this.ctx!;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let last = 0, b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const wn = Math.random() * 2 - 1;
        if (kind === 'brown') {
          last = (last + 0.02 * wn) / 1.02;
          d[i] = last * 3.5;
        } else {
          b0 = 0.99765 * b0 + wn * 0.099046;
          b1 = 0.963 * b1 + wn * 0.2965164;
          b2 = 0.57 * b2 + wn * 1.0526913;
          d[i] = (b0 + b1 + b2 + wn * 0.1848) * 0.11;
        }
      }
    }
    return buf;
  }

  private loop(buf: AudioBuffer) {
    const s = this.ctx!.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.loopStart = Math.random() * 2;
    return s;
  }

  private build() {
    const ctx = this.ctx!;
    const out = this.master!;
    this.noiseBuf = this.noise(6, 'brown');

    // Filtre « sous l'eau » commun : se referme avec la profondeur
    this.underFilter = ctx.createBiquadFilter();
    this.underFilter.type = 'lowpass';
    this.underFilter.frequency.value = 8000;
    this.ambBus = ctx.createGain();
    this.ambBus.gain.value = this.ambLevel;
    this.underFilter.connect(this.ambBus).connect(out);

    /* Houle : deux couches de bruit dont le filtre et le volume respirent (≈ 9 s par vague) */
    this.waveFilter = ctx.createBiquadFilter();
    this.waveFilter.type = 'lowpass';
    this.waveFilter.frequency.value = 700;
    this.waveFilter.Q.value = 0.7;
    this.waveGain = ctx.createGain();
    this.waveGain.gain.value = 0.4;
    const w = this.loop(this.noiseBuf);
    w.connect(this.waveFilter).connect(this.waveGain).connect(this.underFilter);
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 1 / 9;
    const lfoF = ctx.createGain();
    lfoF.gain.value = 520;
    lfo.connect(lfoF).connect(this.waveFilter.frequency);
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.35;
    lfo.connect(lfoG).connect(this.waveGain.gain);
    // Deuxième vague, décalée, pour éviter la régularité mécanique
    const w2f = ctx.createBiquadFilter();
    w2f.type = 'bandpass';
    w2f.frequency.value = 420;
    w2f.Q.value = 0.5;
    const w2g = ctx.createGain();
    w2g.gain.value = 0.25;
    const w2 = this.loop(this.noiseBuf);
    w2.playbackRate.value = 0.83;
    w2.connect(w2f).connect(w2g).connect(this.underFilter);
    const lfo2 = ctx.createOscillator();
    lfo2.frequency.value = 1 / 13.7;
    const lfo2g = ctx.createGain();
    lfo2g.gain.value = 0.22;
    lfo2.connect(lfo2g).connect(w2g.gain);

    /* Nappe harmonique : quatre voix douces, légèrement désaccordées, avec chorus lent */
    this.padGain = ctx.createGain();
    this.padGain.gain.value = 0.05;
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 1100;
    padFilter.Q.value = 0.3;
    this.padGain.connect(padFilter).connect(this.underFilter);
    CHORDS[0].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 0 ? 'sine' : 'triangle';
      o.frequency.value = f;
      const vib = ctx.createOscillator();
      vib.frequency.value = 0.1 + i * 0.07;
      const vibG = ctx.createGain();
      vibG.gain.value = 3 + i;
      vib.connect(vibG).connect(o.detune);
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.9 : 0.45 / i;
      o.connect(g).connect(this.padGain!);
      o.start();
      vib.start();
      this.padOsc.push(o);
    });

    /* Rumeur d'écrans (chapitre 2) : bruit rose filtré en voix lointaines + crépitement */
    this.murmurGain = ctx.createGain();
    this.murmurGain.gain.value = 0;
    const pink = this.loop(this.noise(5, 'pink'));
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.frequency.value = 900;
    formant.Q.value = 2.2;
    const fl = ctx.createOscillator();
    fl.frequency.value = 3.1;
    const flg = ctx.createGain();
    flg.gain.value = 380;
    fl.connect(flg).connect(formant.frequency);
    pink.connect(formant).connect(this.murmurGain).connect(this.underFilter);
    fl.start();
    pink.start();

    /* Bus du cœur */
    this.heartGain = ctx.createGain();
    this.heartGain.gain.value = 0;
    this.heartGain.connect(this.sfxBus!);

    w.start(); w2.start(); lfo.start(); lfo2.start();
    this.started = true;
    this.scheduleAmbientEvents();
  }

  /** Bulles et chants lointains, à intervalles irréguliers */
  private scheduleAmbientEvents() {
    const bubbles = () => {
      if (this.enabled && this.chapter > 0 && this.chapter < 7) {
        const n = 2 + Math.floor(Math.random() * 5);
        for (let i = 0; i < n; i++) setTimeout(() => this.bubble(0.8 + Math.random() * 0.9, 0.05), i * (60 + Math.random() * 120));
      }
      this.timers.push(window.setTimeout(bubbles, 3500 + Math.random() * 6000));
    };
    const whale = () => {
      if (this.enabled && this.chapter >= 4 && this.chapter <= 6) this.song();
      this.timers.push(window.setTimeout(whale, 14000 + Math.random() * 12000));
    };
    this.timers.push(window.setTimeout(bubbles, 2000));
    this.timers.push(window.setTimeout(whale, 6000));
  }

  async setEnabled(on: boolean) {
    this.enabled = on;
    if (on) {
      this.unlockIOS();
      const ctx = this.ensure();
      if (ctx.state !== 'running') await ctx.resume().catch(() => undefined);
      if (!this.started) this.build();
      this.applyChapter(true);
      this.master!.gain.cancelScheduledValues(ctx.currentTime);
      this.master!.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.8);
      if (this.heartRate) this.heartLoop();
    } else if (this.ctx && this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.3);
      this.unlockEl?.pause();
      this.unlockEl = null;
    }
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.enabled && this.ctx && this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.2);
  }

  /** Niveau de sortie (0–1), utile pour vérifier que le son est bien produit */
  level() {
    if (!this.analyser) return 0;
    const a = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(a);
    let s = 0;
    for (const x of a) s += x * x;
    return Math.sqrt(s / a.length);
  }

  /* ───────── Profondeur et chapitres ───────── */

  /** 0 = surface, 1 = abysse : le son s'assourdit avec la profondeur */
  setDepth(t: number) {
    this.depth = t;
    if (!this.ctx || !this.underFilter || !this.waveGain) return;
    const now = this.ctx.currentTime;
    const f = (this.chapter === 7 ? 6000 : 7000 * Math.pow(1 - t, 2.2) + 380) * (1 - this.numb * 0.85);
    this.underFilter.frequency.setTargetAtTime(f, now, 1.2);
  }

  setChapter(n: number) {
    if (n === this.chapter) return;
    this.chapter = n;
    this.applyChapter(false);
  }

  private applyChapter(instant: boolean) {
    if (!this.ctx || !this.padGain || !this.murmurGain) return;
    const now = this.ctx.currentTime;
    const tc = instant ? 0.3 : 2.5;
    const chord = CHORDS[this.chapter] ?? CHORDS[0];
    this.padOsc.forEach((o, i) => o.frequency.setTargetAtTime(chord[i], now, tc));
    const padLevel = [0.03, 0.028, 0.02, 0.04, 0.05, 0.045, 0.055, 0.045][this.chapter] ?? 0.03;
    this.padGain.gain.setTargetAtTime(padLevel, now, tc);
    this.murmurGain.gain.setTargetAtTime(this.chapter === 2 ? 0.08 : 0, now, tc);
    this.waveGain?.gain.setTargetAtTime(this.chapter <= 1 || this.chapter === 7 ? 0.45 : 0.28, now, tc);
    // Le cœur bat doucement dans la zone crépusculaire
    this.setHeart(this.chapter === 3 ? Math.max(this.heartRate, 58) : this.heartRate > 58 ? this.heartRate : 0, false);
    this.setDepth(this.depth);
  }

  /* ───────── Cœur ───────── */

  /** Fixe la fréquence cardiaque (0 = arrêt). `user` : piloté par une interaction */
  setHeart(bpm: number, user = true) {
    const was = this.heartRate;
    this.heartRate = bpm;
    if (user && bpm === 0 && this.chapter === 3) this.heartRate = 58;
    if (this.heartGain && this.ctx) this.heartGain.gain.setTargetAtTime(this.heartRate ? 0.9 : 0, this.ctx.currentTime, 0.4);
    if (!was && this.heartRate) this.heartLoop();
  }

  private heartLoop() {
    clearTimeout(this.heartTimer);
    if (!this.enabled || !this.heartRate) return;
    this.beat();
    this.heartTimer = window.setTimeout(() => this.heartLoop(), 60000 / this.heartRate);
  }

  private beat() {
    if (!this.ctx || !this.heartGain) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    [0, 0.17].forEach((d, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(i ? 52 : 60, t + d);
      o.frequency.exponentialRampToValueAtTime(34, t + d + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + d);
      g.gain.exponentialRampToValueAtTime(i ? 0.35 : 0.5, t + d + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.22);
      o.connect(g).connect(this.heartGain!);
      o.start(t + d);
      o.stop(t + d + 0.25);
    });
  }

  /* ───────── Effets ponctuels ───────── */

  /** Sortie des effets ; abaisse brièvement l'ambiance pour que l'effet s'entende net */
  private fx(duck = true): AudioNode {
    if (duck && this.ctx && this.ambBus) {
      const t = this.ctx.currentTime;
      const g = this.ambBus.gain;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(this.ambLevel * 0.45, t + 0.06);
      g.setTargetAtTime(this.ambLevel, t + 0.5, 0.45);
    }
    return this.sfxBus ?? this.master!;
  }

  /** Engourdissement (0–1) : le monde sonore s'étouffe, comme quand on se coupe de tout */
  setNumb(v: number) {
    this.numb = Math.min(1, Math.max(0, v));
    this.setDepth(this.depth);
  }

  /** Niveau de l'ambiance de fond (0–1), réglable dans les réglages */
  setAmbience(v: number) {
    this.ambLevel = v;
    if (this.ctx && this.ambBus) this.ambBus.gain.setTargetAtTime(this.ambLevel, this.ctx.currentTime, 0.2);
  }

  /** Bulle : retour sonore des interactions */
  bubble(pitch = 1, level = 0.14) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(320 * pitch, t);
    o.frequency.exponentialRampToValueAtTime(1100 * pitch, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(this.fx(level > 0.06));
    o.start(t);
    o.stop(t + 0.2);
  }

  /** Effleurement : très léger, au survol des éléments interactifs */
  tick() {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = 1760 + Math.random() * 400;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.03, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g).connect(this.fx(false));
    o.start(t);
    o.stop(t + 0.1);
  }

  /** Carte qui se retourne : souffle + note qui résonne */
  flip(note = 0) {
    if (!this.enabled || !this.ctx || !this.master || !this.noiseBuf) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 0.9;
    f.frequency.setValueAtTime(600, t);
    f.frequency.exponentialRampToValueAtTime(3200, t + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    s.connect(f).connect(g).connect(this.fx());
    s.start(t, Math.random() * 3, 0.35);
    // Note : gamme pentatonique
    const scale = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
    this.chime(392 * Math.pow(2, scale[note % scale.length] / 12), 0.12, t + 0.08);
  }

  /** Note cristalline (sinus + harmonique), longue résonance */
  chime(freq = 523.25, level = 0.1, at?: number) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = at ?? ctx.currentTime;
    [1, 2.01, 3.02].forEach((m, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freq * m;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(level / (i + 1), t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4 / (i + 1));
      o.connect(g).connect(this.fx(level > 0.05));
      o.start(t);
      o.stop(t + 2.5);
    });
  }

  /** Accord arpégé : moment d'émotion (fin d'une expérience, carte complète…) */
  bloom() {
    if (!this.enabled || !this.ctx) return;
    const chord = CHORDS[this.chapter] ?? CHORDS[0];
    const t = this.ctx.currentTime;
    chord.forEach((f, i) => this.chime(f * 4, 0.07, t + i * 0.13));
  }

  /** Transition entre chapitres : souffle filtré qui descend */
  whoosh(up = false) {
    if (!this.enabled || !this.ctx || !this.master || !this.noiseBuf) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.1;
    f.frequency.setValueAtTime(up ? 250 : 2400, t);
    f.frequency.exponentialRampToValueAtTime(up ? 2600 : 200, t + 1.8);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.7, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2);
    s.connect(f).connect(g).connect(this.fx());
    s.start(t, Math.random() * 3, 2.1);
    // Bulles d'immersion
    for (let i = 0; i < 7; i++) setTimeout(() => this.bubble(0.7 + Math.random(), 0.06), 200 + i * 110);
  }

  /** Chant grave lointain (glissando), pour les profondeurs */
  private song() {
    if (!this.ctx || !this.underFilter) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    const f0 = 140 + Math.random() * 90;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f0 * 1.6, t + 1.6);
    o.frequency.exponentialRampToValueAtTime(f0 * 0.75, t + 4.2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5);
    const d = ctx.createDelay(2);
    d.delayTime.value = 0.6;
    const fb = ctx.createGain();
    fb.gain.value = 0.45;
    o.connect(g).connect(this.underFilter);
    g.connect(d).connect(fb).connect(d);
    fb.connect(this.underFilter);
    o.start(t);
    o.stop(t + 4.6);
  }

  /** Sirène lointaine et douce (chapitre 3), jamais forte */
  siren(duration = 5) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    for (let i = 0; i < duration * 1.5; i++) o.frequency.setValueAtTime(i % 2 ? 587 : 440, t + i / 1.5);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + duration * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    o.connect(f).connect(g).connect(this.fx());
    o.start(t);
    o.stop(t + duration + 0.1);
  }
}

export const audio = new OceanAudio();

// Accès de diagnostic (vérifier dans la console que le son est bien produit : __trAudio.level())
if (typeof window !== 'undefined') (window as unknown as { __trAudio?: OceanAudio }).__trAudio = audio;
