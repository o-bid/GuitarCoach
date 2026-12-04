import { useCallback, useEffect, useState } from 'react';
import type { Progress } from '../types';
import { addPractice, clearProgress, completeLesson, loadProgress, recordQuiz, saveProgress } from './progress';

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  useEffect(() => { saveProgress(progress); }, [progress]);

  const complete = useCallback((lessonId: string, xp: number, quizScore?: number) => {
    setProgress((p) => completeLesson(p, lessonId, xp, quizScore));
  }, []);

  const quiz = useCallback((lessonId: string, score: number) => {
    setProgress((p) => recordQuiz(p, lessonId, score));
  }, []);

  const practice = useCallback((minutes: number, focus: string, notes?: string) => {
    setProgress((p) => addPractice(p, { minutes, focus, notes }));
  }, []);

  const reset = useCallback(() => {
    clearProgress();
    setProgress(loadProgress());
  }, []);

  return { progress, complete, quiz, practice, reset, setProgress };
}
