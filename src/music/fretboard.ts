import type { Tuning } from '../types';
import { midiToNoteName, midiToNoteWithOctave } from './notes';
import { stringMidi } from './tunings';

export type FretPosition = {
  stringIndex: number;
  stringName: string;
  stringNumber: number;
  fret: number;
  midi: number;
  note: string;
  noteWithOctave: string;
};

/** Gera todas as posições. stringIndex 0 = corda grave. */
export function fretboardPositions(tuning: Tuning, fretCount = 24, capo = 0): FretPosition[] {
  const positions: FretPosition[] = [];
  for (let s = 0; s < tuning.midi.length; s++) {
    const openMidi = stringMidi(tuning, s, capo);
    const stringName = tuning.notes[s] ?? midiToNoteName(openMidi);
    // Casa 0 = solta.
    for (let fret = 0; fret <= fretCount; fret++) {
      const midi = openMidi + fret;
      positions.push({
        stringIndex: s,
        stringName,
        stringNumber: s + 1,
        fret,
        midi,
        note: midiToNoteName(midi),
        noteWithOctave: midiToNoteWithOctave(midi)
      });
    }
  }
  return positions;
}

export function positionsForPitchClasses(tuning: Tuning, pitchClasses: number[], fretCount = 24, capo = 0): FretPosition[] {
  const set = new Set(pitchClasses.map((pc) => ((pc % 12) + 12) % 12));
  return fretboardPositions(tuning, fretCount, capo).filter((p) => set.has(p.midi % 12));
}

export function positionsForNotes(tuning: Tuning, notes: string[], fretCount = 24, capo = 0): FretPosition[] {
  const set = new Set(notes.map((n) => n.replace(/\d+$/, '')));
  return fretboardPositions(tuning, fretCount, capo).filter((p) => set.has(p.note));
}

export function findNotePositions(tuning: Tuning, note: string, fretCount = 24, capo = 0): FretPosition[] {
  const target = note.replace(/\d+$/, '');
  return fretboardPositions(tuning, fretCount, capo).filter((p) => p.note === target);
}

/** Converte corda de tablatura (1=e aguda, 6=E grave) para stringIndex (0=E grave). */
export function tabStringToIndex(stringNumber: number, numStrings = 6): number {
  return numStrings - stringNumber;
}

export function stringIndexToTabString(stringIndex: number, numStrings = 6): number {
  return numStrings - stringIndex;
}

export function midiForTabEvent(tuning: Tuning, event: { string: number; fret: number }, capo = 0): number {
  const index = tabStringToIndex(event.string, tuning.midi.length);
  return stringMidi(tuning, index, capo) + event.fret;
}
