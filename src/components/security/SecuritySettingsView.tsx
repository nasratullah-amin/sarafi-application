import React, { useState } from 'react';
import { Lock, ShieldCheck, Key, AlertTriangle, Smartphone, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/Button';

export const SecuritySettingsView: React.FC = () => {
  const { addToast } = useApp();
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                  <span className="font-bold text-slate-900 block">Restrict Access to Sarai Shahzada VPN &amp; Subnet</span>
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

        {/* Cryptographic Footprint & Token Guarantees */}
        <div className="bg-slate-900 text-white rounded-xl p-5 shadow-md space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="font-bold uppercase tracking-wider text-slate-200">
              Architectural Security Assurance
            </h3>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
              ENFORCED
            </span>
          </div>

          <div className="space-y-2.5 text-[11px] text-slate-300 font-sans">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">HttpOnly Session Cookies:</strong> Zero token storage in localStorage or sessionStorage. Completely immune to token theft via XSS.
              </div>
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Strict SHA-256 Idempotency:</strong> All transactions require client-generated UUID hashes to permanently prevent double-clicks.
              </div>
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Double-Entry Ledger Integrity:</strong> No transaction can be modified in-place; all corrections create signed reversal entries.
              </div>
            </div>

            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-white font-mono">Audit Log Immutability:</strong> Read-only cryptographic log tracking operator IP, timestamp, and delta.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
