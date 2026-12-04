import type { NoteName } from '../types';

export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'] as const;

export const PORTUGUESE_NOTE_NAMES: Record<string, string> = {
  C: 'Dó',
  'C#': 'Dó sustenido',
  Db: 'Ré bemol',
  D: 'Ré',
  'D#': 'Ré sustenido',
  Eb: 'Mi bemol',
  E: 'Mi',
  F: 'Fá',
  'F#': 'Fá sustenido',
  Gb: 'Sol bemol',
  G: 'Sol',
  'G#': 'Sol sustenido',
  Ab: 'Lá bemol',
  A: 'Lá',
  'A#': 'Lá sustenido',
  Bb: 'Si bemol',
  B: 'Si'
};

const ACCIDENTAL_MAP: Record<string, number> = {
  '': 0,
  '#': 1,
  s: 1,
  'x': 2,
  '##': 2,
  b: -1,
  'bb': -2,
  '♭': -1,
  '♯': 1
};

const BASE_SEMITONE: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11
};

/** Converte nome de nota + oitava em número MIDI. C4 = 60. */
export function noteToMidi(note: NoteName, octave = 4): number {
  const match = note.match(/^([A-Ga-g])(#|b|s|x|##|bb|♭|♯)?(-?\d+)?$/);
  if (!match) throw new Error(`Nota inválida: ${note}`);
  const letter = match[1].toUpperCase();
  const accidental = match[2] ?? '';
  const oct = match[3] !== undefined ? parseInt(match[3], 10) : octave;
  const base = BASE_SEMITONE[letter] ?? 0;
  const acc = ACCIDENTAL_MAP[accidental] ?? 0;
  return (oct + 1) * 12 + base + acc;
}

/** MIDI para nome de nota. Por padrão usa sustenidos. */
export function midiToNoteName(midi: number, preferFlats = false): string {
  const pc = ((midi % 12) + 12) % 12;
  const names = preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES;
  return names[pc];
}

/** Nome de nota + oitava. */
export function midiToNoteWithOctave(midi: number, preferFlats = false): string {
  const octave = Math.floor(midi / 12) - 1;
  return `${midiToNoteName(midi, preferFlats)}${octave}`;
}

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function frequencyToMidi(freq: number): number {
  return 69 + 12 * Math.log2(freq / 440);
}

export function frequencyToNote(freq: number): { midi: number; note: string; octave: number; cents: number } {
  const midiFloat = frequencyToMidi(freq);
  const midi = Math.round(midiFloat);
  const cents = Math.round((midiFloat - midi) * 100);
  const note = midiToNoteName(midi);
  const octave = Math.floor(midi / 12) - 1;
  return { midi, note, octave, cents };
}

export function transposeMidi(midi: number, semitones: number): number {
  return midi + semitones;
}

export function pitchClassName(pc: number, preferFlats = false): string {
  const normalized = ((pc % 12) + 12) % 12;
  return (preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES)[normalized];
}

export function portugueseNoteName(note: NoteName): string {
  // Remove oitava.
  const match = note.match(/^([A-Ga-g])(#|b)?/);
  if (!match) return note;
  const key = `${match[1].toUpperCase()}${match[2] ?? ''}`;
  return PORTUGUESE_NOTE_NAMES[key] ?? note;
}

export const INTERVAL_NAMES_PT = [
  'uníssono',
  'semitom',
  'tom',
  'terça menor',
  'terça maior',
  'quarta justa',
  'trítono',
  'quinta justa',
  'sexta menor',
  'sexta maior',
  'sétima menor',
  'sétima maior',
  'oitava'
];

export function intervalName(semitones: number): string {
  const normalized = ((semitones % 12) + 12) % 12;
  return INTERVAL_NAMES_PT[normalized] ?? `${normalized} semitons`;
}

export const CIRCLE_OF_FIFTHS = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'A#', 'F'];

export const KEY_SIGNATURES: Record<string, { sharps: number; flats: number; relativeMinor: string }> = {
  C: { sharps: 0, flats: 0, relativeMinor: 'Am' },
  G: { sharps: 1, flats: 0, relativeMinor: 'Em' },
  D: { sharps: 2, flats: 0, relativeMinor: 'Bm' },
  A: { sharps: 3, flats: 0, relativeMinor: 'F#m' },
  E: { sharps: 4, flats: 0, relativeMinor: 'C#m' },
  B: { sharps: 5, flats: 0, relativeMinor: 'G#m' },
  'F#': { sharps: 6, flats: 0, relativeMinor: 'D#m' },
  F: { sharps: 0, flats: 1, relativeMinor: 'Dm' },
  Bb: { sharps: 0, flats: 2, relativeMinor: 'Gm' },
  Eb: { sharps: 0, flats: 3, relativeMinor: 'Cm' },
  Ab: { sharps: 0, flats: 4, relativeMinor: 'Fm' },
  Db: { sharps: 0, flats: 5, relativeMinor: 'Bbm' },
  Gb: { sharps: 0, flats: 6, relativeMinor: 'Ebm' }
};

/** Nomes em português para tons. */
export const KEY_NAMES_PT: Record<string, string> = {
  C: 'Dó maior',
  G: 'Sol maior',
  D: 'Ré maior',
  A: 'Lá maior',
  E: 'Mi maior',
  B: 'Si maior',
  'F#': 'Fá sustenido maior',
  F: 'Fá maior',
  Bb: 'Si bemol maior',
  Eb: 'Mi bemol maior',
  Ab: 'Lá bemol maior',
  Db: 'Ré bemol maior',
  Gb: 'Sol bemol maior',
  Am: 'Lá menor',
  Em: 'Mi menor',
  Bm: 'Si menor',
  'F#m': 'Fá sustenido menor',
  'C#m': 'Dó sustenido menor',
  'G#m': 'Sol sustenido menor',
  Dm: 'Ré menor',
  Gm: 'Sol menor',
  Cm: 'Dó menor',
  Fm: 'Fá menor',
  Bbm: 'Si bemol menor',
  Ebm: 'Mi bemol menor'
};
