import React, { useRef } from 'react';
import { MarketCategory } from '../types';

interface FilterPillsProps {
  categories: MarketCategory[];
  activeCategory: MarketCategory;
  onSelectCategory: (category: MarketCategory) => void;
}

export const FilterPills: React.FC<FilterPillsProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full flex justify-center mb-8 md:mb-stack-lg overflow-x-auto pb-2 hide-scrollbar">
      <div className="flex gap-2 px-2" ref={scrollRef}>
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 rounded-full text-body-md font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-surface-variant dark:bg-[#2a2e39] text-on-surface dark:text-white shadow-xs font-bold scale-[1.02]'
                  : 'bg-surface dark:bg-[#131722] text-on-surface-variant dark:text-gray-400 hover:bg-surface-gray dark:hover:bg-[#1e222d] hover:text-on-surface dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
};
