import React from 'react';
import { MarketAsset } from '../types';
import { TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';

interface IndicesSectionProps {
  indices: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  onSeeAllIndices?: () => void;
}

export const IndicesSection: React.FC<IndicesSectionProps> = ({
  indices,
  onSelectAsset,
  onSeeAllIndices,
}) => {
  // Filter for S&P 500, Nasdaq 100, Dow 30 or take first 3
  const primaryIndices = indices.slice(0, 3);

  return (
    <div className="w-full mb-8 md:mb-stack-lg">
      {/* Section Title Header */}
      <div className="w-full mb-6 flex items-center justify-between border-b border-outline-variant dark:border-[#2a2e39] pb-2">
        <h2 
          onClick={onSeeAllIndices}
          className="text-2xl md:text-headline-lg font-bold text-on-surface dark:text-white flex items-center cursor-pointer hover:text-primary dark:hover:text-[#2962ff] transition-colors group"
        >
          Indices
          <span 
            className="material-symbols-outlined ml-2 transform group-hover:translate-x-1 transition-transform"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            navigate_next
          </span>
        </h2>

        <button 
          onClick={onSeeAllIndices}
          className="text-body-md text-primary dark:text-[#2962ff] font-medium hover:underline flex items-center gap-1"
        >
          <span>View all indices</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Indices Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter w-full">
        {primaryIndices.map((item) => {
          const isNegative = item.changePercent < 0;
          const tickFlash = item.lastTickDir === 'up' ? 'animate-flash-up' : item.lastTickDir === 'down' ? 'animate-flash-down' : '';

          return (
            <div
              key={item.id}
              onClick={() => onSelectAsset(item)}
              className={`bg-surface dark:bg-[#1e222d] hover:bg-surface-variant dark:hover:bg-[#2a2e39] border border-outline-variant/60 dark:border-[#2a2e39] transition-all duration-200 rounded-xl p-4 flex items-center cursor-pointer group shadow-xs hover:shadow-md ${tickFlash}`}
            >
              {/* Badge Circle */}
              <div 
                className={`w-12 h-12 rounded-full ${
                  item.badgeColor || (isNegative ? 'bg-bear-red dark:bg-[#f23645]' : 'bg-bull-green dark:bg-[#089981]')
                } ${
                  item.badgeText || 'text-white'
                } flex items-center justify-center font-bold text-lg mr-4 shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
              >
                {item.badgeNumber || item.symbol.substring(0, 3)}
              </div>

              {/* Title & Price info */}
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="text-title-md font-semibold text-on-surface dark:text-white truncate group-hover:text-primary dark:group-hover:text-[#2962ff] transition-colors">
                    {item.symbol}
                  </h3>
                  <span className="text-body-lg font-bold text-on-surface dark:text-white font-mono">
                    {item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="flex justify-between items-center text-body-md">
                  <span className="text-text-muted dark:text-gray-400 truncate text-xs">{item.name}</span>
                  <span 
                    className={`font-semibold text-xs flex items-center gap-0.5 font-mono ${
                      isNegative ? 'text-bear-red dark:text-[#f23645]' : 'text-bull-green dark:text-[#089981]'
                    }`}
                  >
                    {isNegative ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                    {isNegative ? '' : '+'}{item.changePercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
