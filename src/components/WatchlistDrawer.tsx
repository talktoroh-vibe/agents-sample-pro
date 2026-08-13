import React from 'react';
import { Bookmark, X, Trash2, TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';
import { MarketAsset } from '../types';

interface WatchlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlistIds: string[];
  allAssets: MarketAsset[];
  onRemove: (assetId: string) => void;
  onSelectAsset: (asset: MarketAsset) => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  isOpen,
  onClose,
  watchlistIds,
  allAssets,
  onRemove,
  onSelectAsset,
}) => {
  if (!isOpen) return null;

  const watchlistedAssets = allAssets.filter((a) => watchlistIds.includes(a.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-surface-container-lowest dark:bg-[#131722] text-on-surface dark:text-[#d1d4dc] w-full max-w-sm h-full border-l border-outline-variant dark:border-[#2a2e39] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-outline-variant dark:border-[#2a2e39] flex items-center justify-between bg-surface-gray dark:bg-[#1e222d]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary dark:text-[#2962ff]" />
            <h3 className="font-bold text-on-surface dark:text-white text-sm">My Watchlist ({watchlistedAssets.length})</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-surface-variant dark:hover:bg-[#2a2e39] text-text-muted dark:text-gray-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Watchlist Items */}
        <div className="flex-grow p-4 overflow-y-auto space-y-2">
          {watchlistedAssets.length > 0 ? (
            watchlistedAssets.map((asset) => {
              const isNegative = asset.changePercent < 0;
              return (
                <div
                  key={asset.id}
                  onClick={() => {
                    onSelectAsset(asset);
                    onClose();
                  }}
                  className="p-3 bg-surface dark:bg-[#1e222d] hover:bg-surface-gray dark:hover:bg-[#2a2e39] border border-outline-variant/50 dark:border-[#2a2e39] rounded-xl cursor-pointer flex items-center justify-between transition-colors group"
                >
                  <div>
                    <div className="font-bold text-on-surface dark:text-white group-hover:text-primary dark:group-hover:text-[#2962ff] transition-colors text-sm">
                      {asset.symbol}
                    </div>
                    <div className="text-xs text-text-muted dark:text-gray-400 truncate max-w-[120px]">{asset.name}</div>
                  </div>

                  <div className="flex items-center gap-3 font-mono">
                    <div className="text-right">
                      <div className="font-bold text-on-surface dark:text-white text-xs sm:text-sm">
                        ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </div>
                      <div className={`text-[11px] font-semibold flex items-center justify-end gap-0.5 ${isNegative ? 'text-bear-red dark:text-[#f23645]' : 'text-bull-green dark:text-[#089981]'}`}>
                        {isNegative ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                        <span>{isNegative ? '' : '+'}{asset.changePercent.toFixed(2)}%</span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(asset.id);
                      }}
                      className="p-1.5 text-text-muted dark:text-gray-400 hover:text-bear-red dark:hover:text-[#f23645] transition-colors"
                      title="Remove from Watchlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-text-muted dark:text-gray-400 text-xs leading-relaxed">
              <Bookmark className="w-8 h-8 text-outline-variant dark:text-[#2a2e39] mx-auto mb-2 opacity-50" />
              Your watchlist is currently empty. Star assets from the market list to keep track of prices in real-time!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
