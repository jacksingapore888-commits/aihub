'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import ToolCard from '@/components/ToolCard';
import type { Tool } from '@/lib/db';
import { categoryIcons } from '@/lib/mockData';

const categories = [
  'all',
  'AI Assistant',
  'Writing',
  'Coding',
  'Image Gen',
  'Audio',
  'Video',
  'Analytics',
  'Marketing',
  'Research',
  'Dev Tools',
  'Education',
];

interface ToolsClientProps {
  tools: Tool[];
}

export default function ToolsClient({ tools }: ToolsClientProps) {
  const t = useTranslations('categories');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = tools.filter((tool) => {
    const matchCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchSearch =
      searchQuery === '' ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-10">
      <h1 className="text-3xl font-extrabold mb-2">全部 AI 工具</h1>
      <p className="text-muted text-sm mb-8">共 {tools.length} 个工具</p>

      {/* 搜索框 */}
      <div className="flex gap-2 bg-bg-3 border border-border rounded-xl p-2 mb-6 max-w-[560px]">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索工具..."
          className="flex-1 bg-transparent border-none outline-none text-text text-sm px-2"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="px-3 py-1.5 text-xs text-muted hover:text-text transition"
          >
            清除
          </button>
        )}
      </div>

      {/* 分类筛选 */}
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm transition flex items-center gap-1.5 border ${
              selectedCategory === cat
                ? 'bg-primary/10 border-primary text-primary'
                : 'bg-bg-3 border-border text-muted hover:border-primary hover:text-primary'
            }`}
          >
            {cat !== 'all' && <span>{categoryIcons[cat] || '🤖'}</span>}
            {cat === 'all' ? '全部' : cat}
          </button>
        ))}
      </div>

      {/* 工具列表 */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-muted">
          <div className="text-5xl mb-4">🔍</div>
          <p>没有找到相关工具</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
