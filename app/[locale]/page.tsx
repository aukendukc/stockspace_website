import { getMessages, type Locale } from '@/lib/i18n';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Screenshots } from '@/components/Screenshots';
import { HowItWorks } from '@/components/HowItWorks';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale as Locale);
  const { meta } = messages;

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: locale === 'jp' ? 'ja_JP' : locale === 'fr' ? 'fr_FR' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages(locale as Locale);

  return (
    <>
      <Hero messages={messages.hero} />
      <Features messages={messages.features} />
      <Screenshots messages={messages.screenshots} />
      <HowItWorks messages={messages.howItWorks} />
      <CTA messages={messages.cta} />
      <Footer messages={messages.footer} />
      <ScrollAnimationScript />
    </>
  );
}

function ScrollAnimationScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            const observer = new IntersectionObserver(function(entries) {
              entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                  entry.target.classList.add('visible');
                  observer.unobserve(entry.target);
                }
              });
            }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
            
            document.querySelectorAll('.animate-on-scroll').forEach(function(el) {
              observer.observe(el);
            });
          })();
        `,
      }}
    />
  );
}
