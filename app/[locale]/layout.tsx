import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { SetLang } from '@/components/SetLang';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  return (
    <div>
      <SetLang locale={locale as Locale} />
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-navy-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/en" className="text-xl font-semibold text-navy-900 tracking-tight">
            StockSpace
          </Link>
          <LanguageSwitcher currentLocale={locale as Locale} />
        </div>
      </header>
      <main className="pt-16">{children}</main>
    </div>
  );
}
