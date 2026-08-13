import React, { useState } from 'react';
import { MarketAsset } from '../types';
import { X, TrendingUp, TrendingDown, Star, Sparkles, BarChart3, CandlestickChart, AreaChart as AreaChartIcon, Activity, Layers } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, ComposedChart, Bar, Line } from 'recharts';
import { TechnicalGauge } from './TechnicalGauge';
import { OrderBook } from './OrderBook';

interface AssetDetailModalProps {
  asset: MarketAsset | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (assetId: string) => void;
  onAskAi: (asset: MarketAsset, customQuery?: string) => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
  onAskAi,
}) => {
  if (!asset) return null;

  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '1Y' | 'ALL'>('1M');
  const [chartType, setChartType] = useState<'area' | 'candlestick'>('candlestick');
  const isNegative = asset.changePercent < 0;

  // Filter history data based on timeframe
  const getChartData = () => {
    if (!asset.history || asset.history.length === 0) return [];
    if (timeframe === '1D') return asset.history.slice(-7);
    if (timeframe === '1W') return asset.history.slice(-14);
    if (timeframe === '1M') return asset.history;
    return asset.history;
  };

  const chartData = getChartData();
  const strokeColor = isNegative ? '#F05350' : '#089981';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-surface-container-lowest dark:bg-[#131722] text-on-surface dark:text-[#d1d4dc] w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-outline-variant dark:border-[#2a2e39] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-outline-variant dark:border-[#2a2e39] flex items-center justify-between sticky top-0 bg-surface-container-lowest dark:bg-[#131722] z-20">
          <div className="flex items-center gap-3">
            {asset.badgeNumber ? (
              <div className={`w-10 h-10 rounded-full ${asset.badgeColor || 'bg-primary'} text-white font-bold flex items-center justify-center shadow-sm`}>
                {asset.badgeNumber}
              </div>
            ) : (
              <div className="w-10 h-10 rounded-xl bg-surface-gray dark:bg-[#1e222d] flex items-center justify-center font-bold text-primary dark:text-[#2962ff]">
                {asset.symbol.substring(0, 2)}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-on-surface dark:text-white">{asset.symbol}</h2>
                <span className="text-xs px-2 py-0.5 rounded-full bg-surface-gray dark:bg-[#1e222d] text-on-surface-variant dark:text-gray-300 font-mono">
                  {asset.category}
                </span>
              </div>
              <p className="text-xs text-text-muted dark:text-gray-400">{asset.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAskAi(asset)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-gray dark:bg-[#1e222d] hover:bg-surface-variant dark:hover:bg-[#2a2e39] text-premium-purple dark:text-[#8D32FF] text-xs font-semibold border border-outline-variant/40 dark:border-[#2a2e39] transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Analysis</span>
            </button>

            <button
              onClick={() => onToggleWatchlist(asset.id)}
              className="p-2 rounded-lg border border-outline-variant/50 dark:border-[#2a2e39] hover:bg-surface-gray dark:hover:bg-[#1e222d] transition-colors"
              title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              <Star className={`w-4 h-4 ${isWatchlisted ? 'fill-amber-400 text-amber-400' : 'text-text-muted'}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-surface-gray dark:hover:bg-[#1e222d] text-on-surface-variant dark:text-gray-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Price Header & Live Counter */}
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <div className="text-3xl font-extrabold text-on-surface dark:text-white font-mono">
                {asset.currency === 'USD' ? '$' : asset.currency === 'EUR' ? '€' : ''}
                {asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <div className={`flex items-center gap-1.5 text-sm font-bold mt-1 font-mono ${isNegative ? 'text-bear-red dark:text-[#f23645]' : 'text-bull-green dark:text-[#089981]'}`}>
                {isNegative ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                <span>
                  {isNegative ? '' : '+'}{asset.change.toFixed(2)} ({isNegative ? '' : '+'}{asset.changePercent.toFixed(2)}%)
                </span>
                <span className="text-xs text-text-muted dark:text-gray-400 font-normal ml-2">● Real-time Terminal Stream</span>
              </div>
            </div>

            {/* Controls: Chart Type Toggle & Timeframes */}
            <div className="flex flex-wrap gap-2 items-center">
              {/* Chart Mode */}
              <div className="flex bg-surface-gray dark:bg-[#1e222d] p-1 rounded-xl border border-outline-variant/50 dark:border-[#2a2e39]">
                <button
                  onClick={() => setChartType('candlestick')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                    chartType === 'candlestick'
                      ? 'bg-surface-container-lowest dark:bg-[#2a2e39] text-primary dark:text-white shadow-xs font-bold'
                      : 'text-on-surface-variant dark:text-gray-400'
                  }`}
                  title="Candlestick OHLC + Indicators"
                >
                  <CandlestickChart className="w-3.5 h-3.5" />
                  <span>OHLC Bars</span>
                </button>
                <button
                  onClick={() => setChartType('area')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                    chartType === 'area'
                      ? 'bg-surface-container-lowest dark:bg-[#2a2e39] text-primary dark:text-white shadow-xs font-bold'
                      : 'text-on-surface-variant dark:text-gray-400'
                  }`}
                  title="Area Line Chart"
                >
                  <AreaChartIcon className="w-3.5 h-3.5" />
                  <span>Area</span>
                </button>
              </div>

              {/* Timeframe Selectors */}
              <div className="flex bg-surface-gray dark:bg-[#1e222d] p-1 rounded-xl border border-outline-variant/50 dark:border-[#2a2e39]">
                {(['1D', '1W', '1M', '1Y', 'ALL'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      timeframe === tf
                        ? 'bg-surface-container-lowest dark:bg-[#2a2e39] text-primary dark:text-white shadow-xs'
                        : 'text-on-surface-variant dark:text-gray-400 hover:text-on-surface'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Pro Chart */}
          <div className="w-full h-72 bg-surface-gray/40 dark:bg-[#1e222d]/60 rounded-xl p-3 border border-outline-variant/40 dark:border-[#2a2e39] relative">
            <div className="absolute top-4 left-4 z-10 flex items-center gap-3 text-[11px] font-mono text-on-surface-variant dark:text-gray-400">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#089981]" /> SMA(20)</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#2962ff]" /> EMA(50)</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-400" /> Volume</span>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'area' ? (
                <AreaChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={strokeColor} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#737687" fontSize={11} tickLine={false} />
                  <YAxis domain={['auto', 'auto']} stroke="#737687" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#191b24',
                      color: '#fff',
                      borderRadius: '8px',
                      border: '1px solid #2a2e39',
                      fontSize: '12px'
                    }}
                    formatter={(value: any) => [`$${value}`, 'Price']}
                  />
                  <Area type="monotone" dataKey="price" stroke={strokeColor} strokeWidth={2.5} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              ) : (
                <ComposedChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="time" stroke="#737687" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="price" domain={['auto', 'auto']} stroke="#737687" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="volume" orientation="right" domain={[0, 'dataMax * 3']} hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#131722',
                      color: '#fff',
                      borderRadius: '8px',
                      border: '1px solid #2a2e39',
                      fontSize: '12px',
                      fontFamily: 'monospace'
                    }}
                  />
                  <Bar yAxisId="volume" dataKey="volume" fill="#737687" opacity={0.25} barSize={6} />
                  <Line yAxisId="price" type="monotone" dataKey="price" stroke={strokeColor} strokeWidth={2.5} dot={false} name="Close Price" />
                  <Line yAxisId="price" type="monotone" dataKey="sma20" stroke="#089981" strokeWidth={1.5} strokeDasharray="3 3" dot={false} name="SMA 20" />
                  <Line yAxisId="price" type="monotone" dataKey="ema50" stroke="#2962ff" strokeWidth={1.5} dot={false} name="EMA 50" />
                </ComposedChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Pro Analytics Grid: Technical Gauge & Order Book */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TechnicalGauge asset={asset} />
            <OrderBook asset={asset} />
          </div>

          {/* Key Financial Metrics Grid */}
          <div>
            <h3 className="text-sm font-bold text-on-surface dark:text-white mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary dark:text-[#2962ff]" />
              <span>Key Financial Statistics</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 bg-surface-gray dark:bg-[#1e222d] rounded-xl border border-transparent dark:border-[#2a2e39]">
                <span className="text-text-muted dark:text-gray-400 font-sans">Day High / Low</span>
                <div className="font-bold text-on-surface dark:text-white mt-1">
                  ${asset.dayHigh || (asset.price * 1.01).toFixed(2)} / ${asset.dayLow || (asset.price * 0.99).toFixed(2)}
                </div>
              </div>
              <div className="p-3 bg-surface-gray dark:bg-[#1e222d] rounded-xl border border-transparent dark:border-[#2a2e39]">
                <span className="text-text-muted dark:text-gray-400 font-sans">52-Week Range</span>
                <div className="font-bold text-on-surface dark:text-white mt-1">
                  ${asset.low52w || 'N/A'} - ${asset.high52w || 'N/A'}
                </div>
              </div>
              <div className="p-3 bg-surface-gray dark:bg-[#1e222d] rounded-xl border border-transparent dark:border-[#2a2e39]">
                <span className="text-text-muted dark:text-gray-400 font-sans">Market Cap / Vol</span>
                <div className="font-bold text-on-surface dark:text-white mt-1">
                  {asset.marketCap || asset.volume || 'N/A'}
                </div>
              </div>
              <div className="p-3 bg-surface-gray dark:bg-[#1e222d] rounded-xl border border-transparent dark:border-[#2a2e39]">
                <span className="text-text-muted dark:text-gray-400 font-sans">P/E Ratio</span>
                <div className="font-bold text-on-surface dark:text-white mt-1">
                  {asset.peRatio ? asset.peRatio.toFixed(1) : 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Asset Description */}
          {asset.description && (
            <div className="p-4 bg-surface-gray/60 dark:bg-[#1e222d] rounded-xl border border-outline-variant/30 dark:border-[#2a2e39]">
              <h4 className="text-xs font-bold text-on-surface dark:text-white mb-1">About {asset.name}</h4>
              <p className="text-xs text-on-surface-variant dark:text-gray-300 leading-relaxed">{asset.description}</p>
            </div>
          )}

          {/* AI Quick Prompts */}
          <div className="p-4 bg-gradient-to-r from-surface-gray to-surface-container-low dark:from-[#1e222d] dark:to-[#2a2e39] rounded-xl border border-outline-variant/40 dark:border-[#2a2e39]">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-premium-purple" />
              <span className="text-xs font-bold text-on-surface dark:text-white">Ask Gemini AI Financial Intelligence about {asset.symbol}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                `Key drivers for ${asset.symbol}`,
                `Technical price targets for ${asset.symbol}`,
                `Bull case vs Bear case`,
                `Risk factors & Earnings preview`
              ].map((query) => (
                <button
                  key={query}
                  onClick={() => onAskAi(asset, query)}
                  className="px-3 py-1.5 rounded-lg bg-surface-container-lowest dark:bg-[#131722] hover:bg-surface-variant dark:hover:bg-[#2a2e39] text-primary dark:text-[#2962ff] text-xs font-medium border border-outline-variant/50 dark:border-[#2a2e39] transition-colors"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

