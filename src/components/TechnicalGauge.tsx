import React from 'react';
import { MarketAsset } from '../types';

interface TechnicalGaugeProps {
  asset: MarketAsset;
}

export const TechnicalGauge: React.FC<TechnicalGaugeProps> = ({ asset }) => {
  const sentiment = asset.technicalSentiment || 'Buy';
  const rsi = asset.rsi || 58;

  // Sentiment values mapping to needle angle (degrees from -80 to +80)
  const angleMap: Record<string, number> = {
    'Strong Sell': -75,
    'Sell': -38,
    'Neutral': 0,
    'Buy': 38,
    'Strong Buy': 75,
  };

  const needleAngle = angleMap[sentiment] ?? 0;

  // Signal breakdown calculations based on RSI and sentiment
  const buyCount = sentiment === 'Strong Buy' ? 14 : sentiment === 'Buy' ? 11 : sentiment === 'Neutral' ? 6 : 2;
  const neutralCount = sentiment === 'Neutral' ? 8 : 5;
  const sellCount = sentiment === 'Strong Sell' ? 14 : sentiment === 'Sell' ? 11 : sentiment === 'Neutral' ? 6 : 2;

  return (
    <div className="bg-surface-container-low dark:bg-[#1e222d] rounded-xl p-4 border border-outline-variant/30 dark:border-[#2a2e39] text-center">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-on-surface-variant dark:text-gray-400 tracking-wider uppercase">
          Technical Consensus
        </span>
        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-surface dark:bg-[#131722] text-primary dark:text-[#2962ff]">
          RSI: {rsi.toFixed(1)}
        </span>
      </div>

      {/* SVG Speedometer Arc */}
      <div className="relative w-48 h-28 mx-auto mt-2 flex justify-center items-end">
        <svg className="w-48 h-24 overflow-visible" viewBox="0 0 100 50">
          {/* Background Arc Segments */}
          {/* Strong Sell (Red) */}
          <path d="M 10 45 A 35 35 0 0 1 24 20" fill="none" stroke="#F05350" strokeWidth="7" strokeLinecap="round" />
          {/* Sell (Light Red) */}
          <path d="M 26 18 A 35 35 0 0 1 43 11" fill="none" stroke="#FF8A80" strokeWidth="7" />
          {/* Neutral (Gray) */}
          <path d="M 45 10 A 35 35 0 0 1 55 10" fill="none" stroke="#9E9E9E" strokeWidth="7" />
          {/* Buy (Light Green) */}
          <path d="M 57 11 A 35 35 0 0 1 74 18" fill="none" stroke="#B2DFDB" strokeWidth="7" />
          {/* Strong Buy (Dark Green) */}
          <path d="M 76 20 A 35 35 0 0 1 90 45" fill="none" stroke="#089981" strokeWidth="7" strokeLinecap="round" />

          {/* Needle pivot circle */}
          <circle cx="50" cy="45" r="4" className="fill-on-surface dark:fill-white" />

          {/* Dynamic Needle */}
          <g transform={`rotate(${needleAngle}, 50, 45)`} className="transition-transform duration-700 ease-out">
            <line x1="50" y1="45" x2="50" y2="16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-on-surface dark:text-white" />
            <polygon points="48,20 52,20 50,12" className="fill-on-surface dark:fill-white" />
          </g>
        </svg>

        {/* Big Sentiment Label */}
        <div className="absolute bottom-0 text-sm font-bold tracking-tight text-on-surface dark:text-white">
          {sentiment}
        </div>
      </div>

      {/* Tally indicators */}
      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-outline-variant/20 dark:border-[#2a2e39] text-xs font-mono">
        <div className="bg-bear-red/10 dark:bg-[#F05350]/15 p-1.5 rounded text-bear-red dark:text-[#f23645]">
          <div className="text-[10px] uppercase font-sans text-on-surface-variant dark:text-gray-400">Sell</div>
          <div className="font-bold text-sm">{sellCount}</div>
        </div>
        <div className="bg-surface-container dark:bg-[#2a2e39] p-1.5 rounded text-on-surface dark:text-gray-200">
          <div className="text-[10px] uppercase font-sans text-on-surface-variant dark:text-gray-400">Neutral</div>
          <div className="font-bold text-sm">{neutralCount}</div>
        </div>
        <div className="bg-bull-green/10 dark:bg-[#089981]/15 p-1.5 rounded text-bull-green dark:text-[#089981]">
          <div className="text-[10px] uppercase font-sans text-on-surface-variant dark:text-gray-400">Buy</div>
          <div className="font-bold text-sm">{buyCount}</div>
        </div>
      </div>
    </div>
  );
};
