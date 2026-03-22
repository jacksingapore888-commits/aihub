'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const switchLocale = (newLocale: string) => {
    const path = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(path);
  };

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-xl border-b border-border px-6 h-[60px] flex items-center justify-between">
      <Link href={`/${locale}`} className="flex items-center gap-2">
        <div className="text-xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
          ⚡ AIHub
        </div>
      </Link>

      <div className="flex items-center gap-5">
        <Link href={`/${locale}/tools`} className="text-muted hover:text-text text-sm transition hidden md:block">
          {t('explore')}
        </Link>
        <Link href={`/${locale}#categories`} className="text-muted hover:text-text text-sm transition hidden md:block">
          {t('categories')}
        </Link>
        <Link href={`/${locale}#new`} className="text-muted hover:text-text text-sm transition hidden md:block">
          {t('new')}
        </Link>

        {/* Language Switcher */}
        <div className="flex items-center bg-bg-3 border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => switchLocale('en')}
            className={`px-3 py-1.5 text-xs font-semibold transition ${
              locale === 'en' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => switchLocale('zh')}
            className={`px-3 py-1.5 text-xs font-semibold transition ${
              locale === 'zh' ? 'bg-primary text-white' : 'text-muted hover:text-text'
            }`}
          >
            中文
          </button>
        </div>

        <Link
          href={`/${locale}/submit`}
          className="px-4 py-2 rounded-lg text-sm font-semibold border border-border hover:border-primary hover:text-primary transition"
        >
          {t('submitTool')}
        </Link>
        <Link
          href={`/${locale}/admin`}
          className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-br from-primary to-accent text-white hover:opacity-85 transition"
        >
          {t('signIn')}
        </Link>
      </div>
    </nav>
  );
}
