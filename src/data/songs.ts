import type { Song } from '../types';

export const SONGS: Song[] = [
  {
    id: 'pop-c-g-am-f',
    title: 'Progressão Pop C-G-Am-F',
    genre: 'Pop',
    key: 'C',
    tempo: 78,
    capo: 0,
    timeSignature: '4/4',
    sections: [
      { name: 'Verso', chords: ['C', 'G', 'Am', 'F'], bars: 1, strumming: 'D D U U D U' },
      { name: 'Refrão', chords: ['F', 'C', 'G', 'F'], bars: 1, strumming: 'D D U U D U' }
    ],
    notes: 'Original. Pratique transições antes de adicionar letra.'
  },
  {
    id: 'e-a-am-d',
    title: 'Pop menor/rock E-A-Am-D',
    genre: 'Pop/Rock',
    key: 'E',
    tempo: 90,
    capo: 0,
    timeSignature: '4/4',
    sections: [
      { name: 'Verso', chords: ['E', 'A', 'Am', 'D'], bars: 1, strumming: 'D D U - D U' },
      { name: 'Ponte', chords: ['Am', 'E', 'F', 'D'], bars: 1, strumming: 'D D U U D U' }
    ]
  },
  {
    id: 'blues-c',
    title: 'Blues 12 barras em Dó',
    genre: 'Blues',
    key: 'C',
    tempo: 80,
    capo: 0,
    timeSignature: '4/4',
    sections: [
      { name: '12 barras', chords: ['C7', 'C7', 'C7', 'C7', 'F7', 'F7', 'C7', 'C7', 'G7', 'F7', 'C7', 'G7'], bars: 1, strumming: 'Swing / shuffle' }
    ],
    notes: 'Shuffle. C pentatônica menor + blue.'
  },
  {
    id: 'bossa-c',
    title: 'Bossa nova simples',
    genre: 'Bossa nova',
    key: 'C',
    tempo: 120,
    capo: 0,
    timeSignature: '4/4',
    sections: [
      { name: 'A', chords: ['C', 'Dm7', 'Em7', 'F'], bars: 1, strumming: 'Sincopado 1&2&3&4&' },
      { name: 'B', chords: ['G7', 'C', 'F', 'G7'], bars: 1, strumming: 'Fingerpicking' }
    ]
  },
  {
    id: 'rock-em',
    title: 'Rock em Mi menor',
    genre: 'Rock',
    key: 'Em',
    tempo: 100,
    capo: 0,
    timeSignature: '4/4',
    sections: [
      { name: 'Riff', chords: ['Em', 'C', 'G', 'D'], bars: 1, strumming: 'Power chords' },
      { name: 'Solo', chords: ['Em', 'C', 'G', 'D'], bars: 1, strumming: 'E menor pentatônica' }
    ]
  }
];

export function songById(id: string): Song | undefined {
  return SONGS.find((s) => s.id === id);
}
