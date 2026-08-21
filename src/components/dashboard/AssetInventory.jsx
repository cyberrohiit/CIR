import React, { useState } from 'react';
import { Server, Globe, Database, Shield, Radio, Trash2, Plus, Search, ExternalLink, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function AssetInventory({ isFormOpen, setIsFormOpen }) {
  const { assets, addAsset, toggleAssetMonitoring, deleteAsset, currentUser, setIsAuthModalOpen } = useSecurity();

  const [name, setName] = useState('');
  const [type, setType] = useState('server');
  const [link, setLink] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }
    if (!name || !link) return;
    addAsset(name, type, link);
    setName('');
    setLink('');
    setIsFormOpen(false);
  };

  const filteredAssets = assets.filter(ast =>
    ast.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ast.link.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ast.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getAssetIcon = (t) => {
    switch (t) {
      case 'website': return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'database': return <Database className="w-5 h-5 text-amber-400" />;
      case 'firewall': return <Shield className="w-5 h-5 text-rose-400" />;
      default: return <Server className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-6 my-8">
      
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-heading flex items-center gap-2">
            <Server className="w-5 h-5 text-cyan-400" />
            <span>Infrastructure Asset Inventory</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono">Linked server nodes, firewalls, websites, and database clusters</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search assets..."
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 font-mono w-48 sm:w-64"
            />
          </div>

          {/* Add Asset Toggle */}
          <button
            onClick={() => {
              if (!currentUser) setIsAuthModalOpen(true);
              else setIsFormOpen(!isFormOpen);
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{isFormOpen ? 'Close Form' : 'Register Asset'}</span>
          </button>
        </div>
      </div>

      {/* Add Asset Registration Form */}
      {isFormOpen && (
        <form onSubmit={handleFormSubmit} className="glass-panel p-6 rounded-2xl border border-cyan-500/40 space-y-4 animate-fade-in">
          <h3 className="text-sm font-bold text-cyan-300 font-mono uppercase tracking-wider">Register New Security Infrastructure Node</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Asset Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. EU Edge Load Balancer"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Infrastructure Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
              >
                <option value="server">Server / VM</option>
                <option value="website">Web Application / API</option>
                <option value="database">Database Cluster</option>
                <option value="firewall">Core Firewall</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">IP Address / Endpoint Link</label>
              <input
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="e.g. 192.168.1.50 or https://api.site"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold shadow-md shadow-cyan-500/20"
            >
              Confirm Registration
            </button>
          </div>
        </form>
      )}

      {/* Asset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredAssets.map((ast) => (
          <div
            key={ast.id}
            className={`glass-panel p-5 rounded-2xl border transition-all hover:scale-[1.02] ${
              ast.monitoringActive ? 'border-slate-800 hover:border-cyan-500/50' : 'border-slate-800/50 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                {getAssetIcon(ast.type)}
              </div>
              
              <div className="flex items-center gap-1.5">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                  ast.status === 'Healthy' ? 'bg-emerald-500/20 text-emerald-400' :
                  ast.status === 'Warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {ast.status}
                </span>

                <button
                  onClick={() => deleteAsset(ast.id)}
                  className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Remove Asset"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-sm font-bold text-white font-heading">{ast.name}</h3>
              <div className="text-[11px] text-cyan-400 font-mono flex items-center gap-1 mt-0.5 truncate">
                <ExternalLink className="w-3 h-3 shrink-0" />
                <span className="truncate">{ast.link}</span>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div>
                <div className="text-slate-500 text-[10px]">CPU</div>
                <div className="font-bold text-slate-200">{ast.cpu}%</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">RAM</div>
                <div className="font-bold text-slate-200">{ast.ram}%</div>
              </div>
              <div>
                <div className="text-slate-500 text-[10px]">LATENCY</div>
                <div className="font-bold text-emerald-400">{ast.latency}ms</div>
              </div>
            </div>

            {/* Monitoring Toggle */}
            <div className="mt-4 pt-2 flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-400">Live Monitor:</span>
              <button
                onClick={() => toggleAssetMonitoring(ast.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  ast.monitoringActive
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                <Radio className={`w-3 h-3 ${ast.monitoringActive ? 'animate-pulse text-emerald-400' : ''}`} />
                <span>{ast.monitoringActive ? 'ACTIVE' : 'PAUSED'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
