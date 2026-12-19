import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { Language, Localized } from '../types';

const LANG_STORAGE_KEY = 'kb_portfolio_lang_v2';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: <T>(localized: Localized<T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const detectInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'fr';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === 'fr' || stored === 'en') return stored;
  const browserLang = navigator.language?.toLowerCase() ?? 'fr';
  return browserLang.startsWith('en') ? 'en' : 'fr';
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'fr' ? 'en' : 'fr'));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: <T,>(localized: Localized<T>): T => localized[lang],
    }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
};
