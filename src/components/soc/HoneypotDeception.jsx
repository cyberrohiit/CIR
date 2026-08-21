import React, { useState } from 'react';
import { Radio, AlertOctagon, Shield, Eye, Lock, RefreshCw, Terminal } from 'lucide-react';

export default function HoneypotDeception() {
  const [traps, setTraps] = useState([
    { id: 'trap-1', name: 'Decoy MySQL Vault (decoy-db-01)', type: 'Database Trap', status: 'TRAPPED_INTRUDER', attackerIp: '185.220.101.45', keystrokes: 'SELECT * FROM users; DROP TABLE admin;', timestamp: '2 mins ago' },
    { id: 'trap-2', name: 'Fake SSH Honeypot (trap-ssh-02)', type: 'SSH Gateway', status: 'ARMED', attackerIp: 'N/A', keystrokes: 'N/A', timestamp: 'Idle' },
    { id: 'trap-3', name: 'Honey Token (token-admin-jwt)', type: 'Credentials Decoy', status: 'TRAPPED_INTRUDER', attackerIp: '10.0.4.99', keystrokes: 'Bearer eyJhbGciOiJIUzI1Ni...', timestamp: '14 mins ago' }
  ]);

  return (
    <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 my-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            <Radio className="w-5 h-5 text-amber-400 animate-pulse" />
            <span>HoneyPot & Cyber Deception Network Command</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Lure intruder payloads into isolated sandbox traps to extract adversary TTPs</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-amber-300 bg-amber-950/60 px-3 py-1.5 rounded-xl border border-amber-500/30">
          <AlertOctagon className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>2 INTRUDERS TRAPPED IN DECOYS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {traps.map((t) => (
          <div
            key={t.id}
            className={`glass-panel p-5 rounded-2xl border transition-all ${
              t.status === 'TRAPPED_INTRUDER'
                ? 'bg-amber-950/20 border-amber-500/50 shadow-xl shadow-amber-950'
                : 'bg-slate-900/60 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">{t.type}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                t.status === 'TRAPPED_INTRUDER' ? 'bg-amber-500 text-slate-950 animate-pulse' : 'bg-slate-800 text-slate-400'
              }`}>
                {t.status}
              </span>
            </div>

            <h3 className="text-sm font-bold text-white font-heading mt-3">{t.name}</h3>

            <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Trapped IP:</span>
                <span className="text-rose-400 font-bold">{t.attackerIp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Last Trigger:</span>
                <span className="text-slate-300">{t.timestamp}</span>
              </div>
            </div>

            {t.keystrokes !== 'N/A' && (
              <div className="mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] text-amber-300">
                <div className="text-slate-500 uppercase text-[9px] mb-1">Captured Intruder Keystrokes:</div>
                <div className="truncate">{t.keystrokes}</div>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
