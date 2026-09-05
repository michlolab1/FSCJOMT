import React from 'react';
import { FacultyTheme, FacultyId } from '../types';
import { FINANCE_FACULTIES } from '../utils/constants';
import { sounds } from '../utils/sound';

interface HouseBannersProps {
  currentTheme: FacultyTheme;
  onSelectTheme: (theme: FacultyTheme) => void;
}

export const HouseBanners: React.FC<HouseBannersProps> = ({ currentTheme, onSelectTheme }) => {
  const facultyKeys: FacultyId[] = ['ibg', 'cbg', 'gfm', 'suc', 'rc', 'lrr', 'fc', 'payment_tax'];
  const [failedEmblems, setFailedEmblems] = React.useState<Record<string, boolean>>({});

  const renderFacultyEmblemSvg = (key: FacultyId) => {
    const faculty = FINANCE_FACULTIES[key];
    if (faculty?.imageUrl && !failedEmblems[key]) {
      const scale = faculty.imageScale ?? 1.0;
      const fitMode = faculty.imageFit === 'cover' ? 'object-cover' : 'object-contain';
      return (
        <div className="w-14 h-16 sm:w-16 sm:h-20 flex-shrink-0 flex items-center justify-center overflow-hidden">
          <img
            src={faculty.imageUrl}
            alt={faculty.name}
            onError={() => setFailedEmblems((prev) => ({ ...prev, [key]: true }))}
            style={{ transform: scale !== 1.0 ? `scale(${scale})` : undefined }}
            className={`w-full h-full ${fitMode} filter drop-shadow-[0_0_8px_rgba(234,179,8,0.35)] transition-transform duration-200`}
          />
        </div>
      );
    }

    const svgShield = (() => {
      switch (key) {
        case 'ibg':
          return (
            <svg viewBox="0 0 90 100" className="w-full h-full filter drop-shadow-[0_4px_8px_rgba(26,54,93,0.3)]">
            <defs>
              <linearGradient id="ibgShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="50%" stopColor="#172554" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="ibgGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#a16207" />
              </linearGradient>
            </defs>
            {/* Outer Filigree Wings & Crown */}
            <path d="M45 4 L53 14 L65 8 L60 20 L76 18 L68 30 L82 36 L72 48 L80 62 L66 70 L60 84 L45 96 L30 84 L24 70 L10 62 L18 48 L8 36 L22 30 L14 18 L30 20 L25 8 L37 14 Z" fill="url(#ibgGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 12 C68 12 76 22 76 46 C76 72 45 88 45 88 C45 88 14 72 14 46 C14 22 22 12 45 12 Z" fill="url(#ibgShieldGrad)" stroke="url(#ibgGoldGrad)" strokeWidth="2.5" />
            {/* Inner Border */}
            <path d="M45 17 C64 17 71 25 71 46 C71 68 45 82 45 82 C45 82 19 68 19 46 C19 25 26 17 45 17 Z" fill="none" stroke="#93c5fd" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
            {/* Astrolabe & Globe Lines */}
            <circle cx="45" cy="46" r="18" fill="none" stroke="url(#ibgGoldGrad)" strokeWidth="2" />
            <ellipse cx="45" cy="46" rx="18" ry="7" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
            <ellipse cx="45" cy="46" rx="7" ry="18" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
            <line x1="45" y1="26" x2="45" y2="66" stroke="url(#ibgGoldGrad)" strokeWidth="2" />
            <line x1="25" y1="46" x2="65" y2="46" stroke="url(#ibgGoldGrad)" strokeWidth="2" />
            {/* Central 8-Point Compass Star */}
            <polygon points="45,34 47.5,43.5 57,46 47.5,48.5 45,58 42.5,48.5 33,46 42.5,43.5" fill="#fef08a" stroke="#b45309" strokeWidth="0.8" />
            <circle cx="45" cy="46" r="2.5" fill="#ffffff" />
          </svg>
        );
      case 'cbg':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(153,27,27,0.3)]">
            <defs>
              <linearGradient id="cbgShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#991b1b" />
                <stop offset="50%" stopColor="#7f1d1d" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="cbgGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Outer Filigree Surround & Majestic Crown */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#cbgGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#cbgShieldGrad)" stroke="url(#cbgGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown on Shield */}
            <path d="M35 15 L40 9 L45 13 L50 9 L55 15 Z" fill="url(#cbgGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Golden Rampant Lion */}
            <g transform="translate(29, 25) scale(0.65)" fill="url(#cbgGoldGrad)" stroke="#78350f" strokeWidth="0.8">
              {/* Lion Head & Mane */}
              <circle cx="28" cy="14" r="7" />
              <path d="M22 10 Q28 6 34 10 Q38 16 34 22 Q28 26 22 22 Z" />
              {/* Crown on Lion */}
              <path d="M25 8 L28 4 L31 8 Z" fill="#fde047" />
              {/* Lion Body & Limbs */}
              <path d="M24 20 C28 26 26 36 22 42 C19 46 16 48 14 48 C12 48 14 44 17 41 C19 38 21 34 21 28 Z" />
              {/* Forepaws raised */}
              <path d="M28 18 L38 12 L36 10 L28 15 Z" />
              <path d="M26 22 L36 19 L35 17 L25 19 Z" />
              {/* Hind legs */}
              <path d="M22 40 L30 48 L28 50 L19 43 Z" />
              {/* Tail with tuft */}
              <path d="M22 36 Q38 34 38 20 Q38 14 34 16 Q36 24 24 30 Z" />
              <circle cx="36" cy="16" r="3" />
            </g>
          </svg>
        );
      case 'gfm':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(6,95,70,0.3)]">
            <defs>
              <linearGradient id="gfmShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#065f46" />
                <stop offset="50%" stopColor="#064e3b" />
                <stop offset="100%" stopColor="#022c22" />
              </linearGradient>
              <linearGradient id="gfmGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Outer Filigree Surround & Crown */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#gfmGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#gfmShieldGrad)" stroke="url(#gfmGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown */}
            <path d="M34 14 L39 8 L45 12 L51 8 L56 14 Z" fill="url(#gfmGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Alchemical Potion Flask */}
            <g transform="translate(45, 52)">
              {/* Flask neck & lip */}
              <rect x="-4" y="-22" width="8" height="10" fill="url(#gfmGoldGrad)" rx="1" />
              <rect x="-6" y="-24" width="12" height="3" fill="url(#gfmGoldGrad)" rx="1.5" />
              {/* Flask Body */}
              <path d="M-4 -12 L-14 8 C-18 16 -12 24 0 24 C12 24 18 16 14 8 L4 -12 Z" fill="#047857" stroke="url(#gfmGoldGrad)" strokeWidth="2" />
              {/* Liquid inside flask */}
              <path d="M-11 4 C-8 12 8 12 11 4 C16 13 10 21 0 21 C-10 21 -16 13 -11 4 Z" fill="#fde047" opacity="0.85" />
              {/* Glowing bubbles */}
              <circle cx="-3" cy="12" r="2.5" fill="#ffffff" />
              <circle cx="4" cy="8" r="1.8" fill="#ffffff" />
              <circle cx="1" cy="16" r="1.5" fill="#ffffff" />
              {/* Sparkling rays around flask */}
              <polygon points="0,-27 1.5,-25 0,-23 -1.5,-25" fill="#fef08a" />
              <circle cx="-16" cy="-2" r="1.5" fill="#fde047" />
              <circle cx="16" cy="-2" r="1.5" fill="#fde047" />
            </g>
          </svg>
        );
      case 'suc':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(88,28,135,0.3)]">
            <defs>
              <linearGradient id="sucShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6b21a8" />
                <stop offset="50%" stopColor="#4c1d95" />
                <stop offset="100%" stopColor="#2e1065" />
              </linearGradient>
              <linearGradient id="sucGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Laurel Wreath & Crown Filigree */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#sucGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#sucShieldGrad)" stroke="url(#sucGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown */}
            <path d="M34 14 L39 8 L45 12 L51 8 L56 14 Z" fill="url(#sucGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Radiant 8-Point Compass Star of Fellowship */}
            <g transform="translate(45, 50)">
              {/* Outer Ray Ring */}
              <circle cx="0" cy="0" r="17" fill="none" stroke="url(#sucGoldGrad)" strokeWidth="1.2" strokeDasharray="3 3" />
              {/* Star of Unity */}
              <polygon points="0,-22 4,-6 20,0 4,6 0,22 -4,6 -20,0 -4,-6" fill="#fef08a" stroke="#b45309" strokeWidth="1.2" />
              <polygon points="0,-14 3,-4 14,0 3,4 0,14 -3,4 -14,0 -3,-4" fill="#dfb76c" />
              <circle cx="0" cy="0" r="3.5" fill="#ffffff" stroke="#b45309" strokeWidth="0.8" />
            </g>
          </svg>
        );
      case 'rc':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(15,23,42,0.3)]">
            <defs>
              <linearGradient id="rcShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="50%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="rcGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Laurel Wreath & Crown Filigree */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#rcGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#rcShieldGrad)" stroke="url(#rcGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown */}
            <path d="M34 14 L39 8 L45 12 L51 8 L56 14 Z" fill="url(#rcGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Scales of Justice & Foundation */}
            <g transform="translate(45, 52)" stroke="url(#rcGoldGrad)" fill="none">
              {/* Central Pillar & Base */}
              <line x1="0" y1="-20" x2="0" y2="18" strokeWidth="2.5" strokeLinecap="round" />
              <polygon points="0,-24 -3,-20 3,-20" fill="url(#rcGoldGrad)" />
              <path d="M-8 18 L8 18 M-12 21 L12 21" strokeWidth="2" strokeLinecap="round" />
              {/* Balance Beam */}
              <line x1="-18" y1="-12" x2="18" y2="-12" strokeWidth="2.5" strokeLinecap="round" />
              {/* Left Pan */}
              <line x1="-18" y1="-12" x2="-23" y2="2" strokeWidth="1.2" />
              <line x1="-18" y1="-12" x2="-13" y2="2" strokeWidth="1.2" />
              <path d="M-24 2 Q-18 8 -12 2 Z" fill="#fef08a" strokeWidth="1.2" />
              {/* Right Pan */}
              <line x1="18" y1="-12" x2="13" y2="2" strokeWidth="1.2" />
              <line x1="18" y1="-12" x2="23" y2="2" strokeWidth="1.2" />
              <path d="M12 2 Q18 8 24 2 Z" fill="#fef08a" strokeWidth="1.2" />
            </g>
          </svg>
        );
      case 'lrr':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(29,78,216,0.3)]">
            <defs>
              <linearGradient id="lrrShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="50%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="lrrGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Filigree Surround & Crown */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#lrrGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#lrrShieldGrad)" stroke="url(#lrrGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown */}
            <path d="M34 14 L39 8 L45 12 L51 8 L56 14 Z" fill="url(#lrrGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Open Illuminated Book & Quill */}
            <g transform="translate(45, 54)">
              {/* Open Book Pages */}
              <path d="M-18 6 Q0 0 0 14 Q0 0 18 6 L20 -8 Q0 -14 0 0 Q0 -14 -20 -8 Z" fill="#fef9c3" stroke="url(#lrrGoldGrad)" strokeWidth="1.8" />
              <line x1="0" y1="0" x2="0" y2="14" stroke="#b45309" strokeWidth="2" />
              {/* Quill Feather across book */}
              <path d="M-4 -24 Q14 -22 18 -6 Q18 2 12 6 L-2 18 L-4 16 L6 -2 Q2 -12 -4 -24 Z" fill="#ffffff" stroke="url(#lrrGoldGrad)" strokeWidth="1.4" />
              <line x1="-4" y1="-22" x2="-3" y2="17" stroke="#b45309" strokeWidth="1" />
              {/* Stars above book */}
              <circle cx="-10" cy="-16" r="1.5" fill="#fef08a" />
              <circle cx="12" cy="-18" r="1.5" fill="#fef08a" />
            </g>
          </svg>
        );
      case 'fc':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(136,19,55,0.3)]">
            <defs>
              <linearGradient id="fcShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#881337" />
                <stop offset="50%" stopColor="#701a35" />
                <stop offset="100%" stopColor="#4c0519" />
              </linearGradient>
              <linearGradient id="fcGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Filigree Surround & Crown */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#fcGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#fcShieldGrad)" stroke="url(#fcGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown */}
            <path d="M34 14 L39 8 L45 12 L51 8 L56 14 Z" fill="url(#fcGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Illuminated Parchment Scroll */}
            <g transform="translate(45, 52)">
              {/* Scroll Body */}
              <rect x="-14" y="-18" width="28" height="34" rx="2" fill="#fef9c3" stroke="url(#fcGoldGrad)" strokeWidth="1.8" />
              {/* Top and Bottom Scroll Rolls */}
              <ellipse cx="0" cy="-18" rx="15" ry="3.5" fill="#fef08a" stroke="#b45309" strokeWidth="1.2" />
              <ellipse cx="0" cy="16" rx="15" ry="3.5" fill="#fef08a" stroke="#b45309" strokeWidth="1.2" />
              {/* Ledger Lines & Wax Seal */}
              <line x1="-9" y1="-10" x2="9" y2="-10" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-9" y1="-4" x2="9" y2="-4" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-9" y1="2" x2="9" y2="2" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="-9" y1="8" x2="4" y2="8" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="8" r="3.5" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
            </g>
          </svg>
        );
      case 'payment_tax':
        return (
          <svg viewBox="0 0 90 100" className="w-16 h-18 sm:w-18 sm:h-20 filter drop-shadow-[0_4px_8px_rgba(15,118,110,0.3)]">
            <defs>
              <linearGradient id="ptShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f766e" />
                <stop offset="50%" stopColor="#115e59" />
                <stop offset="100%" stopColor="#042f2e" />
              </linearGradient>
              <linearGradient id="ptGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#dfb76c" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            {/* Filigree Surround & Crown */}
            <path d="M45 4 L51 14 L62 9 L58 20 L74 19 L67 31 L80 38 L70 49 L79 63 L65 70 L60 84 L45 96 L30 84 L25 70 L11 63 L20 49 L10 38 L23 31 L16 19 L32 20 L28 9 L39 14 Z" fill="url(#ptGoldGrad)" opacity="0.9" />
            {/* Main Shield */}
            <path d="M45 13 C68 13 76 23 76 47 C76 73 45 88 45 88 C45 73 14 73 14 47 C14 23 22 13 45 13 Z" fill="url(#ptShieldGrad)" stroke="url(#ptGoldGrad)" strokeWidth="2.5" />
            {/* Top Crown */}
            <path d="M34 14 L39 8 L45 12 L51 8 L56 14 Z" fill="url(#ptGoldGrad)" stroke="#78350f" strokeWidth="0.8" />
            {/* Feather Quill, Inkpot & Stack of Golden Coins */}
            <g transform="translate(45, 52)">
              {/* Stacked Golden Coins on right */}
              <g transform="translate(8, 8)">
                <ellipse cx="0" cy="6" rx="7" ry="2.5" fill="#dfb76c" stroke="#78350f" strokeWidth="0.8" />
                <ellipse cx="0" cy="3" rx="7" ry="2.5" fill="#fde047" stroke="#78350f" strokeWidth="0.8" />
                <ellipse cx="0" cy="0" rx="7" ry="2.5" fill="#fef08a" stroke="#78350f" strokeWidth="0.8" />
              </g>
              {/* Inkpot on left */}
              <path d="M-14 8 L-6 8 L-4 15 L-16 15 Z" fill="#fef08a" stroke="#78350f" strokeWidth="1" />
              {/* Master Feather Quill Pen */}
              <path d="M-8 -26 Q12 -20 12 -4 Q12 6 6 10 L-10 14 L-12 12 L-2 4 Q-4 -8 -8 -26 Z" fill="#ccfbf1" stroke="url(#ptGoldGrad)" strokeWidth="1.5" />
              <line x1="-8" y1="-24" x2="-10" y2="13" stroke="#0f766e" strokeWidth="1.2" />
            </g>
          </svg>
        );
      default:
        return null;
    }
  })();

  return (
    <div className="w-14 h-16 sm:w-16 sm:h-20 flex-shrink-0 flex items-center justify-center">
      {svgShield}
    </div>
  );
};

  return (
    <div className="relative z-20 my-4 sm:my-6">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 px-1">
        <div className="flex items-center gap-2.5">
          {/* Left Heraldic Emblem */}
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#dfb76c] to-[#996515] p-0.5 flex items-center justify-center shadow-sm">
            <div className="w-full h-full bg-[#fdfbf7] rounded-[3px] flex items-center justify-center">
              <i className="fa-solid fa-shield-halved text-[#8a5a00] text-xs" />
            </div>
          </div>
          <h2 className="font-cinzel text-sm sm:text-base md:text-lg font-bold tracking-wider text-[#2e2418] uppercase">
            THE FINANCE TEAMS · ACADEMIC FACULTIES
          </h2>
        </div>

        {/* Right Grand Collegium Pill Button */}
        <button
          type="button"
          onClick={() => {
            onSelectTheme('grand_collegium');
            sounds.playClick();
          }}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-cinzel font-bold tracking-wider transition-all cursor-pointer border flex items-center gap-2 shadow-sm ${
            currentTheme === 'grand_collegium' || currentTheme === 'great_hall'
              ? 'bg-gradient-to-r from-[#dfb76c] via-[#c5a059] to-[#b8860b] text-[#2a1a08] border-[#996515] shadow-[0_4px_16px_rgba(197,160,89,0.4)] scale-102'
              : 'bg-[#ffffff] text-[#6b5847] border-[#dcd1be] hover:border-[#c5a059] hover:text-[#2e261f]'
          }`}
        >
          <i className="fa-solid fa-building-columns text-xs text-[#2a1a08]" />
          <span>GRAND COLLEGIUM</span>
        </button>
      </div>

      {/* 8 Faculties in 2 Rows x 4 Columns (2x4 layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
        {facultyKeys.map((key) => {
          const faculty = FINANCE_FACULTIES[key];
          const isSelected = currentTheme === key;

          return (
            <button
              key={key}
              id={`faculty-card-${key}`}
              type="button"
              onClick={() => {
                onSelectTheme(key);
                sounds.playClick();
              }}
              className={`group relative text-left rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 overflow-hidden cursor-pointer flex items-center gap-3.5 bg-gradient-to-br from-[#ffffff] via-[#fffdf9] to-[#faf5ea] shadow-[0_2px_12px_rgba(180,140,70,0.08)] ${
                isSelected
                  ? 'border-[#c5a059] shadow-[0_6px_22px_rgba(197,160,89,0.32)] scale-102 ring-2 ring-[#c5a059]/40'
                  : 'border-[#dfd3bd] hover:border-[#c5a059] hover:shadow-[0_4px_16px_rgba(180,140,70,0.15)] hover:scale-101'
              }`}
            >
              {/* 4 Golden Corner Cross-Star Filigree Accents */}
              <div className="absolute top-1.5 left-1.5 text-[8px] text-[#c5a059] pointer-events-none opacity-60">✦</div>
              <div className="absolute top-1.5 right-1.5 text-[8px] text-[#c5a059] pointer-events-none opacity-60">✦</div>
              <div className="absolute bottom-1.5 left-1.5 text-[8px] text-[#c5a059] pointer-events-none opacity-60">✦</div>
              <div className="absolute bottom-1.5 right-1.5 text-[8px] text-[#c5a059] pointer-events-none opacity-60">✦</div>

              {/* Left: Heraldic Shield SVG */}
              <div className="flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
                {renderFacultyEmblemSvg(key)}
              </div>

              {/* Right: Faculty Info & Motto */}
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                {/* Title */}
                <h3 className="font-cinzel text-lg sm:text-xl font-black text-[#1e1a16] tracking-wide leading-tight group-hover:text-[#8a5a00] transition-colors">
                  {faculty.name}
                </h3>

                {/* Subtitle */}
                <p className="font-cinzel text-xs font-semibold text-[#a37936] tracking-wide mt-0.5 leading-snug">
                  {faculty.subtitle}
                </p>

                {/* Delicate Divider: — ✦ — */}
                <div className="flex items-center gap-1.5 my-1.5 text-[#c5a059]/70">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c5a059]/50" />
                  <span className="text-[9px] text-[#b8860b]">✦</span>
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c5a059]/50" />
                </div>

                {/* Motto */}
                <p className="font-serif text-[11px] sm:text-xs text-[#524436] leading-snug line-clamp-2">
                  {faculty.motto}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
