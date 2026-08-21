import React from 'react';
import OrbitImages from './OrbitImages';
import { Shield } from 'lucide-react';

const CYBER_IMAGES = [
  '/images/cyber_command_hub.jpg',
  '/images/threat_matrix_core.jpg',
  '/images/server_infrastructure.jpg',
  '/images/cyber_lock_shield.jpg',
  '/images/holographic_radar.jpg',
  '/images/cyber_chip_processor.jpg'
];

export default function OrbitShowcaseSection() {
  return (
    <section className="relative my-8 w-full aspect-[16/9] max-h-[560px] rounded-3xl overflow-hidden glass-panel border border-cyan-500/30 bg-gradient-to-b from-[#080e1e] via-[#050914] to-[#040710] shadow-2xl flex flex-col justify-between p-4 sm:p-6">
      
      {/* Section Header */}
      <div className="text-center max-w-lg mx-auto space-y-1 z-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 pulse-dot"></span>
          <span>3D Orbital Telemetry Matrix (16:9)</span>
        </div>
        <h3 className="text-base sm:text-xl font-bold text-white font-heading">
          Threat <span className="text-gradient-cyan">Orbital Radar</span>
        </h3>
      </div>

      {/* OrbitImages Component Container - 16:9 Ratio Scaled */}
      <div className="w-full flex-1 flex items-center justify-center relative min-h-0">
        
        {/* Glow ambient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-emerald-500/5 to-purple-500/5 blur-3xl pointer-events-none"></div>

        <OrbitImages
          images={CYBER_IMAGES}
          altPrefix="CyberSecurity Node"
          shape="ellipse"
          baseWidth={1200}
          radiusX={400}
          radiusY={140}
          rotation={-5}
          duration={24}
          itemSize={76}
          responsive={true}
          showPath={true}
          pathColor="rgba(6, 182, 212, 0.25)"
          pathWidth={1.5}
          centerContent={
            <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 rounded-2xl bg-slate-950/85 border border-cyan-500/40 backdrop-blur-xl shadow-xl shadow-cyan-500/20 max-w-[190px] hover:border-cyan-400 transition-all hover-scale">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-md shadow-cyan-500/40 mb-1">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-xs font-bold text-white font-heading">SOC Cyber Core</h4>
              <div className="mt-1 flex items-center gap-1.5 text-[9px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse"></span>
                16:9 MATRIX SYNCHRONIZED
              </div>
            </div>
          }
        />
      </div>

    </section>
  );
}
