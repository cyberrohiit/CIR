import React from 'react';
import { ShieldCheck, AlertTriangle, Activity, Server, ArrowUpRight } from 'lucide-react';
import { useSecurity } from '../../context/SecurityContext';

export default function StatsOverview() {
  const security = useSecurity() || {};
  const assets = security.assets || [];
  const incidentLogs = security.incidentLogs || [];
  const telemetryData = security.telemetryData || {};

  const activeAssetsCount = assets.filter(a => a && (a.status === 'Protected' || a.status === 'Active')).length;
  const activeAlertsCount = incidentLogs.filter(i => i && (i.status === 'Active' || i.status === 'Critical')).length;
  const avgUptime = '99.98%';
  const networkLoad = `${Math.round(telemetryData.networkLoad || 42)} Mbps`;

  const STAT_CARDS = [
    {
      id: 'assets',
      title: 'Protected Assets',
      value: `${activeAssetsCount} / ${assets.length}`,
      subtext: 'Infrastructure nodes online',
      icon: Server,
      iconColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30',
      hoverGlow: 'hover-glow-cyan',
      trend: '+12% this week'
    },
    {
      id: 'alerts',
      title: 'Active Security Breaches',
      value: activeAlertsCount,
      subtext: 'Critical threat incidents',
      icon: AlertTriangle,
      iconColor: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/30',
      hoverGlow: 'hover-glow-rose',
      trend: activeAlertsCount > 0 ? 'Action Needed' : 'All Clear'
    },
    {
      id: 'uptime',
      title: 'SOC Engine Uptime',
      value: avgUptime,
      subtext: 'TLS 1.3 encrypted cluster',
      icon: ShieldCheck,
      iconColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30',
      hoverGlow: 'hover-glow-emerald',
      trend: 'Zero Downtime'
    },
    {
      id: 'telemetry',
      title: 'Live Telemetry Bandwidth',
      value: networkLoad,
      subtext: 'Real-time packet stream',
      icon: Activity,
      iconColor: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      hoverGlow: 'hover-glow-purple',
      trend: 'Optimal Stream'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 my-6">
      {STAT_CARDS.map((card) => {
        const IconComponent = card.icon;
        return (
          <div
            key={card.id}
            className={`glass-panel p-5 rounded-2xl border ${card.borderColor} ${card.hoverGlow} hover-lift transition-all duration-300 cursor-pointer group flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bgColor} flex items-center justify-center border ${card.borderColor} group-hover:scale-110 transition-transform`}>
                <IconComponent className={`w-5 h-5 ${card.iconColor}`} />
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-slate-300 border border-slate-800 flex items-center gap-1 group-hover:border-cyan-400/50 transition-colors">
                <span>{card.trend}</span>
                <ArrowUpRight className="w-3 h-3 text-cyan-400" />
              </span>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-heading group-hover:text-cyan-300 transition-colors">
                {card.value}
              </div>
              <div className="text-xs font-bold text-slate-200 mt-1 font-heading">
                {card.title}
              </div>
              <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                {card.subtext}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
