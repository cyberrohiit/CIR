import React, { useState } from 'react';
import { Activity, Cpu, HardDrive, Wifi, Clock, Terminal, ShieldAlert } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function LiveTelemetryMonitors() {
  const { assets, telemetryHistory, terminalLogs } = useSecurity();
  const [selectedAssetId, setSelectedAssetId] = useState(assets[0]?.id || '');

  const activeAsset = assets.find(a => a.id === selectedAssetId) || assets[0];

  // Helper to render SVG telemetry sparkline chart
  const renderSparkline = (dataArray, strokeColor = '#06b6d4') => {
    if (!dataArray || dataArray.length === 0) return null;
    const maxVal = Math.max(...dataArray, 100);
    const width = 240;
    const height = 48;
    const points = dataArray.map((val, idx) => {
      const x = (idx / (dataArray.length - 1)) * width;
      const y = height - (val / maxVal) * height;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg className="w-full h-12 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  };

  return (
    <div className="space-y-6 my-8">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
            <span>Per-Asset Real-Time Telemetry Monitor</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Live CPU, RAM, Network I/O, and Latency stream telemetry</p>
        </div>

        {/* Asset Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {assets.map(ast => (
            <button
              key={ast.id}
              onClick={() => setSelectedAssetId(ast.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
                selectedAssetId === ast.id
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-md shadow-emerald-950'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {ast.name}
            </button>
          ))}
        </div>
      </div>

      {activeAsset ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Gauges & Telemetry Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* CPU Metric Card */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
                  <Cpu className="w-4 h-4" />
                  <span>CPU Core Load</span>
                </div>
                <span className="text-lg font-bold font-mono text-white">{activeAsset.cpu}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    activeAsset.cpu > 80 ? 'bg-rose-500' : activeAsset.cpu > 60 ? 'bg-amber-500' : 'bg-cyan-500'
                  }`}
                  style={{ width: `${activeAsset.cpu}%` }}
                ></div>
              </div>
              <div className="pt-2">
                {renderSparkline(telemetryHistory.cpu, '#06b6d4')}
              </div>
            </div>

            {/* RAM Metric Card */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
                  <HardDrive className="w-4 h-4" />
                  <span>Memory Allocation</span>
                </div>
                <span className="text-lg font-bold font-mono text-white">{activeAsset.ram}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-500"
                  style={{ width: `${activeAsset.ram}%` }}
                ></div>
              </div>
              <div className="pt-2">
                {renderSparkline(telemetryHistory.ram, '#f59e0b')}
              </div>
            </div>

            {/* Network Traffic */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                  <Wifi className="w-4 h-4" />
                  <span>Network Bandwidth</span>
                </div>
                <span className="text-lg font-bold font-mono text-white">4.8 Gbps</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-emerald-500 transition-all duration-500 w-3/5"></div>
              </div>
              <div className="pt-2">
                {renderSparkline(telemetryHistory.network, '#10b981')}
              </div>
            </div>

            {/* Latency Meter */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-400">
                  <Clock className="w-4 h-4" />
                  <span>Ping Latency</span>
                </div>
                <span className="text-lg font-bold font-mono text-emerald-400">{activeAsset.latency} ms</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-purple-500 transition-all duration-500"
                  style={{ width: `${Math.min(100, activeAsset.latency * 1.5)}%` }}
                ></div>
              </div>
              <div className="pt-2">
                {renderSparkline(telemetryHistory.latency, '#8b5cf6')}
              </div>
            </div>

          </div>

          {/* Terminal Live Stream Console */}
          <div className="lg:col-span-4 glass-panel p-5 rounded-2xl border border-slate-800 flex flex-col h-full min-h-[320px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Live SOC Log Stream</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot"></span>
            </div>

            <div className="mt-3 flex-1 overflow-y-auto font-mono text-[11px] space-y-2 text-slate-300 pr-1 max-h-64">
              {terminalLogs.map((log, idx) => (
                <div key={idx} className="leading-snug hover:text-cyan-300 transition-colors">
                  {log}
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        <div className="glass-panel p-8 text-center text-slate-400 font-mono">
          No active assets registered. Use "Register Asset" above to begin telemetry monitoring.
        </div>
      )}

    </div>
  );
}
