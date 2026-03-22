import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import ToolCard from '@/components/ToolCard';
import CategoryFilter from '@/components/CategoryFilter';
import { getAllTools, getFeaturedTools } from '@/lib/db';
import { ArrowBigUp } from 'lucide-react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'hero' });

  return {
    title: locale === 'zh' ? 'AIHub - 发现最新 AI 工具' : 'AIHub - Discover the Latest AI Tools',
    description: t('subtitle'),
  };
}

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const allTools = getAllTools();
  const featuredTools = getFeaturedTools();
  const newTools = allTools.filter((t) => !t.is_featured).slice(0, 5);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection locale={locale} totalTools={allTools.length} />

      {/* Categories */}
      <section id="categories" className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <CategorySectionHeader />
        </div>
        <CategoryFilter />
      </section>

      {/* Featured Tools */}
      <section id="featured" className="max-w-[1200px] mx-auto px-6 py-0 pb-12">
        <div className="flex items-center justify-between mb-6">
          <FeaturedSectionHeader locale={locale} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Today's New Launches */}
      <section id="new" className="max-w-[1200px] mx-auto px-6 py-0 pb-12">
        <div className="flex items-center justify-between mb-6">
          <NewLaunchesSectionHeader locale={locale} />
        </div>
        <div className="flex flex-col gap-2.5">
          {newTools.map((tool, index) => (
            <NewToolItem key={tool.id} tool={tool} rank={index + 1} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}

function HeroSection({ locale, totalTools }: { locale: string; totalTools: number }) {
  const t = useTranslations('hero');

  return (
    <div className="relative text-center py-20 px-6 overflow-hidden">
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        <div className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs text-primary/90 mb-6">
          {t('badge')}
        </div>

        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4"
          dangerouslySetInnerHTML={{ __html: t.raw('title') }}
        />

        <p className="text-lg text-muted max-w-[520px] mx-auto mb-9">{t('subtitle')}</p>

        <div className="max-w-[560px] mx-auto mb-5 flex gap-2 bg-bg-3 border border-border rounded-xl p-2">
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            className="flex-1 bg-transparent border-none outline-none text-text text-base px-2"
          />
          <button className="px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-br from-primary to-accent text-white hover:opacity-85 transition">
            {t('searchButton')}
          </button>
        </div>

        <div className="flex gap-8 justify-center mt-10 flex-wrap">
          <div className="text-center">
            <div className="text-3xl font-extrabold">{totalTools}</div>
            <div className="text-xs text-muted mt-0.5">{t('stats.toolsListed')}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold">86</div>
            <div className="text-xs text-muted mt-0.5">{t('stats.addedThisWeek')}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold">34</div>
            <div className="text-xs text-muted mt-0.5">{t('stats.categories')}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold">120K+</div>
            <div className="text-xs text-muted mt-0.5">{t('stats.monthlyVisitors')}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategorySectionHeader() {
  const t = useTranslations('categories');
  return <div className="text-xl font-bold">{t('title')}</div>;
}

function FeaturedSectionHeader({ locale }: { locale: string }) {
  const t = useTranslations('featured');
  return (
    <>
      <div className="text-xl font-bold">{t('title')}</div>
      <Link href={`/${locale}/tools`} className="text-sm text-primary hover:underline">
        {t('viewAll')}
      </Link>
    </>
  );
}

function NewLaunchesSectionHeader({ locale }: { locale: string }) {
  const t = useTranslations('newLaunches');
  return (
    <>
      <div className="text-xl font-bold">{t('title')}</div>
      <Link href={`/${locale}/tools`} className="text-sm text-primary hover:underline">
        {t('viewAll')}
      </Link>
    </>
  );
}

function NewToolItem({ tool, rank, locale }: { tool: any; rank: number; locale: string }) {
  const t = useTranslations('newLaunches');
  const hoursAgo = (rank - 1) * 2 + 2;

  return (
    <Link href={`/${locale}/tools/${tool.slug}`}>
      <div className="flex items-center gap-4 bg-bg-3 border border-border rounded-xl px-4 py-3.5 hover:border-primary/40 hover:bg-card-hover transition cursor-pointer">
        <div className="text-lg font-extrabold text-border min-w-[28px]">{rank}</div>
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg,#667eea,#764ba2)',
          }}
        >
          {tool.category === 'Writing' ? '📝' : tool.category === 'Audio' ? '🔊' : '📊'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-base font-semibold mb-0.5">{tool.name}</div>
          <div className="text-xs text-muted line-clamp-1">{tool.description}</div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="bg-accent/10 text-accent border border-accent/30 px-2 py-0.5 rounded-full text-[11px] font-semibold">
            {t('newBadge')}
          </span>
          <span className="text-xs text-muted">{hoursAgo}h ago</span>
        </div>
      </div>
    </Link>
  );
}
