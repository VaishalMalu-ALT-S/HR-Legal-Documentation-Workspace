import React from 'react';
import { SmartDocument, UserRole } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  SigningPenIcon,
  LetterheadSheetIcon,
  PipelineBadgeIcon,
  VerifiedShieldIcon,
  PlusAddIcon,
  ArrowRightIcon,
} from './icons/HumanIcons';

interface LandingPageProps {
  documents: SmartDocument[];
  currentRole: UserRole;
  onNavigate: (tab: string, payload?: { documentId?: string }) => void;
  onOpenCreate: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  documents,
  currentRole,
  onNavigate,
  onOpenCreate,
}) => {
  const draftsCount = documents.filter((d) => !d.status || d.status === 'draft').length;
  const pendingCount = documents.filter((d) => d.status === 'pending_approval' || d.status === 'approved').length;
  const completedCount = documents.filter((d) => d.status === 'completed').length;

  const recentDocs = [...documents]
    .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime())
    .slice(0, 6);

  const roleLabel =
    currentRole === 'siva_kumar'
      ? 'Siva Kumar (Managing Director)'
      : currentRole === 'uma_mageshwari'
      ? 'Uma Mageshwari (Director)'
      : 'HR Administrator';

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success">Verified &amp; Sealed</Badge>;
      case 'pending_approval':
      case 'approved':
        return <Badge variant="warning">Pending Signature</Badge>;
      default:
        return <Badge variant="default">Draft</Badge>;
    }
  };

  return (
    <div className="space-y-5 animate-fade-in pb-10 font-sans max-w-6xl mx-auto">
      {/* Studio Context Bar */}
      <div className="bg-white border border-slate-200/90 rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Active Session • {roleLabel}
          </div>
          <h2 className="text-lg font-semibold text-slate-900 tracking-tight mt-0.5">
            Document &amp; Signature Workbench
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {currentRole === 'hr' && (
            <Button onClick={onOpenCreate}>
              <PlusAddIcon size={14} />
              <span>New Document</span>
            </Button>
          )}
          <Button variant="secondary" onClick={() => onNavigate('signature')}>
            <SigningPenIcon size={14} />
            <span>Signing Studio</span>
          </Button>
        </div>
      </div>

      {/* Hairline Metric Strip */}
      <div className="bg-white border border-slate-200/90 rounded-lg grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Saved Drafts</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{draftsCount}</div>
          </div>
          <span className="text-[11px] text-slate-400">In progress</span>
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Awaiting Signature</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{pendingCount}</div>
          </div>
          <span className="text-[11px] text-amber-700 font-medium">OTP queue</span>
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Sealed &amp; Verified</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{completedCount}</div>
          </div>
          <span className="text-[11px] text-emerald-700 font-medium">SHA-256</span>
        </div>
      </div>

      {/* Two-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: Studio Workflows */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Studio Modules</CardTitle>
          </CardHeader>
          <CardContent className="p-2 space-y-1">
            {currentRole === 'hr' && (
              <button
                type="button"
                onClick={onOpenCreate}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-slate-50 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]/20"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LetterheadSheetIcon size={16} className="text-slate-600 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-900">Letterhead Editor</div>
                    <div className="text-[11px] text-slate-500 truncate">Compose from corporate templates</div>
                  </div>
                </div>
                <ArrowRightIcon size={13} className="text-slate-400 shrink-0" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('signature')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-slate-50 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]/20"
            >
              <div className="flex items-center gap-3 min-w-0">
                <SigningPenIcon size={16} className="text-slate-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-900">Signing Studio</div>
                  <div className="text-[11px] text-slate-500 truncate">Upload, review &amp; stamp PDFs</div>
                </div>
              </div>
              <ArrowRightIcon size={13} className="text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('approval')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-slate-50 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]/20"
            >
              <div className="flex items-center gap-3 min-w-0">
                <PipelineBadgeIcon size={16} className="text-slate-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-900">Signature Pipeline</div>
                  <div className="text-[11px] text-slate-500 truncate">Executive OTP authorization queue</div>
                </div>
              </div>
              <ArrowRightIcon size={13} className="text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('ledger')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md hover:bg-slate-50 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]/20"
            >
              <div className="flex items-center gap-3 min-w-0">
                <VerifiedShieldIcon size={16} className="text-slate-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-medium text-slate-900">Verification Ledger</div>
                  <div className="text-[11px] text-slate-500 truncate">SHA-256 tamper-detection logs</div>
                </div>
              </div>
              <ArrowRightIcon size={13} className="text-slate-400 shrink-0" />
            </button>
          </CardContent>
        </Card>

        {/* Right: Recent Documents Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Documents</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate(currentRole === 'hr' ? 'drafts' : 'approval')}
            >
              View all
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {recentDocs.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-500">
                No documents found. Create a new document or import a file to begin.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-900 truncate">{doc.title}</div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        <span className="font-mono text-slate-600">{doc.documentNumber}</span>
                        <span>•</span>
                        <span>{new Date(doc.updatedAt || doc.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0">
                      {getStatusBadge(doc.status)}
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onNavigate('signature', { documentId: doc.id })}
                      >
                        Open
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
