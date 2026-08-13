import React from 'react';
import { NewsItem } from '../types';
import { Newspaper, Sparkles, ExternalLink, Clock } from 'lucide-react';

interface NewsSectionProps {
  newsItems: NewsItem[];
  onAskAiAboutNews: (news: NewsItem) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ newsItems, onAskAiAboutNews }) => {
  return (
    <div className="w-full my-10 pt-6 border-t border-outline-variant/60 dark:border-[#2a2e39]">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-on-surface dark:text-white flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-primary dark:text-[#2962ff]" />
          <span>Latest Market News & Intelligence</span>
        </h2>
        <span className="text-xs text-text-muted dark:text-gray-400 font-mono">Updated real-time</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {newsItems.map((news) => (
          <div
            key={news.id}
            className="p-4 bg-surface-container-lowest dark:bg-[#1e222d] border border-outline-variant/60 dark:border-[#2a2e39] rounded-xl hover:bg-surface-gray dark:hover:bg-[#2a2e39] transition-all duration-200 flex flex-col justify-between group shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-on-surface-variant dark:text-gray-300">{news.source}</span>
                  <span className="text-text-muted dark:text-gray-500">•</span>
                  <span className="text-text-muted dark:text-gray-400 flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3" />
                    {news.time}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    news.sentiment === 'positive'
                      ? 'bg-bull-green/15 text-bull-green dark:bg-[#089981]/20 dark:text-[#089981]'
                      : news.sentiment === 'negative'
                      ? 'bg-bear-red/15 text-bear-red dark:bg-[#f23645]/20 dark:text-[#f23645]'
                      : 'bg-surface-gray dark:bg-[#2a2e39] text-on-surface-variant dark:text-gray-400'
                  }`}
                >
                  {news.sentiment.toUpperCase()}
                </span>
              </div>

              <h3 className="text-body-lg font-bold text-on-surface dark:text-white group-hover:text-primary dark:group-hover:text-[#2962ff] transition-colors mb-1.5 leading-snug">
                {news.title}
              </h3>

              <p className="text-xs text-on-surface-variant dark:text-gray-300 line-clamp-2 leading-relaxed">
                {news.snippet}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 mt-3 border-t border-outline-variant/30 dark:border-[#2a2e39] text-xs">
              {news.relatedSymbol && (
                <span className="font-semibold text-primary dark:text-[#2962ff] bg-primary/10 dark:bg-[#2962ff]/20 px-2 py-0.5 rounded font-mono">
                  {news.relatedSymbol}
                </span>
              )}

              <button
                onClick={() => onAskAiAboutNews(news)}
                className="flex items-center gap-1 text-premium-purple dark:text-[#8D32FF] font-medium hover:underline ml-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Impact Analysis</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
