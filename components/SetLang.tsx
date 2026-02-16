'use client';

import { useEffect } from 'react';
import { type Locale } from '@/lib/i18n';

const localeToLang: Record<Locale, string> = {
  en: 'en',
  jp: 'ja',
  fr: 'fr',
};

export function SetLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = localeToLang[locale];
  }, [locale]);

  return null;
}
