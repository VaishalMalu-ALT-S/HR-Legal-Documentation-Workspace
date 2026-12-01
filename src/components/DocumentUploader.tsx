import React, { useState, useCallback } from 'react';
import {
  ImportTrayIcon,
  DraftsFolioIcon,
  ArrowLeftIcon,
  SpinnerLoaderIcon,
  SendDispatchIcon,
  RibbonBookmarkIcon,
} from './icons/HumanIcons';
import * as mammoth from 'mammoth';
import html2canvas from 'html2canvas';
import { DatabaseService } from '../services/dbService';
import { SupabaseStorageService } from '../services/supabaseStorage';
import { DocumentCategory } from '../types';
import { COMPANIES } from '../data/companies';

export const DocumentUploader: React.FC<{ onSwitch: () => void; onSaveSuccess: () => void; }> = ({ onSwitch, onSaveSuccess }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pages, setPages] = useState<string[]>([]);
  const [approver, setApprover] = useState<'siva_kumar' | 'uma_mageshwari' | 'both'>('siva_kumar');
  const [docTitle, setDocTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>('alt_s');

  const processDoc = useCallback(async (f: File) => {
    setIsProcessing(true);
    setFile(f);
    setDocTitle(f.name.replace(/\.[^/.]+$/, ''));
    const ext = f.name.split('.').pop()?.toLowerCase();

    try {
      if (ext === 'pdf') {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc =
          'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/' + pdfjs.version + '/pdf.worker.min.mjs';
        const buf = await f.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: buf }).promise;
        const outPages: string[] = [];
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const vp = page.getViewport({ scale: 1.5 });
          const c = document.createElement('canvas');
          c.width = vp.width;
          c.height = vp.height;
          await page.render({ canvasContext: c.getContext('2d')!, viewport: vp }).promise;
          outPages.push(c.toDataURL('image/jpeg', 0.7));
        }
        setPages(outPages);
      } else if (ext === 'docx' || ext === 'doc') {
        const buf = await f.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer: buf });
        const div = document.createElement('div');
        div.style.cssText =
          'width:794px;min-height:1050px;background:white;padding:60px 72px;box-sizing:border-box;font-family:Calibri,Arial,sans-serif;font-size:14px;line-height:1.6;position:fixed;left:-9999px;top:0;';
        div.innerHTML = result.value;
        document.body.appendChild(div);
        const c = await html2canvas(div, { scale: 2, useCORS: true });
        document.body.removeChild(div);
        setPages([c.toDataURL('image/png')]);
      } else if (ext === 'txt') {
        const text = await f.text();
        const div = document.createElement('div');
        div.style.cssText =
          'width:794px;min-height:1050px;background:white;padding:60px 72px;box-sizing:border-box;font-family:Calibri,Arial,sans-serif;font-size:14px;line-height:1.6;position:fixed;left:-9999px;top:0;';
        div.innerHTML = text
          .split(/\r?\n/)
          .map(line => line.trim() === '' ? '<p style="margin-bottom:8px;"><br/></p>' : `<p style="margin-bottom:12px;line-height:1.6;">${line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`)
          .join('');
        document.body.appendChild(div);
        const c = await html2canvas(div, { scale: 2, useCORS: true });
        document.body.removeChild(div);
        setPages([c.toDataURL('image/png')]);
      }
    } catch (err) {
      alert('Failed to process document. Please try a different file.');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const handleSaveDraftOnly = async () => {
    if (!file || pages.length === 0) return;
    try {
      setIsSaving(true);
      const storedPages = await SupabaseStorageService.uploadPages(`draft-${Date.now()}`, pages);
      const htmlPages = storedPages.map(
        (url) => `<div class="uploaded-doc-page" contenteditable="false" style="width:100%;margin-bottom:8px;"><img src="${url}" alt="Uploaded Document Page" style="width:100%;height:auto;display:block;border-radius:4px;" /></div><p><br/></p>`
      );
      const created = await DatabaseService.saveDraft({
        title: docTitle || file.name,
        category: 'other' as DocumentCategory,
        companyId: selectedCompanyId,
        personName: 'Uploaded Document',
        personEmail: 'hr@alt-s.com',
        personRole: 'N/A',
        templateVersionId: 'uploaded',
        templateVersionNumber: '1.0',
        status: 'draft',
        variableValues: {
          uploadedImages: JSON.stringify(storedPages),
          pages: JSON.stringify(htmlPages),
          content: htmlPages.join('\n<!-- page-break -->\n'),
          isUploaded: 'true',
          originalFileName: file.name,
          storageUrl: storedPages[0]?.startsWith('http') ? storedPages[0] : ''
        },
        generatedAt: new Date().toISOString(),
        generatedBy: 'HR Admin'
      });
      alert(`Draft "${created.title}" saved successfully! You can resume editing it from Drafts anytime.`);
      onSaveSuccess();
    } catch (e: any) {
      alert('Error saving draft: ' + e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSend = async () => {
    if (!file || pages.length === 0) return;

    const steps: any[] = [];
    if (approver === 'siva_kumar' || approver === 'both') {
      steps.push({
        stepNumber: steps.length + 1,
        roleName: 'siva_kumar',
        assignedToName: 'Siva Kumar',
        status: 'pending'
      });
    }
    if (approver === 'uma_mageshwari' || approver === 'both') {
      steps.push({
        stepNumber: steps.length + 1,
        roleName: 'uma_mageshwari',
        assignedToName: 'Uma Mageshwari',
        status: 'pending'
      });
    }

    try {
      const storedPages = await SupabaseStorageService.uploadPages(`doc-${Date.now()}`, pages);
      const htmlPages = storedPages.map(
        (url) => `<div class="uploaded-doc-page" contenteditable="false" style="width:100%;margin-bottom:8px;"><img src="${url}" alt="Uploaded Document Page" style="width:100%;height:auto;display:block;border-radius:4px;" /></div><p><br/></p>`
      );
      const created = await DatabaseService.createDocument({
        title: docTitle || file.name,
        category: 'other' as DocumentCategory,
        companyId: selectedCompanyId,
        personName: 'Uploaded Document',
        personEmail: 'hr@alt-s.com',
        personRole: 'N/A',
        templateVersionId: 'uploaded',
        templateVersionNumber: '1.0',
        status: 'pending_approval',
        variableValues: {
          uploadedImages: JSON.stringify(storedPages),
          pages: JSON.stringify(htmlPages),
          content: htmlPages.join('\n<!-- page-break -->\n'),
          isUploaded: 'true',
          originalFileName: file.name,
          storageUrl: storedPages[0]?.startsWith('http') ? storedPages[0] : ''
        },
        generatedAt: new Date().toISOString(),
        generatedBy: 'HR Admin',
        approvalWorkflow: {
          id: 'wf_' + Date.now(),
          documentId: '',
          currentStepIndex: 0,
          status: 'in_progress',
          steps: steps
        },
        authorizations: []
      } as any);

      if (approver === 'siva_kumar' || approver === 'both') {
        DatabaseService.createSignatureRequest(created.id, 'siva_kumar', 'siva@alt-s.com', 'HR Admin');
      }
      if (approver === 'uma_mageshwari' || approver === 'both') {
        DatabaseService.createSignatureRequest(created.id, 'uma_mageshwari', 'uma@alt-s.com', 'HR Admin');
      }

      alert('Document uploaded and Signature Request sent successfully!');
      onSaveSuccess();
    } catch (e: any) {
      console.error(e);
      alert('Error sending for approval: ' + e.message);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#f1f3f6] overflow-hidden font-sans text-slate-900">
      <div className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between shrink-0 shadow-sm z-20">
        <div className="flex items-center space-x-4">
          <button
            onClick={onSwitch}
            className="flex items-center space-x-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            <ArrowLeftIcon size={16} />
            <span>Back to Templates</span>
          </button>
          <div className="h-4 w-px bg-slate-300" />
          <h2 className="text-sm font-bold text-slate-700">Upload Existing Document</h2>
        </div>

        {pages.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveDraftOnly}
              disabled={isSaving}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 rounded-lg font-bold shadow-xs transition-colors text-xs disabled:opacity-50"
            >
              <RibbonBookmarkIcon size={13} className="text-slate-500" />
              <span>{isSaving ? 'Saving...' : 'Save Draft'}</span>
            </button>
            <button
              onClick={handleSend}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-sm transition-colors text-xs"
            >
              <SendDispatchIcon size={13} />
              <span>Request Signature</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-8 flex justify-center">
        <div className="w-full max-w-4xl flex gap-8">

          {/* Left panel */}
          <div className="flex-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h3 className="text-base font-bold text-slate-800 mb-2">1. Company Entity</h3>
              <p className="text-xs text-slate-500 mb-3">Select which company entity will issue or hold this document.</p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {COMPANIES.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCompanyId(c.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-lg border text-left transition-all ${selectedCompanyId === c.id
                        ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                  >
                    <img src={c.logoUrl} alt={c.name} className="h-6 object-contain" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">{c.name}</p>
                    </div>
                  </button>
                ))}
              </div>

              <h3 className="text-base font-bold text-slate-800 mb-4">2. Upload File</h3>
              {!file ? (
                <label className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition-colors">
                  <ImportTrayIcon size={40} className="text-[#162A45] mb-4" />
                  <p className="text-sm font-bold text-slate-700">Click or drag file to upload</p>
                  <p className="text-xs text-slate-500 mt-1">Supports PDF, DOC, DOCX, TXT</p>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx,.txt,text/plain"
                    onChange={(e) => {
                      if (e.target.files?.[0]) processDoc(e.target.files[0]);
                    }}
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded text-emerald-600">
                      <DraftsFolioIcon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-emerald-900">{file.name}</p>
                      <p className="text-xs text-emerald-700">
                        {isProcessing ? 'Processing...' : pages.length + ' page(s) ready'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => { setFile(null); setPages([]); }}
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-900 px-3 py-1 bg-emerald-100 rounded"
                  >
                    Change
                  </button>
                </div>
              )}
            </div>

            {pages.length > 0 && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-base font-bold text-slate-800 mb-4">3. Required Signatories</h3>
                <p className="text-xs text-slate-500 mb-4">Select who needs to authorize and sign this document.</p>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                    <input type="radio" name="approver" className="w-4 h-4 text-indigo-600"
                      checked={approver === 'siva_kumar'} onChange={() => setApprover('siva_kumar')} />
                    <div>
                      <p className="text-sm font-bold text-slate-800">Siva Kumar (Managing Director)</p>
                      <p className="text-xs text-slate-500">Requires Siva Kumar's OTP &amp; Signature</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors">
                    <input type="radio" name="approver" className="w-4 h-4 text-indigo-600"
                      checked={approver === 'uma_mageshwari'} onChange={() => setApprover('uma_mageshwari')} />
                    <div>
                      <p className="text-sm font-bold text-slate-800">Uma Mageshwari (Board Member)</p>
                      <p className="text-xs text-slate-500">Requires Uma Mageshwari's OTP &amp; Signature</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-slate-50 transition-colors bg-indigo-50/30 border-indigo-100">
                    <input type="radio" name="approver" className="w-4 h-4 text-indigo-600"
                      checked={approver === 'both'} onChange={() => setApprover('both')} />
                    <div>
                      <p className="text-sm font-bold text-slate-800">Both Signatories Required</p>
                      <p className="text-xs text-slate-500">Requires OTP &amp; Signature from both parties</p>
                    </div>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Right preview panel */}
          <div className="w-[450px] bg-slate-200/50 rounded-xl border border-slate-200 overflow-hidden flex flex-col" style={{ minHeight: '400px' }}>
            <div className="bg-slate-100 border-b border-slate-200 p-3 text-xs font-bold text-slate-600 flex justify-between items-center shadow-sm">
              <span>Document Preview</span>
              {pages.length > 0 && (
                <span className="text-[10px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                  {pages.length} Pages
                </span>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-4 bg-slate-100/50">
              {isProcessing ? (
                <div className="flex flex-col items-center justify-center text-slate-500 py-20">
                  <SpinnerLoaderIcon size={32} className="animate-spin text-indigo-500 mb-4" />
                  <p className="text-sm font-bold">Processing Document...</p>
                  <p className="text-xs mt-1">Converting pages for secure viewing</p>
                </div>
              ) : pages.length > 0 ? (
                <div className="space-y-4">
                  {pages.map((p, i) => (
                    <img key={i} src={p} alt={'Page ' + (i + 1)} className="w-full bg-white shadow border border-slate-200 pointer-events-none" />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-400 py-20">
                  <DraftsFolioIcon size={48} className="opacity-25 mb-4" />
                  <p className="text-sm">No document uploaded yet</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
