import { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './components/Header';
import { FloatingCandles } from './components/FloatingCandles';
import { HouseBanners } from './components/HouseBanners';
import { SortingHatButton } from './components/SortingHatButton';
import { RoleCard } from './components/RoleCard';
import { MagicalArtifacts } from './components/MagicalArtifacts';
import { MemberListManager } from './components/MemberListManager';
import { SummaryBar } from './components/SummaryBar';
import { DrawHistoryModal } from './components/DrawHistoryModal';
import {
  DEFAULT_MEMBERS,
  FIXED_DEFAULT_MO,
  ROLE_CONFIGS,
  SORTING_HAT_QUOTES,
  SORTING_HAT_IMAGE_URL,
  NEVER_DRAWN_NAMES,
  FINANCE_FACULTIES,
  getMeetingDateFormat,
} from './utils/constants';
import { Member, FacultyTheme, AssignmentResult } from './types';
import { sounds } from './utils/sound';
import { triggerMagicalConfetti, triggerSingleCardSparkle } from './utils/confetti';

const STORAGE_MEMBERS_KEY = 'fsc_picker_members_finance_v5';
const STORAGE_HISTORY_KEY = 'fsc_picker_history_finance_v4';
const STORAGE_THEME_KEY = 'fsc_picker_theme_finance_v4';
const STORAGE_MUTE_KEY = 'fsc_picker_muted_finance_v4';

export default function App() {
  // State: Members Pool
  const [members, setMembers] = useState<Member[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MEMBERS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      // Migrate from previous storage version and ensure Lily is included
      const oldSaved = localStorage.getItem('fsc_picker_members_finance_v4');
      if (oldSaved) {
        const parsedOld = JSON.parse(oldSaved);
        if (Array.isArray(parsedOld) && parsedOld.length > 0) {
          const hasLily = parsedOld.some((m: Member) => m.name.toLowerCase() === 'lily');
          if (!hasLily) {
            return [...parsedOld, { id: '16', name: 'Lily' }];
          }
          return parsedOld;
        }
      }
    } catch {
      // fallback
    }
    return DEFAULT_MEMBERS;
  });

  // State: Theme
  const [theme, setTheme] = useState<FacultyTheme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return (saved as FacultyTheme) || 'grand_collegium';
    } catch {
      return 'grand_collegium';
    }
  });

  // State: Audio Mute
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_MUTE_KEY);
      return saved !== null ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  // State: Role Assignments (MO is fixed to Ted by default in background logic)
  const [mo, setMo] = useState<string>(FIXED_DEFAULT_MO);
  const [mt, setMt] = useState<string>('');
  const [jo, setJo] = useState<string>('');
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);

  // State: Rolling Animation
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [rollingSingleRole, setRollingSingleRole] = useState<'MT' | 'JO' | null>(null);
  const [rollingMtName, setRollingMtName] = useState<string>('');
  const [rollingJoName, setRollingJoName] = useState<string>('');
  const [currentQuote, setCurrentQuote] = useState<string>(SORTING_HAT_QUOTES[0]);

  // State: Draw History & Modal
  const [history, setHistory] = useState<AssignmentResult[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [];
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Animation Refs
  const rollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const singleRollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Sync mute state to sounds manager
  useEffect(() => {
    sounds.setMuted(isMuted);
    localStorage.setItem(STORAGE_MUTE_KEY, JSON.stringify(isMuted));
  }, [isMuted]);

  // Persist members
  useEffect(() => {
    localStorage.setItem(STORAGE_MEMBERS_KEY, JSON.stringify(members));
  }, [members]);

  // Persist theme
  useEffect(() => {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  // Persist history
  useEffect(() => {
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (rollIntervalRef.current) clearInterval(rollIntervalRef.current);
      if (singleRollIntervalRef.current) clearInterval(singleRollIntervalRef.current);
    };
  }, []);

  // Filter available active candidates for drawing (background excludes isAbsent, isExempt, and Ellen)
  const getActiveCandidates = useCallback(() => {
    return members.filter((m) => {
      if (m.isAbsent) return false;
      if (!m.name || m.name.trim() === '') return false;
      if (m.isExempt) return false;
      if (NEVER_DRAWN_NAMES.some((n) => n.toLowerCase() === m.name.trim().toLowerCase())) return false;
      return true;
    });
  }, [members]);

  // Handle Full Role Sorting Draw
  const handleStartSorting = () => {
    const candidates = getActiveCandidates();

    // Candidates for MT and JO (excluding Ted who is MO)
    const poolForRoles = candidates.filter((c) => c.name.toLowerCase() !== FIXED_DEFAULT_MO.toLowerCase());

    if (poolForRoles.length < 2) {
      alert(`⚠️ Not enough available members! Please make sure at least 2 active members are available.`);
      return;
    }

    // Begin magical roll animation
    setIsRolling(true);
    sounds.playMagicSpell();

    // Pick random Sorting quote
    const randomQuote = SORTING_HAT_QUOTES[Math.floor(Math.random() * SORTING_HAT_QUOTES.length)];
    setCurrentQuote(randomQuote);

    let iterations = 0;
    const maxIterations = 24; // ~2.0 seconds spin
    const intervalSpeed = 85;

    if (rollIntervalRef.current) clearInterval(rollIntervalRef.current);

    rollIntervalRef.current = setInterval(() => {
      iterations++;

      // Pick random temporary names for rolling effect
      const rand1 = poolForRoles[Math.floor(Math.random() * poolForRoles.length)].name;
      let rand2 = poolForRoles[Math.floor(Math.random() * poolForRoles.length)].name;
      while (rand2 === rand1 && poolForRoles.length > 1) {
        rand2 = poolForRoles[Math.floor(Math.random() * poolForRoles.length)].name;
      }

      setRollingMtName(rand1);
      setRollingJoName(rand2);

      if (iterations % 2 === 0) {
        sounds.playTick(1 + (iterations / maxIterations) * 0.5);
      }

      // Finish Roll
      if (iterations >= maxIterations) {
        if (rollIntervalRef.current) clearInterval(rollIntervalRef.current);

        const shuffled = [...poolForRoles].sort(() => Math.random() - 0.5);
        const finalMo = FIXED_DEFAULT_MO;
        const finalMt = shuffled[0].name;
        const finalJo = shuffled[1].name;

        setMo(finalMo);
        setMt(finalMt);
        setJo(finalJo);
        setIsRolling(false);
        setHasDrawn(true);

        // Play victory fanfare and trigger celebration confetti
        sounds.playFanfare();
        triggerMagicalConfetti();

        // Record history with YYYY/MM/DD FSC Meeting format
        const formattedDate = getMeetingDateFormat();

        const newRecord: AssignmentResult = {
          mo: finalMo,
          mt: finalMt,
          jo: finalJo,
          timestamp: Date.now(),
          formattedDate,
          totalCandidates: candidates.length,
          themeAtDraw: theme,
        };
        setHistory((prev) => [newRecord, ...prev.slice(0, 49)]);
      }
    }, intervalSpeed);
  };

  // Re-roll single role (MT or JO) with running rolling animation
  const handleReRollSingle = (roleType: 'MT' | 'JO') => {
    if (isRolling || rollingSingleRole) return;

    const candidates = getActiveCandidates();
    const otherAssigned = roleType === 'MT' ? jo : mt;
    const currentAssigned = [FIXED_DEFAULT_MO, otherAssigned].filter(Boolean);

    const pool = candidates.filter((c) => !currentAssigned.includes(c.name));

    if (pool.length === 0) {
      alert('⚠️ No other available members to assign for this role!');
      return;
    }

    setRollingSingleRole(roleType);
    sounds.playMagicSpell();

    let iterations = 0;
    const maxIterations = 14; // ~1.2s rolling feeling
    const intervalSpeed = 80;

    if (singleRollIntervalRef.current) clearInterval(singleRollIntervalRef.current);

    singleRollIntervalRef.current = setInterval(() => {
      iterations++;

      const randCandidate = pool[Math.floor(Math.random() * pool.length)].name;
      if (roleType === 'MT') {
        setRollingMtName(randCandidate);
      } else {
        setRollingJoName(randCandidate);
      }

      sounds.playTick(1 + (iterations / maxIterations) * 0.4);

      if (iterations >= maxIterations) {
        if (singleRollIntervalRef.current) clearInterval(singleRollIntervalRef.current);

        const chosen = pool[Math.floor(Math.random() * pool.length)].name;
        if (roleType === 'MT') {
          setMt(chosen);
        } else {
          setJo(chosen);
        }

        setRollingSingleRole(null);
        sounds.playClick();
        triggerSingleCardSparkle(`role-card-${roleType.toLowerCase()}`);

        const formattedDate = `${getMeetingDateFormat()} (Re-roll ${roleType})`;

        const newRecord: AssignmentResult = {
          mo: FIXED_DEFAULT_MO,
          mt: roleType === 'MT' ? chosen : mt,
          jo: roleType === 'JO' ? chosen : jo,
          timestamp: Date.now(),
          formattedDate,
          totalCandidates: candidates.length,
          themeAtDraw: theme,
        };
        setHistory((prev) => [newRecord, ...prev.slice(0, 49)]);
      }
    }, intervalSpeed);
  };

  // Member management handlers
  const handleAddMember = (name: string) => {
    const newMember: Member = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
      name: name.trim(),
      isExempt: NEVER_DRAWN_NAMES.some((n) => n.toLowerCase() === name.trim().toLowerCase()),
    };
    setMembers((prev) => [...prev, newMember]);
  };

  const handleRemoveMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleToggleAbsent = (id: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isAbsent: !m.isAbsent } : m))
    );
  };

  const handleResetDefault = () => {
    setMembers(DEFAULT_MEMBERS);
    sounds.playClick();
  };

  const handleClearAll = () => {
    setMembers([]);
    sounds.playClick();
  };

  const handleApplyHistory = (item: AssignmentResult) => {
    setMo(item.mo);
    setMt(item.mt);
    setJo(item.jo);
    setHasDrawn(true);
  };

  // Dynamic Faculty Theme Background Glow Colors
  const getThemeGlowStyle = () => {
    if (theme === 'grand_collegium' || theme === 'great_hall') {
      return {
        topGlow: 'bg-[#d4af37]/15',
        leftGlow: 'bg-[#991b1b]/10',
        rightGlow: 'bg-[#1e3a8a]/10',
      };
    }
    const faculty = FINANCE_FACULTIES[theme as keyof typeof FINANCE_FACULTIES];
    if (!faculty) {
      return {
        topGlow: 'bg-[#d4af37]/15',
        leftGlow: 'bg-[#991b1b]/10',
        rightGlow: 'bg-[#1e3a8a]/10',
      };
    }
    return {
      topGlow: 'bg-[#dfb76c]/15',
      leftGlow: `bg-[${faculty.colors.primary}]/10`,
      rightGlow: `bg-[${faculty.colors.accent}]/10`,
    };
  };

  const glows = getThemeGlowStyle();

  const isMtRolling = isRolling || rollingSingleRole === 'MT';
  const isJoRolling = isRolling || rollingSingleRole === 'JO';

  return (
    <div className="min-h-screen bg-[#fcf9f2] text-[#2c2217] flex flex-col font-sans selection:bg-[#c5a059]/30 selection:text-[#523300] relative overflow-x-hidden">
      {/* Background Subtle Heraldic Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none" />

      {/* Floating Candles Ceiling Effect */}
      <FloatingCandles candlesCount={10} />

      {/* Decorative sunlit atmospheric glows */}
      <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] ${glows.leftGlow} rounded-full blur-3xl pointer-events-none transition-all duration-1000`} />
      <div className={`absolute top-1/3 right-1/4 w-[500px] h-[500px] ${glows.rightGlow} rounded-full blur-3xl pointer-events-none transition-all duration-1000`} />

      {/* Top Royal Academy Header */}
      <Header
        isMuted={isMuted}
        onToggleMute={() => setIsMuted((prev) => !prev)}
      />

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 z-20">
        {/* Finance Teams Faculty Banners Showcase (8 Faculties) */}
        <HouseBanners currentTheme={theme} onSelectTheme={setTheme} />

        {/* Sorting Hat Central Trigger */}
        <SortingHatButton
          isRolling={isRolling}
          onSort={handleStartSorting}
          currentQuote={currentQuote}
          hasDrawn={hasDrawn}
          hatImageUrl={SORTING_HAT_IMAGE_URL}
          disabled={getActiveCandidates().filter((c) => c.name.toLowerCase() !== FIXED_DEFAULT_MO.toLowerCase()).length < 2 || rollingSingleRole !== null}
        />

        {/* 3 Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 my-5">
          {/* Card 1: MO */}
          <RoleCard
            config={ROLE_CONFIGS.MO}
            currentAssignee={mo}
            isRolling={false}
            rollingName={mo}
            canReRoll={false}
            isLockedIn={hasDrawn}
          />

          {/* Card 2: MT */}
          <RoleCard
            config={ROLE_CONFIGS.MT}
            currentAssignee={mt}
            isRolling={isMtRolling}
            rollingName={rollingMtName}
            onReRollSingle={() => handleReRollSingle('MT')}
            canReRoll={hasDrawn && !isRolling && !rollingSingleRole}
            isLockedIn={hasDrawn && !isMtRolling}
          />

          {/* Card 3: JO */}
          <RoleCard
            config={ROLE_CONFIGS.JO}
            currentAssignee={jo}
            isRolling={isJoRolling}
            rollingName={rollingJoName}
            onReRollSingle={() => handleReRollSingle('JO')}
            canReRoll={hasDrawn && !isRolling && !rollingSingleRole}
            isLockedIn={hasDrawn && !isJoRolling}
          />
        </div>

        {/* Summary & Copy Bar (Prominently displaying YYYY/MM/DD FSC Meeting) */}
        <SummaryBar
          mo={mo}
          mt={mt}
          jo={jo}
          hasDrawn={hasDrawn}
          onToggleHistory={() => setIsHistoryOpen(true)}
          historyCount={history.length}
        />

        {/* Magical Artifacts */}
        <MagicalArtifacts />

        {/* 2026 FSC Member List Manager */}
        <MemberListManager
          members={members}
          onAddMember={handleAddMember}
          onRemoveMember={handleRemoveMember}
          onToggleAbsent={handleToggleAbsent}
          onResetDefault={handleResetDefault}
          onClearAll={handleClearAll}
          isFixedMO={true}
          onToggleFixedMO={() => {}}
          fixedMOName={FIXED_DEFAULT_MO}
        />
      </main>

      {/* Draw History Modal */}
      <DrawHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onClearHistory={() => setHistory([])}
        onApplyHistory={handleApplyHistory}
      />

      {/* Footer */}
      <footer className="border-t border-[#c5a059]/35 bg-[#fffdfa] py-4 text-center text-xs text-[#705e4d] z-20 shadow-[0_-2px_10px_rgba(197,160,89,0.08)]">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 justify-center text-[#8a5a00]">
            <i className="fa-solid fa-building-columns" />
            <span className="font-cinzel font-semibold">FSC Role Picker · FINANCE YEAR END PARTY</span>
          </p>
          <p className="text-[11px] text-[#8a7a6a]">
            IBG · CBG · GFM · SUC · R&amp;C · LRR · FC · Payment &amp; Tax
          </p>
        </div>
      </footer>
    </div>
  );
}
