import React from 'react';
import { AssignmentResult } from '../types';
import { sounds } from '../utils/sound';

interface DrawHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: AssignmentResult[];
  onClearHistory: () => void;
  onApplyHistory: (item: AssignmentResult) => void;
}

export const DrawHistoryModal: React.FC<DrawHistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onClearHistory,
  onApplyHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2b1f14]/50 backdrop-blur-sm animate-fade-in">
      <div
        id="history-vault-modal"
        className="card-gothic-parchment rounded-3xl w-full max-w-xl max-h-[80vh] flex flex-col overflow-hidden border-[#c5a059] shadow-[0_20px_50px_rgba(80,50,20,0.35)]"
      >
        {/* Filigree corner details */}
        <div className="filigree-corner-tl" />
        <div className="filigree-corner-tr" />
        <div className="filigree-corner-bl" />
        <div className="filigree-corner-br" />

        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 border-b border-[#c5a059]/25 flex items-center justify-between bg-gradient-to-r from-[#fffbf2] to-[#faf3e3]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b1e2d] to-[#59101b] border border-[#c5a059] flex items-center justify-center text-[#fef08a] text-base shadow-sm">
              <i className="fa-solid fa-clock-rotate-left" />
            </div>
            <div>
              <h3 className="font-cinzel text-base sm:text-lg font-bold tracking-wide text-[#2e2418]">
                Draw History
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-[#f0e7d5] hover:bg-[#e4d8c0] text-[#5c4a38] hover:text-[#2a1a08] flex items-center justify-center transition-colors cursor-pointer text-base"
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-2.5 flex-1 custom-scrollbar">
          {history.length === 0 ? (
            <div className="py-10 text-center text-[#8a7a6a] space-y-1.5">
              <i className="fa-solid fa-scroll text-2xl text-[#b8a896] mb-1" />
              <p className="font-cinzel text-xs text-[#736353]">No history yet.</p>
            </div>
          ) : (
            history.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#ffffff] border border-[#e2d5be] hover:border-[#c5a059] transition-all flex items-center justify-between gap-3 group shadow-sm"
              >
                <div className="space-y-1 flex-1">
                  <div className="text-[11px] text-[#786754]">
                    <span className="font-semibold text-[#8a5a00] font-cinzel">
                      #{history.length - idx}
                    </span>
                    <span className="mx-1.5">·</span>
                    <span>{item.formattedDate}</span>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 flex-wrap text-xs font-medium">
                    <span className="text-[#2e2418]">
                      <strong className="text-[#8b1e2d]">MO:</strong> {item.mo || 'Ted'}
                    </span>
                    <span className="text-[#c5a059]">✦</span>
                    <span className="text-[#2e2418]">
                      <strong className="text-[#1d3557]">MT:</strong> {item.mt}
                    </span>
                    <span className="text-[#c5a059]">✦</span>
                    <span className="text-[#2e2418]">
                      <strong className="text-[#1b4332]">JO:</strong> {item.jo}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onApplyHistory(item);
                    sounds.playClick();
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#fff9e8] to-[#fbf2d8] border border-[#c5a059] hover:border-[#b8860b] text-xs font-cinzel font-bold text-[#8a5a00] hover:text-[#523300] transition-all cursor-pointer flex items-center gap-1 shadow-sm"
                >
                  <i className="fa-solid fa-wand-magic text-[10px]" />
                  <span>Load</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3.5 sm:p-4 border-t border-[#c5a059]/25 bg-gradient-to-r from-[#fffbf2] to-[#faf3e3] flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={history.length === 0}
            onClick={() => {
              onClearHistory();
              sounds.playClick();
            }}
            className="px-3 py-1.5 rounded-lg bg-[#fff5f5] border border-[#fca5a5] hover:border-[#ef4444] text-xs font-cinzel text-[#991b1b] transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 shadow-sm active:scale-95"
          >
            <i className="fa-solid fa-trash-can text-[10px]" />
            <span>Clear History</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#ffffff] border border-[#d8cbaf] hover:border-[#c5a059] text-xs font-cinzel font-bold text-[#5c4a38] hover:text-[#2a1a08] transition-all cursor-pointer shadow-sm active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
