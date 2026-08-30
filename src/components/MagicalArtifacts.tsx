import React, { useState } from 'react';
import { sounds } from '../utils/sound';

export const MagicalArtifacts: React.FC = () => {
  const [isLumosActive, setIsLumosActive] = useState(false);

  const toggleLumos = () => {
    setIsLumosActive(!isLumosActive);
    sounds.playMagicSpell();
  };

  return (
    <div className="relative z-20 my-5 card-gothic-parchment rounded-2xl p-4 sm:p-5 border-[#c5a059]/40">
      {/* Filigree corner details */}
      <div className="filigree-corner-tl" />
      <div className="filigree-corner-tr" />
      <div className="filigree-corner-bl" />
      <div className="filigree-corner-br" />

      {/* Interactive Artifacts Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Artifact 1: Auto-Writing Archival Quill */}
        <div className="p-3 rounded-xl bg-gradient-to-br from-[#f0f7ff] to-[#e6f0fa] border border-[#93c5fd]/70 flex items-center gap-3 relative overflow-hidden group hover:border-[#38bdf8] transition-all shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-[#1d3557] border border-[#93c5fd] flex items-center justify-center text-[#bae6fd] text-base flex-shrink-0 animate-quill shadow-sm">
            <i className="fa-solid fa-feather-pointed" />
          </div>
          <div>
            <h4 className="font-cinzel text-xs font-bold text-[#1d3557]">
              Auto-Writing Quill
            </h4>
            <p className="text-[11px] text-[#556987] mt-0.5">
              Assists MT in capturing notes &amp; Action Items
            </p>
          </div>
        </div>

        {/* Artifact 2: The Hourglass of Council Focus */}
        <div className="p-3 rounded-xl bg-gradient-to-br from-[#fffbeb] to-[#fef3c7] border border-[#fde047] flex items-center gap-3 relative overflow-hidden group hover:border-[#f59e0b] transition-all shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-[#b45309] border border-[#fef08a] flex items-center justify-center text-[#fef08a] text-base flex-shrink-0 shadow-sm group-hover:rotate-180 transition-transform duration-700">
            <i className="fa-solid fa-hourglass-half" />
          </div>
          <div>
            <h4 className="font-cinzel text-xs font-bold text-[#92400e]">
              Time-Turner Hourglass
            </h4>
            <p className="text-[11px] text-[#78593a] mt-0.5">
              Helps MO keep discussions strictly on time
            </p>
          </div>
        </div>

        {/* Artifact 3: Lumos Orb of Joyful Atmosphere */}
        <button
          type="button"
          onClick={toggleLumos}
          className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer group shadow-sm ${
            isLumosActive
              ? 'bg-gradient-to-br from-[#d1fae5] to-[#a7f3d0] border-[#10b981] shadow-[0_2px_12px_rgba(16,185,129,0.25)]'
              : 'bg-gradient-to-br from-[#f0fdf4] to-[#e6f9ed] border-[#6ee7b7] hover:border-[#34d399]'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-lg border flex items-center justify-center text-base flex-shrink-0 transition-all ${
              isLumosActive
                ? 'bg-[#10b981] text-white border-white animate-pulse'
                : 'bg-[#1b4332] text-[#6ee7b7] border-[#34d399]/60 shadow-sm'
            }`}
          >
            <i className="fa-solid fa-wand-magic-sparkles" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-cinzel text-xs font-bold text-[#1b4332]">
                Lumos Cheer Orb
              </h4>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#d1fae5] text-[#065f46] border border-[#34d399]/70 font-semibold">
                {isLumosActive ? 'Active' : 'Click'}
              </span>
            </div>
            <p className="text-[11px] text-[#4d725f] mt-0.5">
              Sparks bright team morale for JO
            </p>
          </div>
        </button>
      </div>
    </div>
  );
};
