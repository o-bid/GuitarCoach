import type { TabEvent, Tuning } from '../types';
import { chordToMidiNotes } from '../music/harmony';
import { midiToFrequency } from '../music/notes';
import { midiForTabEvent } from '../music/fretboard';
import { tuningById } from '../music/tunings';

export type PlayNoteOptions = {
  duration?: number;
  velocity?: number;
  when?: number;
  stringDamping?: number;
  /** 0-1, menor = mais brilhante. */
  brightness?: number;
};

export type MetronomeOptions = {
  bpm?: number;
  subdivision?: number;
  /** Quantidade de subdivisões por batida. */
  accentPattern?: boolean[];
  /** Batidas por compasso. */
  beatsPerBar?: number;
  onBeat?: (beat: number, bar: number, accent: boolean) => void;
};

function generateKarplusStrong(frequency: number, duration: number, sampleRate: number, velocity = 0.8, stringDamping = 0.996, brightness = 0.5): Float32Array {
  const numSamples = Math.max(1, Math.floor(sampleRate * duration));
  const buffer = new Float32Array(numSamples);
  const period = Math.max(2, Math.round(sampleRate / frequency));
  // Ruído inicial (o "ataque" da corda).
  for (let i = 0; i < period; i++) {
    const noise = (Math.random() * 2 - 1) * velocity;
    buffer[i] = noise;
  }
  // Aplica um pouco de low-pass no ataque para soar menos "chiado".
  const initialSmoothing = Math.max(0, Math.min(1, brightness));
  for (let i = 1; i < period; i++) {
    buffer[i] = buffer[i] * (1 - initialSmoothing) + buffer[i - 1] * initialSmoothing;
  }
  // Karplus-Strong feedback.
  for (let i = period; i < numSamples; i++) {
    const prev = buffer[i - period];
    const prev2 = buffer[i - period - 1] ?? prev;
    const filtered = (prev + prev2) * 0.5;
    buffer[i] = filtered * stringDamping;
  }
  // Envelope de decay para evitar click no final.
  const fadeSamples = Math.min(numSamples, Math.floor(sampleRate * 0.02));
  for (let i = 0; i < fadeSamples; i++) {
    buffer[numSamples - 1 - i] *= i / fadeSamples;
  }
  return buffer;
}

