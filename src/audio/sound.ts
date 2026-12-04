// Motor de áudio procedural em WebAudio:
// - Efeitos táteis (farfalhar de páginas, dados na madeira, lápis, caneta Bic, conquista)
// - Sintetizador de DRONE PROCEDURAL atmosférico (harmônicos sub-grave/quinta + vento ressonante + LFOs orgânicos)

export type DroneMood = 'calm' | 'subterranean' | 'surface' | 'tension' | 'ending';

interface DroneNodes {
  master: GainNode;
  oscSub: OscillatorNode;
  oscFifth: OscillatorNode;
  oscColor: OscillatorNode;
  droneFilter: BiquadFilterNode;
  windFilter: BiquadFilterNode;
  windGain: GainNode;
  lfoFilter: OscillatorNode;
  lfoPitch: OscillatorNode;
}

const MOOD_PARAMS: Record<DroneMood, { root: number; colorRatio: number; cutoff: number; wind: number; level: number }> = {
  calm: { root: 55.0, colorRatio: 1.5, cutoff: 180, wind: 0.022, level: 0.11 }, // Lá1 + quinta (solitário e acolhedor)
  subterranean: { root: 46.25, colorRatio: 1.498, cutoff: 145, wind: 0.015, level: 0.13 }, // Fá#1 fundo de túnel
  surface: { root: 61.74, colorRatio: 1.334, cutoff: 260, wind: 0.042, level: 0.12 }, // Si1 + quarta + vento quente
  tension: { root: 49.0, colorRatio: 1.414, cutoff: 290, wind: 0.032, level: 0.15 }, // Sol1 + trítono (combate/perigo)
  ending: { root: 73.42, colorRatio: 1.5, cutoff: 340, wind: 0.018, level: 0.12 }, // Ré2 aberto (catarse)
};

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private drone: DroneNodes | null = null;
  private droneMood: DroneMood = 'calm';
  public enabled = true;
  public droneEnabled = true;
  public volume = 0.7;

  private ensure(): AudioContext | null {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const len = this.ctx.sampleRate * 2.5;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      // Ruído rosa aproximado (mais orgânico que ruído branco)
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 1.4));
      }
      this.noiseBuf = buf;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  /** Inicia o algoritmo de drone procedural (chamado na primeira interação do usuário). */
  public startDrone(): void {
    if (!this.enabled || !this.droneEnabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuf) return;
    if (this.drone) {
      this.applyDroneMood();
      return;
    }

    const now = ctx.currentTime;
    const m = MOOD_PARAMS[this.droneMood];

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(m.level * this.volume, now + 2.4);
    master.connect(ctx.destination);

    // Filtro passa-baixa respirando lentamente sobre os osciladores do drone
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(m.cutoff, now);
    droneFilter.Q.value = 1.8;
    droneFilter.connect(master);

    // 3 camadas harmônicas com leve desafinação analógica (batimento lento orgânico)
    const oscSub = ctx.createOscillator();
    oscSub.type = 'sine';
    oscSub.frequency.setValueAtTime(m.root, now);
    const gSub = ctx.createGain();
    gSub.gain.value = 0.55;
    oscSub.connect(gSub).connect(droneFilter);

    const oscFifth = ctx.createOscillator();
    oscFifth.type = 'triangle';
    oscFifth.frequency.setValueAtTime(m.root * 1.5015, now);
    const gFifth = ctx.createGain();
    gFifth.gain.value = 0.24;
    oscFifth.connect(gFifth).connect(droneFilter);

    const oscColor = ctx.createOscillator();
    oscColor.type = 'sawtooth';
    oscColor.frequency.setValueAtTime(m.root * m.colorRatio * 2.0, now);
    const gColor = ctx.createGain();
    gColor.gain.value = 0.08;
    oscColor.connect(gColor).connect(droneFilter);

    // LFO 1: respiração lenta do filtro (~14 segundos por ciclo)
    const lfoFilter = ctx.createOscillator();
    lfoFilter.type = 'sine';
    lfoFilter.frequency.value = 0.072;
    const lfoFilterGain = ctx.createGain();
    lfoFilterGain.gain.value = 65;
    lfoFilter.connect(lfoFilterGain).connect(droneFilter.frequency);

    // LFO 2: micro-deriva analógica de afinação (~21 segundos por ciclo)
    const lfoPitch = ctx.createOscillator();
    lfoPitch.type = 'sine';
    lfoPitch.frequency.value = 0.047;
    const lfoPitchGain = ctx.createGain();
    lfoPitchGain.gain.value = 0.45;
    lfoPitch.connect(lfoPitchGain).connect(oscColor.frequency);

    // Camada de vento / ressonância de concreto (ruído rosa em loop filtrado)
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.noiseBuf;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(360, now);
    windFilter.Q.value = 3.2;
    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(m.wind, now);
    windSrc.connect(windFilter).connect(windGain).connect(master);

    // LFO do vento mudando a frequência ressonante
    const lfoWind = ctx.createOscillator();
    lfoWind.type = 'sine';
    lfoWind.frequency.value = 0.055;
    const lfoWindGain = ctx.createGain();
    lfoWindGain.gain.value = 140;
    lfoWind.connect(lfoWindGain).connect(windFilter.frequency);

    oscSub.start(now);
    oscFifth.start(now);
    oscColor.start(now);
    lfoFilter.start(now);
    lfoPitch.start(now);
    windSrc.start(now);
    lfoWind.start(now);

    this.drone = { master, oscSub, oscFifth, oscColor, droneFilter, windFilter, windGain, lfoFilter, lfoPitch };
  }

  public setDroneMood(mood: DroneMood): void {
    this.droneMood = mood;
    this.applyDroneMood();
  }

  public setDroneEnabled(on: boolean): void {
    this.droneEnabled = on;
    if (on && this.enabled) {
      this.startDrone();
    } else if (this.drone && this.ctx) {
      this.drone.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.35);
    }
  }

  public setSoundEnabled(on: boolean): void {
    this.enabled = on;
    if (!on && this.drone && this.ctx) {
      this.drone.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
    } else if (on && this.droneEnabled) {
      this.startDrone();
    }
  }

  private applyDroneMood(): void {
    if (!this.drone || !this.ctx) return;
    const now = this.ctx.currentTime;
    const m = MOOD_PARAMS[this.droneMood];
    const targetGain = this.enabled && this.droneEnabled ? m.level * this.volume : 0.0001;
    this.drone.master.gain.setTargetAtTime(targetGain, now, 0.8);
    this.drone.oscSub.frequency.setTargetAtTime(m.root, now, 1.4);
    this.drone.oscFifth.frequency.setTargetAtTime(m.root * 1.5015, now, 1.4);
    this.drone.oscColor.frequency.setTargetAtTime(m.root * m.colorRatio * 2.0, now, 1.4);
    this.drone.droneFilter.frequency.setTargetAtTime(m.cutoff, now, 1.2);
    this.drone.windGain.gain.setTargetAtTime(m.wind, now, 1.2);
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
    const peak = (fast ? 0.14 : 0.20) * this.volume;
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
    gain.gain.linearRampToValueAtTime(0.075 * this.volume, now + 0.02);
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

  /** Toque harmônico discreto ao desbloquear uma conquista. */
  public playAchievementChime(): void {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    [440, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + idx * 0.11);
      g.gain.exponentialRampToValueAtTime(0.07 * this.volume, now + idx * 0.11 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.85);
      osc.connect(g).connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.9);
    });
  }
}
