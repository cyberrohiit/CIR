import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, Activity, Lock, Terminal, Cpu } from 'lucide-react';
import Strands from '../common/Strands';
import HolographicCyberVault3D from '../3d/HolographicCyberVault3D';
import { useSecurity } from '../../context/SecurityContext';

export default function StrandsHeroSection({ onAddAssetClick, onScanClick, onViewUsersClick }) {
  const security = useSecurity() || {};
  const currentUser = security.currentUser || null;
  const setIsAuthModalOpen = security.setIsAuthModalOpen || (() => {});

  return (
    <div className="relative w-full rounded-3xl overflow-hidden my-4 border border-cyan-500/30 bg-transparent text-white font-sans antialiased shadow-2xl min-h-[480px] sm:min-h-[560px] flex flex-col justify-between p-6 sm:p-10">
      
      {/* React Bits Strands Component Background - Fully Transparent Base */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-100">
        <Strands
          colors={["#F97316", "#7C3AED", "#06B6D4"]}
          count={3}
          speed={0.5}
          amplitude={1}
          waviness={1}
          thickness={0.7}
          glow={2.6}
          taper={3}
          spread={1}
          intensity={0.6}
          saturation={1.5}
          opacity={1}
          scale={1.5}
          glass={false}
          refraction={1}
          dispersion={1}
          glassSize={1}
        />
      </div>

      {/* Content Foreground: Responsive 2-Column Layout */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
        
        {/* Left Column: Text & Call-To-Actions */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 text-xs font-mono font-bold backdrop-blur-md shadow-lg shadow-cyan-500/20">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            <Activity className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            <span>WebGL 3D Holographic Vault (Interactive)</span>
          </div>

          {/* Hero Title & Subtitle */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold text-white tracking-tight leading-[1.05] font-heading drop-shadow-2xl"
            >
              Welcome to <span className="text-gradient-cyan">CyberShield</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base sm:text-xl text-cyan-200 font-mono font-medium leading-relaxed max-w-2xl drop-shadow-xl"
            >
              The frontline defense against digital threats. Continuous 3D spatial telemetry, zero-trust incident containment & AI threat intelligence.
            </motion.p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => {
                if (!currentUser) setIsAuthModalOpen(true);
                else if (onAddAssetClick) onAddAssetClick();
              }}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-cyan-500/40 hover:brightness-110 hover:shadow-cyan-400/60 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Shield className="w-4 h-4 fill-current" />
              <span>Link Infrastructure Node</span>
            </button>

            <button
              onClick={onScanClick}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-slate-950/40 border border-cyan-400/50 text-cyan-300 font-extrabold text-sm hover:bg-cyan-950/60 hover:border-cyan-300 hover:scale-105 active:scale-95 transition-all backdrop-blur-md cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Launch AI Security Scan</span>
            </button>
          </div>

          {/* Feature Tech Badges */}
          <div className="flex items-center gap-4 pt-2 font-mono text-xs text-slate-300">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/40 border border-cyan-500/30 backdrop-blur-md">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span>TLS 1.3 Vault</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/40 border border-cyan-500/30 backdrop-blur-md">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>OGL 3D Shader</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/40 border border-purple-500/30 backdrop-blur-md">
              <Cpu className="w-3.5 h-3.5 text-purple-400" />
              <span>3D Quantum Core</span>
            </div>
          </div>

        </div>

        {/* Right Column: New 3D Holographic Cyber Vault */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
          <HolographicCyberVault3D />
        </div>

      </div>

    </div>
  );
}
