import React from 'react';

interface SortingHatButtonProps {
  isRolling: boolean;
  onSort: () => void;
  currentQuote: string;
  hasDrawn: boolean;
  disabled?: boolean;
  hatImageUrl?: string; // Optional custom sorting hat image (e.g. '/images/sorting-hat.png')
}

export const SortingHatButton: React.FC<SortingHatButtonProps> = ({
  isRolling,
  onSort,
  currentQuote,
  disabled = false,
  hatImageUrl,
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center my-4 sm:my-6 px-4 z-20">
      {/* Background Alchemical Rune Circle in Champagne Gold */}
      <div className="absolute w-72 h-72 sm:w-88 sm:h-88 pointer-events-none select-none flex items-center justify-center opacity-40">
        <svg
          viewBox="0 0 200 200"
          className={`w-full h-full text-[#c5a059] ${isRolling ? 'animate-rune-spin opacity-80' : 'animate-rune-spin-reverse'}`}
        >
          <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="8 4" />
          <polygon points="100,25 165,138 35,138" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <polygon points="100,175 165,62 35,62" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
        </svg>
      </div>

      {/* Atmospheric Warm Sunlit Aura Glow */}
      <div
        className={`absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
          isRolling
            ? 'bg-gradient-to-r from-[#ffd700]/30 via-[#f59e0b]/20 to-[#60a5fa]/20 scale-125 animate-pulse'
            : 'bg-[#d4af37]/20 scale-100'
        }`}
      />

      {/* Sorting Hat Quote Pill (Parchment Vellum Bubble) */}
      <div className="relative mb-4 max-w-lg w-full text-center">
        <div className="relative inline-block px-5 sm:px-6 py-2.5 rounded-2xl bg-gradient-to-b from-[#ffffff] to-[#faf5ea] border border-[#c5a059]/60 shadow-[0_6px_20px_rgba(180,140,70,0.18)] backdrop-blur-md">
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#3d3124]">
            <span className="italic font-garamond text-sm sm:text-base text-[#785208]">
              {isRolling ? '“Deciding council roles...”' : currentQuote}
            </span>
          </div>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#faf5ea] border-b border-r border-[#c5a059]/60 rotate-45" />
        </div>
      </div>

      {/* Main Sorting Hat Button */}
      <div className="relative group">
        <div
          className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#dfb76c] via-[#f59e0b] to-[#c5a059] opacity-60 blur-md transition duration-500 group-hover:opacity-90 ${
            isRolling ? 'animate-pulse opacity-90' : ''
          }`}
        />

        <button
          id="sorting-hat-trigger-btn"
          type="button"
          disabled={disabled || isRolling}
          onClick={onSort}
          className={`relative flex items-center justify-center gap-3.5 sm:gap-4 px-8 sm:px-10 py-3.5 sm:py-4.5 rounded-2xl font-cinzel text-base sm:text-lg font-black uppercase tracking-wider text-[#2d1b06] shadow-[0_8px_25px_rgba(180,130,50,0.35)] border border-[#fef08a]/80 transition-all duration-300 transform active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
            isRolling
              ? 'bg-gradient-to-r from-[#ffd700] via-[#fef08a] to-[#d4af37] scale-105 shadow-[0_0_35px_rgba(212,175,55,0.6)]'
              : 'bg-gradient-to-r from-[#f59e0b] via-[#ffd700] to-[#dfb76c] hover:scale-103 hover:shadow-[0_10px_30px_rgba(212,175,55,0.5)]'
          }`}
          aria-label="Sorting Hat"
        >
          {/* Sorting Hat Illustrated SVG or Custom Image */}
          <div className={`relative w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 ${isRolling ? 'animate-hat-wiggle' : 'animate-float'}`}>
            {hatImageUrl ? (
              <img
                src={hatImageUrl}
                alt="Sorting Hat"
                className="w-full h-full object-contain filter drop-shadow-[0_2px_4px_rgba(80,40,10,0.4)]"
              />
            ) : (
              <svg
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full filter drop-shadow-[0_2px_4px_rgba(80,40,10,0.4)]"
              >
                <ellipse cx="32" cy="52" rx="28" ry="8" fill="#542c13" stroke="#2e1507" strokeWidth="2" />
                <ellipse cx="32" cy="50" rx="24" ry="6" fill="#6d3919" />
                <path
                  d="M14 49 C16 38, 22 28, 28 18 C30 14, 34 10, 36 6 C38 10, 44 8, 42 16 C40 24, 46 36, 50 49 Z"
                  fill="#542c13"
                  stroke="#2e1507"
                  strokeWidth="2"
                />
                <path d="M22 36 Q32 32 42 38" stroke="#361a0a" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M24 26 Q32 22 38 28" stroke="#361a0a" strokeWidth="2" strokeLinecap="round" />
                <path d="M25 40 Q28 42 31 39" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M35 39 Q38 42 41 40" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M27 46 Q33 50 39 45" stroke="#241005" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M17 48 Q32 44 47 48" stroke="#ffd700" strokeWidth="2.5" />
                <rect x="29" y="44" width="6" height="5" rx="1" fill="#fef08a" stroke="#b45309" strokeWidth="1.2" />
              </svg>
            )}
          </div>

          <div className="flex flex-col text-left">
            <span className="text-base sm:text-lg font-black text-[#2a1703] tracking-wider">
              {isRolling ? 'SORTING...' : 'SORTING HAT'}
            </span>
          </div>
        </button>
      </div>
    </div>
  );
};
