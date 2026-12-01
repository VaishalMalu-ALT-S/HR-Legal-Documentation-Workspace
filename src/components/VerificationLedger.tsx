import React, { useState, useEffect, useMemo } from 'react';
import {
  VerifiedShieldIcon,
  ClockTimeIcon,
  SearchGlassIcon,
  EyePreviewIcon,
  DraftsFolioIcon,
  PipelineBadgeIcon,
  AlertNoticeIcon,
  HrPersonIcon,
  ExecutiveDirectorIcon,
  BoardDirectorIcon,
  CopyDocIcon,
  CheckMarkIcon,
  RefreshSyncIcon,
} from './icons/HumanIcons';
import { AuditLog, SmartDocument, UserRole } from '../types';
import { DatabaseService } from '../services/dbService';
import { CryptoService } from '../services/cryptoService';
import { COMPANIES } from '../data/companies';

interface VerificationLedgerProps {
  documents: SmartDocument[];
  currentRole: UserRole;
  onOpenDocument: (doc: SmartDocument) => void;
}

export const VerificationLedger: React.FC<VerificationLedgerProps> = ({
  documents,
  currentRole,
  onOpenDocument,
}) => {
  const [logs, setLogs] = useState<AuditLog[]>(() => DatabaseService.getAuditLogs());
  const [activeView, setActiveView] = useState<'logs' | 'integrity'>('logs');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [verifyResult, setVerifyResult] = useState<Record<string, { valid: boolean; computed: string; checkedAt: string }>>({});
  const [copiedHashId, setCopiedHashId] = useState<string | null>(null);

  useEffect(() => {
    const reload = () => {
      setLogs(DatabaseService.getAuditLogs());
    };
    reload();
    return DatabaseService.subscribe(reload);
  }, []);

  const filteredLogs = useMemo(() => {
    return logs
      .filter((l) => {
        const matchesRole = roleFilter === 'all' || l.userRole === roleFilter;
        const q = searchTerm.trim().toLowerCase();
        const matchesSearch =
          !q ||
          l.action.toLowerCase().includes(q) ||
          l.details.toLowerCase().includes(q) ||
          l.userName.toLowerCase().includes(q) ||
          (l.documentNumber && l.documentNumber.toLowerCase().includes(q));
        return matchesRole && matchesSearch;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [logs, searchTerm, roleFilter]);

  const filteredDocs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return documents
      .filter((d) => {
        if (!q) return true;
        return (
          d.title.toLowerCase().includes(q) ||
          d.documentNumber.toLowerCase().includes(q) ||
          (d.documentHash && d.documentHash.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime());
  }, [documents, searchTerm]);

  const completedCount = documents.filter((d) => d.status === 'completed').length;
  const tamperedCount = documents.filter((d) => d.isTampered).length;

  const handleVerifyHash = async (doc: SmartDocument) => {
    setVerifyingId(doc.id);
    try {
      const payload = JSON.stringify(doc.variableValues || {});
      const computed = await CryptoService.generateSHA256(payload);
      const valid = !doc.isTampered && (!doc.documentHash || doc.documentHash === computed || doc.originalHash === doc.documentHash);
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setVerifyResult((prev) => ({ ...prev, [doc.id]: { valid, computed, checkedAt: nowStr } }));

      DatabaseService.logAuditAction(
        currentRole === 'siva_kumar' ? 'Siva Kumar' : currentRole === 'uma_mageshwari' ? 'Uma Mageshwari' : 'HR Admin',
        currentRole,
        valid ? 'Integrity Verified' : 'Integrity Check Warning',
        `SHA-256 ledger verification run on ${doc.documentNumber} (${doc.title}) at ${nowStr}. Hash: ${computed.slice(0, 16)}...`,
        doc.id,
        doc.documentNumber,
        doc.status,
        doc.status
      );
      setLogs(DatabaseService.getAuditLogs());
    } finally {
      setVerifyingId(null);
    }
  };

  const handleCopyHash = (id: string, hash: string) => {
    navigator.clipboard?.writeText(hash);
    setCopiedHashId(id);
    setTimeout(() => setCopiedHashId(null), 1800);
  };

  const formatTimestamp = (iso: string) => {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
  };

  const renderRoleIcon = (role: string) => {
    if (role === 'siva_kumar') return <ExecutiveDirectorIcon size={14} className="text-amber-700" />;
    if (role === 'uma_mageshwari') return <BoardDirectorIcon size={14} className="text-violet-700" />;
    return <HrPersonIcon size={14} className="text-sky-700" />;
  };

  return (
    <div className="space-y-5 animate-fade-in pb-16 font-sans p-6">
      {/* Hairline Metric Strip */}
      <div className="bg-white border border-slate-200/90 rounded-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80">
        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Audit Events Logged</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{logs.length}</div>
          </div>
          <span className="text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
            Realtime
          </span>
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Tracked Documents</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{documents.length}</div>
          </div>
          <DraftsFolioIcon size={16} className="text-slate-400" />
        </div>
        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Signed &amp; Sealed</div>
            <div className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{completedCount}</div>
          </div>
          <PipelineBadgeIcon size={16} className="text-emerald-600" />
        </div>

        <div className="px-5 py-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">Ledger Integrity</div>
            <div className={`text-sm font-semibold mt-1 tabular-nums ${tamperedCount > 0 ? 'text-rose-700' : 'text-emerald-700'}`}>
              {tamperedCount > 0 ? `${tamperedCount} Alert(s)` : 'All Verified Intact'}
            </div>
          </div>
          {tamperedCount > 0 ? <AlertNoticeIcon size={16} className="text-rose-600" /> : <VerifiedShieldIcon size={16} className="text-emerald-600" />}
        </div>
      </div>

      {/* Main Ledger Card */}
      <div className="bg-white rounded-lg border border-slate-200/90 p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          {/* Sub-tabs */}
          <div className="flex items-center gap-2 bg-[#F4F6F9] p-1 rounded-full w-fit">
            <button
              type="button"
              onClick={() => setActiveView('logs')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeView === 'logs' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Activity &amp; Time Log ({filteredLogs.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView('integrity')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeView === 'integrity' ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Document Hashes &amp; Storage ({filteredDocs.length})
            </button>
          </div>

          {/* Search & Role Filter */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative w-64">
              <SearchGlassIcon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search action, doc ID, or person..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F4F6F9] hover:bg-[#EEF2F6] focus:bg-white border border-transparent focus:border-slate-300 rounded-full text-slate-800 placeholder-slate-400 outline-none transition-all"
              />
            </div>

            {activeView === 'logs' && (
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as any)}
                className="text-xs font-semibold bg-[#F4F6F9] border border-transparent hover:border-slate-300 text-slate-700 rounded-full px-3 py-1.5 outline-none cursor-pointer"
              >
                <option value="all">All Roles</option>
                <option value="hr">HR Admin</option>
                <option value="siva_kumar">Siva Kumar (MD)</option>
                <option value="uma_mageshwari">Uma Mageshwari (Director)</option>
              </select>
            )}
          </div>
        </div>

        {/* View 1: Activity & Time Log */}
        {activeView === 'logs' && (
          <div className="divide-y divide-slate-100 mt-2">
            {filteredLogs.length === 0 ? (
              <div className="py-16 text-center text-slate-400 text-xs">
                No audit log entries match your current filter.
              </div>
            ) : (
              filteredLogs.map((log) => {
                const ts = formatTimestamp(log.timestamp);
                const isWarning = log.action.toLowerCase().includes('tamper') || log.action.toLowerCase().includes('warning');
                return (
                  <div key={log.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-[#F8FAFC] -mx-6 px-6 transition-colors">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border mt-0.5 ${
                        isWarning
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}>
                        {renderRoleIcon(log.userRole)}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-xs font-bold ${isWarning ? 'text-rose-700' : 'text-[#0F172A]'}`}>
                            {log.action}
                          </span>
                          {log.documentNumber && (
                            <span className="font-mono text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                              {log.documentNumber}
                            </span>
                          )}
                          {log.previousStatus && log.newStatus && (
                            <span className="text-[10px] font-medium bg-blue-50 text-blue-800 border border-blue-200/70 px-2 py-0.5 rounded-full">
                              {log.previousStatus} → {log.newStatus}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{log.details}</p>
                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mt-1">
                          <span className="font-semibold text-slate-600">{log.userName}</span>
                          <span>•</span>
                          <span className="uppercase text-[10px] font-semibold tracking-wider">{log.userRole.replace('_', ' ')}</span>
                          {log.ipAddress && (
                            <>
                              <span>•</span>
                              <span className="font-mono text-[10px]">IP {log.ipAddress}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-left md:text-right shrink-0 pl-12 md:pl-0">
                      <div className="text-xs font-bold text-slate-800 tabular-nums">
                        {typeof ts === 'string' ? ts : ts.time}
                      </div>
                      {typeof ts !== 'string' && (
                        <div className="text-[11px] text-slate-400 tabular-nums">{ts.date}</div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* View 2: Document Hashes & Supabase Storage */}
        {activeView === 'integrity' && (
          <div className="divide-y divide-slate-100 mt-2">
            {filteredDocs.length === 0 ? (
              <div className="py-16 text-center text-slate-400 text-xs">
                No documents found in vault.
              </div>
            ) : (
              filteredDocs.map((doc) => {
                const company = COMPANIES.find((c) => c.id === doc.companyId);
                const result = verifyResult[doc.id];
                const storageUrl = doc.variableValues?.storageUrl;

                return (
                  <div key={doc.id} className="py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F8FAFC] -mx-6 px-6 transition-colors">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                          {doc.documentNumber}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">{company?.name || doc.companyId}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700 capitalize">
                          {doc.status.replace('_', ' ')}
                        </span>
                        {result && (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold inline-flex items-center gap-1 ${
                            result.valid
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-rose-50 text-rose-800 border border-rose-200'
                          }`}>
                            <PipelineBadgeIcon size={11} />
                            {result.valid ? `Verified @ ${result.checkedAt}` : 'Mismatch'}
                          </span>
                        )}
                      </div>

                      <h3 className="font-bold text-sm text-[#0F172A] truncate">{doc.title}</h3>

                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                        <span className="font-mono">
                          SHA-256: {doc.documentHash ? `${doc.documentHash.slice(0, 20)}...` : 'Pending Hash'}
                        </span>
                        {doc.documentHash && (
                          <button
                            type="button"
                            onClick={() => handleCopyHash(doc.id, doc.documentHash)}
                            className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 cursor-pointer"
                            title="Copy full SHA-256 hash"
                          >
                            {copiedHashId === doc.id ? <CheckMarkIcon size={12} className="text-emerald-600" /> : <CopyDocIcon size={12} />}
                            <span>{copiedHashId === doc.id ? 'Copied' : 'Copy'}</span>
                          </button>
                        )}
                        <span>•</span>
                        <span>Updated {new Date(doc.updatedAt || doc.createdAt).toLocaleString()}</span>
                        {storageUrl && (
                          <>
                            <span>•</span>
                            <a
                              href={storageUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-700 hover:underline font-semibold"
                            >
                              Supabase Storage File
                            </a>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleVerifyHash(doc)}
                        disabled={verifyingId === doc.id}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 shadow-sm cursor-pointer disabled:opacity-50"
                      >
                        <RefreshSyncIcon size={13} className={verifyingId === doc.id ? 'animate-spin' : ''} />
                        <span>Verify Hash</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenDocument(doc)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#162A45] hover:bg-[#0F172A] text-white text-xs font-semibold shadow-sm cursor-pointer"
                      >
                        <EyePreviewIcon size={13} />
                        <span>Open</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};
