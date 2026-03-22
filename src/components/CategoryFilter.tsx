'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

const categories = [
  'all',
  'writing',
  'coding',
  'imageGen',
  'audio',
  'video',
  'analytics',
  'aiAssistant',
  'marketing',
  'research',
  'devTools',
  'education',
];

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void;
}

export default function CategoryFilter({ onCategoryChange }: CategoryFilterProps) {
  const t = useTranslations('categories');
  const [selected, setSelected] = useState('all');

  const handleClick = (category: string) => {
    setSelected(category);
    onCategoryChange?.(category);
  };

  return (
    <div className="flex gap-2.5 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className={`px-4 py-2 rounded-full text-sm transition flex items-center gap-1.5 ${
            selected === cat
              ? 'bg-primary/10 border-primary text-primary'
              : 'bg-bg-3 border-border text-muted hover:border-primary hover:text-primary'
          } border`}
        >
          {t(cat)}
        </button>
      ))}
    </div>
  );
}
