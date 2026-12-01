import React, { useState, useEffect } from 'react';
import {
  DraftComposeIcon,
  SearchGlassIcon,
  ArrowRightIcon,
  TrashDiscardIcon,
  PlusAddIcon,
  CorporateBuildingIcon,
  HumanUserIcon,
  ClockTimeIcon,
  DraftsFolioIcon,
  ImportTrayIcon,
  PipelineBadgeIcon,
} from './icons/HumanIcons';
import { SmartDocument } from '../types';
import { DatabaseService } from '../services/dbService';
import { COMPANIES } from '../data/companies';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Dialog } from './ui/dialog';

interface DraftsManagerProps {
  documents: SmartDocument[];
  onContinueEditing: (doc: SmartDocument) => void;
  onOpenCreate: () => void;
  initialSearch?: string;
}

export const DraftsManager: React.FC<DraftsManagerProps> = ({
  documents,
  onContinueEditing,
  onOpenCreate,
  initialSearch = '',
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState('all');
  const [deleteConfirmDoc, setDeleteConfirmDoc] = useState<SmartDocument | null>(null);

  useEffect(() => {
    if (initialSearch) {
      setSearchTerm(initialSearch);
    }
  }, [initialSearch]);

  // Filter only draft documents and sort by latest updated first
  const allDrafts = documents
    .filter(d => !d.status || d.status === 'draft')
    .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());

  const filteredDrafts = allDrafts.filter(doc => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.documentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (doc.personName && doc.personName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCompany =
      selectedCompanyFilter === 'all' || doc.companyId === selectedCompanyFilter;

    return matchesSearch && matchesCompany;
  });

  const handleDeleteDraft = (doc: SmartDocument) => {
    try {
      DatabaseService.deleteDocument(doc.id);
      setDeleteConfirmDoc(null);
    } catch (e: any) {
      alert('Error deleting draft: ' + e.message);
    }
  };

  const formatRelativeTime = (isoString?: string) => {
    if (!isoString) return 'Recently';
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays === 1) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const getCompanyInfo = (companyId: string) => {
    return COMPANIES.find(c => c.id === companyId) || { name: 'ALT-S Technology', id: 'alt_s' };
  };

  return (
    <div className="space-y-5 animate-fade-in pb-16 font-sans p-6">
      {/* Hairline Metric Strip */}
      <div className="bg-white border border-slate-200/90 rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Contracts in Progress</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{allDrafts.length}</div>
          </div>
          <DraftComposeIcon size={16} className="text-slate-400" />
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">ALT-S Technology</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">
              {allDrafts.filter(d => d.companyId === 'alt_s').length}
            </div>
          </div>
          <CorporateBuildingIcon size={16} className="text-slate-400" />
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Imported Documents</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">
              {allDrafts.filter(d => d.variableValues?.isUploaded === 'true' || d.variableValues?.uploadedImages).length}
            </div>
          </div>
          <ImportTrayIcon size={16} className="text-slate-400" />
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Draft Privacy</div>
            <div className="text-sm font-semibold text-emerald-700 mt-1">Private to HR</div>
          </div>
          <PipelineBadgeIcon size={16} className="text-emerald-600" />
        </div>
      </div>

      {/* Drafts Management Data Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
        {/* Table Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[#0F172A]">Saved Contracts &amp; Letters</h2>
              <Badge variant="default" className="rounded-full font-semibold">
                {filteredDrafts.length} Documents
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Pick up where you left off or update recipient details</p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Search Pill */}
            <div className="relative w-64">
              <SearchGlassIcon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search by candidate, title, or doc ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 rounded-full bg-[#F4F6F9] hover:bg-[#EEF2F6] focus:bg-white border-transparent focus:border-slate-300 shadow-none"
              />
            </div>

            {/* Company Filter Dropdown */}
            <select
              value={selectedCompanyFilter}
              onChange={(e) => setSelectedCompanyFilter(e.target.value)}
              className="text-xs font-semibold bg-[#F4F6F9] border border-transparent hover:border-slate-300 text-slate-700 rounded-full px-3 py-1.5 outline-none cursor-pointer"
            >
              <option value="all">All Companies</option>
              {COMPANIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Drafts List Rows */}
        {filteredDrafts.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 mx-auto mb-3">
              <DraftComposeIcon size={24} />
            </div>
            <h3 className="font-bold text-slate-800 text-base">
              {allDrafts.length === 0 ? 'No drafts saved yet' : 'No matching drafts found'}
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-6 leading-relaxed">
              {allDrafts.length === 0
                ? 'Create or import an HR document to start composing on official letterhead.'
                : 'Clear your search filters to display all saved documents.'}
            </p>
            <button
              type="button"
              onClick={onOpenCreate}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#162A45] hover:bg-[#0F172A] text-white text-xs font-semibold rounded-full shadow-sm transition-all cursor-pointer"
            >
              <PlusAddIcon size={14} />
              <span>Create First Document</span>
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredDrafts.map(doc => {
              const company = getCompanyInfo(doc.companyId);
              const isUploaded = doc.variableValues?.isUploaded === 'true' || !!doc.variableValues?.uploadedImages;

              return (
                <div
                  key={doc.id}
                  className="py-4.5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F8FAFC] -mx-6 px-6 transition-colors group"
                >
                  {/* Left: Document info */}
                  <div className="flex items-center gap-4 min-w-0">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${isUploaded
                      ? 'bg-amber-50/80 text-amber-700 border-amber-200'
                      : 'bg-blue-50/80 text-blue-700 border-blue-200'
                      }`}>
                      {isUploaded ? <ImportTrayIcon size={20} /> : <DraftsFolioIcon size={20} />}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200 tabular-nums">
                          {doc.documentNumber}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          Draft
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {company.name}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-[#0F172A] truncate group-hover:text-[#1E6FD9] transition-colors">
                        {doc.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-1">
                        {doc.personName && (
                          <span className="flex items-center gap-1">
                            <HumanUserIcon size={12} className="text-slate-400" />
                            <span>{doc.personName} {doc.personRole ? `(${doc.personRole})` : ''}</span>
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[11px]">
                          <ClockTimeIcon size={12} />
                          <span>Saved {formatRelativeTime(doc.updatedAt || doc.createdAt)}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Action Pills */}
                  <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmDoc(doc)}
                      className="w-9 h-9 flex items-center justify-center rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      title="Discard Draft"
                    >
                      <TrashDiscardIcon size={15} />
                    </button>

                    <Button
                      variant="secondary"
                      className="rounded-full"
                      onClick={() => onContinueEditing(doc)}
                    >
                      <span>Continue Editing</span>
                      <ArrowRightIcon size={13} className="text-slate-500" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <Dialog open={!!deleteConfirmDoc} onClose={() => setDeleteConfirmDoc(null)} className="max-w-sm p-5">
        {deleteConfirmDoc && (
          <>
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
              <TrashDiscardIcon size={20} />
            </div>
            <h3 className="font-bold text-base text-slate-900">Discard this draft?</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">
              Are you sure you want to discard <strong>{deleteConfirmDoc.title}</strong> ({deleteConfirmDoc.documentNumber})? This will permanently remove this unfinished draft.
            </p>
            <div className="flex gap-2.5">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setDeleteConfirmDoc(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => handleDeleteDraft(deleteConfirmDoc)}
              >
                Discard Draft
              </Button>
            </div>
          </>
        )}
      </Dialog>
    </div>
  );
};
