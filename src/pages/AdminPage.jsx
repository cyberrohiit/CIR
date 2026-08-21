import React, { useState } from 'react';
import { Sliders, ShieldCheck, Users, Lock, KeyRound, CheckCircle2, AlertTriangle, ShieldAlert, Cpu, Activity } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';

export default function AdminPage() {
  const { currentUser, users, updateUserClearance, toggleUserStatus, setIsAuthModalOpen } = useSecurity();

  const [activeTab, setActiveTab] = useState('users'); // 'users' | 'security' | 'audit'

  const isAdmin = currentUser?.role === 'System Administrator';

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto my-16 glass-panel p-8 rounded-3xl border border-rose-500/30 text-center space-y-6 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto text-rose-400">
          <Lock className="w-8 h-8" />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white font-heading">Restricted SOC Command Access</h2>
          <p className="text-xs text-slate-400 font-mono mt-2 leading-relaxed">
            Level 5 (Top Secret) Administrator clearance required to inspect system configurations and user security policies.
          </p>
        </div>

        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 text-left text-xs font-mono space-y-1">
          <div className="text-cyan-300 font-bold">Admin Credentials Shortcut:</div>
          <div className="text-slate-400">Username: <span className="text-white font-bold">admin@cybershield</span></div>
          <div className="text-slate-400">Password: <span className="text-white font-bold">Admin@1992</span></div>
        </div>

        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-rose-500/25 hover:brightness-110 transition-all flex items-center justify-center gap-2"
        >
          <KeyRound className="w-4 h-4" />
          <span>Sign In as System Administrator →</span>
        </button>
      </div>
    );
  }

  const userList = Object.values(users);

  return (
    <div className="space-y-8 my-8 animate-fade-in">
      
      {/* Admin Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/30 relative overflow-hidden bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-950">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 shadow-xl shadow-purple-950">
              <Sliders className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[10px] font-mono font-bold uppercase">
                  LEVEL 5 CLEARANCE GRANTED
                </span>
              </div>
              <h1 className="text-2xl font-bold text-white font-heading mt-1">Administrator Command Center</h1>
              <p className="text-xs text-slate-400 font-mono">Global security policies, clearance controls, and SOC audit telemetry</p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-emerald-400 bg-emerald-950/40 px-4 py-2 rounded-xl border border-emerald-500/30">
            <ShieldCheck className="w-4 h-4" />
            <span>MFA ENFORCED & ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex bg-slate-900/90 rounded-2xl p-1.5 border border-slate-800 w-fit">
        <button
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
            activeTab === 'users' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>User Security Clearances</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
            activeTab === 'security' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Global Security Policies</span>
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
            activeTab === 'audit' ? 'bg-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>System Audit Logs</span>
        </button>
      </div>

      {/* Tab 1: User Security Clearances */}
      {activeTab === 'users' && (
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl space-y-4">
          <div className="p-6 border-b border-slate-800">
            <h3 className="text-base font-bold text-white font-heading">User Security & Clearance Matrix</h3>
            <p className="text-xs text-slate-400 font-mono">Promote or revoke user access levels and suspend accounts</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-900/90 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">User Details</th>
                  <th className="px-6 py-4">Role & Department</th>
                  <th className="px-6 py-4">Clearance Level</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Admin Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {userList.map((u) => (
                  <tr key={u.email} className="hover:bg-slate-900/40 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-bold text-white font-heading text-sm">{u.name}</div>
                      <div className="text-cyan-400 text-[11px]">{u.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-slate-200 font-bold">{u.role}</div>
                      <div className="text-slate-500 text-[10px]">{u.department}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={u.clearance}
                        onChange={(e) => updateUserClearance(u.email, e.target.value)}
                        className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-purple-300 font-bold text-xs focus:outline-none focus:border-purple-500"
                      >
                        <option value="Level 5 (Top Secret)">Level 5 (Top Secret)</option>
                        <option value="Level 4 (Secret)">Level 4 (Secret)</option>
                        <option value="Level 3 (Confidential)">Level 3 (Confidential)</option>
                        <option value="Level 2 (Internal)">Level 2 (Internal)</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        u.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      {u.email !== 'admin@cybershield' && (
                        <button
                          onClick={() => toggleUserStatus(u.email)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                            u.status === 'Active'
                              ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 border border-rose-500/40'
                              : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40'
                          }`}
                        >
                          {u.status === 'Active' ? 'Suspend Account' : 'Reactivate Account'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Global Security Policies */}
      {activeTab === 'security' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-heading">Zero-Trust Network Access (ZTNA)</h3>
            <p className="text-xs text-slate-400 font-mono">Enforce mandatory token authorization and IP subnet binding for all SOC analysts.</p>
            <div className="space-y-2 font-mono text-xs">
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded accent-purple-500" />
                <span className="text-slate-200">Require Hardware MFA Key (YubiKey / WebAuthn)</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded accent-purple-500" />
                <span className="text-slate-200">Block Tor Exit Nodes & Anonymizing Proxies</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded accent-purple-500" />
                <span className="text-slate-200">Auto-Revoke Session after 15 minutes of inactivity</span>
              </label>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-heading">AI Incident Patcher Policy</h3>
            <p className="text-xs text-slate-400 font-mono">Automated remediation parameters for zero-day threat containment.</p>
            <div className="space-y-2 font-mono text-xs">
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded accent-purple-500" />
                <span className="text-slate-200">Auto-isolate nodes exceeding 85% CPU load</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded accent-purple-500" />
                <span className="text-slate-200">Deploy dynamic WAF rules upon 3+ failed auths</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: System Audit Logs */}
      {activeTab === 'audit' && (
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs">
          <h3 className="text-base font-bold text-white font-heading">System Security Audit Log</h3>
          <div className="space-y-2 text-slate-300">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between">
              <span className="text-emerald-400">[2026-08-21 20:30:15] AUTH_SUCCESS: admin@cybershield logged in from 192.168.1.100</span>
              <span className="text-slate-500">IP: 192.168.1.100</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between">
              <span className="text-amber-400">[2026-08-21 20:22:40] CLEARANCE_CHANGE: analyst@cybershield.io set to Level 4</span>
              <span className="text-slate-500">By: admin@cybershield</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between">
              <span className="text-rose-400">[2026-08-21 19:45:02] INCIDENT_CREATED: CVE-2026-9812 zero-day alert triggered</span>
              <span className="text-slate-500">Automated Sensor #4</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
