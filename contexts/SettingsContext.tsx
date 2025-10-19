'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';
export type Language = 'en' | 'fr';
export type ViewMode = 'comfortable' | 'compact';
export type ColorTheme = 'orange' | 'blue' | 'green' | 'purple' | 'red';

interface SettingsState {
  theme: Theme;
  language: Language;
  viewMode: ViewMode;
  colorTheme: ColorTheme;
  autoPlayMedia: boolean;
  showNotifications: boolean;
  enableSounds: boolean;
  compactSidebar: boolean;
}

interface SettingsContextType {
  settings: SettingsState;
  updateSettings: (updates: Partial<SettingsState>) => void;
  resetSettings: () => void;
}

const defaultSettings: SettingsState = {
  theme: 'system',
  language: 'en',
  viewMode: 'comfortable',
  colorTheme: 'orange',
  autoPlayMedia: false,
  showNotifications: true,
  enableSounds: true,
  compactSidebar: false,
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load settings safely on client
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app-settings');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setSettings(prev => ({ ...prev, ...parsed }));
        } catch (err) {
          console.error('Failed to parse saved settings:', err);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  const updateSettings = (updates: Partial<SettingsState>) => {
    setSettings(prev => {
      const updated = { ...prev, ...updates };
      if (typeof window !== 'undefined') {
        localStorage.setItem('app-settings', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    if (typeof window !== 'undefined') {
      localStorage.setItem('app-settings', JSON.stringify(defaultSettings));
    }
  };

  // Apply theme changes
  useEffect(() => {
    if (!isLoaded || typeof document === 'undefined') return;

    const root = document.documentElement;

    const themeToApply =
      settings.theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : settings.theme;

    root.className = themeToApply;
    root.setAttribute('data-color-theme', settings.colorTheme);
  }, [settings.theme, settings.colorTheme, isLoaded]);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
