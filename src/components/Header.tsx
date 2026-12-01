import React, { useState, useEffect, useRef } from 'react';
import {
  SearchGlassIcon,
  PlusAddIcon,
  SignOutDoorIcon,
  PadlockIcon,
  PipelineBadgeIcon,
  VerifiedShieldIcon,
} from './icons/HumanIcons';

import { RoleSwitcher } from './RoleSwitcher';
import { Button } from './ui/button';
import { UserRole } from '../types';

interface HeaderProps {
  onOpenCreate?: () => void;
  activeTab?: string;
  onNavigate?: (tab: string, payload?: { documentId?: string; documentNumber?: string; templateId?: string; search?: string }) => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onExpireSession?: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenCreate,
  activeTab = 'signature',
  onNavigate,
  currentRole,
  onRoleChange,
  onExpireSession,
  onLogout
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [showAppSwitcher, setShowAppSwitcher] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      if (currentRole === 'hr') {
        onNavigate?.('drafts', { search: searchValue });
      } else {
        onNavigate?.('approval', { search: searchValue });
      }
    }
  };

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'siva_kumar':
        return { label: 'Managing Director', initials: 'SK', email: 'siva@alt-s.com', name: 'Siva Kumar' };
      case 'uma_mageshwari':
        return { label: 'Director', initials: 'UM', email: 'uma@alt-s.com', name: 'Uma Mageshwari' };
      default:
        return { label: 'HR Administrator', initials: 'HR', email: 'hr@alt-s.com', name: 'HR Admin' };
    }
  };

  const roleInfo = getRoleBadge(currentRole);

  return (
    <header className="h-14 bg-white border-b border-slate-200 px-3 sm:px-5 flex items-center justify-between gap-2 shrink-0 select-none z-40 relative font-sans">
      {/* Left Section: Page Heading & Subtitle */}
      <div className="flex flex-col justify-center min-w-0">
        <h1 className="text-sm sm:text-base font-semibold text-slate-900 tracking-tight truncate">
          {activeTab === 'overview' && 'Workspace Overview'}
          {activeTab === 'signature' && 'Document Signing Studio'}
          {activeTab === 'builder' && 'Corporate Letterhead Editor'}
          {activeTab === 'drafts' && 'Saved Drafts'}
          {activeTab === 'approval' && (currentRole === 'hr' ? 'Signature Pipeline' : 'Signature Requests')}
          {activeTab === 'ledger' && 'Verification & Audit Ledger'}
        </h1>
        <p className="hidden sm:block text-[11px] text-slate-500 truncate">
          {activeTab === 'overview' && 'Drafts, executive signature pipeline, and cryptographic verification'}
          {activeTab === 'signature' && 'Review, authorize, and stamp corporate documents'}
          {activeTab === 'builder' && 'Compose multi-page corporate letterhead documents'}
          {activeTab === 'drafts' && 'Work-in-progress corporate letters and agreements'}
          {activeTab === 'approval' && 'Single-use OTP authorization and signing queue'}
          {activeTab === 'ledger' && 'SHA-256 integrity checks and chronological audit trail'}
        </p>
      </div>

      {/* Center: Global Command Search */}
      <div className="hidden md:flex items-center relative w-72 lg:w-88">
        <SearchGlassIcon size={14} className="absolute left-3 text-slate-400 pointer-events-none" />
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search documents, signers, or IDs..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          aria-label="Search documents, signers, or IDs"
          className="w-full h-8 pl-8 pr-12 text-xs bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-md text-slate-900 placeholder:text-slate-400 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2942]/20"
        />
        <kbd className="absolute right-2 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-500 bg-white border border-slate-200 pointer-events-none">
          ⌘K
        </kbd>
      </div>

      {/* Right Section: Primary Actions & Role Context */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {currentRole === 'hr' && (
          <Button
            onClick={onOpenCreate}
            className="px-2.5 sm:px-3.5"
            title="Create or import a new document"
          >
            <PlusAddIcon size={14} />
            <span className="hidden sm:inline">New Document</span>
          </Button>
        )}

        <Button
          onClick={() => onNavigate?.('ledger')}
          variant={activeTab === 'ledger' ? 'default' : 'secondary'}
          className="hidden md:inline-flex"
          title="Open Verification & Audit Ledger"
        >
          <VerifiedShieldIcon size={14} className={activeTab === 'ledger' ? 'text-emerald-300' : 'text-slate-600'} />
          <span className="hidden lg:inline">Verification Ledger</span>
        </Button>

        {/* Role Switcher Pill Dropdown */}
        <div className="relative">
          <RoleSwitcher currentRole={currentRole} onRoleChange={onRoleChange} />
        </div>

        {/* Executive Profile Avatar (Matching circular pill in reference) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-9 h-9 rounded-full bg-slate-900 border border-slate-300 flex items-center justify-center text-white text-xs font-bold shadow-sm hover:ring-2 hover:ring-slate-400 transition-all cursor-pointer"
            title={`${roleInfo.name} (${roleInfo.label})`}
          >
            {roleInfo.initials}
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 top-11 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 duration-100 font-sans">
              <div className="flex items-center gap-3 p-2 border-b border-slate-100 mb-2">
                <div className="w-9 h-9 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
                  {roleInfo.initials}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs text-slate-900 truncate">{roleInfo.name}</div>
                  <div className="text-[11px] text-slate-500 font-mono truncate">{roleInfo.email}</div>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="px-2 py-1.5 bg-slate-50 rounded-lg text-[11px] text-slate-600 flex items-center justify-between">
                  <span>Session Security</span>
                  <span className="font-semibold text-emerald-700 flex items-center gap-1">
                    <PipelineBadgeIcon size={13} /> Active
                  </span>
                </div>

                {onExpireSession && (
                  <button
                    type="button"
                    onClick={() => { setShowProfileMenu(false); onExpireSession(); }}
                    className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-50 text-slate-700 flex items-center justify-between transition-colors"
                  >
                    <span>Test Expire Session</span>
                    <PadlockIcon size={13} className="text-slate-400" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => { setShowProfileMenu(false); onLogout?.(); }}
                  className="w-full text-left px-2 py-1.5 rounded-lg hover:bg-rose-50 text-rose-700 font-semibold flex items-center justify-between transition-colors"
                >
                  <span>Sign Out</span>
                  <SignOutDoorIcon size={13} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
