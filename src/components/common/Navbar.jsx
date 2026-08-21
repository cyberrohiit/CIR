import React from 'react';
import { Shield, LayoutDashboard, Sliders, Users, Lock, LogOut, UserCheck } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function Navbar({ activeTab, setActiveTab }) {
  const { currentUser, logout, setIsAuthModalOpen } = useSecurity();

  return (
    <header className="sticky top-0 z-40 bg-[#070b16]/85 backdrop-blur-2xl border-b border-slate-800/80 shadow-lg shadow-black/40">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group hover-scale"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/50 group-hover:scale-110 transition-all duration-300">
              <Shield className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-white tracking-tight font-heading group-hover:text-cyan-300 transition-colors">
                Cyber<span className="text-cyan-400">Shield</span>
              </span>
              <span className="hidden sm:block text-[10px] text-cyan-400/80 font-mono tracking-widest uppercase">
                3D SOC Console
              </span>
            </div>
          </div>

          {/* Nav Tabs with Hover Effects */}
          <nav className="hidden md:flex items-center gap-2 ml-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover-lift ${
                activeTab === 'dashboard'
                  ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40 shadow-md shadow-cyan-950'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80 hover:border hover:border-slate-700'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-cyan-400" />
              <span>SOC Dashboard</span>
            </button>

            <button
              onClick={() => {
                if (!currentUser) {
                  setIsAuthModalOpen(true);
                } else {
                  setActiveTab('admin');
                }
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover-lift ${
                activeTab === 'admin'
                  ? 'bg-purple-500/15 text-purple-300 border border-purple-500/40 shadow-md shadow-purple-950'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80 hover:border hover:border-slate-700'
              }`}
            >
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Admin Command</span>
              {(!currentUser || currentUser.role !== 'System Administrator') && (
                <Lock className="w-3 h-3 text-amber-400 ml-0.5" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover-lift ${
                activeTab === 'users'
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 shadow-md shadow-emerald-950'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80 hover:border hover:border-slate-700'
              }`}
            >
              <Users className="w-4 h-4 text-emerald-400" />
              <span>User Directory</span>
            </button>
          </nav>
        </div>

        {/* Operational Status & User Auth */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/30 text-emerald-400 text-xs font-mono hover:border-emerald-400/60 hover:bg-emerald-900/40 transition-all cursor-pointer">
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot"></span>
            SYSTEM OPERATIONAL
          </div>

          {currentUser ? (
            <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 p-1.5 pl-3.5 rounded-xl hover:border-cyan-500/30 transition-all">
              <div className="text-right">
                <div className="text-xs font-bold text-slate-200 font-heading leading-tight">{currentUser.name}</div>
                <div className="text-[10px] text-cyan-400 font-mono leading-tight">{currentUser.role}</div>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/25 text-rose-400 hover:text-rose-300 transition-all hover:scale-105"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 hover:brightness-110 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95 transition-all"
            >
              <UserCheck className="w-4 h-4" />
              <span>Sign In Console</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
