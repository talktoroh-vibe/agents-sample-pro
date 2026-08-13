import React, { useState } from 'react';
import { Search, Globe, User, Sparkles, Bookmark, Menu, X, Check, Moon, Sun, LayoutGrid, Activity, Flame } from 'lucide-react';

interface TopNavBarProps {
  onOpenSearch: () => void;
  onOpenAi: () => void;
  onOpenWatchlist: () => void;
  watchlistCount: number;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  viewMode: 'standard' | 'heatmap';
  onToggleViewMode: (mode: 'standard' | 'heatmap') => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  onOpenSearch,
  onOpenAi,
  onOpenWatchlist,
  watchlistCount,
  activeCategory,
  onSelectCategory,
  isDarkMode,
  onToggleDarkMode,
  viewMode,
  onToggleViewMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');

  const navLinks = [
    { name: 'Products', id: 'products' },
    { name: 'Community', id: 'community' },
    { name: 'Markets', id: 'markets', active: true },
    { name: 'Brokers', id: 'brokers' },
    { name: 'More', id: 'more' },
  ];

  const languages = ['EN', 'ES', 'DE', 'FR', 'JP', 'ZH'];

  return (
    <nav className="bg-surface dark:bg-[#131722] text-on-surface dark:text-[#d1d4dc] w-full px-4 md:px-margin-x py-3 max-w-container-max mx-auto border-b border-outline-variant dark:border-[#2a2e39] flex justify-between items-center z-40 sticky top-0 backdrop-blur-md bg-opacity-95 transition-colors">
      {/* Left: Brand Logo & Search Bar */}
      <div className="flex items-center gap-4 md:gap-gutter w-full md:w-auto justify-between md:justify-start">
        {/* Brand Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); onSelectCategory('US stocks'); }}
          className="text-title-md font-bold text-on-surface dark:text-white flex items-center shrink-0 group"
          title="Market Intelligence Pro Terminal"
        >
          <svg className="mr-2 text-on-surface dark:text-white group-hover:text-primary transition-colors" fill="none" height="24" viewBox="0 0 32 24" width="32" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0H8V24H0V0Z" fill="currentColor"></path>
            <path d="M12 0H32V8H12V0Z" fill="currentColor"></path>
            <path d="M12 16H24V24H12V16Z" fill="currentColor"></path>
          </svg>
          <span className="hidden sm:inline font-mono text-xs tracking-wider uppercase ml-1 px-1.5 py-0.5 rounded bg-primary/10 text-primary dark:text-[#2962ff] dark:bg-[#2962ff]/20 font-bold border border-primary/20">
            PRO
          </span>
        </a>

        {/* Live Terminal Status Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bull-green/10 text-bull-green text-[11px] font-mono font-bold">
          <span className="w-2 h-2 rounded-full bg-bull-green animate-ping" />
          <span>LIVE - 25ms</span>
        </div>

        {/* Search Bar Desktop */}
        <button
          onClick={onOpenSearch}
          className="hidden md:flex items-center bg-surface-gray dark:bg-[#1e222d] hover:bg-surface-variant dark:hover:bg-[#2a2e39] transition-colors rounded-full px-4 py-1.5 w-56 lg:w-64 text-left group border border-transparent dark:border-[#2a2e39]"
        >
          <span className="material-symbols-outlined text-on-surface-variant dark:text-gray-400 mr-2 text-xl group-hover:text-primary transition-colors">
            search
          </span>
          <span className="text-body-md text-on-surface-variant dark:text-gray-400 group-hover:text-on-surface dark:group-hover:text-white flex-grow transition-colors">
            Search (Ctrl+K)
          </span>
          <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-on-surface-variant dark:text-gray-400 bg-surface dark:bg-[#131722] rounded border border-outline-variant dark:border-[#2a2e39]">
            ⌘K
          </kbd>
        </button>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-full hover:bg-surface-gray dark:hover:bg-[#1e222d] text-on-surface-variant dark:text-gray-300"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full hover:bg-surface-gray dark:hover:bg-[#1e222d] text-on-surface-variant dark:text-gray-300"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenWatchlist}
            className="p-2 rounded-full hover:bg-surface-gray dark:hover:bg-[#1e222d] text-on-surface-variant dark:text-gray-300 relative"
            aria-label="Watchlist"
          >
            <Bookmark className="w-5 h-5" />
            {watchlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {watchlistCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-on-surface-variant dark:text-gray-300 rounded-lg hover:bg-surface-gray dark:hover:bg-[#1e222d]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => {
          const isActive = link.id === 'markets';
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                if (link.id === 'markets') onSelectCategory('US stocks');
              }}
              className={`text-body-md transition-colors px-2 py-1 rounded ${
                isActive
                  ? 'text-primary dark:text-[#2962ff] font-bold border-b-2 border-primary dark:border-[#2962ff] pb-1'
                  : 'text-on-surface-variant dark:text-gray-300 hover:text-primary dark:hover:text-[#2962ff] hover:bg-surface-gray dark:hover:bg-[#1e222d]'
              }`}
            >
              {link.name}
            </a>
          );
        })}
      </div>

