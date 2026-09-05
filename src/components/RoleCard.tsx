import React, { useState, useEffect } from 'react';
import { RoleConfig } from '../types';
import { triggerSingleCardSparkle } from '../utils/confetti';
import { sounds } from '../utils/sound';

interface RoleCardProps {
  config: RoleConfig;
  currentAssignee: string;
  isRolling: boolean;
  rollingName?: string;
  isFixed?: boolean;
  onReRollSingle?: () => void;
  canReRoll?: boolean;
  isLockedIn?: boolean;
}

export const RoleCard: React.FC<RoleCardProps> = ({
  config,
  currentAssignee,
  isRolling,
  rollingName,
  onReRollSingle,
  canReRoll = true,
  isLockedIn = false,
}) => {
  const cardId = `role-card-${config.type.toLowerCase()}`;
  const displayName = isRolling ? (rollingName || '???') : (currentAssignee || '—');

  const roleKey = config.type.toLowerCase();
  const candidateUrls = [
    config.imageUrl,
    `/images/roles/${roleKey}.png`,
    `/images/${roleKey}.png`,
    `/images/roles/${roleKey}.jpg`,
    `/images/${roleKey}.jpg`,
    `/images/roles/${roleKey}.jpeg`,
    `/images/${roleKey}.jpeg`,
    `/images/roles/${roleKey}.webp`,
    `/images/${roleKey}.webp`,
  ].filter(Boolean) as string[];

  const [srcIndex, setSrcIndex] = useState(0);
  const [allImagesFailed, setAllImagesFailed] = useState(false);

  useEffect(() => {
    setSrcIndex(0);
    setAllImagesFailed(false);
  }, [config.imageUrl, config.type]);

  const handleImageError = () => {
    if (srcIndex + 1 < candidateUrls.length) {
      setSrcIndex((prev) => prev + 1);
    } else {
      setAllImagesFailed(true);
    }
  };

  const handleCardClick = () => {
    if (!isRolling && currentAssignee) {
      triggerSingleCardSparkle(cardId);
      sounds.playClick();
    }
  };

  // Dedicated Illustrated Artwork for each role (custom image or SVG)
  const renderRoleArtwork = () => {
    if (!allImagesFailed && candidateUrls[srcIndex]) {
      const fitMode = config.imageFit === 'cover' ? 'object-cover' : 'object-contain';
      const scaleTransform = config.imageScale ? `scale(${config.imageScale})` : undefined;

      return (
        <img
          src={candidateUrls[srcIndex]}
          alt={config.title}
          onError={handleImageError}
          style={{ transform: scaleTransform }}
          className={`w-full h-full ${fitMode} filter drop-shadow-[0_0_8px_rgba(234,179,8,0.35)] rounded-xl transition-transform duration-200`}
        />
      );
    }

    if (config.type === 'MO') {
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_2px_6px_rgba(180,130,40,0.35)]">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#c5a059" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
          <path d="M22 46 L30 68 L70 68 L78 46 L62 55 L50 35 L38 55 Z" fill="url(#crownGoldLight)" stroke="#b8860b" strokeWidth="2" />
          <circle cx="50" cy="33" r="4.5" fill="#fef08a" stroke="#b45309" strokeWidth="1.5" />
          <circle cx="22" cy="44" r="3.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          <circle cx="78" cy="44" r="3.5" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          <circle cx="38" cy="55" r="2.5" fill="#3b82f6" />
          <circle cx="62" cy="55" r="2.5" fill="#3b82f6" />
          <rect x="34" y="68" width="32" height="6" rx="2" fill="#8b1e2d" stroke="#c5a059" strokeWidth="1.2" />
          <path d="M50 74 L50 88" stroke="#b8860b" strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="90" r="3" fill="#fef08a" stroke="#b45309" strokeWidth="1" />
          <defs>
            <linearGradient id="crownGoldLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#dfb76c" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
        </svg>
      );
    }

    if (config.type === 'MT') {
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_2px_6px_rgba(29,53,87,0.3)]">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
          <path d="M22 65 Q50 60 50 78 Q50 60 78 65 L82 45 Q50 38 50 58 Q50 38 18 45 Z" fill="#e0f2fe" stroke="#1d3557" strokeWidth="2" />
          <path d="M50 58 L50 78" stroke="#0284c7" strokeWidth="2" />
          <path d="M42 20 Q68 18 76 38 Q78 48 70 54 Q65 42 52 38 L32 78 L30 76 L46 44 Q44 32 42 20 Z" fill="url(#quillSapphireLight)" stroke="#1d3557" strokeWidth="1.5" />
          <path d="M42 22 L32 76" stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />
          <defs>
            <linearGradient id="quillSapphireLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </svg>
      );
    }

    // JO
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-[0_2px_6px_rgba(27,67,50,0.3)]">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.7" />
        <path d="M30 35 Q30 60 50 62 Q70 60 70 35 Z" fill="url(#chaliceEmeraldLight)" stroke="#1b4332" strokeWidth="2" />
        <path d="M50 62 L50 78" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="50" cy="80" rx="18" ry="5" fill="#d1fae5" stroke="#1b4332" strokeWidth="2" />
        <circle cx="50" cy="30" r="10" fill="#fde047" filter="drop-shadow(0 0 6px #f59e0b)" />
        <path d="M50 14 L50 20 M50 40 L50 46 M34 30 L40 30 M60 30 L66 30" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="chaliceEmeraldLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7f3d0" />
            <stop offset="50%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div
      id={cardId}
      onClick={handleCardClick}
      className={`card-gothic-parchment rounded-2xl p-5 sm:p-6 transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-default ${
        isRolling
          ? 'scale-102 border-[#c5a059] shadow-[0_0_30px_rgba(212,175,55,0.4)] ring-2 ring-[#c5a059]/50'
          : isLockedIn
          ? 'border-[#c5a059] shadow-[0_12px_32px_rgba(180,140,70,0.18)]'
          : 'border-[#e4d7c0] hover:border-[#c5a059]'
      }`}
    >
      {/* Filigree corner details */}
      <div className="filigree-corner-tl" />
      <div className="filigree-corner-tr" />
      <div className="filigree-corner-bl" />
      <div className="filigree-corner-br" />

      {/* Background House Chamber Glow */}
      <div
        className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-15 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: config.houseColor.primary }}
      />

      {/* Card Header: Role Title & Emblem */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border shadow-sm transition-transform group-hover:scale-105"
              style={{
                backgroundColor: config.houseColor.badgeBg,
                borderColor: config.houseColor.border,
                color: config.houseColor.badgeText,
              }}
            >
              <i className={`${config.iconClass} text-lg filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-cinzel text-lg sm:text-xl font-black tracking-wide text-[#2e2418]">
                  {config.shortTitle}
                </h3>
                <span className="text-xs text-[#705e4d] font-medium">
                  {config.englishTitle}
                </span>
              </div>
              <p className="text-[11px] text-[#8a5a00] font-garamond italic font-semibold">
                {config.subtitle}
              </p>
            </div>
          </div>

          {/* Re-roll single role button with rolling aura animation */}
          {canReRoll && onReRollSingle && (
            <button
              id={`reroll-btn-${config.type}`}
              type="button"
              disabled={isRolling}
              onClick={(e) => {
                e.stopPropagation();
                onReRollSingle();
              }}
              className={`relative px-3 py-1.5 rounded-xl border transition-all text-xs font-semibold flex items-center gap-1.5 disabled:cursor-not-allowed cursor-pointer shadow-sm ${
                isRolling
                  ? 'bg-gradient-to-r from-[#fef08a] via-[#f59e0b] to-[#ffd700] border-[#b45309] text-[#2d1704] scale-105 shadow-[0_0_12px_rgba(245,158,11,0.5)]'
                  : 'bg-gradient-to-b from-[#ffffff] to-[#fbf8f0] border-[#d8cbaf] hover:border-[#b8860b] text-[#5c4a38] hover:text-[#8a5a00] hover:scale-103 active:scale-95'
              }`}
              title={`Re-roll ${config.shortTitle}`}
            >
              <i
                className={`fa-solid fa-arrows-rotate text-[11px] ${
                  isRolling
                    ? 'animate-spin text-[#991b1b]'
                    : 'group-hover:rotate-180 transition-transform duration-500 text-[#b8860b]'
                }`}
              />
              <span className="font-cinzel text-[11px] tracking-wide">
                {isRolling ? 'ROLLING...' : 'Re-roll'}
              </span>
            </button>
          )}
        </div>

        {/* Central Illustrated Artwork Box */}
        <div className="flex items-center justify-center my-3">
          <div className="w-20 h-20 sm:w-24 sm:h-24 p-1 rounded-2xl bg-gradient-to-b from-[#ffffff] to-[#faf4e6] border border-[#c5a059]/40 shadow-sm flex items-center justify-center overflow-hidden transition-transform hover:scale-105 duration-300">
            {renderRoleArtwork()}
          </div>
        </div>

        {/* Assigned Scholar Display Arch */}
        <div
          className={`p-3.5 sm:p-4 rounded-xl border text-center transition-all duration-300 relative overflow-hidden ${
            isRolling
              ? 'bg-gradient-to-r from-[#fff9e6] via-[#fef08a]/50 to-[#fff9e6] border-[#b8860b] scale-102 shadow-[0_2px_20px_rgba(212,175,55,0.4)]'
              : currentAssignee
              ? 'bg-gradient-to-b from-[#ffffff] to-[#faf5e8] border-[#c5a059]/60 shadow-sm'
              : 'bg-[#faf7f0] border-dashed border-[#d8ceba]'
          }`}
        >
          {isRolling && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ffd700]/30 to-transparent animate-pulse" />
          )}

          <div className="flex flex-col items-center justify-center gap-1">
            <span
              className={`block font-cinzel text-xl sm:text-2xl font-extrabold tracking-wider transition-all duration-150 ${
                isRolling
                  ? 'text-[#8a5a00] scale-105 animate-pulse'
                  : currentAssignee
                  ? 'text-[#2a1e12] font-bold'
                  : 'text-[#9c8e7e] italic'
              }`}
            >
              {displayName}
            </span>
          </div>
        </div>

        {/* Concise Key Responsibilities */}
        <div className="mt-3 pt-2.5 border-t border-[#c5a059]/25">
          <div className="flex items-center gap-1.5 mb-2 text-[11px] text-[#8a5a00]">
            <i className="fa-solid fa-wand-magic-sparkles text-[10px] text-[#b8860b]" />
            <span className="font-garamond italic font-semibold">{config.artifactName}</span>
          </div>

          <ul className="space-y-1 text-left">
            {config.responsibilities.map((resp, idx) => (
              <li key={idx} className="flex items-center gap-2 text-xs text-[#5c4a38]">
                <i
                  className="fa-solid fa-circle-check text-[10px] flex-shrink-0"
                  style={{ color: config.houseColor.primary }}
                />
                <span className="leading-snug">{resp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer Stamp */}
      <div className="mt-3 pt-2 border-t border-[#e8dfce] flex items-center justify-between text-[11px] text-[#786754]">
        <span className="flex items-center gap-1">
          <i className="fa-solid fa-stamp text-[#b8860b] text-[10px]" />
          <span>Council Ordained</span>
        </span>
        <span className="font-garamond italic text-[#8a5a00] text-xs font-semibold">
          FSC High Table
        </span>
      </div>
    </div>
  );
};
