import type { Routine } from '../types';

export const ROUTINES: Routine[] = [
  {
    id: 'iniciante-15',
    name: 'Rotina iniciante 15 min',
    level: 'iniciante',
    totalMin: 15,
    goal: 'Aquecer, acordes limpos, transição e ritmo.',
    steps: [
      { title: 'Aquecimento', durationMin: 2, instructions: 'Postura, relaxar, cordas soltas, movimentos pequenos.', kind: 'aquecimento' },
      { title: 'Afinação', durationMin: 1, instructions: 'Afinar antes de praticar.', kind: 'aquecimento' },
      { title: 'Acordes', durationMin: 5, instructions: 'Monte E Am D G C sem som e toque verificando cordas.', kind: 'tecnica' },
      { title: 'Transição', durationMin: 4, instructions: 'Mude acorde no tempo com metrônomo lento.', kind: 'tecnica' },
      { title: 'Música', durationMin: 3, instructions: 'Toque progressão C G Am F ou E A Am D.', kind: 'repertorio' }
    ]
  },
  {
    id: 'intermediario-30',
    name: 'Rotina intermediário 30 min',
    level: 'intermediario',
    totalMin: 30,
    goal: 'Técnica, harmonia, escala e repertório.',
    steps: [
      { title: 'Aquecimento', durationMin: 3, instructions: 'Cromática lenta + postura.', kind: 'aquecimento' },
      { title: 'Técnica', durationMin: 8, instructions: 'Alternate picking ou legato com metrônomo.', kind: 'tecnica' },
      { title: 'Harmonia', durationMin: 6, instructions: 'Campo harmônico + acordes/inversões.', kind: 'harmonia' },
      { title: 'Escala', durationMin: 6, instructions: 'Pentatônica/escala no braço + solo curto.', kind: 'solo' },
      { title: 'Repertório', durationMin: 5, instructions: 'Música com acordes + solo.', kind: 'repertorio' },
      { title: 'Revisão', durationMin: 2, instructions: 'O que melhorou? O que revisar?', kind: 'revisao' }
    ]
  },
  {
    id: 'avancado-45',
    name: 'Rotina avançado 45 min',
    level: 'avancado',
    totalMin: 45,
    goal: 'Técnica profunda, harmonia, solo e repertório.',
    steps: [
      { title: 'Aquecimento', durationMin: 4, instructions: 'Cromática + bending + punhos.', kind: 'aquecimento' },
      { title: 'Técnica', durationMin: 10, instructions: 'Sweep/economy/legato + sincronia.', kind: 'tecnica' },
      { title: 'Harmonia', durationMin: 8, instructions: 'Sétimas, inversões, voice leading.', kind: 'harmonia' },
      { title: 'Improvisação', durationMin: 10, instructions: 'Solo sobre progressão + notas-guia.', kind: 'solo' },
      { title: 'Ouvido', durationMin: 5, instructions: 'Ear training + transcrição curta.', kind: 'ouvido' },
      { title: 'Repertório', durationMin: 6, instructions: 'Música + integração.', kind: 'repertorio' },
      { title: 'Revisão', durationMin: 2, instructions: 'Registrar progresso.', kind: 'revisao' }
    ]
  },
  {
    id: 'tecnica-20',
    name: 'Técnica 20 min',
    level: 'intermediario',
    totalMin: 20,
    goal: 'Relaxamento e controle.',
    steps: [
      { title: 'Aquecimento', durationMin: 3, instructions: 'Lento.', kind: 'aquecimento' },
      { title: 'Alternate picking', durationMin: 7, instructions: 'Cromática/escala.', kind: 'tecnica' },
      { title: 'Legato', durationMin: 5, instructions: 'h/p volume.', kind: 'tecnica' },
      { title: 'Bending', durationMin: 5, instructions: 'Alvo semitom/tom.', kind: 'tecnica' }
    ]
  },
  {
    id: 'ouvido-15',
    name: 'Ouvido 15 min',
    level: 'intermediario',
    totalMin: 15,
    goal: 'Intervalos, acordes, escalas e ritmo.',
    steps: [
      { title: 'Intervalos', durationMin: 5, instructions: 'Reconhecer 2ª,3ª,4ª,5ª,7ª.', kind: 'ouvido' },
      { title: 'Acordes', durationMin: 5, instructions: 'Maior/menor/dominante.', kind: 'ouvido' },
      { title: 'Ritmo', durationMin: 5, instructions: 'Subdivisões.', kind: 'ouvido' }
    ]
  }
];

export function routineById(id: string): Routine {
  return ROUTINES.find((r) => r.id === id) ?? ROUTINES[0];
}