function generateClick(sampleRate: number, accent: boolean): Float32Array {
  const duration = 0.04;
  const numSamples = Math.floor(sampleRate * duration);
  const buffer = new Float32Array(numSamples);
  const freq = accent ? 1500 : 1000;
  const volume = accent ? 0.5 : 0.3;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t * 60);
    buffer[i] = Math.sin(2 * Math.PI * freq * t) * env * volume;
  }
  return buffer;
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeSources = new Set<AudioBufferSourceNode>();
  private metronomeTimer: number | null = null;
  private metronomeOptions: Required<Omit<MetronomeOptions, 'onBeat'>> & { onBeat?: MetronomeOptions['onBeat'] } = {
    bpm: 80,
    subdivision: 1,
    accentPattern: [true, false, false, false],
    beatsPerBar: 4
  };
  private metronomeBeat = 0;
  private volume = 0.8;

  getAudioContext(): AudioContext {
    if (!this.ctx) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  get master(): GainNode {
    this.getAudioContext();
    return this.masterGain as GainNode;
  }

  async unlock(): Promise<void> {
    const ctx = this.getAudioContext();
    if (ctx.state === 'suspended') await ctx.resume();
  }

  setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain) this.masterGain.gain.value = this.volume;
  }

  stopAll(): void {
    for (const source of this.activeSources) {
      try { source.stop(); } catch { /* already stopped */ }
    }
    this.activeSources.clear();
    this.stopMetronome();
  }

  private trackSource(source: AudioBufferSourceNode): void {
    this.activeSources.add(source);
    source.onended = () => { this.activeSources.delete(source); };
  }

  playNote(midi: number, options: PlayNoteOptions = {}): void {
    const ctx = this.getAudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const duration = options.duration ?? 1.2;
    const velocity = options.velocity ?? 0.8;
    const when = options.when ?? ctx.currentTime;
    const stringDamping = options.stringDamping ?? 0.996;
    const brightness = options.brightness ?? 0.5;
    const sampleRate = ctx.sampleRate;
    const freq = midiToFrequency(midi);
    const data = generateKarplusStrong(freq, duration + 0.1, sampleRate, velocity, stringDamping, brightness);
    const buffer = ctx.createBuffer(1, data.length, sampleRate);
    buffer.copyToChannel(new Float32Array(data), 0);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.value = velocity;
    source.connect(gain);
    gain.connect(this.master);
    source.start(when);
    source.stop(when + duration + 0.1);
    this.trackSource(source);
  }

  playFrequency(freq: number, options: PlayNoteOptions = {}): void {
    // Converte frequência para MIDI aproximado. Não precisa ser perfeito para som de referência.
    const midi = 69 + 12 * Math.log2(freq / 440);
    this.playNote(Math.round(midi * 100) / 100, options);
    // Para referência pura, usa oscillator.
  }

  playReferenceTone(midi: number, duration = 1.0): void {
    const ctx = this.getAudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = midiToFrequency(midi);
    gain.gain.value = 0.3;
    osc.connect(gain);
    gain.connect(this.master);
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.3, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playChord(midis: number[], options: PlayNoteOptions & { strumDelay?: number; arpeggiate?: boolean } = {}): void {
    const ctx = this.getAudioContext();
    const baseWhen = options.when ?? ctx.currentTime;
    const delay = options.strumDelay ?? 0.025;
    midis.forEach((midi, i) => {
      const offset = options.arpeggiate ? i * (options.duration ?? 0.4) * 0.25 : i * delay;
      this.playNote(midi, { ...options, when: baseWhen + offset });
    });
  }

  playChordName(name: string, options: PlayNoteOptions & { strumDelay?: number; arpeggiate?: boolean } = {}): void {
    this.playChord(chordToMidiNotes(name), options);
  }

  playScale(midis: number[], options: { bpm?: number; direction?: 'up' | 'down' | 'up-down'; durationPerNote?: number } = {}): void {
    const ctx = this.getAudioContext();
    const bpm = options.bpm ?? 100;
    const noteDuration = options.durationPerNote ?? 60 / bpm;
    const seq = options.direction === 'down' ? [...midis].reverse() : options.direction === 'up-down' ? [...midis, ...[...midis].reverse().slice(1, -1)] : midis;
    const start = ctx.currentTime + 0.05;
    seq.forEach((midi, i) => {
      this.playNote(midi, { duration: noteDuration * 0.9, when: start + i * noteDuration });
    });
  }

  playTab(events: TabEvent[], tuning: Tuning | string = 'standard', options: { bpm?: number; capo?: number; when?: number } = {}): void {
    const ctx = this.getAudioContext();
    const tune = typeof tuning === 'string' ? tuningById(tuning) : tuning;
    const bpm = options.bpm ?? 100;
    const beatDuration = 60 / bpm;
    const start = (options.when ?? ctx.currentTime) + 0.05;
    const capo = options.capo ?? 0;
    // `start` e `duration` são em semicolcheias por padrão. Dividimos por 4.
    const subdivisionsPerBeat = 4;
    for (const ev of events) {
      const midi = midiForTabEvent(tune, ev, capo);
      const when = start + (ev.start / subdivisionsPerBeat) * beatDuration;
      const duration = Math.max(0.08, (ev.duration / subdivisionsPerBeat) * beatDuration);
      this.playNote(midi, { duration, when, velocity: 0.75 });
    }
  }

  playSequence(midis: number[], bpm = 100, durationPerNote = 60 / bpm): void {
    const ctx = this.getAudioContext();
    const start = ctx.currentTime + 0.05;
    midis.forEach((midi, i) => this.playNote(midi, { duration: durationPerNote * 0.9, when: start + i * durationPerNote }));
  }

  playClick(accent = false): void {
    const ctx = this.getAudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const data = generateClick(ctx.sampleRate, accent);
    const buffer = ctx.createBuffer(1, data.length, ctx.sampleRate);
    buffer.copyToChannel(new Float32Array(data), 0);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.master);
    source.start();
    this.trackSource(source);
  }

  startMetronome(options: MetronomeOptions = {}): void {
    this.stopMetronome();
    const merged = { ...this.metronomeOptions, ...options };
    // Fill accentPattern to beatsPerBar * subdivision.
    const totalSteps = merged.beatsPerBar * merged.subdivision;
    let accent = merged.accentPattern;
    if (accent.length < totalSteps) {
      accent = Array.from({ length: totalSteps }, (_, i) => (i % merged.subdivision === 0 ? i === 0 : false));
    }
    this.metronomeOptions = { ...merged, accentPattern: accent };
    this.metronomeBeat = 0;
    const intervalMs = (60_000 / merged.bpm) / merged.subdivision;
    const tick = () => {
      const step = this.metronomeBeat % totalSteps;
      const bar = Math.floor(this.metronomeBeat / totalSteps);
      const accentNow = accent[step] ?? false;
      this.playClick(accentNow);
      this.metronomeOptions.onBeat?.(this.metronomeBeat % merged.beatsPerBar, bar, accentNow);
      this.metronomeBeat++;
    };
    tick();
    this.metronomeTimer = window.setInterval(tick, intervalMs);
  }

  stopMetronome(): void {
    if (this.metronomeTimer !== null) {
      window.clearInterval(this.metronomeTimer);
      this.metronomeTimer = null;
    }
  }

  setMetronomeBpm(bpm: number): void {
    this.metronomeOptions.bpm = bpm;
    if (this.metronomeTimer !== null) {
      // Reinicia mantendo opções.
      const opts = this.metronomeOptions;
      this.startMetronome(opts);
    }
  }

  /** Toca uma trilha harmônica simples. `chords` são nomes de acordes. */
  playBackingTrack(chords: string[], options: { bpm?: number; barsPerChord?: number; repeats?: number; style?: 'block' | 'arpeggio' | 'bass' } = {}): void {
    const ctx = this.getAudioContext();
    const bpm = options.bpm ?? 90;
    const barsPerChord = options.barsPerChord ?? 4;
    const repeats = options.repeats ?? 1;
    const style = options.style ?? 'block';
    const barDuration = (60 / bpm) * 4;
    const start = ctx.currentTime + 0.1;
    let time = start;
    for (let r = 0; r < repeats; r++) {
      for (const chord of chords) {
        const midis = chordToMidiNotes(chord);
        const bass = midis[0] - 12;
        if (style === 'bass') {
          // padrão de baixo simples.
          const beats = barsPerChord * 4;
          for (let b = 0; b < beats; b++) {
            const target = b % 4 === 0 ? bass : b % 4 === 2 ? midis[0] : bass;
            this.playNote(target, { duration: (60 / bpm) * 0.9, when: time + b * (60 / bpm), velocity: 0.5 });
          }
        } else if (style === 'arpeggio') {
          const arp = [...midis, ...[...midis].reverse()];
          const step = barDuration * barsPerChord / arp.length;
          arp.forEach((midi, i) => this.playNote(midi, { duration: step * 0.8, when: time + i * step, velocity: 0.45 }));
        } else {
          // block chords na primeira batida de cada barra.
          for (let bar = 0; bar < barsPerChord; bar++) {
            this.playChord(midis, { when: time + bar * barDuration, duration: barDuration * 0.8, velocity: 0.4, strumDelay: 0.02 });
          }
        }
        time += barDuration * barsPerChord;
      }
    }
  }
}

export const audioEngine = new AudioEngine();
