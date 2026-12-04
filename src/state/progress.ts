import type { PracticeLog, Progress } from '../types';

const STORAGE_KEY = 'guitar-coach-progress-v1';

export function todayISO(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const defaultProgress: Progress = {
  completedLessons: {},
  quizScores: {},
  xp: 0,
  streak: 0,
  lastPracticeDate: null,
  practiceLog: [],
  badges: []
};

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      completedLessons: parsed.completedLessons ?? {},
      quizScores: parsed.quizScores ?? {},
      xp: parsed.xp ?? 0,
      streak: parsed.streak ?? 0,
      lastPracticeDate: parsed.lastPracticeDate ?? null,
      practiceLog: parsed.practiceLog ?? [],
      badges: parsed.badges ?? []
    };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress: Progress): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* ignore */ }
}

export function clearProgress(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00').getTime();
  const db = new Date(b + 'T00:00:00').getTime();
  return Math.round((db - da) / 86400000);
}

export function updateStreak(progress: Progress, date = todayISO()): Progress {
  const last = progress.lastPracticeDate;
  let streak = progress.streak;
  if (!last) streak = 1;
  else {
    const diff = daysBetween(last, date);
    if (diff === 0) streak = progress.streak; // já praticou hoje
    else if (diff === 1) streak = progress.streak + 1;
    else streak = 1;
  }
  return { ...progress, streak, lastPracticeDate: date };
}

export function addPractice(progress: Progress, log: Omit<PracticeLog, 'id' | 'date'> & { date?: string }): Progress {
  const entry: PracticeLog = {
    id: `practice-${Date.now()}`,
    date: log.date ?? todayISO(),
    minutes: log.minutes,
    focus: log.focus,
    notes: log.notes
  };
  const updated = updateStreak(progress, entry.date);
  return { ...updated, practiceLog: [entry, ...updated.practiceLog].slice(0, 500) };
}

export function completeLesson(progress: Progress, lessonId: string, xp: number, quizScore?: number): Progress {
  const already = progress.completedLessons[lessonId];
  const completedLessons = { ...progress.completedLessons, [lessonId]: Date.now() };
  const quizScores = quizScore !== undefined ? { ...progress.quizScores, [lessonId]: quizScore } : progress.quizScores;
  const gained = already ? 0 : xp;
  const updated = updateStreak({ ...progress, completedLessons, quizScores, xp: progress.xp + gained });
  const badges = computeBadges(updated);
  return { ...updated, badges };
}

export function recordQuiz(progress: Progress, lessonId: string, score: number): Progress {
  return { ...progress, quizScores: { ...progress.quizScores, [lessonId]: score } };
}

function computeBadges(p: Progress): string[] {
  const badges = new Set(p.badges);
  const completedCount = Object.keys(p.completedLessons).length;
  if (p.xp >= 50) badges.add('Primeiros 50 XP');
  if (p.xp >= 250) badges.add('250 XP');
  if (p.xp >= 1000) badges.add('1000 XP');
  if (completedCount >= 1) badges.add('Primeira lição');
  if (completedCount >= 5) badges.add('5 lições');
  if (completedCount >= 10) badges.add('10 lições');
  if (completedCount >= 25) badges.add('25 lições');
  if (p.streak >= 3) badges.add('3 dias seguidos');
  if (p.streak >= 7) badges.add('7 dias seguidos');
  if (p.streak >= 30) badges.add('30 dias seguidos');
  const totalMinutes = p.practiceLog.reduce((sum, l) => sum + l.minutes, 0);
  if (totalMinutes >= 60) badges.add('1 hora de prática');
  if (totalMinutes >= 600) badges.add('10 horas de prática');
  return Array.from(badges);
}
