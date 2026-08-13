import React, { useState, useEffect } from 'react';
import { Search, X, TrendingUp, Sparkles, Command } from 'lucide-react';
import { MarketAsset } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  allAssets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  allAssets,
  onSelectAsset,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle modal
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAssets = allAssets.filter(
    (a) =>
      a.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="bg-surface-container-lowest dark:bg-[#131722] text-on-surface dark:text-[#d1d4dc] w-full max-w-2xl rounded-2xl border border-outline-variant dark:border-[#2a2e39] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 border-b border-outline-variant dark:border-[#2a2e39] flex items-center gap-3 bg-surface-container-lowest dark:bg-[#131722]">
          <Search className="w-5 h-5 text-primary dark:text-[#2962ff] shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search stocks, crypto, indices, forex (e.g. AAPL, BTC, S&P 500)..."
            className="w-full bg-transparent text-on-surface dark:text-white font-medium placeholder-on-surface-variant dark:placeholder-gray-500 focus:outline-none text-body-lg"
            autoFocus
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="p-1 text-text-muted dark:text-gray-400 hover:text-on-surface dark:hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
          <button onClick={onClose} className="px-2 py-1 text-xs font-semibold bg-surface-gray dark:bg-[#1e222d] rounded-md text-text-muted dark:text-gray-300 hover:text-on-surface">
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 max-h-[60vh] overflow-y-auto divide-y divide-outline-variant/30 dark:divide-[#2a2e39]">
          {filteredAssets.length > 0 ? (
            filteredAssets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => {
                  onSelectAsset(asset);
                  onClose();
                }}
                className="p-3 hover:bg-surface-gray dark:hover:bg-[#1e222d] rounded-xl cursor-pointer flex items-center justify-between transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-surface-gray dark:bg-[#1e222d] group-hover:bg-primary/10 font-bold text-xs flex items-center justify-center text-on-surface dark:text-white transition-colors font-mono">
                    {asset.symbol.substring(0, 3)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-on-surface dark:text-white group-hover:text-primary dark:group-hover:text-[#2962ff] transition-colors">
                        {asset.symbol}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-gray dark:bg-[#1e222d] text-text-muted dark:text-gray-400 font-mono">
                        {asset.category}
                      </span>
                    </div>
                    <div className="text-xs text-text-muted dark:text-gray-400">{asset.name}</div>
                  </div>
                </div>

                <div className="text-right font-mono">
                  <div className="font-bold text-on-surface dark:text-white text-sm">
                    {asset.currency === 'USD' ? '$' : asset.currency === 'EUR' ? '€' : ''}
                    {asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                  <div className={`text-xs font-semibold ${asset.changePercent < 0 ? 'text-bear-red dark:text-[#f23645]' : 'text-bull-green dark:text-[#089981]'}`}>
                    {asset.changePercent < 0 ? '' : '+'}{asset.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-text-muted dark:text-gray-400 text-sm">
              No matching markets or tickers found for "{searchTerm}"
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-surface-gray/50 dark:bg-[#1e222d]/60 border-t border-outline-variant/40 dark:border-[#2a2e39] text-xs text-text-muted dark:text-gray-400 flex justify-between items-center">
          <span>Search powered by Terminal Data Stream</span>
          <span className="flex items-center gap-1 font-mono">
            <Command className="w-3 h-3" /> Select asset to view chart
          </span>
        </div>
      </div>
    </div>
  );
};
