import React, { useState } from 'react';
import { Lock, ShieldCheck, Sun, Moon, Palette } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';

export const SecuritySettingsView: React.FC = () => {
  const { addToast, theme, setTheme } = useApp();
  const [idleTimeout, setIdleTimeout] = useState('15');
  const [dualKeyRequirement, setDualKeyRequirement] = useState(true);
  const [ipRestriction, setIpRestriction] = useState(true);

  const handleSaveSecurity = () => {
    addToast({
      type: 'success',
      title: 'Security Policy Synchronized',
      message: 'Cryptographic session timeout and branch network restrictions updated.',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Lock className="w-5 h-5 text-slate-900" />
            <span>Operational Application Security &amp; Station Hardening</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Financial grade security posture: session timeouts, anti-replay guards, and branch IP whitelisting
          </p>
        </div>
      </div>

      <div className="max-w-2xl space-y-5">
        {/* Theme Preference */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-emerald-600" />
              <span>Interface Display Theme Mode</span>
            </div>
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              Shortcut: F8
            </span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Clean Light Card */}
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                theme === 'light'
                  ? 'border-emerald-500 bg-emerald-50/20 ring-2 ring-emerald-500/20 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shadow-2xs">
                  <Sun className="w-4 h-4" />
                </div>
                {theme === 'light' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                )}
              </div>
              <div className="mt-3">
                <h4 className="font-bold text-sm text-slate-900">Clean Light Mode</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  High-contrast daylight banking workspace with crisp typography.
                </p>
              </div>
            </button>

            {/* Pro Elite Dark Card */}
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'border-emerald-500 bg-slate-900 text-white ring-2 ring-emerald-500/20 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-950 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-2xs">
                  <Moon className="w-4 h-4" />
                </div>
                {theme === 'dark' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-full">
                    Active
                  </span>
                )}
              </div>
              <div className="mt-3">
                <h4 className="font-bold text-sm text-white">Pro Elite Dark Mode</h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  High-throughput trading floor aesthetic, deep obsidian tones, and low eye strain.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Session & Station Controls */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Terminal Access Security</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Automated Screen Lock (Inactivity Timeout)
              </label>
              <select
                value={idleTimeout}
                onChange={e => setIdleTimeout(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs bg-white outline-none"
              >
                <option value="5">5 Minutes (High Security Teller Vault)</option>
                <option value="15">15 Minutes (Standard Branch Operations)</option>
                <option value="30">30 Minutes (Back-office Accounting)</option>
              </select>
              <p className="text-[10px] text-slate-500 mt-1">
                Forces re-entry of operator biometric or PIN before financial vouchers can be committed.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={dualKeyRequirement}
                  onChange={e => setDualKeyRequirement(e.target.checked)}
                  className="mt-0.5 rounded text-emerald-600"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Enforce Dual Authorization for Trades &gt; $5,000</span>
                  <span className="text-[11px] text-slate-500">
                    Prevents rogue transactions by requiring a Branch Manager counter-signature.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ipRestriction}
                  onChange={e => setIpRestriction(e.target.checked)}
                  className="mt-0.5 rounded text-emerald-600"
                />
                <div>
                  <span className="font-bold text-slate-900 block">Restrict Access to Khan Sarafi VPN &amp; Subnet</span>
                  <span className="text-[11px] text-slate-500">
                    Blocks unauthorized logins outside registered static branch IP addresses.
                  </span>
                </div>
              </label>
            </div>

            <div className="pt-3">
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveSecurity}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold"
              >
                Save Security Policies
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
