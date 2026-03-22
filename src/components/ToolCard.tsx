'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { ArrowBigUp } from 'lucide-react';
import { categoryGradients, categoryIcons } from '@/lib/mockData';
import type { Tool } from '@/lib/db';

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const gradient = categoryGradients[tool.category] || categoryGradients['AI Assistant'];
  const icon = categoryIcons[tool.category] || '🤖';

  return (
    <Link href={`/${locale}/tools/${tool.slug}`}>
      <div className="relative bg-bg-3 border border-border rounded-2xl p-5 transition hover:border-primary/50 hover:bg-card-hover hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/10 cursor-pointer group">
        {tool.is_featured && (
          <div className="absolute top-3 right-3 bg-gradient-to-br from-[#f59e0b] to-[#f97316] text-white text-[11px] font-bold px-2 py-1 rounded-full">
            {t('featured.badge')}
          </div>
        )}

        <div className="flex gap-3.5 items-start mb-3">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: gradient }}
          >
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-base mb-0.5 truncate">{tool.name}</div>
            <div className="text-xs text-muted truncate">{tool.url.replace(/^https?:\/\//, '')}</div>
          </div>
        </div>

        <p className="text-sm text-muted leading-relaxed mb-3.5 line-clamp-2">{tool.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex gap-1.5 flex-wrap">
            {tool.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[11px] bg-primary/10 text-primary/90 border border-primary/20"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1 bg-bg-2 border border-border rounded-lg px-2.5 py-1 text-xs group-hover:border-primary group-hover:text-primary transition">
            <ArrowBigUp className="w-3.5 h-3.5" />
            {tool.upvotes}
          </div>
        </div>
      </div>
    </Link>
  );
}
