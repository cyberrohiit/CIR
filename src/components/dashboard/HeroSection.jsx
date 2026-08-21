import React from 'react';
import { Radar, PlusCircle, Database, ShieldCheck, Zap } from 'lucide-react';
import HeroCyberGlobe from '../3d/HeroCyberGlobe';
import MatrixParticleCanvas from '../3d/MatrixParticleCanvas';
import { useSecurity } from '../../context/SecurityContext';

export default function HeroSection({ onAddAssetClick, onScanClick, onViewUsersClick }) {
  const { currentUser, setIsAuthModalOpen } = useSecurity();

  return (
    <section className="relative rounded-3xl overflow-hidden border border-cyan-500/30 bg-gradient-to-br from-[#0c1427]/45 via-[#070d1d]/35 to-[#040711]/45 backdrop-blur-xl shadow-2xl p-6 sm:p-10 my-6 transition-all duration-300 hover:border-cyan-400/50">
      {/* Background canvas effects */}
      <MatrixParticleCanvas />

      {/* Decorative Cyan Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Hero Content & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold hover:bg-cyan-500/25 transition-all cursor-pointer shadow-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 pulse-dot"></span>
            <Radar className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            <span>3D Spatial Threat Telemetry & SOC Engine</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-heading">
            Incident <span className="text-gradient-cyan">Response</span> & Security Command
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            Continuous automated telemetry monitoring, asset vulnerability protection, real-time cyber attack containment, and 3D spatial node visualization.
          </p>

          {/* Quick Actions Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                if (!currentUser) setIsAuthModalOpen(true);
                else onAddAssetClick();
              }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-cyan-500/25 hover:brightness-110 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Link New Infrastructure</span>
            </button>

            <button
              onClick={onScanClick}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/60 border border-cyan-500/40 text-cyan-300 font-bold text-xs sm:text-sm hover:bg-cyan-950/50 hover:border-cyan-300 hover:scale-105 active:scale-95 transition-all backdrop-blur-md"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>AI Vulnerability Scan</span>
            </button>

            <button
              onClick={onViewUsersClick}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/80 text-slate-300 font-semibold text-xs sm:text-sm hover:text-white hover:bg-slate-800/80 hover:border-purple-500/40 hover:scale-105 active:scale-95 transition-all backdrop-blur-md"
            >
              <Database className="w-4 h-4 text-purple-400" />
              <span>Access User Storage</span>
            </button>
          </div>

          {/* Feature Badges Row */}
          <div className="pt-4 border-t border-slate-800/60 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-emerald-500/40 transition-all">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>TLS 1.3 Encryption</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-cyan-500/40 transition-all">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Zero-Trust Protocol</span>
            </div>
            <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-purple-500/40 transition-all">
              <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
              <span>AI Threat AI-Bot</span>
            </div>
          </div>

        </div>

        {/* Right Column: 3D Interactive Globe & Generated SOC Preview Image */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
          
          {/* 3D Interactive Wireframe Globe */}
          <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-950/30 border border-cyan-500/30 relative shadow-inner hover:border-cyan-400/60 transition-all">
            <div className="absolute top-3 right-3 z-10 text-[10px] font-mono text-cyan-400 bg-cyan-950/70 px-2.5 py-1 rounded-md border border-cyan-500/30 backdrop-blur-md">
              WebGL 3D Orbit Node
            </div>
            <HeroCyberGlobe />
          </div>

          {/* Generated Image Thumbnail Card */}
          <div className="w-full mt-4 flex items-center gap-3 bg-slate-900/50 border border-slate-800/80 p-2.5 rounded-xl hover:border-cyan-500/40 transition-all backdrop-blur-md group cursor-pointer">
            <img
              src="/images/cyber_command_hub.jpg"
              alt="Cyber Command Operations Center"
              className="w-20 h-14 object-cover rounded-lg border border-cyan-500/30 shrink-0 group-hover:scale-105 transition-transform"
            />
            <div className="text-xs">
              <div className="font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">Primary Cyber Command Hub</div>
              <div className="text-[11px] text-slate-400 font-mono">SOC Node #01 • Real-time telemetry synced</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
