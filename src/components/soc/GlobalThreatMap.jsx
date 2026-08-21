import React from 'react';
import { Globe, ShieldAlert, Activity, AlertCircle, ArrowUpRight } from 'lucide-react';

export default function GlobalThreatMap() {
  const threatVectors = [
    { name: 'DDoS Amplification Surge', region: 'North America / EU', level: 'HIGH', volume: '14.2 Gbps', color: 'text-rose-400', bg: 'bg-rose-500/20' },
    { name: 'Ransomware "CyberStorm" Variant', region: 'Asia-Pacific Edge', level: 'CRITICAL', volume: '850 endpoints', color: 'text-rose-500', bg: 'bg-rose-500/30' },
    { name: 'SQL Injection Payload Scanning', region: 'South America Nodes', level: 'MEDIUM', volume: '1,240 req/min', color: 'text-amber-400', bg: 'bg-amber-500/20' },
    { name: 'Credential Stuffing Botnet', region: 'Global Cloud Edge', level: 'HIGH', volume: '4,500 logins/hr', color: 'text-rose-400', bg: 'bg-rose-500/20' }
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl border border-cyan-500/20 my-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            <span>Global Threat Vectors & Regional Heatmap</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Aggregated attack telemetry across distributed SOC gateway nodes</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1.5 rounded-xl border border-cyan-500/30">
          <Activity className="w-4 h-4 animate-pulse" />
          <span>GLOBAL RISK LEVEL: ELEVATED (SEV-2)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {threatVectors.map((tv, idx) => (
          <div key={idx} className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3 hover:border-cyan-500/40 transition-all">
            <div className="flex items-center justify-between">
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${tv.bg} ${tv.color}`}>
                {tv.level}
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-500" />
            </div>

            <div>
              <h4 className="text-xs font-bold text-white font-heading">{tv.name}</h4>
              <div className="text-[11px] text-slate-400 font-mono mt-1">{tv.region}</div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500 text-[10px]">Volume Metric:</span>
              <span className="font-bold text-cyan-300">{tv.volume}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
