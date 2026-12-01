import React, { useState } from 'react';
import {
  MailEnvelopeIcon,
  PadlockIcon,
  HumanUserIcon,
  ArrowRightIcon,
  VerifiedShieldIcon,
  KeyAccessIcon,
  AlertNoticeIcon,
  LetterheadSheetMonoIcon,
  SigningPenIcon,
} from './icons/HumanIcons';
import { UserRole } from '../types';
import { LegalModals } from './LegalModals';
import { DatabaseService } from '../services/dbService';

interface AuthProps {
  onLogin: (role: UserRole) => void;
}

export const AuthScreens: React.FC<AuthProps> = ({ onLogin }) => {
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    let role: UserRole = 'hr';
    if (email.toLowerCase().includes('siva')) {
      role = 'siva_kumar';
    } else if (email.toLowerCase().includes('uma')) {
      role = 'uma_mageshwari';
    }
    DatabaseService.setSessionRole(role);
    onLogin(role);
  };

  return (
    <div
      className="min-h-screen w-full bg-[#F1F5FB] bg-cover bg-center bg-no-repeat flex items-center justify-center p-4 sm:p-6 font-sans select-none relative overflow-hidden"
      style={{ backgroundImage: "url('/login-bg.jpg')" }}
    >
      {/* Subtle atmospheric veil for crisp foreground legibility */}
      <div className="absolute inset-0 bg-white/25 backdrop-blur-[2px] pointer-events-none" />

      <div className="w-full max-w-[960px] flex flex-col lg:flex-row rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,41,74,0.14)] bg-white/95 backdrop-blur-md overflow-hidden relative z-10 border border-white/80 ring-1 ring-slate-200/80">
        {/* Left Side: Deep Navy Enterprise Panel */}
        <div className="hidden lg:flex flex-col w-[45%] bg-[#0F294A] text-white p-10 relative overflow-hidden justify-between">
          {/* Subtle Architectural Wave Lines */}
          <svg
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-full h-44 text-white/[0.06] pointer-events-none"
            viewBox="0 0 400 180"
            fill="none"
            preserveAspectRatio="none"
          >
            <path d="M0 130 C 120 70, 260 170, 400 95" stroke="currentColor" strokeWidth="1.2" />
            <path d="M0 148 C 130 88, 270 180, 400 112" stroke="currentColor" strokeWidth="1" />
            <path d="M0 166 C 140 108, 280 185, 400 130" stroke="currentColor" strokeWidth="0.8" />
          </svg>

          {/* Brand Lockup */}
          <div className="relative z-10 flex items-center gap-3.5">
            <img
              src="/altslogo.png"
              alt="ALT-S Logo"
              className="h-7 object-contain brightness-0 invert"
            />
            <span className="h-5 w-px bg-white/25" />
            <span className="text-lg font-semibold tracking-tight text-white">SmartDocSign</span>
          </div>

          {/* Editorial Headline & Feature List */}
          <div className="relative z-10 my-auto py-8 space-y-6">
            <div className="space-y-3">
              <h1 className="font-serif text-[28px] font-semibold leading-[1.2] tracking-tight text-white">
                Enterprise Document Management &amp; E-Signatures
              </h1>
              <p className="text-[13px] text-slate-300/90 leading-relaxed">
                Create, manage, authorize, and sign corporate documents securely in a unified workspace.
              </p>
            </div>

            <div className="border-t border-white/15 pt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <LetterheadSheetMonoIcon size={18} className="text-slate-200 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[13px] font-semibold text-white">Document Management</div>
                  <div className="text-xs text-slate-300/80 mt-0.5">
                    Create, upload, and organize business documents
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <SigningPenIcon size={18} className="text-slate-200 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[13px] font-semibold text-white">Signature Authorization</div>
                  <div className="text-xs text-slate-300/80 mt-0.5">
                    Secure, OTP-based signature approval workflow
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <VerifiedShieldIcon size={18} className="text-slate-200 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[13px] font-semibold text-white">Audit &amp; Compliance</div>
                  <div className="text-xs text-slate-300/80 mt-0.5">
                    Complete audit trail with role-based access
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="relative z-10 text-[11px] text-slate-300/75">
            &copy; {new Date().getFullYear()} ALT-S Technology Private Limited. All rights reserved.
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="w-full lg:w-[55%] p-6 sm:p-11 flex flex-col justify-between bg-white relative">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <img src="/altslogo.png" alt="ALT-S Logo" className="h-7 object-contain" />
            <span className="h-4 w-px bg-slate-300" />
            <span className="text-base font-semibold text-[#132B4C] tracking-tight">SmartDocSign</span>
          </div>

          {/* LOGIN VIEW */}
          {view === 'login' && (
            <div className="w-full max-w-[390px] mx-auto my-auto">
              <h2 className="text-[26px] font-bold text-slate-900 tracking-tight">Welcome back</h2>
              <p className="text-xs text-slate-500 mt-1 mb-6">
                Sign in to access your secure workspace.
              </p>

              {error && (
                <div className="mb-4 px-3 py-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-md flex items-center gap-2 font-medium">
                  <AlertNoticeIcon size={14} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800">
                    Email Address
                  </label>
                  <div className="relative">
                    <MailEnvelopeIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(''); }}
                      className="w-full h-10 pl-9 pr-3 bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-[#1B4275] rounded-md outline-none transition-colors text-xs text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#1B4275]/20"
                      placeholder="hr@alt-s.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-slate-800">Password</label>
                    <button
                      type="button"
                      onClick={() => setView('forgot')}
                      className="text-[11px] font-semibold text-[#1B4275] hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <PadlockIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setError(''); }}
                      className="w-full h-10 pl-9 pr-3 bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-[#1B4275] rounded-md outline-none transition-colors text-xs text-slate-900 placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-[#1B4275]/20"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-10 bg-[#1E4E8C] hover:bg-[#153969] text-white text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4E8C]/40"
                >
                  <span>Sign In</span>
                  <ArrowRightIcon size={14} />
                </button>
              </form>

              {/* Demo Accounts Divider */}
              <div className="mt-6">
                <div className="relative flex items-center justify-center mb-3.5">
                  <div className="w-full border-t border-slate-200" />
                  <span className="bg-white px-2.5 text-[11px] font-medium text-slate-500 whitespace-nowrap relative">
                    Demo Accounts (Click to Auto-Fill)
                  </span>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => { setEmail('hr@alt-s.com'); setPassword('admin123'); setError(''); }}
                    className="w-full text-left px-3 py-2 rounded-md text-xs bg-white hover:bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-1 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <HumanUserIcon size={14} className="text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-800">HR Admin</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-[11px] text-slate-500">Full Access</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">hr@alt-s.com</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setEmail('siva@alt-s.com'); setPassword('admin123'); setError(''); }}
                    className="w-full text-left px-3 py-2 rounded-md text-xs bg-white hover:bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-1 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <HumanUserIcon size={14} className="text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-800">Siva Kumar</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-[11px] text-slate-500">Managing Director</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">siva@alt-s.com</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => { setEmail('uma@alt-s.com'); setPassword('admin123'); setError(''); }}
                    className="w-full text-left px-3 py-2 rounded-md text-xs bg-white hover:bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-1 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <HumanUserIcon size={14} className="text-slate-400 shrink-0" />
                      <span className="font-semibold text-slate-800">Uma Mageshwari</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-[11px] text-slate-500">Director</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-mono">uma@alt-s.com</span>
                  </button>
                </div>
              </div>

              <p className="mt-5 text-center text-xs text-slate-600">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => setView('register')}
                  className="text-[#1B4275] font-semibold hover:underline cursor-pointer"
                >
                  Request Access
                </button>
              </p>
            </div>
          )}

          {/* REGISTER VIEW */}
          {view === 'register' && (
            <div className="w-full max-w-[390px] mx-auto my-auto">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Request Access</h2>
              <p className="text-xs text-slate-500 mt-1 mb-6">
                Internal portal access requires administrator approval.
              </p>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setView('login'); }}>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800">Full Name</label>
                  <div className="relative">
                    <HumanUserIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      className="w-full h-10 pl-9 pr-3 bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-[#1B4275] rounded-md outline-none text-xs text-slate-900"
                      placeholder="Full Name"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800">Company Email</label>
                  <div className="relative">
                    <MailEnvelopeIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      className="w-full h-10 pl-9 pr-3 bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-[#1B4275] rounded-md outline-none text-xs text-slate-900"
                      placeholder="name@alt-s.com"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full h-10 bg-[#1B4275] hover:bg-[#132B4C] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Submit Request
                </button>
              </form>

              <button
                type="button"
                onClick={() => setView('login')}
                className="mt-5 w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                &larr; Back to Login
              </button>
            </div>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {view === 'forgot' && (
            <div className="w-full max-w-[390px] mx-auto my-auto">
              <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center mb-4">
                <KeyAccessIcon size={20} className="text-[#132B4C]" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Reset Password</h2>
              <p className="text-xs text-slate-500 mt-1 mb-6">
                Enter your email and we will send you a secure recovery link.
              </p>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setView('login'); }}>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-800">Email Address</label>
                  <div className="relative">
                    <MailEnvelopeIcon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      className="w-full h-10 pl-9 pr-3 bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-[#1B4275] rounded-md outline-none text-xs text-slate-900"
                      placeholder="hr@alt-s.com"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full h-10 bg-[#1B4275] hover:bg-[#132B4C] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Send Recovery Link
                </button>
              </form>

              <button
                type="button"
                onClick={() => setView('login')}
                className="mt-5 w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                &larr; Back to Login
              </button>
            </div>
          )}

          {/* Legal Footer */}
          <div className="pt-6 text-center text-[11px] text-slate-500 flex items-center justify-center gap-3">
            <button type="button" onClick={() => setLegalTab('privacy')} className="hover:text-slate-800 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span className="text-slate-300">|</span>
            <button type="button" onClick={() => setLegalTab('terms')} className="hover:text-slate-800 transition-colors cursor-pointer">
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {legalTab && (
        <LegalModals initialTab={legalTab} onClose={() => setLegalTab(null)} />
      )}
    </div>
  );
};
