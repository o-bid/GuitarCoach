import type { Tuning } from '../types';
import { midiToNoteName } from './notes';

export const TUNINGS: Tuning[] = [
  {
    id: 'standard',
    name: 'Estandard (EADGBE)',
    notes: ['E', 'A', 'D', 'G', 'B', 'E'],
    midi: [40, 45, 50, 55, 59, 64],
    description: 'Afinação padrão da guitarra. Cordas de grave para aguda: E A D G B E.'
  },
  {
    id: 'half-down',
    name: 'Meio tom abaixo',
    notes: ['D#', 'G#', 'C#', 'F#', 'A#', 'D#'],
    midi: [39, 44, 49, 54, 58, 63],
    description: 'Todas as cordas um semitom abaixo. Usada em rock, blues, metal.'
  },
  {
    id: 'whole-down',
    name: 'Um tom abaixo',
    notes: ['D', 'G', 'C', 'F', 'A', 'D'],
    midi: [38, 43, 48, 53, 57, 62],
    description: 'Todas as cordas um tom inteiro abaixo.'
  },
  {
    id: 'drop-d',
    name: 'Drop D',
    notes: ['D', 'A', 'D', 'G', 'B', 'E'],
    midi: [38, 45, 50, 55, 59, 64],
    description: 'Só a corda grave desce para Ré. Facilita power chords e riffs pesados.'
  },
  {
    id: 'drop-c',
    name: 'Drop C',
    notes: ['C', 'G', 'C', 'F', 'A', 'D'],
    midi: [36, 43, 48, 53, 57, 62],
    description: 'Drop D um tom abaixo. Comum em metal.'
  },
  {
    id: 'dadgad',
    name: 'DADGAD',
    notes: ['D', 'A', 'D', 'G', 'A', 'D'],
    midi: [38, 45, 50, 55, 57, 62],
    description: 'Afinação aberta em Ré, comum em folk, Celtic e slide.'
  },
  {
    id: 'open-g',
    name: 'Open G',
    notes: ['D', 'G', 'D', 'G', 'B', 'D'],
    midi: [38, 43, 50, 55, 59, 62],
    description: 'Sem traste, produz acorde de Sol maior. Blues e slide.'
  },
  {
    id: 'open-d',
    name: 'Open D',
    notes: ['D', 'A', 'D', 'F#', 'A', 'D'],
    midi: [38, 45, 50, 54, 57, 62],
    description: 'Sem traste, produz acorde de Ré maior. Blues e slide.'
  },
  {
    id: 'open-e',
    name: 'Open E',
    notes: ['E', 'B', 'E', 'G#', 'B', 'E'],
    midi: [40, 47, 52, 56, 59, 64],
    description: 'Sem traste, produz acorde de Mi maior.'
  },
  {
    id: 'open-a',
    name: 'Open A',
    notes: ['E', 'A', 'E', 'A', 'C#', 'E'],
    midi: [40, 45, 52, 57, 61, 64],
    description: 'Sem traste, produz acorde de Lá maior.'
  }
];

export function tuningById(id: string): Tuning {
  return TUNINGS.find((t) => t.id === id) ?? TUNINGS[0];
}

/** Calcula MIDI da corda com capotraste. `stringIndex` 0 = corda grave. */
export function stringMidi(tuning: Tuning, stringIndex: number, capo = 0): number {
  const base = tuning.midi[stringIndex] ?? tuning.midi[0];
  return base + capo;
}

export function tuningNoteLabel(tuning: Tuning, stringIndex: number, capo = 0): string {
  return midiToNoteName(stringMidi(tuning, stringIndex, capo));
}
