'use client';

import Link from 'next/link';
import { type Locale } from '@/lib/i18n';

const localeLabels: Record<Locale, string> = {
  en: 'EN',
  jp: 'JP',
  fr: 'FR',
};

export function LanguageSwitcher({ currentLocale }: { currentLocale: Locale }) {
  return (
    <nav className="flex items-center gap-1 text-sm font-medium text-navy-600" aria-label="Language switcher">
      {(['en', 'jp', 'fr'] as const).map((locale) => (
        <span key={locale}>
          {locale === currentLocale ? (
            <span className="text-navy-900 font-semibold px-2 py-1 rounded bg-navy-50">
              {localeLabels[locale]}
            </span>
          ) : (
            <Link
              href={`/${locale}`}
              className="px-2 py-1 rounded hover:bg-navy-50 hover:text-navy-900 transition-colors"
            >
              {localeLabels[locale]}
            </Link>
          )}
          {locale !== 'fr' && <span className="text-navy-300 mx-0.5">|</span>}
        </span>
      ))}
    </nav>
  );
}
