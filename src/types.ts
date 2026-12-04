export type Level = 'iniciante' | 'intermediario' | 'avancado';

export type NoteName = string;

export type Tuning = {
  id: string;
  name: string;
  /** Nomes das cordas de grave para aguda. */
  notes: string[];
  /** MIDI das cordas soltas de grave para aguda. */
  midi: number[];
  description: string;
};

export type Scale = {
  id: string;
  name: string;
  /** Intervalos em semitons a partir da tônica. */
  formula: number[];
  /** Nomes das notas em C para referência. */
  description: string;
  use: string;
};

export type ChordFormula = {
  suffix: string;
  name: string;
  formula: number[];
  description: string;
};

export type ChordShape = {
  name: string;
  /** 6 posições: corda grave (E) até corda aguda (e). -1 = abafada, 0 = solta. */
  frets: number[];
  /** Dedos 1-4, 0 = solta, -1 = abafada, null = não usado. */
  fingers?: (number | null)[];
  barre?: { fret: number; fromString: number; toString: number };
  /** Casa inicial para diagramas em posições mais altas. */
  baseFret?: number;
  description?: string;
};

export type TabEvent = {
  /** Corda 1-6. 1 = e aguda, 6 = E grave. */
  string: number;
  fret: number;
  /** Tempo inicial em semicolcheias ou beats, conforme uso. */
  start: number;
  duration: number;
  technique?: 'hammer-on' | 'pull-off' | 'slide' | 'bend' | 'mute' | 'palm-mute' | 'harmonic' | 'natural-harmonic' | 'artificial-harmonic' | 'vibrato' | 'tap';
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type Exercise = {
  title: string;
  instructions: string[];
  tempo?: number;
  durationMin: number;
  focus: string;
  tab?: string;
  playable?: TabEvent[];
  loop?: boolean;
};

export type Lesson = {
  id: string;
  moduleId: string;
  title: string;
  level: Level;
  durationMin: number;
  summary: string;
  objectives: string[];
  /** Parágrafos didáticos. */
  theory: string[];
  keyTerms: { term: string; definition: string }[];
  example?: {
    title: string;
    explanation: string;
    tab?: string;
    chord?: string;
    scale?: string;
    tempo?: number;
    playable?: TabEvent[];
  };
  exercise: Exercise;
  tips: string[];
  commonMistakes: string[];
  quiz: QuizQuestion[];
  xp: number;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  level: Level;
  order: number;
  lessons: Lesson[];
};

export type SongSection = {
  name: string;
  chords: string[];
  bars?: number;
  strumming?: string;
  tab?: string;
};

export type Song = {
  id: string;
  title: string;
  genre: string;
  key: string;
  tempo: number;
  capo: number;
  timeSignature: string;
  sections: SongSection[];
  notes?: string;
};

export type Progression = {
  id: string;
  name: string;
  /** Acordes em Dó, serão transpostos. */
  chords: string[];
  /** Duração em batidas por acorde. */
  barsPerChord?: number;
  style: string;
  scaleSuggestion: string;
  notes: string;
};

export type RoutineStep = {
  title: string;
  durationMin: number;
  instructions: string;
  kind: 'aquecimento' | 'tecnica' | 'harmonia' | 'repertorio' | 'solo' | 'ouvido' | 'revisao';
};

export type Routine = {
  id: string;
  name: string;
  level: Level;
  totalMin: number;
  goal: string;
  steps: RoutineStep[];
};

export type PracticeLog = {
  id: string;
  date: string;
  minutes: number;
  focus: string;
  notes?: string;
};

export type Progress = {
  completedLessons: Record<string, number>;
  quizScores: Record<string, number>;
  xp: number;
  streak: number;
  lastPracticeDate: string | null;
  practiceLog: PracticeLog[];
  badges: string[];
};

export type Settings = {
  leftHanded: boolean;
  tuningId: string;
  capo: number;
  fretCount: number;
  metronomeBpm: number;
  theme: 'dark' | 'light';
  dailyGoalMin: number;
};
