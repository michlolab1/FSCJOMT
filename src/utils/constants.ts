import { Member, RoleConfig, FacultyId } from '../types';

export const NEVER_DRAWN_NAMES = ['Ellen', 'Christie'];

export const FIXED_DEFAULT_MO = 'Ted';

// Custom image path for the central Sorting Hat (Leave undefined to use default magical SVG)
// Example: '/images/sorting-hat.png' or full URL 'https://...'
export const SORTING_HAT_IMAGE_URL: string | undefined = '/images/sorting-hat.png';

export function getMeetingDateFormat(date: Date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}/${mm}/${dd} FSC Meeting`;
}

export const DEFAULT_MEMBERS: Member[] = [
  { id: '1', name: 'Ellen', isExempt: true },
  { id: '2', name: 'Ted' },
  { id: '3', name: 'Christie', isExempt: true },
  { id: '4', name: 'Christine' },
  { id: '5', name: 'Jessica' },
  { id: '6', name: 'Cady' },
  { id: '7', name: 'Issac' },
  { id: '8', name: 'Ander' },
  { id: '9', name: 'Irene' },
  { id: '10', name: 'Michelle' },
  { id: '11', name: 'Anna' },
  { id: '12', name: 'Annie' },
  { id: '13', name: 'Ivy' },
  { id: '14', name: 'Anita' },
  { id: '15', name: 'Shelly' },
  { id: '16', name: 'Lily' },
];

export interface FacultyInfo {
  id: FacultyId;
  name: string;
  shortName: string;
  fullName: string;
  subtitle: string;
  motto: string;
  imageUrl?: string; // 學院自訂盾徽圖片路徑 (例如 '/images/faculties/CBG.png')
  imageScale?: number; // 縮放倍率：可微調大小，例如 1.0, 1.1, 0.95
  imageFit?: 'contain' | 'cover'; // 顯示方式：預設 'contain' (完整顯示不裁切)
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    border: string;
    glow: string;
    cardBg: string;
    textColor: string;
    badgeBg: string;
    badgeText: string;
  };
}

export const FINANCE_FACULTIES: Record<FacultyId, FacultyInfo> = {
  ibg: {
    id: 'ibg',
    name: 'IBG',
    shortName: 'IBG',
    fullName: 'Institutional Banking Group',
    subtitle: 'Global Knowledge',
    motto: 'We connect the world with insight and foresight.',
    imageUrl: '/images/faculties/IBG.png',
    imageScale: 1.0,
    colors: {
      primary: '#1a365d',
      secondary: '#c5a059',
      accent: '#2563eb',
      border: '#60a5fa',
      glow: 'rgba(96, 165, 250, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#1a365d',
      badgeBg: '#1a365d',
      badgeText: '#ffffff',
    },
  },
  cbg: {
    id: 'cbg',
    name: 'CBG',
    shortName: 'CBG',
    fullName: 'Corporate Banking Group',
    subtitle: 'Leadership',
    motto: 'We lead with courage and drive meaningful impact.',
    imageUrl: '/images/faculties/CBG.png',
    imageScale: 1.0,
    colors: {
      primary: '#991b1b',
      secondary: '#d4af37',
      accent: '#dc2626',
      border: '#d4af37',
      glow: 'rgba(212, 175, 55, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#7f1d1d',
      badgeBg: '#991b1b',
      badgeText: '#ffffff',
    },
  },
  gfm: {
    id: 'gfm',
    name: 'GFM',
    shortName: 'GFM',
    fullName: 'Global Financial Markets',
    subtitle: 'Market Alchemy',
    motto: 'We turn insight into value and opportunity into growth.',
    imageUrl: undefined, // 尚未上傳時保留預設精美天平符文 SVG 盾徽；上傳後可改為 '/images/faculties/GFM.png'
    imageScale: 1.0,
    colors: {
      primary: '#065f46',
      secondary: '#b45309',
      accent: '#10b981',
      border: '#34d399',
      glow: 'rgba(52, 211, 153, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#065f46',
      badgeBg: '#065f46',
      badgeText: '#ffffff',
    },
  },
  suc: {
    id: 'suc',
    name: 'SUC',
    shortName: 'SUC',
    fullName: 'Strategic Unit Coordination',
    subtitle: 'Support',
    motto: 'We empower success through collaboration and care.',
    imageUrl: '/images/faculties/SUC.png',
    imageScale: 1.0,
    colors: {
      primary: '#581c87',
      secondary: '#dfb76c',
      accent: '#a855f7',
      border: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#581c87',
      badgeBg: '#581c87',
      badgeText: '#ffffff',
    },
  },
  rc: {
    id: 'rc',
    name: 'R&C',
    shortName: 'R&C',
    fullName: 'Risk & Control',
    subtitle: 'Risk & Control',
    motto: 'We safeguard integrity and strengthen our foundation.',
    imageUrl: '/images/faculties/R&C.png',
    imageScale: 1.0,
    colors: {
      primary: '#0f172a',
      secondary: '#d4af37',
      accent: '#3b82f6',
      border: '#94a3b8',
      glow: 'rgba(148, 163, 184, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#0f172a',
      badgeBg: '#0f172a',
      badgeText: '#ffffff',
    },
  },
  lrr: {
    id: 'lrr',
    name: 'LRR',
    shortName: 'LRR',
    fullName: 'Legal, Regulatory & Risk',
    subtitle: 'Rules',
    motto: 'We bring clarity to complexity and discipline to every decision.',
    imageUrl: '/images/faculties/LRR.png',
    imageScale: 1.0,
    colors: {
      primary: '#1d4ed8',
      secondary: '#d97706',
      accent: '#2563eb',
      border: '#eab308',
      glow: 'rgba(234, 179, 8, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#1e40af',
      badgeBg: '#1d4ed8',
      badgeText: '#ffffff',
    },
  },
  fc: {
    id: 'fc',
    name: 'FC',
    shortName: 'FC',
    fullName: 'Financial Control',
    subtitle: 'Knowledge',
    motto: 'We translate knowledge into accuracy and value.',
    imageUrl: '/images/faculties/FC.png',
    imageScale: 1.0,
    colors: {
      primary: '#881337',
      secondary: '#dfb76c',
      accent: '#be123c',
      border: '#c5a059',
      glow: 'rgba(223, 183, 108, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#881337',
      badgeBg: '#881337',
      badgeText: '#ffffff',
    },
  },
  payment_tax: {
    id: 'payment_tax',
    name: 'PAYMENT & TAX',
    shortName: 'Payment & Tax',
    fullName: 'Payment, Clearing & Tax Planning',
    subtitle: 'Precision',
    motto: 'We ensure every detail counts and every obligation is met.',
    imageUrl: '/images/faculties/Tax.png',
    imageScale: 1.0,
    colors: {
      primary: '#0f766e',
      secondary: '#d97706',
      accent: '#14b8a6',
      border: '#f59e0b',
      glow: 'rgba(20, 184, 166, 0.35)',
      cardBg: 'linear-gradient(135deg, #fffcf7 0%, #fdfbf5 100%)',
      textColor: '#115e59',
      badgeBg: '#0f766e',
      badgeText: '#ffffff',
    },
  },
};

// Aliases for backward compatibility
export const HOUSES = FINANCE_FACULTIES;

export const ROLE_CONFIGS: Record<string, RoleConfig> = {
  MO: {
    type: 'MO',
    title: 'MO · Meeting Owner',
    shortTitle: 'MO',
    englishTitle: 'Meeting Owner',
    subtitle: 'High Council Chancellor',
    fantasyTitle: 'Chancellor & Scepter Bearer',
    description: 'Directs the agenda, moderates discourse, and ratifies final resolutions.',
    artifactName: 'Chancellor’s Scepter of Strategy',
    imageUrl: '/images/roles/mo.png',
    imageFit: 'contain', 
    imageScale: 1.05, 
    responsibilities: [
      'Sets agenda & leads discussion',
      'Drives alignment & decisions',
    ],
    houseColor: {
      primary: '#991b1b',
      secondary: '#c5a059',
      border: '#d4af37',
      glow: 'rgba(212, 175, 55, 0.35)',
      badgeBg: '#991b1b',
      badgeText: '#ffffff',
      bgGradient: 'from-[#fff9e6] to-[#fcf3d7]',
    },
    iconClass: 'fa-solid fa-crown',
  },
  MT: {
    type: 'MT',
    title: 'MT · Meeting Taker',
    shortTitle: 'MT',
    englishTitle: 'Meeting Taker',
    subtitle: 'Archival Scribe',
    fantasyTitle: 'Archival Scribe & Quill Keeper',
    description: 'Chronicles key decisions, Action Items, and dispatches council minutes.',
    artifactName: 'Enchanted Archival Quill',
    imageUrl: '/images/roles/mt.png',
    imageFit: 'contain', 
    imageScale: 1.05, 
    responsibilities: [
      'Captures key notes & Action Items',
      'Tracks owners & deadlines',
    ],
    houseColor: {
      primary: '#1e3a8a',
      secondary: '#60a5fa',
      border: '#60a5fa',
      glow: 'rgba(96, 165, 250, 0.35)',
      badgeBg: '#1e3a8a',
      badgeText: '#ffffff',
      bgGradient: 'from-[#f0f7ff] to-[#e1effe]',
    },
    iconClass: 'fa-solid fa-feather-pointed',
  },
  JO: {
    type: 'JO',
    title: 'JO · Joyful Observer',
    shortTitle: 'JO',
    englishTitle: 'Joyful Observer',
    subtitle: 'Lumos Alchemist',
    fantasyTitle: 'Keeper of Lumos & Morale',
    description: 'Maintains positive team energy, team harmony, and sparks cheerful collaboration.',
    artifactName: 'Radiant Chalice of Lumos',
    imageUrl: '/images/roles/jo.png',
    imageFit: 'contain',
    imageScale: 1.05,
    responsibilities: [
      'Energizes engagement & mood',
      'Shares positive observations',
    ],
    houseColor: {
      primary: '#065f46',
      secondary: '#10b981',
      border: '#34d399',
      glow: 'rgba(52, 211, 153, 0.35)',
      badgeBg: '#065f46',
      badgeText: '#ffffff',
      bgGradient: 'from-[#f0fdf4] to-[#dcfce7]',
    },
    iconClass: 'fa-solid fa-wand-magic-sparkles',
  },
};

export const SORTING_HAT_QUOTES = [
  '“The High Academic Council convenes across all eight Finance Faculties!”',
  '“Strategic foresight and bold leadership... The Chancellor’s Scepter awaits your command!”',
  '“A mind attuned to precision and sovereign truth! Ready your enchanted archival quill!”',
  '“A spirit brimming with warmth and merriment! You shall cast Lumos across the entire council!”',
  '“From Global Knowledge to Market Alchemy, every ledger finds its ordained balance!”',
  '“Where rules, order, and prudence align, wise governance guides the future!”',
  '“Eight faculties united in purpose! May honor and fellowship crown today’s discourse!”',
  '“The golden candles flicker, the ancient ledger opens... The Council hath decreed your fate!”',
  '“Let the ceremonial session begin! May wisdom, honor, and prosperity guide our resolutions!”',
];

export const MAGICAL_SPELLS = [
  { name: 'Accio Action Items', desc: 'Summons all pending tasks and deadlines straight to the scribe.' },
  { name: 'Lumos Collegium', desc: 'Brings brilliant clarity and good cheer to the discussion.' },
  { name: 'Silencio Sidebar', desc: 'Mutes off-topic chatter so the agenda stays tightly on course.' },
  { name: 'Tempus Fugit', desc: 'Watches the hour glass to ensure the meeting concludes on time.' },
];
