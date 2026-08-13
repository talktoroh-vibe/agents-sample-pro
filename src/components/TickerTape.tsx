import React from 'react';
import { MarketAsset } from '../types';
import { TrendingUp, TrendingDown, Zap } from 'lucide-react';

interface TickerTapeProps {
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const TickerTape: React.FC<TickerTapeProps> = ({ assets, onSelectAsset }) => {
  // Duplicate assets to create a seamless infinite marquee scroll
  const marqueeAssets = [...assets, ...assets];

  return (
    <div className="w-full bg-[#0d0f17] dark:bg-[#0a0b10] text-[#d1d4dc] border-b border-white/10 text-xs py-1.5 overflow-hidden select-none relative z-30">
      <div className="flex items-center space-x-6 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap">
        {marqueeAssets.map((item, idx) => {
          const isPos = item.change >= 0;
          return (
            <button
              key={`${item.id}-${idx}`}
              onClick={() => onSelectAsset(item)}
              className="inline-flex items-center space-x-2 px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-pointer group"
            >
              <span className="font-bold text-white group-hover:text-primary transition-colors">
                {item.symbol}
              </span>
              <span className="font-mono text-gray-300">
                {item.price.toLocaleString(undefined, {
                  minimumFractionDigits: item.price < 10 ? 4 : 2,
                  maximumFractionDigits: item.price < 10 ? 4 : 2,
                })}
              </span>
              <span
                className={`inline-flex items-center font-medium font-mono text-[11px] ${
                  isPos ? 'text-bull-green' : 'text-bear-red'
                }`}
              >
                {isPos ? (
                  <TrendingUp className="w-3 h-3 mr-0.5" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-0.5" />
                )}
                {isPos ? '+' : ''}
                {item.changePercent.toFixed(2)}%
              </span>
              {item.lastTickDir && (
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.lastTickDir === 'up' ? 'bg-bull-green animate-ping' : 'bg-bear-red animate-ping'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
