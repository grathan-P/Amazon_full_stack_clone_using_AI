import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import translations from '../i18n/translations.js';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('language') || 'EN';
  });

  const setLanguage = useCallback((nextLanguage) => {
    setLanguageState(nextLanguage);
    localStorage.setItem('language', nextLanguage);
  }, []);

  const t = useCallback((key) => {
    const [namespace, item] = key.split('.');
    const table = translations[language] || translations.EN;
    const value = table?.[namespace]?.[item];
    if (value) return value;

    const fallback = translations.EN?.[namespace]?.[item];
    return fallback || key;
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
