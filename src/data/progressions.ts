import type { Progression } from '../types';
import { transposeChordName } from '../music/harmony';

export const PROGRESSIONS: Progression[] = [
  { id: 'pop', name: 'Pop (I-V-vi-IV)', chords: ['C', 'G', 'Am', 'F'], barsPerChord: 4, style: 'pop', scaleSuggestion: 'maior', notes: 'A progressão pop clássica. Solo com escala maior ou pentatônica maior.' },
  { id: 'pop-minor', name: 'Menor pop (i-VI-III-VII)', chords: ['Am', 'F', 'C', 'G'], barsPerChord: 4, style: 'pop', scaleSuggestion: 'menor-natural', notes: 'Tom menor. A menor pentatônica funciona.' },
  { id: 'jazz-ii-V-I', name: 'Jazz ii-V-I', chords: ['Dm7', 'G7', 'Cmaj7'], barsPerChord: 4, style: 'jazz', scaleSuggestion: 'maior', notes: 'Dórico sobre ii, mixolídio sobre V, maior sobre I.' },
  { id: 'blues12', name: 'Blues 12 barras', chords: ['C7', 'C7', 'C7', 'C7', 'F7', 'F7', 'C7', 'C7', 'G7', 'F7', 'C7', 'G7'], barsPerChord: 4, style: 'blues', scaleSuggestion: 'blues', notes: 'Blues. Pentatônica menor + blue note.' },
  { id: 'andaluziana', name: 'Andaluziana', chords: ['Am', 'G', 'F', 'E7'], barsPerChord: 4, style: 'flamenco', scaleSuggestion: 'frigia', notes: 'Frígio/menor harmônica.' },
  { id: 'rock', name: 'Rock', chords: ['E', 'G', 'A', 'E'], barsPerChord: 4, style: 'rock', scaleSuggestion: 'pentatonica-menor', notes: 'Rock. E menor pentatônica/blues.' },
  { id: 'funk', name: 'Funk', chords: ['Em7', 'Em7', 'A7', 'A7'], barsPerChord: 4, style: 'funk', scaleSuggestion: 'mixolidia', notes: '16th notes, espaço, palm mute.' },
  { id: 'bossa', name: 'Bossa nova', chords: ['C', 'Dm7', 'Em7', 'F'], barsPerChord: 4, style: 'bossa', scaleSuggestion: 'maior', notes: 'Bossa. Fingerpicking.' },
  { id: 'modal', name: 'Modal Dórico', chords: ['Dm7', 'G7', 'Dm7', 'G7'], barsPerChord: 4, style: 'modal', scaleSuggestion: 'dorica', notes: 'Dórico.' }
];

export function progressionById(id: string): Progression {
  return PROGRESSIONS.find((p) => p.id === id) ?? PROGRESSIONS[0];
}

export function progressionChordsInKey(progression: Progression, key: string): string[] {
  // `chords` estão em Dó. Transpomos pelo intervalo de Dó para `key`.
  const KEY_SEMITONES: Record<string, number> = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
  const semitones = KEY_SEMITONES[key] ?? 0;
  return progression.chords.map((c) => transposeChordName(c, semitones, key.includes('b') || key === 'F' || key === 'Bb' || key === 'Eb' || key === 'Ab' || key === 'Db' || key === 'Gb'));
}
