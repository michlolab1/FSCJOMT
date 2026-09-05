import React, { useState } from 'react';
import { Member } from '../types';
import { sounds } from '../utils/sound';
import { DEFAULT_MEMBERS } from '../utils/constants';

interface MemberListManagerProps {
  members: Member[];
  onAddMember: (name: string) => void;
  onRemoveMember: (id: string) => void;
  onToggleAbsent: (id: string) => void;
  onResetDefault: () => void;
  onClearAll: () => void;
  isFixedMO?: boolean;
  onToggleFixedMO?: (val: boolean) => void;
  fixedMOName?: string;
}

export const MemberListManager: React.FC<MemberListManagerProps> = ({
  members,
  onAddMember,
  onRemoveMember,
  onToggleAbsent,
  onResetDefault,
  onClearAll,
}) => {
  const [newName, setNewName] = useState('');
  const [searchFilter, setSearchFilter] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    onAddMember(newName.trim());
    setNewName('');
    sounds.playClick();
  };

  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  const activeCount = members.filter((m) => !m.isAbsent).length;

  return (
    <div
      id="scholar-roll-manager"
      className="card-gothic-parchment rounded-2xl p-4 sm:p-6 my-6 border-[#c5a059]/45"
    >
      {/* Filigree corner details */}
      <div className="filigree-corner-tl" />
      <div className="filigree-corner-tr" />
      <div className="filigree-corner-bl" />
      <div className="filigree-corner-br" />

      {/* Roster Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3.5 border-b border-[#c5a059]/25">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ffffff] to-[#faf4e6] border border-[#c5a059]/60 flex items-center justify-center text-[#b8860b] shadow-sm">
            <i className="fa-solid fa-users text-sm" />
          </div>
          <div>
            <h2 className="font-cinzel text-base sm:text-lg font-bold tracking-wide text-[#2e2418]">
              2026 FSC member
            </h2>
            <p className="text-xs text-[#705e4d]">
              Active: <span className="text-[#8a5a00] font-bold">{activeCount}</span> / {members.length} members
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetDefault}
            className="px-3 py-1.5 rounded-lg bg-[#ffffff] border border-[#d8cbaf] hover:border-[#b8860b] text-[#5c4a38] hover:text-[#8a5a00] text-xs font-cinzel font-medium transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
            title="Reset to default roster"
          >
            <i className="fa-solid fa-rotate-left text-xs" />
            <span>Reset ({DEFAULT_MEMBERS.length})</span>
          </button>
          <button
            type="button"
            onClick={onClearAll}
            className="px-3 py-1.5 rounded-lg bg-[#fff5f5] border border-[#fca5a5] hover:border-[#ef4444] text-[#991b1b] text-xs font-cinzel font-medium transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
            title="Clear roster"
          >
            <i className="fa-solid fa-trash-can text-xs" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Add Member Form & Search Filter */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3.5">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <i className="fa-solid fa-user-plus absolute left-3 top-1/2 -translate-y-1/2 text-[#b8860b] text-xs" />
            <input
              id="add-scholar-input"
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Add member name..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#ffffff] border border-[#d8cbaf] focus:border-[#b8860b] text-xs text-[#2e2418] placeholder-[#9c8e7e] font-medium outline-none transition-all shadow-sm"
            />
          </div>

          <button
            id="add-scholar-btn"
            type="submit"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#dfb76c] via-[#c5a059] to-[#996515] text-[#2a1a08] font-cinzel text-xs font-bold uppercase tracking-wider hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center gap-1 flex-shrink-0 shadow-sm"
          >
            <i className="fa-solid fa-plus text-xs" />
            <span>Add</span>
          </button>
        </form>

        {/* Search Filter */}
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-[#9c8e7e] text-xs" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search member..."
            className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#ffffff] border border-[#d8cbaf] focus:border-[#b8860b] text-xs text-[#2e2418] placeholder-[#9c8e7e] outline-none transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Visual Member Chips Grid (Clean member-only list) */}
      <div className="mt-4">
        <div className="flex flex-wrap gap-2 sm:gap-2.5">
          {filteredMembers.map((member) => {
            return (
              <div
                key={member.id}
                id={`scholar-chip-${member.id}`}
                className={`group relative rounded-xl px-3 py-1.5 border transition-all duration-200 flex items-center gap-2 select-none shadow-sm ${
                  member.isAbsent
                    ? 'bg-[#f4efe4] border-[#e2d7c5] opacity-50'
                    : 'bg-[#ffffff] border-[#e2d5be] hover:border-[#c5a059] hover:bg-[#fffdfa]'
                }`}
              >
                {/* Visual Avatar Dot with Golden/Neutral Styling */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-cinzel font-bold flex-shrink-0 shadow-sm border ${
                    member.isAbsent
                      ? 'bg-[#94a3b8] text-white border-transparent'
                      : 'bg-gradient-to-br from-[#dfb76c] to-[#996515] text-[#2a1a08] border-[#fef08a]/60'
                  }`}
                >
                  {member.name.charAt(0).toUpperCase()}
                </div>

                {/* Member Name (Click to toggle absent/present) */}
                <div className="flex items-center gap-1.5">
                  <span
                    onClick={() => onToggleAbsent(member.id)}
                    className={`text-xs font-cinzel font-bold cursor-pointer transition-colors ${
                      member.isAbsent
                        ? 'line-through text-[#9c8e7e]'
                        : 'text-[#2e2418] group-hover:text-[#8a5a00]'
                    }`}
                    title="Click to toggle present/absent"
                  >
                    {member.name}
                  </span>
                </div>

                {member.isAbsent && (
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-medium bg-[#e2d7c5] text-[#705e4d]">
                    Absent
                  </span>
                )}

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() => onRemoveMember(member.id)}
                  className="w-4 h-4 rounded-full flex items-center justify-center text-[#9c8e7e] hover:text-[#dc2626] hover:bg-[#fee2e2] transition-colors ml-0.5 cursor-pointer text-xs"
                  title={`Remove ${member.name}`}
                  aria-label={`Remove ${member.name}`}
                >
                  &times;
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
