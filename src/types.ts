export type RoleType = 'MO' | 'MT' | 'JO';

export type FacultyId =
  | 'ibg'
  | 'cbg'
  | 'gfm'
  | 'suc'
  | 'rc'
  | 'lrr'
  | 'fc'
  | 'payment_tax';

// For backward compatibility
export type HouseId = FacultyId;

export interface Member {
  id: string;
  name: string;
  isAbsent?: boolean;
  isExempt?: boolean; // Protected from drawing (e.g. Ellen)
  avatarColor?: string;
  avatarUrl?: string; // Optional custom avatar image path or URL
  faculty?: FacultyId;
}

export interface RoleConfig {
  type: RoleType;
  title: string;
  shortTitle: string;
  englishTitle: string;
  subtitle: string;
  fantasyTitle: string;
  description: string;
  artifactName: string;
  responsibilities: string[];
  imageUrl?: string; // Optional custom image path or URL (e.g. '/images/roles/mo.png')
  imageFit?: 'contain' | 'cover'; // 'contain' 保留完整比例 / 'cover' 填滿卡片圖框 (預設 'contain')
  imageScale?: number; // 縮放比例 (例如 1.0, 1.2, 1.5)
  houseColor: {
    primary: string;
    secondary: string;
    border: string;
    glow: string;
    badgeBg: string;
    badgeText: string;
    bgGradient: string;
  };
  iconClass: string;
}

export interface AssignmentResult {
  mo: string;
  mt: string;
  jo: string;
  timestamp: number;
  formattedDate: string;
  totalCandidates: number;
  note?: string;
  themeAtDraw?: string;
}

export type FacultyTheme = 'grand_collegium' | FacultyId;
export type HouseTheme = FacultyTheme | 'great_hall';
