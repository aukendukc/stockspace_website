import en from '@/messages/en.json';

export const locales = ['en', 'jp', 'fr'] as const;
export type Locale = (typeof locales)[number];

export type Messages = typeof en;

export function getMessages(locale: Locale): Promise<Messages> {
  switch (locale) {
    case 'en':
      return import('@/messages/en.json').then((m: { default?: Messages }) => (m.default ?? m) as Messages);
    case 'jp':
      return import('@/messages/jp.json').then((m: { default?: Messages }) => (m.default ?? m) as Messages);
    case 'fr':
      return import('@/messages/fr.json').then((m: { default?: Messages }) => (m.default ?? m) as Messages);
    default:
      return import('@/messages/en.json').then((m: { default?: Messages }) => (m.default ?? m) as Messages);
  }
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}