      {/* Trailing Actions */}
      <div className="hidden md:flex items-center gap-2.5 shrink-0">
        {/* Heatmap / Standard View Toggle */}
        <div className="flex bg-surface-gray dark:bg-[#1e222d] p-0.5 rounded-lg border border-outline-variant/30 dark:border-[#2a2e39]">
          <button
            onClick={() => onToggleViewMode('standard')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md flex items-center gap-1 transition-colors ${
              viewMode === 'standard'
                ? 'bg-surface dark:bg-[#2a2e39] text-primary dark:text-white font-bold shadow-sm'
                : 'text-on-surface-variant dark:text-gray-400 hover:text-on-surface'
            }`}
            title="Grid & Table View"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Cards</span>
          </button>
          <button
            onClick={() => onToggleViewMode('heatmap')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md flex items-center gap-1 transition-colors ${
              viewMode === 'heatmap'
                ? 'bg-surface dark:bg-[#2a2e39] text-primary dark:text-white font-bold shadow-sm'
                : 'text-on-surface-variant dark:text-gray-400 hover:text-on-surface'
            }`}
            title="Market Heatmap Matrix"
          >
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden xl:inline">Heatmap</span>
          </button>
        </div>

        {/* Pro Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-full hover:bg-surface-gray dark:hover:bg-[#1e222d] text-on-surface-variant dark:text-gray-300 transition-colors"
          title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Pro Terminal Dark Theme'}
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>

        {/* AI Market Analyst Trigger */}
        <button
          onClick={onOpenAi}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-gray dark:bg-[#1e222d] hover:bg-surface-variant dark:hover:bg-[#2a2e39] text-primary dark:text-[#2962ff] font-medium text-body-md transition-all border border-outline-variant/50 dark:border-[#2a2e39]"
          title="Ask Gemini AI Financial Intelligence"
        >
          <Sparkles className="w-4 h-4 text-premium-purple animate-pulse-subtle" />
          <span>Ask AI</span>
        </button>

        {/* Watchlist Trigger */}
        <button
          onClick={onOpenWatchlist}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-surface-gray dark:hover:bg-[#1e222d] text-on-surface-variant dark:text-gray-300 text-body-md transition-colors relative"
          title="Open Watchlist"
        >
          <Bookmark className="w-4 h-4" />
          <span>Watchlist</span>
          {watchlistCount > 0 && (
            <span className="bg-primary dark:bg-[#2962ff] text-white text-xs font-bold px-1.5 py-0.5 rounded-full ml-0.5">
              {watchlistCount}
            </span>
          )}
        </button>

        {/* Language Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors px-2 py-1 rounded hover:bg-surface-gray dark:hover:bg-[#1e222d]"
          >
            <Globe className="w-4 h-4 text-on-surface-variant dark:text-gray-400" />
            <span className="text-body-md text-on-surface-variant dark:text-gray-300 font-medium">{selectedLang}</span>
          </button>
          {langDropdownOpen && (
            <div className="absolute right-0 mt-2 w-28 bg-surface-container-lowest dark:bg-[#1e222d] border border-outline-variant dark:border-[#2a2e39] rounded-xl shadow-lg py-1 z-50">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    setSelectedLang(lang);
                    setLangDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-body-md hover:bg-surface-gray dark:hover:bg-[#2a2e39] text-on-surface dark:text-white flex justify-between items-center"
                >
                  <span>{lang}</span>
                  {selectedLang === lang && <Check className="w-3.5 h-3.5 text-primary dark:text-[#2962ff]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <button 
          className="p-2 rounded-full hover:bg-surface-gray dark:hover:bg-[#1e222d] transition-colors text-on-surface-variant dark:text-gray-300"
          title="User Profile"
        >
          <User className="w-5 h-5" />
        </button>

        {/* Get Started Button */}
        <button
          onClick={onOpenAi}
          className="bg-gradient-to-r from-primary to-premium-purple text-on-primary text-body-md font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity shadow-sm"
        >
          Get started
        </button>
      </div>

      {/* Mobile Collapsible Navigation Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-surface-container-lowest dark:bg-[#1e222d] border-b border-outline-variant dark:border-[#2a2e39] shadow-xl p-4 flex flex-col gap-3 md:hidden z-50 text-on-surface dark:text-white">
          <button
            onClick={() => { onOpenSearch(); setMobileMenuOpen(false); }}
            className="flex items-center gap-3 bg-surface-gray dark:bg-[#131722] px-4 py-2.5 rounded-xl text-on-surface dark:text-white text-body-md font-medium"
          >
            <Search className="w-5 h-5 text-primary" />
            <span>Search Markets, Stocks & Crypto</span>
          </button>

          <div className="flex flex-col gap-1 border-y border-outline-variant/40 dark:border-[#2a2e39] py-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => {
                  if (link.id === 'markets') onSelectCategory('US stocks');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-body-lg font-medium ${
                  link.id === 'markets' ? 'bg-surface-variant dark:bg-[#2a2e39] text-primary dark:text-[#2962ff] font-bold' : 'text-on-surface dark:text-gray-200 hover:bg-surface-gray dark:hover:bg-[#131722]'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex justify-between items-center pt-1">
            <button
              onClick={() => { onOpenAi(); setMobileMenuOpen(false); }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-gray dark:bg-[#131722] text-primary dark:text-[#2962ff] font-semibold text-body-md"
            >
              <Sparkles className="w-4 h-4 text-premium-purple" />
              <span>Ask Gemini AI</span>
            </button>
            <button
              onClick={() => { onOpenAi(); setMobileMenuOpen(false); }}
              className="bg-gradient-to-r from-primary to-premium-purple text-white px-4 py-2 rounded-lg text-body-md font-medium"
            >
              Get started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

