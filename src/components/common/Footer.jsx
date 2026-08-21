import React from 'react';
import { Shield, Activity, Globe, Lock, Cpu, Sliders, Users } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function Footer({ setActiveTab }) {
  const { setIsAuthModalOpen } = useSecurity();

  const handleNav = (tab) => {
    if (setActiveTab) setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-slate-800/80 bg-[#050812]/60 backdrop-blur-xl text-slate-400 text-xs py-12 relative overflow-hidden z-10">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Col */}
        <div className="space-y-3">
          <div
            onClick={() => handleNav('dashboard')}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-md shadow-cyan-500/30">
              <Shield className="w-4 h-4" />
            </div>
            <span className="text-lg font-extrabold text-white font-heading group-hover:text-cyan-400 transition-colors">
              CyberShield
            </span>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Continuous threat telemetry, real-time asset protection, automated incident containment, and 3D spatial SOC command.
          </p>
        </div>

        {/* Security Modules - Connected Links */}
        <div>
          <h4 className="text-white font-bold mb-3 font-heading uppercase tracking-wider text-[11px]">SOC Command Suite</h4>
          <ul className="space-y-2 text-slate-400 font-mono">
            <li
              onClick={() => handleNav('dashboard')}
              className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Activity className="w-3.5 h-3.5 text-cyan-400" /> Live Threat Telemetry
            </li>
            <li
              onClick={() => handleNav('dashboard')}
              className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" /> 3D Radar Vector Engine
            </li>
            <li
              onClick={() => handleNav('dashboard')}
              className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Lock className="w-3.5 h-3.5 text-purple-400" /> Zero-Day Vulnerability Patcher
            </li>
            <li
              onClick={() => handleNav('dashboard')}
              className="hover:text-cyan-400 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Cpu className="w-3.5 h-3.5 text-rose-400" /> CyberAI Analyst Engine
            </li>
          </ul>
        </div>

        {/* Threat Intelligence - Connected Clearance Links */}
        <div>
          <h4 className="text-white font-bold mb-3 font-heading uppercase tracking-wider text-[11px]">Clearance Protocol</h4>
          <ul className="space-y-2 text-slate-400 font-mono">
            <li
              onClick={() => handleNav('admin')}
              className="hover:text-purple-300 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Sliders className="w-3.5 h-3.5 text-purple-400" /> Level 5: Top Secret (Admin)
            </li>
            <li
              onClick={() => handleNav('users')}
              className="hover:text-emerald-300 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" /> Level 4: SOC Lead Analyst
            </li>
            <li
              onClick={() => handleNav('users')}
              className="hover:text-emerald-300 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" /> Level 3: Incident Responder
            </li>
            <li
              onClick={() => handleNav('users')}
              className="hover:text-emerald-300 cursor-pointer transition-colors flex items-center gap-1.5 hover:translate-x-1 duration-200"
            >
              <Users className="w-3.5 h-3.5 text-emerald-400" /> Level 2: Internal Auditor
            </li>
          </ul>
        </div>

        {/* System Status */}
        <div>
          <h4 className="text-white font-bold mb-3 font-heading uppercase tracking-wider text-[11px]">Node Connectivity</h4>
          <div
            onClick={() => handleNav('dashboard')}
            className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 space-y-2 font-mono text-[11px] hover:border-cyan-500/40 transition-all cursor-pointer hover-scale"
          >
            <div className="flex justify-between items-center text-emerald-400">
              <span>EU Edge Node:</span>
              <span className="font-bold">14ms OK</span>
            </div>
            <div className="flex justify-between items-center text-emerald-400">
              <span>US East Vault:</span>
              <span className="font-bold">28ms OK</span>
            </div>
            <div className="flex justify-between items-center text-cyan-400">
              <span>AI Core Model:</span>
              <span className="font-bold">Ready</span>
            </div>
          </div>
        </div>

      </div>

      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono">
        <div>© 2026 CyberShield Inc. All Security Systems Operational.</div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span onClick={() => handleNav('dashboard')} className="hover:text-cyan-400 cursor-pointer transition-colors">Security Policy</span>
          <span>•</span>
          <span onClick={() => handleNav('dashboard')} className="hover:text-cyan-400 cursor-pointer transition-colors">TLS 1.3 Certified</span>
          <span>•</span>
          <span onClick={() => handleNav('dashboard')} className="hover:text-cyan-400 cursor-pointer transition-colors">SOC2 Type II</span>
        </div>
      </div>
    </footer>
  );
}
