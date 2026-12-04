import type { Scale } from '../types';

export const SCALES: Scale[] = [
  {
    id: 'maior',
    name: 'Escala Maior',
    formula: [0, 2, 4, 5, 7, 9, 11],
    description: 'Em Dó: C D E F G A B. É a base para acordes maiores, campo harmônico maior e melodias claras.',
    use: 'Pop, rock, clássico, cantos infantis, acordes maiores, cadências.'
  },
  {
    id: 'menor-natural',
    name: 'Escala Menor Natural',
    formula: [0, 2, 3, 5, 7, 8, 10],
    description: 'Em Lá: A B C D E F G. Mesma notação da maior relativa, mas começa no sexto grau.',
    use: 'Música menor, rock, pop, blues com coloração menor.'
  },
  {
    id: 'menor-harmonica',
    name: 'Escala Menor Harmônica',
    formula: [0, 2, 3, 5, 7, 8, 11],
    description: 'Menor natural com a sétima nota subida. Cria trítono forte e acorde menor com sétima maior no sétimo grau.',
    use: 'Clássico, flamenco, metal, acordes diminutos, tensão e resolução.'
  },
  {
    id: 'menor-melodica',
    name: 'Escala Menor Melódica',
    formula: [0, 2, 3, 5, 7, 9, 11],
    description: 'Menor harmônica com sexta e sétima subidas. No jazz costuma ser usada também descendo sem restaurar a sétima.',
    use: 'Jazz, clássico, solos com som menor mas tensão reduzida.'
  },
  {
    id: 'pentatonica-maior',
    name: 'Pentatônica Maior',
    formula: [0, 2, 4, 7, 9],
    description: 'Escala de cinco notas. Remove 4 e 7 da escala maior, deixando consonância forte.',
    use: 'Pop, country, folk, introduções, vocalização.'
  },
  {
    id: 'pentatonica-menor',
    name: 'Pentatônica Menor',
    formula: [0, 3, 5, 7, 10],
    description: 'Escala de cinco notas. Remove 2 e 6 da menor natural. Em Lá: A C D E G.',
    use: 'Rock, blues, metal, solos de guitarra, improvisação inicial.'
  },
  {
    id: 'blues',
    name: 'Escala Blues Menor',
    formula: [0, 3, 5, 6, 7, 10],
    description: 'Pentatônica menor com a nota de blue (trítono). Em Lá: A C D D# E G.',
    use: 'Blues, rock, bendings, notas de tensão e expressão.'
  },
  {
    id: 'blues-maior',
    name: 'Escala Blues Maior',
    formula: [0, 2, 3, 4, 7, 9],
    description: 'Blues com coloração maior. Em Dó: C D Eb E G A.',
    use: 'Blues, gospel, soul.'
  },
  {
    id: 'dorica',
    name: 'Modo Dórico',
    formula: [0, 2, 3, 5, 7, 9, 10],
    description: 'Modo menor com sexta maior. Em Ré: D E F G A B C.',
    use: 'Folk, Celtic, rock modal, som menor porém aberto.'
  },
  {
    id: 'frigia',
    name: 'Modo Frígio',
    formula: [0, 1, 3, 5, 7, 8, 10],
    description: 'Modo menor com segunda bemol. Em Mi: E F G A B C D.',
    use: 'Flamenco, metal, som espanhol.'
  },
  {
    id: 'lidia',
    name: 'Modo Lídio',
    formula: [0, 2, 4, 6, 7, 9, 11],
    description: 'Maior com quarta aumentada. Em Fá: F G A B C D E.',
    use: 'Jazz, som sonhador, acordes maiores.'
  },
  {
    id: 'mixolidia',
    name: 'Modo Mixolídio',
    formula: [0, 2, 4, 5, 7, 9, 10],
    description: 'Maior com sétima bemol. Em Sol: G A B C D E F.',
    use: 'Blues, rock, dominantes, cadências V7.'
  },
  {
    id: 'eolia',
    name: 'Modo Eólio',
    formula: [0, 2, 3, 5, 7, 8, 10],
    description: 'É a escala menor natural. Em Lá: A B C D E F G.',
    use: 'Música menor.'
  },
  {
    id: 'locriana',
    name: 'Modo Locriano',
    formula: [0, 1, 3, 5, 6, 8, 10],
    description: 'Modo com segunda e quinta bemóis. Em Si: B C D E F G A.',
    use: 'Acordes meio-diminutos, jazz modal.'
  },
  {
    id: 'diminuta',
    name: 'Escala Diminuta (tom-semitom)',
    formula: [0, 2, 3, 5, 6, 8, 9, 11],
    description: 'Oito notas alternando tom e semitom.',
    use: 'Acordes diminutos, dominantes alterados.'
  },
  {
    id: 'diminuta-semitom-tom',
    name: 'Escala Diminuta (semitom-tom)',
    formula: [0, 1, 3, 4, 6, 7, 9, 10],
    description: 'Oitava nota começando por semitom.',
    use: 'Dominantes, linhas cromáticas.'
  },
  {
    id: 'aumentada',
    name: 'Escala Aumentada',
    formula: [0, 3, 4, 7, 8, 11],
    description: 'Seis notas com tons e semitons.',
    use: 'Sons exóticos, jazz avançado.'
  },
  {
    id: 'cromatica',
    name: 'Escala Cromática',
    formula: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    description: 'Todas as doze notas. Útil para entender semitons e transições.',
    use: 'Estudo, transições, tapping, clássico.'
  }
];

export function scaleById(id: string): Scale {
  return SCALES.find((s) => s.id === id) ?? SCALES[0];
}

export function scaleNotes(rootMidi: number, scale: Scale): number[] {
  return scale.formula.map((i) => rootMidi + i);
}

export function scaleNotesInOctaves(rootMidi: number, scale: Scale, octaves = 1): number[] {
  const result: number[] = [];
  for (let o = 0; o < octaves; o++) {
    for (const i of scale.formula) result.push(rootMidi + i + o * 12);
  }
  result.push(rootMidi + octaves * 12);
  return result;
}

export function scaleFormulaNames(scale: Scale): string[] {
  const names = ['1', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'];
  return scale.formula.map((i) => names[i % 12]);
}
