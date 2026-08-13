import React from 'react';
import { MarketAsset } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface ProHeatmapProps {
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const ProHeatmap: React.FC<ProHeatmapProps> = ({ assets, onSelectAsset }) => {
  if (assets.length === 0) {
    return (
      <div className="p-8 text-center text-sm text-on-surface-variant dark:text-gray-400">
        No assets available for Heatmap view.
      </div>
    );
  }

  // Calculate intensity of color based on change percent
  const getTileStyle = (pct: number) => {
    if (pct >= 3.0) return 'bg-[#089981] text-white';
    if (pct >= 1.0) return 'bg-[#089981]/80 text-white';
    if (pct > 0) return 'bg-[#089981]/40 text-bull-green dark:text-[#089981]';
    if (pct === 0) return 'bg-surface-container dark:bg-[#2a2e39] text-on-surface dark:text-gray-300';
    if (pct > -1.0) return 'bg-[#F05350]/40 text-bear-red dark:text-[#f23645]';
    if (pct > -3.0) return 'bg-[#F05350]/80 text-white';
    return 'bg-[#F05350] text-white';
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-on-surface dark:text-white flex items-center gap-2">
          <span>Market Heatmap Matrix</span>
          <span className="text-xs font-normal text-on-surface-variant dark:text-gray-400">
            (Relative Change Visualizer)
          </span>
        </h3>
        <div className="flex items-center gap-2 text-[11px] font-mono text-on-surface-variant dark:text-gray-400">
          <span className="inline-block w-3 h-3 rounded bg-[#F05350]"></span> Loss &gt; 3%
          <span className="inline-block w-3 h-3 rounded bg-surface-container dark:bg-[#2a2e39] ml-2"></span> Flat
          <span className="inline-block w-3 h-3 rounded bg-[#089981] ml-2"></span> Gain &gt; 3%
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
        {assets.map((asset) => {
          const isPos = asset.changePercent >= 0;
          return (
            <button
              key={asset.id}
              onClick={() => onSelectAsset(asset)}
              className={`p-3 rounded-lg flex flex-col justify-between items-start transition-all duration-200 hover:scale-[1.02] hover:shadow-lg cursor-pointer border border-black/5 dark:border-white/10 ${getTileStyle(
                asset.changePercent
              )}`}
            >
              <div className="w-full flex justify-between items-start">
                <span className="font-bold text-sm tracking-wide font-sans">{asset.symbol}</span>
                <span className="text-[10px] font-mono opacity-80">{asset.category}</span>
              </div>

              <div className="mt-3 w-full">
                <div className="text-base font-bold font-mono">
                  ${asset.price.toLocaleString(undefined, { minimumFractionDigits: asset.price < 10 ? 4 : 2 })}
                </div>
                <div className="flex items-center text-xs font-mono font-semibold mt-0.5">
                  {isPos ? (
                    <TrendingUp className="w-3 h-3 mr-1 inline" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1 inline" />
                  )}
                  {isPos ? '+' : ''}
                  {asset.changePercent.toFixed(2)}%
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
