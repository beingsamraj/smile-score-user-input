'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  TRANSLATIONS,
  TranslationStrings,
} from '@/i18n/translations';

const LANG_STORAGE_KEY = 'smile_score_kiosk_language';
const LANG_EVENT = 'smile-score-language-change';
const DEFAULT_LANGUAGE: LanguageCode = 'ta';

const VALID_CODES = new Set<LanguageCode>(['ta', 'en', 'hi', 'ml', 'te', 'kn']);

function subscribeLanguage(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(LANG_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(LANG_EVENT, handler);
  };
}

function getLanguageSnapshot(): LanguageCode {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
    if (saved && VALID_CODES.has(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_LANGUAGE;
}

function getServerLanguageSnapshot(): LanguageCode {
  return DEFAULT_LANGUAGE;
}

interface LanguageContextValue {
  language: LanguageCode;
  locale: string;
  t: TranslationStrings;
  setLanguage: (lang: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    if (!VALID_CODES.has(lang)) return;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Ignore storage write errors
      }
      window.dispatchEvent(new Event(LANG_EVENT));
    }
  }, []);

  const locale =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language)?.locale || 'ta-IN';

  return (
    <LanguageContext.Provider
      value={{
        language,
        locale,
        t: TRANSLATIONS[language],
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
