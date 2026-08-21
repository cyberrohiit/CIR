import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, Search, Filter, ShieldCheck, Zap } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function IncidentLog() {
  const { incidents, resolveIncident, addSimulatedIncident, assets } = useSecurity();

  const [severityFilter, setSeverityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredIncidents = incidents.filter(inc => {
    const matchesSeverity = severityFilter === 'all' || inc.severity === severityFilter;
    const matchesSearch =
      inc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.assetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.cve.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  const getSeverityBadge = (sev) => {
    switch (sev) {
      case 'critical':
        return <span className="px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 font-bold uppercase text-[10px] font-mono">CRITICAL</span>;
      case 'high':
        return <span className="px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 font-bold uppercase text-[10px] font-mono">HIGH</span>;
      case 'medium':
        return <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 font-bold uppercase text-[10px] font-mono">MEDIUM</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 font-bold uppercase text-[10px] font-mono">LOW</span>;
    }
  };

  const triggerBreachSimulation = () => {
    const breachTypes = [
      { title: 'Zero-Day Buffer Overflow', severity: 'critical', desc: 'Anomalous memory execution detected on public gateway port 443.' },
      { title: 'DDoS Traffic Amplification Surge', severity: 'high', desc: 'UDP flood attack reaching 12.4 Gbps across ingress router.' },
      { title: 'SQL Injection Payload Blocked', severity: 'medium', desc: 'WAF intercepted malicious drop table payload from external IP.' },
      { title: 'Unauthorized Admin Token Attempt', severity: 'high', desc: 'Forged JWT signature attempted against auth endpoint.' }
    ];
    const item = breachTypes[Math.floor(Math.random() * breachTypes.length)];
    const targetAsset = assets[Math.floor(Math.random() * assets.length)]?.name || 'Core Firewall 01';
    addSimulatedIncident(item.title, item.severity, item.desc, targetAsset);
  };

  return (
    <div className="space-y-6 my-8">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />
            <span>Security Incidents & Threat Log</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Real-time attack telemetry detection and rapid threat mitigation</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Severity Filter Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none font-mono cursor-pointer"
            >
              <option value="all" className="bg-slate-900">All Severities</option>
              <option value="critical" className="bg-slate-900">Critical Only</option>
              <option value="high" className="bg-slate-900">High Severity</option>
              <option value="medium" className="bg-slate-900">Medium Severity</option>
              <option value="low" className="bg-slate-900">Low Severity</option>
            </select>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search incidents or CVE..."
              className="pl-9 pr-4 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 font-mono w-44 sm:w-56"
            />
          </div>

          {/* Breach Simulation Button */}
          <button
            onClick={triggerBreachSimulation}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 hover:bg-rose-500/30 text-xs font-mono font-bold transition-all shadow-md shadow-rose-950 shrink-0"
          >
            <Zap className="w-3.5 h-3.5 animate-pulse text-rose-400" />
            <span>Simulate Threat Event</span>
          </button>
        </div>
      </div>

      {/* Incidents Table Container */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-900/90 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Threat Title & CVE</th>
                <th className="px-6 py-4">Target Infrastructure Node</th>
                <th className="px-6 py-4">Detection Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Containment Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredIncidents.length > 0 ? (
                filteredIncidents.map((inc) => (
                  <tr key={inc.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getSeverityBadge(inc.severity)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-white font-heading text-sm">{inc.title}</div>
                      <div className="text-slate-400 text-[11px] mt-0.5 max-w-md">{inc.desc}</div>
                      <span className="inline-block mt-1 text-[10px] text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30 font-bold">
                        {inc.cve}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-300 font-bold">
                      {inc.assetName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-400">
                      {inc.timestamp}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {inc.status === 'Active' ? (
                        <span className="flex items-center gap-1.5 text-rose-400 font-bold">
                          <span className="w-2 h-2 rounded-full bg-rose-500 pulse-dot"></span>
                          <span>ACTIVE THREAT</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>MITIGATED</span>
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      {inc.status === 'Active' ? (
                        <button
                          onClick={() => resolveIncident(inc.id)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-[11px] transition-all"
                        >
                          Contain & Resolve
                        </button>
                      ) : (
                        <span className="text-slate-500 text-[11px]">Resolved</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No incidents match your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
