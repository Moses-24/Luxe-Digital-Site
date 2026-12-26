import {enTranslations, SUPPORTED_LOCALES} from './translations';
import {
  deTranslations,
  esTranslations,
  frTranslations,
  itTranslations,
  nlTranslations,
  ptTranslations,
} from './locales/european';
import {
  arTranslations,
  hiTranslations,
  jaTranslations,
  koTranslations,
  zhTranslations,
} from './locales/global';
import type {LocaleOption, SupportedLocale, TranslationContent} from './types';

export {SUPPORTED_LOCALES};
export type {LocaleOption, SupportedLocale, TranslationContent};

export const TRANSLATIONS: Record<SupportedLocale, TranslationContent> = {
  en: enTranslations,
  es: esTranslations,
  fr: frTranslations,
  pt: ptTranslations,
  de: deTranslations,
  it: itTranslations,
  nl: nlTranslations,
  ar: arTranslations,
  zh: zhTranslations,
  ja: jaTranslations,
  ko: koTranslations,
  hi: hiTranslations,
};

const TIMEZONE_TO_LOCALE: Record<string, SupportedLocale> = {
  // Spanish-speaking regions
  'Europe/Madrid': 'es',
  'Atlantic/Canary': 'es',
  'America/Mexico_City': 'es',
  'America/Monterrey': 'es',
  'America/Cancun': 'es',
  'America/Bogota': 'es',
  'America/Lima': 'es',
  'America/Santiago': 'es',
  'America/Buenos_Aires': 'es',
  'America/Argentina/Buenos_Aires': 'es',
  'America/Caracas': 'es',
  'America/Guayaquil': 'es',
  'America/La_Paz': 'es',
  'America/Montevideo': 'es',
  'America/Asuncion': 'es',
  'America/Guatemala': 'es',
  'America/Costa_Rica': 'es',
  'America/Panama': 'es',
  'America/Santo_Domingo': 'es',
  'America/Havana': 'es',

  // French-speaking regions
  'Europe/Paris': 'fr',
  'Europe/Brussels': 'fr',
  'Africa/Dakar': 'fr',
  'Africa/Abidjan': 'fr',
  'Africa/Douala': 'fr',
  'Africa/Kinshasa': 'fr',
  'Africa/Algiers': 'fr',
  'Africa/Tunis': 'fr',
  'Africa/Casablanca': 'fr',

  // Portuguese-speaking regions
  'Europe/Lisbon': 'pt',
  'Atlantic/Azores': 'pt',
  'America/Sao_Paulo': 'pt',
  'America/Fortaleza': 'pt',
  'America/Recife': 'pt',
  'America/Manaus': 'pt',
  'America/Belem': 'pt',
  'Africa/Luanda': 'pt',
  'Africa/Maputo': 'pt',

  // German-speaking regions
  'Europe/Berlin': 'de',
  'Europe/Vienna': 'de',
  'Europe/Zurich': 'de',

  // Italian-speaking regions
  'Europe/Rome': 'it',

  // Dutch-speaking regions
  'Europe/Amsterdam': 'nl',

  // Arabic-speaking regions
  'Asia/Riyadh': 'ar',
  'Asia/Dubai': 'ar',
  'Asia/Qatar': 'ar',
  'Asia/Kuwait': 'ar',
  'Asia/Bahrain': 'ar',
  'Asia/Muscat': 'ar',
  'Asia/Amman': 'ar',
  'Asia/Beirut': 'ar',
  'Asia/Baghdad': 'ar',
  'Africa/Cairo': 'ar',

  // Chinese-speaking regions
  'Asia/Shanghai': 'zh',
  'Asia/Chongqing': 'zh',
  'Asia/Harbin': 'zh',
  'Asia/Urumqi': 'zh',
  'Asia/Hong_Kong': 'zh',
  'Asia/Taipei': 'zh',
  'Asia/Macau': 'zh',

  // Japanese-speaking regions
  'Asia/Tokyo': 'ja',

  // Korean-speaking regions
  'Asia/Seoul': 'ko',

  // Hindi-speaking / India regions
  'Asia/Kolkata': 'hi',
  'Asia/Calcutta': 'hi',
};

const SUPPORTED_CODES = new Set<SupportedLocale>(
  SUPPORTED_LOCALES.map((item) => item.code),
);

export function isSupportedLocale(value: string | null | undefined): value is SupportedLocale {
  return Boolean(value && SUPPORTED_CODES.has(value as SupportedLocale));
}

export function matchLocaleCode(rawLang: string | undefined): SupportedLocale | null {
  if (!rawLang) return null;
  const base = rawLang.toLowerCase().split(/[-_]/)[0];
  if (isSupportedLocale(base)) {
    return base;
  }
  return null;
}

export function detectVisitorLocale(): {locale: SupportedLocale; isAutoDetected: boolean} {
  if (typeof window === 'undefined') {
    return {locale: 'en', isAutoDetected: true};
  }

  try {
    const saved = window.localStorage.getItem('luxe_digitals_locale');
    if (isSupportedLocale(saved)) {
      return {locale: saved, isAutoDetected: false};
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }

  // 1. Prefer explicit non-English browser language if listed in navigator.languages
  const browserLangs =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const lang of browserLangs) {
    const matched = matchLocaleCode(lang);
    if (matched && matched !== 'en') {
      return {locale: matched, isAutoDetected: true};
    }
  }

  // 2. Check regional timezone for country/region automatic localization
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_TO_LOCALE[tz]) {
      return {locale: TIMEZONE_TO_LOCALE[tz], isAutoDetected: true};
    }
  } catch {
    // Ignore Intl errors
  }

  // 3. Fallback to first matched browser language or English
  for (const lang of browserLangs) {
    const matched = matchLocaleCode(lang);
    if (matched) {
      return {locale: matched, isAutoDetected: true};
    }
  }

  return {locale: 'en', isAutoDetected: true};
}
