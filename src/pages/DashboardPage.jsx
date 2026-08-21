import React, { useState } from 'react';
import StrandsHeroSection from '../components/dashboard/StrandsHeroSection';
import HeroSection from '../components/dashboard/HeroSection';
import StatsOverview from '../components/dashboard/StatsOverview';
import AssetInventory from '../components/dashboard/AssetInventory';
import LiveTelemetryMonitors from '../components/dashboard/LiveTelemetryMonitors';
import IncidentLog from '../components/dashboard/IncidentLog';
import VulnerabilityScanner from '../components/soc/VulnerabilityScanner';
import GlobalThreatMap from '../components/soc/GlobalThreatMap';
import MalwareSandbox from '../components/soc/MalwareSandbox';
import MitreAttackMatrix from '../components/soc/MitreAttackMatrix';
import HoneypotDeception from '../components/soc/HoneypotDeception';
import PhishingDomainDetector from '../components/soc/PhishingDomainDetector';
import AIThreatAssistant from '../components/soc/AIThreatAssistant';
import { LayoutGrid, Server, Activity, AlertTriangle, ShieldCheck, Zap, Bug, Radio, Mail } from 'lucide-react';

export default function DashboardPage({ setActiveTab }) {
  const [activeConsoleView, setActiveConsoleView] = useState('all'); // 'all' | 'assets' | 'telemetry' | 'incidents' | 'scanner' | 'sandbox' | 'mitre' | 'honeypot' | 'phishing'
  const [isAssetFormOpen, setIsAssetFormOpen] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* WebGL Strands Hero Component from React Bits */}
      <StrandsHeroSection
        onAddAssetClick={() => {
          setActiveConsoleView('assets');
          setIsAssetFormOpen(true);
        }}
        onScanClick={() => setActiveConsoleView('scanner')}
        onViewUsersClick={() => setActiveTab('users')}
      />

      {/* Main SOC Command Hero Section */}
      <HeroSection
        onAddAssetClick={() => {
          setActiveConsoleView('assets');
          setIsAssetFormOpen(true);
        }}
        onScanClick={() => setActiveConsoleView('scanner')}
        onViewUsersClick={() => setActiveTab('users')}
      />

      {/* Stats Overview */}
      <StatsOverview />

      {/* Sub-Navigation Console Switcher */}
      <div className="glass-panel p-2 rounded-2xl border border-slate-800 flex items-center justify-between overflow-x-auto gap-2">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setActiveConsoleView('all')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'all'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>All-in-One Console</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('assets')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'assets'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>Asset Inventory</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('telemetry')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'telemetry'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Live Telemetry</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('incidents')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'incidents'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Incident Log</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('scanner')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'scanner'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Vulnerability Patcher</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('sandbox')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'sandbox'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Bug className="w-4 h-4 text-rose-400" />
            <span>Malware Sandbox</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('mitre')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'mitre'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>MITRE ATT&CK Matrix</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('honeypot')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'honeypot'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Radio className="w-4 h-4 text-amber-400" />
            <span>HoneyPots</span>
          </button>

          <button
            onClick={() => setActiveConsoleView('phishing')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all shrink-0 ${
              activeConsoleView === 'phishing'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>Phishing Detector</span>
          </button>
        </div>
      </div>

      {/* Conditional Console Modules */}
      {(activeConsoleView === 'all' || activeConsoleView === 'scanner') && (
        <VulnerabilityScanner />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'sandbox') && (
        <MalwareSandbox />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'mitre') && (
        <MitreAttackMatrix />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'honeypot') && (
        <HoneypotDeception />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'phishing') && (
        <PhishingDomainDetector />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'assets') && (
        <AssetInventory isFormOpen={isAssetFormOpen} setIsFormOpen={setIsAssetFormOpen} />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'telemetry') && (
        <LiveTelemetryMonitors />
      )}

      {activeConsoleView === 'all' && (
        <GlobalThreatMap />
      )}

      {(activeConsoleView === 'all' || activeConsoleView === 'incidents') && (
        <IncidentLog />
      )}

      {/* Floating AI Cyber Assistant Widget */}
      <AIThreatAssistant />

    </div>
  );
}
