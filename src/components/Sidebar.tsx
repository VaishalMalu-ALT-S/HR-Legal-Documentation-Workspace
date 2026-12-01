import React from 'react';
import {
  SigningPenIcon,
  LetterheadSheetIcon,
  LetterheadSheetMonoIcon,
  PipelineBadgeIcon,
  PipelineBadgeColorIcon,
  DraftsFolioIcon,
  DraftsFolioMonoIcon,
  PlusAddIcon,
  VerifiedShieldIcon,
} from './icons/HumanIcons';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  activeDocTemplate?: string;
  onSelectDocTemplate?: (templateKey: string) => void;
  currentRole: string;
  draftsCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  setCurrentTab,
  currentRole,
  draftsCount = 0,
}) => {
  const navBtnClass = (active: boolean) =>
    `w-10 h-10 rounded-lg flex items-center justify-center transition-colors relative group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
      active
        ? 'bg-white text-[#0F233A]'
        : 'text-slate-300 hover:text-white hover:bg-white/10'
    }`;

  return (
    <>
      {/* Desktop & Tablet Left Rail */}
      <aside
        aria-label="Primary Workspace Navigation"
        className="hidden md:flex w-16 bg-[#0F233A] border-r border-slate-900/60 flex-col items-center justify-between py-4 shrink-0 select-none z-30 font-sans"
      >
      {/* Top: Brand Emblem + Primary Studio Modules */}
      <div className="flex flex-col items-center w-full gap-4">
        <button
          type="button"
          onClick={() => setCurrentTab('overview')}
          aria-current={currentTab === 'overview' ? 'page' : undefined}
          className={`w-10 h-10 rounded-lg border flex items-center justify-center p-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
            currentTab === 'overview'
              ? 'bg-white/20 border-white/40'
              : 'bg-white/5 border-white/10 hover:bg-white/15'
          }`}
          title="Workspace Overview"
          aria-label="Workspace Overview"
        >
          <img src="/altslogo.png" alt="ALT-S" className="w-full h-full object-contain brightness-0 invert" />
        </button>

        <div className="w-6 h-px bg-white/10" />

        <nav className="flex flex-col items-center gap-2 w-full px-3">
          {/* Document Signing Studio */}
          <button
            type="button"
            onClick={() => setCurrentTab('signature')}
            aria-current={currentTab === 'signature' ? 'page' : undefined}
            className={navBtnClass(currentTab === 'signature')}
            title="Document Signing Studio"
            aria-label="Document Signing Studio"
          >
            <SigningPenIcon size={18} />
            <span className="absolute left-14 bg-slate-900 text-white text-[11px] font-medium px-2 py-1 rounded border border-slate-700 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
              Signing Studio
            </span>
          </button>

          {/* Letterhead Editor (HR only) */}
          {currentRole === 'hr' && (
            <button
              type="button"
              onClick={() => setCurrentTab('builder')}
              aria-current={currentTab === 'builder' ? 'page' : undefined}
              className={navBtnClass(currentTab === 'builder')}
              title="Corporate Letterhead Editor"
              aria-label="Corporate Letterhead Editor"
            >
              {currentTab === 'builder' ? <LetterheadSheetIcon size={18} /> : <LetterheadSheetMonoIcon size={18} />}
              <span className="absolute left-14 bg-slate-900 text-white text-[11px] font-medium px-2 py-1 rounded border border-slate-700 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                Letterhead Editor
              </span>
            </button>
          )}

          {/* Saved Drafts (HR only) */}
          {currentRole === 'hr' && (
            <button
              type="button"
              onClick={() => setCurrentTab('drafts')}
              aria-current={currentTab === 'drafts' ? 'page' : undefined}
              className={navBtnClass(currentTab === 'drafts')}
              title={`Saved Drafts (${draftsCount})`}
              aria-label={`Saved Drafts (${draftsCount})`}
            >
              {currentTab === 'drafts' ? <DraftsFolioIcon size={18} /> : <DraftsFolioMonoIcon size={18} />}
              {draftsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded bg-amber-400 text-[#0F233A] text-[10px] font-bold tabular-nums flex items-center justify-center border border-[#0F233A]">
                  {draftsCount}
                </span>
              )}
              <span className="absolute left-14 bg-slate-900 text-white text-[11px] font-medium px-2 py-1 rounded border border-slate-700 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                Saved Drafts ({draftsCount})
              </span>
            </button>
          )}

          {/* Signature Pipeline */}
          <button
            type="button"
            onClick={() => setCurrentTab('approval')}
            aria-current={currentTab === 'approval' ? 'page' : undefined}
            className={navBtnClass(currentTab === 'approval')}
            title={currentRole === 'hr' ? 'Signature Pipeline' : 'My Approvals'}
            aria-label={currentRole === 'hr' ? 'Signature Pipeline' : 'My Approvals'}
          >
            {currentTab === 'approval' ? <PipelineBadgeColorIcon size={18} /> : <PipelineBadgeIcon size={18} />}
            <span className="absolute left-14 bg-slate-900 text-white text-[11px] font-medium px-2 py-1 rounded border border-slate-700 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
              {currentRole === 'hr' ? 'Signature Pipeline' : 'My Approvals'}
            </span>
          </button>
        </nav>
      </div>

      {/* Bottom: Utility & Ledger */}
      <div className="flex flex-col items-center gap-2.5 w-full px-3 pt-3 border-t border-white/10">
        {currentRole === 'hr' && (
          <button
            type="button"
            onClick={() => setCurrentTab('builder')}
            className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            title="Create New Document"
            aria-label="Create New Document"
          >
            <PlusAddIcon size={16} />
          </button>
        )}

        <button
          type="button"
          onClick={() => setCurrentTab('ledger')}
          aria-current={currentTab === 'ledger' ? 'page' : undefined}
          className={`w-10 h-10 rounded-lg border flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
            currentTab === 'ledger'
              ? 'bg-emerald-600 text-white border-emerald-400'
              : 'bg-white/5 border-white/10 text-emerald-300 hover:bg-white/15'
          }`}
          title="Verification & Audit Ledger"
          aria-label="Verification & Audit Ledger"
        >
          <VerifiedShieldIcon size={17} />
        </button>
      </div>
    </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 h-14 bg-[#0F233A] border-t border-slate-800 flex items-center justify-around px-1 z-50 select-none"
      >
        <button
          type="button"
          onClick={() => setCurrentTab('overview')}
          aria-current={currentTab === 'overview' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-medium ${
            currentTab === 'overview' ? 'text-white bg-white/15' : 'text-slate-300'
          }`}
        >
          <img src="/altslogo.png" alt="Home" className="w-4 h-4 object-contain brightness-0 invert" />
          <span>Home</span>
        </button>

        <button
          type="button"
          onClick={() => setCurrentTab('signature')}
          aria-current={currentTab === 'signature' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-medium ${
            currentTab === 'signature' ? 'text-white bg-white/15' : 'text-slate-300'
          }`}
        >
          <SigningPenIcon size={16} />
          <span>Sign</span>
        </button>

        {currentRole === 'hr' && (
          <button
            type="button"
            onClick={() => setCurrentTab('builder')}
            aria-current={currentTab === 'builder' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-medium ${
              currentTab === 'builder' ? 'text-white bg-white/15' : 'text-slate-300'
            }`}
          >
            <LetterheadSheetMonoIcon size={16} />
            <span>Editor</span>
          </button>
        )}

        {currentRole === 'hr' && (
          <button
            type="button"
            onClick={() => setCurrentTab('drafts')}
            aria-current={currentTab === 'drafts' ? 'page' : undefined}
            className={`relative flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-medium ${
              currentTab === 'drafts' ? 'text-white bg-white/15' : 'text-slate-300'
            }`}
          >
            <DraftsFolioMonoIcon size={16} />
            <span>Drafts</span>
            {draftsCount > 0 && (
              <span className="absolute top-0.5 right-1 min-w-[14px] h-3.5 px-1 rounded bg-amber-400 text-[#0F233A] text-[9px] font-bold tabular-nums flex items-center justify-center">
                {draftsCount}
              </span>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={() => setCurrentTab('approval')}
          aria-current={currentTab === 'approval' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-medium ${
            currentTab === 'approval' ? 'text-white bg-white/15' : 'text-slate-300'
          }`}
        >
          <PipelineBadgeIcon size={16} />
          <span>Pipeline</span>
        </button>

        <button
          type="button"
          onClick={() => setCurrentTab('ledger')}
          aria-current={currentTab === 'ledger' ? 'page' : undefined}
          className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-medium ${
            currentTab === 'ledger' ? 'text-emerald-300 bg-white/15' : 'text-slate-300'
          }`}
        >
          <VerifiedShieldIcon size={16} />
          <span>Ledger</span>
        </button>
      </nav>
    </>
  );
};
