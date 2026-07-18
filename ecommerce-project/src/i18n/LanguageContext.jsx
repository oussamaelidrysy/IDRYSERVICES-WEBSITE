import { createContext, useEffect, useMemo, useState } from 'react';
import { defaultLanguage, translations } from './translations';

export const LanguageContext = createContext();

const getValue = (source, path) =>
  path.split('.').reduce((current, key) => current?.[key], source);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage && translations[savedLanguage] ? savedLanguage : defaultLanguage;
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const value = useMemo(() => {
    const t = (path) =>
      getValue(translations[language], path) ?? getValue(translations[defaultLanguage], path) ?? path;

    return { language, setLanguage, t };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}