import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllTools, getToolBySlug } from '@/lib/db';
import { categoryGradients } from '@/lib/mockData';
import { ArrowBigUp, ExternalLink } from 'lucide-react';

export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  return {
    title: `${tool.name} - AIHub`,
    description: tool.description,
  };
}

export default function ToolDetailPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  setRequestLocale(locale);
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const t = useTranslations('toolDetail');
  const gradient = categoryGradients[tool.category] || categoryGradients['AI Assistant'];

  return (
    <div className="max-w-[900px] mx-auto py-10 px-6">
      {/* Breadcrumb */}
      <div className="text-sm text-muted mb-6">
        <Link href={`/${locale}`} className="hover:text-text transition">
          {t('breadcrumb.home')}
        </Link>
        <span className="mx-2">›</span>
        <span>{tool.category}</span>
        <span className="mx-2">›</span>
        <span>{tool.name}</span>
      </div>

      {/* Header */}
      <div className="flex gap-6 items-start mb-8 flex-wrap">
        <div className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center text-4xl flex-shrink-0" style={{ background: gradient }}>
          🤖
        </div>
        <div className="flex-1 min-w-[240px]">
          <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
            <h1 className="text-3xl font-extrabold">{tool.name}</h1>
            {tool.is_featured && (
              <span className="bg-accent/10 text-accent border border-accent/30 px-2 py-0.5 rounded-full text-[11px] font-semibold">
                Featured
              </span>
            )}
          </div>
          <p className="text-muted text-base mb-3">{tool.description}</p>
          <div className="flex gap-2.5 flex-wrap">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-br from-primary to-accent text-white text-sm font-semibold hover:opacity-85 transition"
            >
              <ExternalLink className="w-4 h-4" />
              {t('visitWebsite')}
            </a>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-2 border border-border text-sm font-semibold hover:border-primary hover:text-primary transition">
              <ArrowBigUp className="w-4 h-4" />
              {t('upvoteButton')} {tool.upvotes}
            </button>
          </div>
        </div>
        <div className="text-right min-w-[100px]">
          <div className="text-4xl font-extrabold text-green-400">9.2</div>
          <div className="text-xs text-muted">{t('score')}</div>
          <div className="text-sm text-muted mt-1">⭐⭐⭐⭐⭐</div>
        </div>
      </div>

      {/* Screenshot Placeholder */}
      <div className="bg-bg-3 border border-border rounded-2xl h-[300px] flex items-center justify-center text-6xl text-border mb-8">
        🖼️
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-bg-3 border border-border rounded-xl p-5">
          <h3 className="text-base font-bold mb-3.5">{t('toolInfo')}</h3>
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">{t('launched')}</span>
              <span>2026-03-15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">{t('pricing')}</span>
              <span>{tool.pricing_model}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">{t('platform')}</span>
              <span>Web / API</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">{t('language')}</span>
              <span>ZH / EN</span>
            </div>
          </div>
        </div>
        <div className="bg-bg-3 border border-border rounded-xl p-5">
          <h3 className="text-base font-bold mb-3.5">{t('tags')}</h3>
          <div className="flex gap-1.5 flex-wrap">
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[11px] bg-primary/10 text-primary/90 border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-bg-3 border border-border rounded-xl p-6">
        <h3 className="text-lg font-bold mb-3.5">{t('about', { name: tool.name })}</h3>
        <p className="text-sm text-muted leading-relaxed mb-3">
          {tool.name} is a {tool.category.toLowerCase()} platform designed for AI users and developers. Whether you're
          using ChatGPT and Claude in your daily workflow or building AI-powered applications, {tool.name} helps you
          systematically manage and optimize your work.
        </p>
        <p className="text-sm text-muted leading-relaxed">
          Key features include comprehensive management tools, A/B testing capabilities, team collaboration features,
          version control, and AI-powered optimization suggestions.
        </p>
      </div>
    </div>
  );
}
