import type { ChordFormula, Scale } from '../types';
import { NOTE_NAMES, NOTE_NAMES_FLAT, noteToMidi, pitchClassName } from './notes';
import { SCALES, scaleById } from './scales';

export const CHORD_FORMULAS: ChordFormula[] = [
  { suffix: '', name: 'Maior', formula: [0, 4, 7], description: 'Tríade maior: 1, 3, 5.' },
  { suffix: 'maj', name: 'Maior', formula: [0, 4, 7], description: 'Tríade maior.' },
  { suffix: 'M', name: 'Maior', formula: [0, 4, 7], description: 'Tríade maior.' },
  { suffix: 'm', name: 'Menor', formula: [0, 3, 7], description: 'Tríade menor: 1, b3, 5.' },
  { suffix: 'min', name: 'Menor', formula: [0, 3, 7], description: 'Tríade menor.' },
  { suffix: '-', name: 'Menor', formula: [0, 3, 7], description: 'Tríade menor.' },
  { suffix: 'dim', name: 'Diminuto', formula: [0, 3, 6], description: 'Tríade diminuta: 1, b3, b5.' },
  { suffix: '°', name: 'Diminuto', formula: [0, 3, 6], description: 'Tríade diminuta.' },
  { suffix: 'o', name: 'Diminuto', formula: [0, 3, 6], description: 'Tríade diminuta.' },
  { suffix: 'aug', name: 'Aumentado', formula: [0, 4, 8], description: 'Tríade aumentada: 1, 3, #5.' },
  { suffix: '+', name: 'Aumentado', formula: [0, 4, 8], description: 'Tríade aumentada.' },
  { suffix: 'sus2', name: 'Sus2', formula: [0, 2, 7], description: 'Suspende a terça e usa segunda.' },
  { suffix: 'sus4', name: 'Sus4', formula: [0, 5, 7], description: 'Suspende a terça e usa quarta.' },
  { suffix: '5', name: 'Power chord', formula: [0, 7], description: 'Só tônica e quinta.' },
  { suffix: '6', name: 'Sexta', formula: [0, 4, 7, 9], description: 'Acorde maior com sexta.' },
  { suffix: 'm6', name: 'Sexta menor', formula: [0, 3, 7, 9], description: 'Acorde menor com sexta.' },
  { suffix: '7', name: 'Sétima dominante', formula: [0, 4, 7, 10], description: '1, 3, 5, b7.' },
  { suffix: 'dom7', name: 'Sétima dominante', formula: [0, 4, 7, 10], description: '1, 3, 5, b7.' },
  { suffix: 'm7', name: 'Sétima menor', formula: [0, 3, 7, 10], description: '1, b3, 5, b7.' },
  { suffix: 'min7', name: 'Sétima menor', formula: [0, 3, 7, 10], description: '1, b3, 5, b7.' },
  { suffix: 'maj7', name: 'Sétima maior', formula: [0, 4, 7, 11], description: '1, 3, 5, 7.' },
  { suffix: 'M7', name: 'Sétima maior', formula: [0, 4, 7, 11], description: '1, 3, 5, 7.' },
  { suffix: 'maj7', name: 'Sétima maior', formula: [0, 4, 7, 11], description: '1, 3, 5, 7.' },
  { suffix: 'm7b5', name: 'Meio-diminuto', formula: [0, 3, 6, 10], description: '1, b3, b5, b7.' },
  { suffix: 'ø', name: 'Meio-diminuto', formula: [0, 3, 6, 10], description: '1, b3, b5, b7.' },
  { suffix: 'dim7', name: 'Diminuto com sétima', formula: [0, 3, 6, 9], description: '1, b3, b5, bb7.' },
  { suffix: '°7', name: 'Diminuto com sétima', formula: [0, 3, 6, 9], description: '1, b3, b5, bb7.' },
  { suffix: '7sus4', name: 'Sétima sus4', formula: [0, 5, 7, 10], description: '1, 4, 5, b7.' },
  { suffix: '7sus2', name: 'Sétima sus2', formula: [0, 2, 7, 10], description: '1, 2, 5, b7.' },
  { suffix: 'add9', name: 'Add9', formula: [0, 4, 7, 14], description: 'Maior com nona, sem sétima.' },
  { suffix: 'madd9', name: 'Menor add9', formula: [0, 3, 7, 14], description: 'Menor com nona.' },
  { suffix: '9', name: 'Nona dominante', formula: [0, 4, 7, 10, 14], description: '1, 3, 5, b7, 9.' },
  { suffix: 'm9', name: 'Nona menor', formula: [0, 3, 7, 10, 14], description: '1, b3, 5, b7, 9.' },
  { suffix: 'maj9', name: 'Nona maior', formula: [0, 4, 7, 11, 14], description: '1, 3, 5, 7, 9.' },
  { suffix: '11', name: 'Décima primeira', formula: [0, 4, 7, 10, 14, 17], description: 'Dominante com 11.' },
  { suffix: 'm11', name: 'Décima primeira menor', formula: [0, 3, 7, 10, 14, 17], description: 'Menor com 11.' },
  { suffix: '13', name: 'Décima terceira', formula: [0, 4, 7, 10, 14, 17, 21], description: 'Dominante com 13.' }
];

