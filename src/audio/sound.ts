// Motor de áudio procedural em WebAudio (farfalhar de páginas, dados na madeira, lápis, caneta Bic).

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;
  public enabled = true;
  public volume = 0.7;

  private ensure(): AudioContext | null {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const len = this.ctx.sampleRate * 1.5;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  /** Farfalhar curto de uma página virando (8 variações naturais). */
  public playPageFlip(fast = false): void {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const baseFreq = fast ? 1450 + Math.random() * 500 : 920 + Math.random() * 380;
    filter.frequency.setValueAtTime(baseFreq, now);
    filter.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + (fast ? 0.05 : 0.14));
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    const dur = fast ? 0.075 : 0.19;
    const peak = (fast ? 0.11 : 0.16) * this.volume;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + dur * 0.28);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now, Math.random() * 0.8, dur + 0.02);
  }

  /** Batida seca de dado plástico sobre mesa de madeira. */
  public playDiceHit(intensity = 0.6): void {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuf) return;
    const now = ctx.currentTime;
    const amp = Math.max(0.05, Math.min(1, intensity)) * 0.24 * this.volume;

    // Transiente de impacto (oscilador curto + ruído filtrado)
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    const f0 = 320 + Math.random() * 260;
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.045);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(amp, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g1).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2100 + Math.random() * 700;
    bp.Q.value = 2.2;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(amp * 0.65, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    src.connect(bp).connect(g2).connect(ctx.destination);
    src.start(now, Math.random() * 0.5, 0.04);
  }

  /** Risquinho de grafite no papel (hover / anotação). */
  public playPencil(dur = 0.09): void {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuf) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = 2800 + Math.random() * 600;
    hp.Q.value = 3.0;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.055 * this.volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(hp).connect(gain).connect(ctx.destination);
    src.start(now, Math.random() * 0.6, dur + 0.01);
  }

  /** Clique discreto de caneta Bic / aba de caderno. */
  public playPenClick(): void {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.018);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.06 * this.volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }
}
