import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {
  detectVisitorLocale,
  SUPPORTED_LOCALES,
  TRANSLATIONS,
  type LocaleOption,
  type SupportedLocale,
  type TranslationContent,
} from '../i18n';

interface LanguageContextValue {
  locale: SupportedLocale;
  localeOption: LocaleOption;
  isAutoDetected: boolean;
  setLocale: (next: SupportedLocale) => void;
  t: TranslationContent;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  localeOption: SUPPORTED_LOCALES[0],
  isAutoDetected: true,
  setLocale: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({children}: {children: ReactNode}) {
  const [state, setState] = useState<{locale: SupportedLocale; isAutoDetected: boolean}>(() =>
    detectVisitorLocale(),
  );

  const localeOption =
    SUPPORTED_LOCALES.find((item) => item.code === state.locale) ?? SUPPORTED_LOCALES[0];
  const t = TRANSLATIONS[state.locale] ?? TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = localeOption.bcp47;
    document.documentElement.dir = localeOption.dir;
    document.title = t.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description);
    }
  }, [localeOption, t]);

  const setLocale = (next: SupportedLocale) => {
    setState({locale: next, isAutoDetected: false});
    try {
      window.localStorage.setItem('luxe_digitals_locale', next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        locale: state.locale,
        localeOption,
        isAutoDetected: state.isAutoDetected,
        setLocale,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
