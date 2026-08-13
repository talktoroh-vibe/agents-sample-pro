import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface dark:bg-[#131722] border-t border-outline-variant dark:border-[#2a2e39] mt-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-margin-x py-8 md:py-stack-lg max-w-container-max mx-auto gap-4">
        <div className="text-label-sm font-bold text-on-surface dark:text-gray-300">
          © 2025 TradingView Pro Terminal. All market data stream active.
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
          <a
            className="text-body-md text-text-muted dark:text-gray-400 hover:text-primary dark:hover:text-[#2962ff] underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Terms of Use
          </a>
          <a
            className="text-body-md text-text-muted dark:text-gray-400 hover:text-primary dark:hover:text-[#2962ff] underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
          <a
            className="text-body-md text-text-muted dark:text-gray-400 hover:text-primary dark:hover:text-[#2962ff] underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            API Docs & Feeds
          </a>
          <a
            className="text-body-md text-text-muted dark:text-gray-400 hover:text-primary dark:hover:text-[#2962ff] underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Disclaimer
          </a>
          <a
            className="text-body-md text-text-muted dark:text-gray-400 hover:text-primary dark:hover:text-[#2962ff] underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            System Status: 100%
          </a>
        </div>
      </div>
    </footer>
  );
};
