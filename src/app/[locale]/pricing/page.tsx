import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = useTranslations('pricing');

  return (
    <div className="min-h-[calc(100vh-120px)] bg-bg-2 border-t border-b border-border py-20 px-6">
      <div className="max-w-[900px] mx-auto text-center">
        <h1 className="text-4xl font-extrabold mb-3">{t('title')}</h1>
        <p className="text-muted text-base mb-12">{t('subtitle')}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {/* Free */}
          <div className="bg-bg-3 border border-border rounded-2xl p-7 text-left hover:-translate-y-1 transition">
            <div className="text-lg font-bold mb-1.5">{t('free.name')}</div>
            <div className="text-4xl font-extrabold mb-1">{t('free.price')}</div>
            <div className="text-sm text-muted mb-5">{t('free.description')}</div>
            <ul className="mb-6 space-y-0">
              {['basic tool page', 'search visibility', 'community voting'].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 py-1.5 text-sm text-muted border-b border-border last:border-0">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  {t(`free.features.${idx}`)}
                </li>
              ))}
            </ul>
            <Link
              href={`/${locale}/submit`}
              className="block w-full text-center py-2.5 rounded-lg border border-border hover:border-primary hover:text-primary transition text-sm font-semibold"
            >
              {t('free.cta')}
            </Link>
            <p className="text-xs text-muted text-center mt-2.5">{t('free.note')}</p>
          </div>

          {/* Basic - Most Popular */}
          <div className="relative bg-bg-3 border-2 border-primary rounded-2xl p-7 text-left bg-primary/5 hover:-translate-y-1 transition">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-br from-primary to-accent text-white text-xs font-bold px-3.5 py-1 rounded-full whitespace-nowrap">
              {t('basic.badge')}
            </div>
            <div className="text-lg font-bold mb-1.5">{t('basic.name')}</div>
            <div className="text-4xl font-extrabold mb-1">
              {t('basic.price')} <span className="text-base text-muted">{t('basic.priceNote')}</span>
            </div>
            <div className="text-sm text-muted mb-5">{t('basic.description')}</div>
            <ul className="mb-6 space-y-0">
              {[0, 1, 2, 3, 4].map((idx) => (
                <li key={idx} className="flex items-center gap-2 py-1.5 text-sm text-muted border-b border-border last:border-0">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  {t(`basic.features.${idx}`)}
                </li>
              ))}
            </ul>
            <Link
              href={`/${locale}/submit`}
              className="block w-full text-center py-2.5 rounded-lg bg-gradient-to-br from-primary to-accent text-white hover:opacity-85 transition text-sm font-semibold"
            >
              {t('basic.cta')}
            </Link>
          </div>

          {/* Featured */}
          <div className="bg-bg-3 border border-border rounded-2xl p-7 text-left hover:-translate-y-1 transition">
            <div className="text-lg font-bold mb-1.5">{t('featured.name')}</div>
            <div className="text-4xl font-extrabold mb-1">
              {t('featured.price')} <span className="text-base text-muted">{t('featured.priceNote')}</span>
            </div>
            <div className="text-sm text-muted mb-5">{t('featured.description')}</div>
            <ul className="mb-6 space-y-0">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <li key={idx} className="flex items-center gap-2 py-1.5 text-sm text-muted border-b border-border last:border-0">
                  <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                  {t(`featured.features.${idx}`)}
                </li>
              ))}
            </ul>
            <Link
              href={`/${locale}/submit`}
              className="block w-full text-center py-2.5 rounded-lg bg-gradient-to-br from-primary to-accent text-white hover:opacity-85 transition text-sm font-semibold"
            >
              {t('featured.cta')}
            </Link>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-bg-3 border border-border rounded-2xl p-7 text-left">
          <h3 className="text-lg font-bold text-center mb-4">{t('faq.title')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
            {[1, 2, 3, 4].map((num) => (
              <div key={num}>
                <div className="font-semibold mb-1.5">{t(`faq.q${num}`)}</div>
                <div className="text-muted leading-relaxed">{t(`faq.a${num}`)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
