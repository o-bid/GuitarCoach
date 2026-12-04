import type { Settings } from '../types';

const STORAGE_KEY = 'guitar-coach-settings-v1';

export const defaultSettings: Settings = {
  leftHanded: false,
  tuningId: 'standard',
  capo: 0,
  fretCount: 24,
  metronomeBpm: 80,
  theme: 'dark',
  dailyGoalMin: 20
};

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultSettings };
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(settings: Settings): void {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
}

export function resetSettings(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
}
