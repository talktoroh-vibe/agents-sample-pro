import React from 'react';
import { MarketAsset } from '../types';

interface OrderBookProps {
  asset: MarketAsset;
}

export const OrderBook: React.FC<OrderBookProps> = ({ asset }) => {
  const bids = asset.bids || [
    { price: Number((asset.price * 0.999).toFixed(2)), size: 180, total: 180 },
    { price: Number((asset.price * 0.998).toFixed(2)), size: 320, total: 500 },
    { price: Number((asset.price * 0.997).toFixed(2)), size: 210, total: 710 },
    { price: Number((asset.price * 0.996).toFixed(2)), size: 450, total: 1160 },
  ];

  const asks = asset.asks || [
    { price: Number((asset.price * 1.001).toFixed(2)), size: 240, total: 240 },
    { price: Number((asset.price * 1.002).toFixed(2)), size: 190, total: 430 },
    { price: Number((asset.price * 1.003).toFixed(2)), size: 310, total: 740 },
    { price: Number((asset.price * 1.004).toFixed(2)), size: 520, total: 1260 },
  ];

  const maxTotal = Math.max(
    bids[bids.length - 1]?.total || 1000,
    asks[asks.length - 1]?.total || 1000
  );

  return (
    <div className="bg-surface-container-low dark:bg-[#1e222d] rounded-xl p-4 border border-outline-variant/30 dark:border-[#2a2e39] text-xs font-mono">
      <div className="flex items-center justify-between mb-3 font-sans font-semibold text-on-surface dark:text-gray-200">
        <span>Level 2 Order Book</span>
        <span className="text-[11px] font-normal text-on-surface-variant dark:text-gray-400">
          Spread: ${(asks[0].price - bids[0].price).toFixed(2)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Bids (Buyers - Green) */}
        <div>
          <div className="flex justify-between text-[10px] text-on-surface-variant dark:text-gray-400 pb-1 border-b border-outline-variant/20 dark:border-[#2a2e39] mb-1">
            <span>BID PRICE</span>
            <span>QTY</span>
          </div>
          <div className="space-y-1">
            {bids.map((b, i) => (
              <div key={i} className="relative flex justify-between items-center py-0.5 px-1 rounded overflow-hidden">
                <div
                  className="absolute right-0 top-0 bottom-0 bg-bull-green/15 dark:bg-[#089981]/20 rounded-l"
                  style={{ width: `${(b.total / maxTotal) * 100}%` }}
                />
                <span className="relative z-10 font-bold text-bull-green dark:text-[#089981]">
                  ${b.price.toFixed(2)}
                </span>
                <span className="relative z-10 text-on-surface dark:text-gray-300">{b.size}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Asks (Sellers - Red) */}
        <div>
          <div className="flex justify-between text-[10px] text-on-surface-variant dark:text-gray-400 pb-1 border-b border-outline-variant/20 dark:border-[#2a2e39] mb-1">
            <span>ASK PRICE</span>
            <span>QTY</span>
          </div>
          <div className="space-y-1">
            {asks.map((a, i) => (
              <div key={i} className="relative flex justify-between items-center py-0.5 px-1 rounded overflow-hidden">
                <div
                  className="absolute right-0 top-0 bottom-0 bg-bear-red/15 dark:bg-[#f23645]/20 rounded-l"
                  style={{ width: `${(a.total / maxTotal) * 100}%` }}
                />
                <span className="relative z-10 font-bold text-bear-red dark:text-[#f23645]">
                  ${a.price.toFixed(2)}
                </span>
                <span className="relative z-10 text-on-surface dark:text-gray-300">{a.size}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
