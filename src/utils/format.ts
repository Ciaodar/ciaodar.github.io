import type { Locale } from '@/i18n/ui';

const dateFormatters = {
  en: new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }),
  tr: new Intl.DateTimeFormat('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }),
};

const monthYearFormatters = {
  en: new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
  }),
  tr: new Intl.DateTimeFormat('tr-TR', {
    year: 'numeric',
    month: 'short',
  }),
};

export function formatDate(date: Date, lang: Locale = 'en'): string {
  return dateFormatters[lang].format(date);
}

export function formatMonthYear(date: Date, lang: Locale = 'en'): string {
  return monthYearFormatters[lang].format(date);
}
