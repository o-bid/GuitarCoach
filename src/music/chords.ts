import type { ChordShape } from '../types';

/** Diagramas em afinação padrão. frets: [E grave, A, D, G, B, E aguda]. */
export const CHORD_SHAPES: Record<string, ChordShape[]> = {
  C: [{ name: 'C', frets: [-1, 3, 2, 0, 1, 0], fingers: [null, 3, 2, 0, 1, 0], description: 'C E G' }],
  D: [{ name: 'D', frets: [-1, -1, 0, 2, 3, 2], fingers: [null, null, 0, 1, 3, 2], description: 'D F# A' }],
  E: [{ name: 'E', frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], description: 'E G# B' }],
  F: [{ name: 'F', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 1, fromString: 6, toString: 1 }, description: 'F A C' }],
  G: [{ name: 'G', frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], description: 'G B D' }],
  A: [{ name: 'A', frets: [-1, 0, 2, 2, 2, 0], fingers: [null, 0, 1, 2, 3, 0], description: 'A C# E' }],
  B: [{ name: 'B', frets: [-1, 2, 4, 4, 4, 2], fingers: [null, 1, 3, 4, 4, 1], barre: { fret: 2, fromString: 5, toString: 1 }, description: 'B D# F#' }],
  Bm: [{ name: 'Bm', frets: [-1, 2, 4, 4, 3, 2], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 2, fromString: 5, toString: 1 }, description: 'B D F#' }],
  Am: [{ name: 'Am', frets: [-1, 0, 2, 2, 1, 0], fingers: [null, 0, 2, 3, 1, 0], description: 'A C E' }],
  Em: [{ name: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], description: 'E G B' }],
  Dm: [{ name: 'Dm', frets: [-1, -1, 0, 2, 3, 1], fingers: [null, null, 0, 2, 3, 1], description: 'D F A' }],
  Fm: [{ name: 'Fm', frets: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 1, fromString: 6, toString: 1 }, description: 'F Ab C' }],
  'F#m': [{ name: 'F#m', frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 2, fromString: 6, toString: 1 }, description: 'F# A C#' }],
  'C#m': [{ name: 'C#m', frets: [-1, 4, 6, 6, 5, 4], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 4, fromString: 5, toString: 1 }, description: 'C# E G#' }],
  'G#m': [{ name: 'G#m', frets: [4, 6, 6, 4, 4, 4], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 4, fromString: 6, toString: 1 }, description: 'G# B D#' }],
  'A#m': [{ name: 'Bbm', frets: [-1, 1, 3, 3, 2, 1], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 1, fromString: 5, toString: 1 }, description: 'Bb Db F' }],
  Bbm: [{ name: 'Bbm', frets: [-1, 1, 3, 3, 2, 1], fingers: [null, 1, 3, 4, 2, 1], barre: { fret: 1, fromString: 5, toString: 1 }, description: 'Bb Db F' }],
  Bb: [{ name: 'Bb', frets: [-1, 1, 3, 3, 3, 1], fingers: [null, 1, 3, 4, 4, 1], barre: { fret: 1, fromString: 5, toString: 1 }, description: 'Bb D F' }],
  Eb: [{ name: 'Eb', frets: [-1, -1, 1, 3, 4, 3], fingers: [null, null, 1, 3, 4, 2], description: 'Eb G Bb' }],
  Ab: [{ name: 'Ab', frets: [4, 6, 6, 5, 4, 4], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 4, fromString: 6, toString: 1 }, description: 'Ab C Eb' }],
  Db: [{ name: 'Db', frets: [-1, 4, 6, 6, 6, 4], fingers: [null, 1, 3, 4, 4, 1], barre: { fret: 4, fromString: 5, toString: 1 }, description: 'Db F Ab' }],
  C7: [{ name: 'C7', frets: [-1, 3, 2, 3, 1, 0], fingers: [null, 3, 2, 4, 1, 0], description: 'C E G Bb' }],
  D7: [{ name: 'D7', frets: [-1, -1, 0, 2, 1, 2], fingers: [null, null, 0, 2, 1, 3], description: 'D F# A C' }],
  E7: [{ name: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], description: 'E G# B D' }],
  G7: [{ name: 'G7', frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1], description: 'G B D F' }],
  A7: [{ name: 'A7', frets: [-1, 0, 2, 0, 2, 0], fingers: [null, 0, 2, 0, 3, 0], description: 'A C# E G' }],
  B7: [{ name: 'B7', frets: [-1, 2, 1, 2, 0, 2], fingers: [null, 2, 1, 3, 0, 4], description: 'B D# F# A' }],
  'F#7': [{ name: 'F#7', frets: [2, 4, 2, 3, 2, 2], fingers: [1, 3, 1, 4, 1, 1], barre: { fret: 2, fromString: 6, toString: 1 }, description: 'F# A# C# E' }],
  Am7: [{ name: 'Am7', frets: [-1, 0, 2, 0, 1, 0], fingers: [null, 0, 2, 0, 1, 0], description: 'A C E G' }],
  Em7: [{ name: 'Em7', frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0], description: 'E G B D' }],
  Dm7: [{ name: 'Dm7', frets: [-1, -1, 0, 2, 1, 1], fingers: [null, null, 0, 2, 1, 1], description: 'D F A C' }],
  Bm7: [{ name: 'Bm7', frets: [-1, 2, 4, 2, 3, 2], fingers: [null, 1, 3, 1, 2, 1], barre: { fret: 2, fromString: 5, toString: 1 }, description: 'B D F# A' }],
  'F#m7': [{ name: 'F#m7', frets: [2, 4, 2, 2, 2, 2], fingers: [1, 3, 1, 1, 1, 1], barre: { fret: 2, fromString: 6, toString: 1 }, description: 'F# A C# E' }],
  Cmaj7: [{ name: 'Cmaj7', frets: [-1, 3, 2, 0, 0, 0], fingers: [null, 3, 2, 0, 0, 0], description: 'C E G B' }],
  Fmaj7: [{ name: 'Fmaj7', frets: [-1, -1, 3, 2, 1, 0], fingers: [null, null, 4, 3, 2, 1], description: 'F A C E' }],
  Gmaj7: [{ name: 'Gmaj7', frets: [3, 2, 0, 0, 0, 2], fingers: [3, 2, 0, 0, 0, 1], description: 'G B D F#' }],
  Amaj7: [{ name: 'Amaj7', frets: [-1, 0, 2, 1, 2, 0], fingers: [null, 0, 2, 1, 3, 0], description: 'A C# E G#' }],
  Emaj7: [{ name: 'Emaj7', frets: [0, 2, 1, 1, 0, 0], fingers: [0, 2, 1, 3, 0, 0], description: 'E G# B D#' }],
  Dmaj7: [{ name: 'Dmaj7', frets: [-1, -1, 0, 2, 2, 2], fingers: [null, null, 0, 1, 1, 1], description: 'D F# A C#' }],
  Cadd9: [{ name: 'Cadd9', frets: [-1, 3, 2, 0, 3, 0], fingers: [null, 2, 1, 0, 3, 0], description: 'C E G D' }],
  E5: [{ name: 'E5', frets: [0, 2, 2, -1, -1, -1], fingers: [0, 1, 2, null, null, null], description: 'E B' }],
  A5: [{ name: 'A5', frets: [-1, 0, 2, 2, -1, -1], fingers: [null, 0, 1, 2, null, null], description: 'A E' }],
  D5: [{ name: 'D5', frets: [-1, -1, 0, 2, 2, -1], fingers: [null, null, 0, 1, 2, null], description: 'D A' }],
  G5: [{ name: 'G5', frets: [3, 5, 5, -1, -1, -1], fingers: [1, 3, 4, null, null, null], description: 'G D' }],
  B5: [{ name: 'B5', frets: [-1, 2, 4, 4, -1, -1], fingers: [null, 1, 3, 4, null, null], description: 'B F#' }],
  F5: [{ name: 'F5', frets: [1, 3, 3, -1, -1, -1], fingers: [1, 3, 4, null, null, null], description: 'F C' }],
  C5: [{ name: 'C5', frets: [-1, 3, 5, 5, -1, -1], fingers: [null, 1, 3, 4, null, null], description: 'C G' }]
};

export function chordShapesFor(name: string): ChordShape[] {
  const direct = CHORD_SHAPES[name];
  if (direct) return direct;
  // Tenta normalizar Bb/A# e C#/Db.
  const normalized = name
    .replace('A#', 'Bb')
    .replace('D#', 'Eb')
    .replace('G#', 'Ab')
    .replace('C#', 'Db')
    .replace('F#', 'F#');
  return CHORD_SHAPES[normalized] ?? [];
}
