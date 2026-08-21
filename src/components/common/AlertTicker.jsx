import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function AlertTicker() {
  const { alerts } = useSecurity();

  return (
    <div className="bg-[#0b1324] border-b border-cyan-500/20 py-2 overflow-hidden relative">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center gap-3">
        
        {/* Ticker Fixed Badge */}
        <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-md bg-rose-500/20 border border-rose-500/40 text-rose-400 text-xs font-bold uppercase tracking-wider z-10 shadow-md shadow-rose-950 hover:bg-rose-500/30 transition-colors">
          <ShieldAlert className="w-3.5 h-3.5 animate-pulse text-rose-400" />
          <span>Live Breach Marquee</span>
        </div>

        {/* Marquee Content */}
        <div className="overflow-hidden relative w-full">
          <div className="animate-ticker flex items-center gap-8 text-xs font-mono">
            {[...alerts, ...alerts].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0 hover:text-cyan-300 transition-colors cursor-pointer">
                {item.level === 'critical' ? (
                  <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 font-bold uppercase text-[10px]">CRITICAL</span>
                ) : item.level === 'warning' ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold uppercase text-[10px]">WARNING</span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-bold uppercase text-[10px]">ADVISORY</span>
                )}
                <span className="text-slate-300 hover:text-white">{item.text}</span>
                <span className="text-slate-600 font-bold">///</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
