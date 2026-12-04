import { useCallback, useEffect, useState } from 'react';
import type { Settings } from '../types';
import { defaultSettings, loadSettings, resetSettings, saveSettings } from './settings';

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());

  useEffect(() => { saveSettings(settings); }, [settings]);

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((s) => ({ ...s, ...patch }));
  }, []);

  const reset = useCallback(() => {
    resetSettings();
    setSettings({ ...defaultSettings });
  }, []);

  return { settings, update, reset };
}
