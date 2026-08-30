import React, { useState } from 'react';
import { triggerMagicalConfetti } from '../utils/confetti';
import { sounds } from '../utils/sound';
import { getMeetingDateFormat } from '../utils/constants';

interface SummaryBarProps {
  mo: string;
  mt: string;
  jo: string;
  hasDrawn: boolean;
  onToggleHistory: () => void;
  historyCount: number;
}

export const SummaryBar: React.FC<SummaryBarProps> = ({
  mo,
  mt,
  jo,
  hasDrawn,
  onToggleHistory,
  historyCount,
}) => {
  const [copiedType, setCopiedType] = useState<'standard' | 'markdown' | null>(null);

  const meetingDateStr = getMeetingDateFormat();

  const handleCopySummary = async () => {
    if (!hasDrawn && (!mo || !mt || !jo)) {
      alert('Please sort roles first before copying!');
      return;
    }

    const text = `🏰 ${meetingDateStr}
👑 MO: ${mo || 'Ted'}
📜 MT: ${mt || '—'}
✨ JO: ${jo || '—'}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopiedType('standard');
      sounds.playFanfare();
      triggerMagicalConfetti();
      setTimeout(() => setCopiedType(null), 2500);
    } catch {
      // Fallback
    }
  };

  const handleCopyMarkdown = async () => {
    if (!hasDrawn && (!mo || !mt || !jo)) {
      alert('Please sort roles first before copying!');
      return;
    }

    const md = `### 🏰 ${meetingDateStr}
- **MO**: ${mo || 'Ted'}
- **MT**: ${mt || '—'}
- **JO**: ${jo || '—'}`;

    try {
      await navigator.clipboard.writeText(md);
      setCopiedType('markdown');
      sounds.playFanfare();
      setTimeout(() => setCopiedType(null), 2500);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      id="summary-council-bar"
      className="card-gothic-parchment rounded-2xl p-3.5 sm:p-4 my-5 flex flex-col md:flex-row items-center justify-between gap-3 border-[#c5a059]/45"
    >
      {/* Left: Academic Seal & Formatted Meeting Date */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="w-10 h-10 rounded-full wax-seal-badge flex items-center justify-center flex-shrink-0 text-white font-cinzel text-lg shadow-md border border-[#c5a059]">
          ⚜️
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 flex-wrap">
          {/* Prominent Date Display Badge: YYYY/MM/DD FSC Meeting */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#fff9e8] to-[#fbf2d8] border border-[#c5a059]/70 text-[#785208] font-cinzel font-bold text-xs sm:text-sm shadow-sm">
            <i className="fa-solid fa-calendar-check text-[#b8860b] text-xs" />
            <span>{meetingDateStr}</span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap text-xs sm:text-sm font-medium">
            <span className="flex items-center gap-1 text-[#2e2418]">
              <strong className="font-bold text-[#991b1b]">MO:</strong>
              <span className="font-cinzel font-bold text-sm text-[#991b1b]">{mo || 'Ted'}</span>
            </span>

            <span className="text-[#c5a059]">✦</span>

            <span className="flex items-center gap-1 text-[#2e2418]">
              <strong className="font-bold text-[#1e3a8a]">MT:</strong>
              <span className={`font-cinzel font-bold text-sm ${mt ? 'text-[#1e3a8a]' : 'text-[#786754]'}`}>{mt || '—'}</span>
            </span>

            <span className="text-[#c5a059]">✦</span>

            <span className="flex items-center gap-1 text-[#2e2418]">
              <strong className="font-bold text-[#065f46]">JO:</strong>
              <span className={`font-cinzel font-bold text-sm ${jo ? 'text-[#065f46]' : 'text-[#786754]'}`}>{jo || '—'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Right: Copy & History Action Buttons */}
      <div className="flex items-center gap-2 w-full md:w-auto justify-end flex-wrap">
        {/* Copy Standard Summary */}
        <button
          id="copy-summary-btn"
          type="button"
          onClick={handleCopySummary}
          className={`px-3 py-1.5 rounded-xl border text-xs font-cinzel font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm ${
            copiedType === 'standard'
              ? 'bg-[#ecfdf5] text-[#065f46] border-[#34d399] scale-102 shadow-[0_2px_8px_rgba(52,211,153,0.3)]'
              : 'bg-gradient-to-r from-[#fff9e8] to-[#fbf2d8] border-[#c5a059] text-[#785208] hover:border-[#b8860b]'
          }`}
          title="Copy meeting roles to clipboard"
        >
          <i className={`fa-solid ${copiedType === 'standard' ? 'fa-check text-[#059669]' : 'fa-copy'} text-xs`} />
          <span>{copiedType === 'standard' ? 'Copied!' : 'Copy'}</span>
        </button>

        {/* Copy Markdown */}
        <button
          id="copy-markdown-btn"
          type="button"
          onClick={handleCopyMarkdown}
          className={`px-2.5 py-1.5 rounded-xl border text-xs font-cinzel font-medium transition-all cursor-pointer flex items-center gap-1 shadow-sm ${
            copiedType === 'markdown'
              ? 'bg-[#eff6ff] text-[#1e40af] border-[#60a5fa]'
              : 'bg-[#ffffff] border-[#dcd1be] text-[#5c4a38] hover:border-[#c5a059] hover:text-[#2e2418]'
          }`}
          title="Copy Markdown format"
        >
          <i className="fa-brands fa-markdown text-xs" />
          <span>MD</span>
        </button>

        {/* History Modal Trigger */}
        <button
          id="open-history-btn"
          type="button"
          onClick={() => {
            onToggleHistory();
            sounds.playClick();
          }}
          className="px-2.5 py-1.5 rounded-xl bg-[#ffffff] border border-[#dcd1be] hover:border-[#c5a059] text-[#5c4a38] hover:text-[#8a5a00] text-xs font-cinzel font-medium transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
          title="View draw history"
        >
          <i className="fa-solid fa-clock-rotate-left text-xs text-[#b8860b]" />
          <span>History ({historyCount})</span>
        </button>
      </div>
    </div>
  );
};
