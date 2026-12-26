import {Globe} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {SUPPORTED_LOCALES, type SupportedLocale} from '../i18n';

interface LanguageSelectorProps {
  variant?: 'dark' | 'light';
}

export function LanguageSelector({variant = 'dark'}: LanguageSelectorProps) {
  const {locale, setLocale, t} = useLanguage();

  const isDark = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-2">
      <Globe
        className={`h-4 w-4 shrink-0 ${isDark ? 'text-[#D6B260]' : 'text-[#9C7625] dark:text-[#D6B260]'}`}
        aria-hidden="true"
      />
      <label htmlFor={`language-select-${variant}`} className="sr-only">
        {t.nav.languageLabel}
      </label>
      <select
        id={`language-select-${variant}`}
        aria-label={t.nav.languageLabel}
        value={locale}
        onChange={(e) => setLocale(e.target.value as SupportedLocale)}
        className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625] ${
          isDark
            ? 'border-[#FBF9F5]/20 bg-[#0B1222] text-[#FBF9F5] hover:border-[#D6B260]/60'
            : 'border-[#0B1222]/16 bg-white text-[#0B1222] hover:border-[#0B1222]/35 dark:border-[#FBF9F5]/18 dark:bg-[#0E1729] dark:text-[#F5F1E8] dark:hover:border-[#D6B260]/60'
        }`}
      >
        {SUPPORTED_LOCALES.map((option) => (
          <option key={option.code} value={option.code}>
            {option.nativeName}
          </option>
        ))}
      </select>
    </div>
  );
}
