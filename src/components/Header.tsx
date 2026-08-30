import React from 'react';
import { sounds } from '../utils/sound';

interface HeaderProps {
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMuted,
  onToggleMute,
}) => {
  return (
    <header className="relative z-30 border-b border-[#c5a059]/40 bg-[#fffdf9]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(180,145,90,0.12)]">
      {/* Top 7-Faculty Color Ribbon */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#991b1b] via-[#1e3a8a] via-[#065f46] via-[#881337] via-[#1d4ed8] via-[#0f766e] to-[#7e22ce]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
        {/* Left: Academy Seal Logo & Title */}
        <div className="flex items-center gap-3">
          <div
            className="relative group flex-shrink-0 cursor-pointer"
            onClick={() => sounds.playMagicSpell()}
            title="Finance High Academy Seal"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#991b1b] via-[#d4af37] to-[#1e3a8a] p-0.5 border border-[#c5a059] shadow-[0_3px_12px_rgba(180,140,60,0.3)] flex items-center justify-center transition-transform group-hover:scale-105">
              <div className="w-full h-full rounded-[9px] bg-gradient-to-b from-[#ffffff] to-[#faf5ea] flex items-center justify-center">
                <i className="fa-solid fa-building-columns text-lg sm:text-xl text-[#b8860b] filter drop-shadow-[0_1px_2px_rgba(180,140,60,0.5)]" />
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-black tracking-wider font-cinzel gold-gradient-text uppercase">
              FSC Role Picker
            </h1>
            <p className="text-[11px] text-[#7c6a59] font-bold tracking-wider uppercase font-cinzel flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
              FINANCE YEAR END PARTY
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
            </p>
          </div>
        </div>

        {/* Right: Sound Control */}
        <button
          id="sound-toggle-btn"
          type="button"
          onClick={onToggleMute}
          className={`px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 text-xs font-cinzel font-bold cursor-pointer shadow-sm ${
            isMuted
              ? 'bg-[#f4efe4] border-[#d8ccb4] text-[#8c7e6c] hover:text-[#4a3b2c]'
              : 'bg-gradient-to-r from-[#fff9e8] to-[#fbf2d8] border-[#c5a059] text-[#8a5a00] hover:border-[#b8860b] shadow-[0_2px_8px_rgba(197,160,89,0.25)]'
          }`}
          title={isMuted ? 'Unmute audio' : 'Mute audio'}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
        >
          <i className={`fa-solid ${isMuted ? 'fa-volume-xmark' : 'fa-volume-high text-[#b8860b]'}`} />
          <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound On'}</span>
        </button>
      </div>
    </header>
  );
};
