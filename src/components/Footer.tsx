'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

export default function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  return (
    <footer className="bg-bg-2 border-t border-border py-12 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-lg font-bold mb-2.5">⚡ AIHub</div>
            <p className="text-sm text-muted leading-relaxed">{t('description')}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3.5">{t('product')}</h4>
            <div className="flex flex-col gap-2">
              <Link href={`/${locale}`} className="text-sm text-muted hover:text-text transition">
                {t('browseAll')}
              </Link>
              <Link href={`/${locale}#new`} className="text-sm text-muted hover:text-text transition">
                {t('todayLaunches')}
              </Link>
              <Link href={`/${locale}#featured`} className="text-sm text-muted hover:text-text transition">
                {t('featured')}
              </Link>
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('rankings')}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3.5">{t('submit')}</h4>
            <div className="flex flex-col gap-2">
              <Link href={`/${locale}/submit`} className="text-sm text-muted hover:text-text transition">
                {t('submitTool')}
              </Link>
              <Link href={`/${locale}/pricing`} className="text-sm text-muted hover:text-text transition">
                {t('pricing')}
              </Link>
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('guidelines')}
              </Link>
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('faq')}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3.5">{t('about')}</h4>
            <div className="flex flex-col gap-2">
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('aboutUs')}
              </Link>
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('contact')}
              </Link>
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('privacy')}
              </Link>
              <Link href="#" className="text-sm text-muted hover:text-text transition">
                {t('terms')}
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex items-center justify-between text-sm text-muted">
          <span>{t('copyright')}</span>
          <span>{t('madeWith')}</span>
        </div>
      </div>
    </footer>
  );
}
