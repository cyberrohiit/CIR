import React, { useState } from 'react';
import { LayoutGrid, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';

export default function MitreAttackMatrix() {
  const [selectedTechnique, setSelectedTechnique] = useState(null);

  const TACTICS = [
    {
      id: 'TA0001',
      name: 'Initial Access',
      techniques: [
        { id: 'T1190', name: 'Exploit Public-Facing App', status: 'ACTIVE_ALERT', desc: 'Zero-day NGINX buffer parsing attempt.' },
        { id: 'T1566', name: 'Phishing Email Link', status: 'MONITORED', desc: 'Spear-phishing attachment scan.' }
      ]
    },
    {
      id: 'TA0002',
      name: 'Execution',
      techniques: [
        { id: 'T1059.001', name: 'PowerShell Execution', status: 'ACTIVE_ALERT', desc: 'Obfuscated script execution.' },
        { id: 'T1059.003', name: 'Windows Command Shell', status: 'MITIGATED', desc: 'Subprocess cmd.exe execution blocked.' }
      ]
    },
    {
      id: 'TA0003',
      name: 'Persistence',
      techniques: [
        { id: 'T1053', name: 'Scheduled Task / Cron', status: 'MONITORED', desc: 'Cron job persistence check.' },
        { id: 'T1547', name: 'Boot / Logon Autostart', status: 'ACTIVE_ALERT', desc: 'Registry Run key modification.' }
      ]
    },
    {
      id: 'TA0006',
      name: 'Credential Access',
      techniques: [
        { id: 'T1110', name: 'Brute Force SSH', status: 'ACTIVE_ALERT', desc: '450 failed SSH logins from IP 185.220.101.5.' },
        { id: 'T1003', name: 'OS Credential Dumping', status: 'MITIGATED', desc: 'LSASS memory access denied.' }
      ]
    },
    {
      id: 'TA0010',
      name: 'Exfiltration',
      techniques: [
        { id: 'T1041', name: 'Exfiltration Over C2', status: 'MONITORED', desc: 'Outbound TCP connection telemetry.' },
        { id: 'T1048', name: 'Exfiltration Over Alternative Protocol', status: 'MITIGATED', desc: 'DNS tunneling attempt blocked.' }
      ]
    }
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl border border-purple-500/30 my-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-purple-400" />
            <span>MITRE ATT&CK® Enterprise Framework Navigator</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Real-time TTP tactic heatmaps, adversary techniques, and mitigation playbooks</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-purple-300 bg-purple-950/60 px-3 py-1.5 rounded-xl border border-purple-500/30">
          <span>MITRE v14.1 Enterprise Matrix Synced</span>
        </div>
      </div>

      {/* Tactics Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {TACTICS.map((tactic) => (
          <div key={tactic.id} className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
              <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">{tactic.id}</span>
              <h4 className="text-xs font-bold text-white font-heading mt-0.5">{tactic.name}</h4>
            </div>

            <div className="space-y-2">
              {tactic.techniques.map((tech) => (
                <div
                  key={tech.id}
                  onClick={() => setSelectedTechnique(tech)}
                  className={`p-3 rounded-xl border font-mono text-xs cursor-pointer transition-all ${
                    tech.status === 'ACTIVE_ALERT'
                      ? 'bg-rose-950/40 border-rose-500/50 text-rose-300 hover:border-rose-400'
                      : tech.status === 'MITIGATED'
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300 hover:border-emerald-400'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-purple-300">{tech.id}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      tech.status === 'ACTIVE_ALERT' ? 'bg-rose-500 text-slate-950' :
                      tech.status === 'MITIGATED' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {tech.status}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-white mt-1 font-heading">{tech.name}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Technique Detail Modal */}
      {selectedTechnique && (
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-purple-500/40 flex items-center justify-between text-xs font-mono animate-fade-in">
          <div>
            <div className="flex items-center gap-2 text-purple-300 font-bold">
              <span>Technique: {selectedTechnique.id} — {selectedTechnique.name}</span>
            </div>
            <p className="text-slate-300 text-[11px] mt-1">{selectedTechnique.desc}</p>
          </div>
          <button
            onClick={() => setSelectedTechnique(null)}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
          >
            Close Detail
          </button>
        </div>
      )}

    </div>
  );
}
