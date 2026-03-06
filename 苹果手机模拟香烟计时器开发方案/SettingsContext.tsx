/**
 * Ember - Settings Context
 * Manages user preferences with localStorage persistence
 */

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type CigaretteStyle = 'classic' | 'slim' | 'menthol';

export interface AppSettings {
  durationSeconds: number;       // 60 - 3600
  cigaretteStyle: CigaretteStyle;
  soundEnabled: boolean;
  hapticEnabled: boolean;
  smokeIntensity: number;        // 0 - 1
}

const DEFAULT_SETTINGS: AppSettings = {
  durationSeconds: 300,          // 5 minutes default
  cigaretteStyle: 'classic',
  soundEnabled: true,
  hapticEnabled: true,
  smokeIntensity: 0.7,
};

const STORAGE_KEY = 'ember_settings_v1';

interface SettingsContextValue {
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