const FLAT_PREFERENCE = new Set(['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Fb']);

export type ParsedChord = { root: string; suffix: string; bass?: string };

export function parseChordName(name: string): ParsedChord {
  const cleaned = name.trim();
  // Acordes com baixo invertido: C/E, Am7/G...
  const slashIndex = cleaned.indexOf('/');
  let main = cleaned;
  let bass: string | undefined;
  if (slashIndex >= 0) {
    main = cleaned.slice(0, slashIndex);
    bass = cleaned.slice(slashIndex + 1);
  }
  const match = main.match(/^([A-Ga-g])(#|b|♭|♯)?(.*)$/);
  if (!match) return { root: 'C', suffix: '', bass };
  const root = `${match[1].toUpperCase()}${match[2] ? match[2].replace('♭', 'b').replace('♯', '#') : ''}`;
  return { root, suffix: match[3] ?? '', bass };
}

export function suffixToFormula(suffix: string): number[] {
  const normalized = suffix.trim();
  const found = CHORD_FORMULAS.find((f) => f.suffix === normalized);
  if (found) return found.formula;
  // Fallback simples para sufixos não listados.
  const lower = normalized.toLowerCase();
  if (lower.startsWith('m') && !lower.startsWith('maj')) return [0, 3, 7];
  if (lower.includes('7')) return [0, 4, 7, 10];
  if (lower.includes('sus')) return [0, 5, 7];
  if (lower.includes('dim')) return [0, 3, 6];
  if (lower.includes('aug') || lower.includes('+')) return [0, 4, 8];
  return [0, 4, 7];
}

export function chordFormulaName(suffix: string): string {
  const found = CHORD_FORMULAS.find((f) => f.suffix === suffix);
  return found?.name ?? suffix;
}

export function chordToMidiNotes(name: string, octave = 4): number[] {
  const { root, suffix, bass } = parseChordName(name);
  const rootMidi = noteToMidi(root, octave);
  const formula = suffixToFormula(suffix);
  const notes = formula.map((i) => rootMidi + i);
  if (bass) {
    const bassMidi = noteToMidi(bass, octave - 1);
    return [bassMidi, ...notes.filter((n) => n !== bassMidi)];
  }
  return notes;
}

export function transposeNoteName(note: string, semitones: number, preferFlats = false): string {
  const match = note.match(/^([A-Ga-g])(#|b|♭|♯)?(-?\d+)?$/);
  if (!match) return note;
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[match[1].toUpperCase()] ?? 0;
  const acc = match[2] ? (match[2] === 'b' || match[2] === '♭' ? -1 : 1) : 0;
  const pc = (((base + acc + semitones) % 12) + 12) % 12;
  const octave = match[3] !== undefined ? parseInt(match[3], 10) : null;
  const namePart = (preferFlats ? NOTE_NAMES_FLAT : NOTE_NAMES)[pc];
  if (octave === null) return namePart;
  // Recalcula oitava considerando acidental.
  const midi = noteToMidi(`${match[1].toUpperCase()}${match[2] ?? ''}`, octave) + semitones;
  return `${namePart}${Math.floor(midi / 12) - 1}`;
}

export function transposeChordName(name: string, semitones: number, preferFlats = false): string {
  const { root, suffix, bass } = parseChordName(name);
  const newRoot = transposeNoteName(root, semitones, preferFlats || FLAT_PREFERENCE.has(transposeNoteName(root, semitones, true)));
  const newBass = bass ? transposeNoteName(bass, semitones, preferFlats || FLAT_PREFERENCE.has(newRoot)) : undefined;
  return `${newRoot}${suffix}${newBass ? `/${newBass}` : ''}`;
}

export type DiatonicChord = { degree: number; name: string; roman: string; quality: string };

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

export function diatonicTriads(rootMidi: number, scale: Scale): DiatonicChord[] {
  const notes = scale.formula.map((i) => rootMidi + i);
  const result: DiatonicChord[] = [];
  for (let degree = 1; degree <= notes.length; degree++) {
    const chordRoot = notes[degree - 1];
    // Terças por cima dentro da escala.
    const third = notes[(degree - 1 + 2) % notes.length] + (degree - 1 + 2 >= notes.length ? 12 : 0);
    const fifth = notes[(degree - 1 + 4) % notes.length] + (degree - 1 + 4 >= notes.length ? 12 : 0);
    const thirdInterval = (((third - chordRoot) % 12) + 12) % 12;
    const fifthInterval = (((fifth - chordRoot) % 12) + 12) % 12;
    let quality = 'maior';
    let suffix = '';
    if (thirdInterval === 3 && fifthInterval === 6) { quality = 'diminuto'; suffix = 'dim'; }
    else if (thirdInterval === 3 && fifthInterval === 7) { quality = 'menor'; suffix = 'm'; }
    else if (thirdInterval === 4 && fifthInterval === 8) { quality = 'aumentado'; suffix = 'aug'; }
    else if (thirdInterval === 4 && fifthInterval === 7) { quality = 'maior'; suffix = ''; }
    else { quality = 'maior'; suffix = ''; }
    const rootName = pitchClassName(chordRoot);
    const romanBase = ROMAN[(degree - 1) % ROMAN.length] ?? String(degree);
    const roman = quality === 'menor' ? romanBase.toLowerCase() : quality === 'diminuto' ? `${romanBase.toLowerCase()}°` : romanBase;
    result.push({ degree, name: `${rootName}${suffix}`, roman, quality });
  }
  return result;
}

export function harmonicField(rootMidi: number, scaleId = 'maior'): DiatonicChord[] {
  return diatonicTriads(rootMidi, scaleById(scaleId));
}

export function relativeMinorName(majorRoot: string): string {
  const midi = noteToMidi(majorRoot, 4);
  return `${pitchClassName(midi + 9)}m`;
}

export function relativeMajorName(minorRoot: string): string {
  const root = minorRoot.replace(/m$/, '');
  const midi = noteToMidi(root, 4);
  return pitchClassName(midi + 3);
}

export function scaleForChord(chordName: string): string {
  const { suffix } = parseChordName(chordName);
  const s = suffix.toLowerCase();
  if (s.includes('m7b5') || s.includes('ø')) return 'locriana';
  if (s === 'm' || s === 'min' || s.includes('m7') || s.includes('m9')) return 'menor-natural';
  if (s.includes('dim') || s === '°' || s === 'dim7') return 'diminuta-semitom-tom';
  if (s.includes('sus')) return 'mixolidia';
  if (s.includes('7') || s.includes('9') || s.includes('13')) return 'mixolidia';
  if (s.includes('maj7') || s.includes('m7') === false && s.includes('7')) return 'mixolidia';
  return 'maior';
}

export function suggestScaleForChord(chordName: string): { scaleId: string; scaleName: string; why: string } {
  const { suffix } = parseChordName(chordName);
  const s = suffix.toLowerCase();
  if (s.includes('m7b5') || s.includes('ø')) return { scaleId: 'locriana', scaleName: 'Locriano', why: 'Meio-diminuto usa locriano ou locriano natural 6.' };
  if (s === 'm' || s === 'min') return { scaleId: 'menor-natural', scaleName: 'Menor natural', why: 'Acorde menor pede escala menor ou pentatônica menor.' };
  if (s.includes('m7')) return { scaleId: 'dorica', scaleName: 'Dórico', why: 'Sétima menor funciona com dórico ou pentatônica menor.' };
  if (s.includes('maj7')) return { scaleId: 'maior', scaleName: 'Maior', why: 'Sétima maior usa escala maior ou lídio.' };
  if (s.includes('7')) return { scaleId: 'mixolidia', scaleName: 'Mixolídio', why: 'Dominante usa mixolídio ou blues.' };
  if (s.includes('sus')) return { scaleId: 'mixolidia', scaleName: 'Mixolídio', why: 'Suspende a terça; mixolídio funciona bem.' };
  if (s.includes('dim')) return { scaleId: 'diminuta-semitom-tom', scaleName: 'Diminuta', why: 'Acorde diminuto pede escala diminuta.' };
  return { scaleId: 'maior', scaleName: 'Maior', why: 'Acorde maior pede escala maior ou pentatônica maior.' };
}

export const ALL_SCALES = SCALES;
