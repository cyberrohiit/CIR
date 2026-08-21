import React, { useState } from 'react';
import { Users, Search, Download, Shield, Eye, Mail, Calendar, Key, Server, FileText, CheckCircle2 } from 'lucide-react';
import { useSecurity } from '../context/SecurityContext';

export default function UserDirectoryPage() {
  const { users } = useSecurity();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const userList = Object.values(users);

  const filteredUsers = userList.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.clearance.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // CSV Export Handler
  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Role', 'Department', 'Clearance', 'Status', 'Joined Date', 'IP Address'];
    const rows = filteredUsers.map(u => [
      `"${u.name}"`, `"${u.email}"`, `"${u.role}"`, `"${u.department}"`, `"${u.clearance}"`, `"${u.status}"`, `"${u.joinedDate}"`, `"${u.ipAddress}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'cybershield_users_directory.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // JSON Export Handler
  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(filteredUsers, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'cybershield_users_directory.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-8 my-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-500/30 relative overflow-hidden bg-gradient-to-r from-emerald-950/30 via-slate-900 to-slate-950">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-950">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white font-heading">SOC Personnel & User Directory</h1>
              <p className="text-xs text-slate-400 font-mono">Centralized registry of security analysts, clearance tiers, and data storage</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white text-xs font-mono font-bold transition-all"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={exportJSON}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold shadow-lg shadow-emerald-500/20 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search personnel by name, email, or clearance..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
          />
        </div>

        <div className="text-xs font-mono text-slate-400">
          Showing <span className="text-emerald-400 font-bold">{filteredUsers.length}</span> personnel accounts
        </div>
      </div>

      {/* User Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((u) => (
          <div
            key={u.email}
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-white font-heading">{u.name}</h3>
                  <div className="text-xs text-cyan-400 font-mono mt-0.5">{u.email}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                  u.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {u.status}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-500">Role:</span>
                  <span className="font-bold">{u.role}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span className="text-slate-500">Department:</span>
                  <span>{u.department}</span>
                </div>
                <div className="flex items-center justify-between text-purple-300 font-bold">
                  <span className="text-slate-500">Clearance:</span>
                  <span>{u.clearance}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-500">Joined {u.joinedDate}</span>
              <button
                onClick={() => setSelectedUser(u)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-mono font-bold transition-all border border-emerald-500/40"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Full Profile</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* User Details Modal Drawer */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-lg p-6 sm:p-8 rounded-3xl border border-emerald-500/40 relative space-y-6">
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
            >
              ✕
            </button>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold text-xl font-heading shadow-xl">
                {selectedUser.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-heading">{selectedUser.name}</h3>
                <p className="text-xs text-cyan-400 font-mono">{selectedUser.email}</p>
              </div>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Role:</span>
                <span className="text-white font-bold">{selectedUser.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Department:</span>
                <span className="text-slate-200">{selectedUser.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Clearance Tier:</span>
                <span className="text-purple-400 font-bold">{selectedUser.clearance}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">IP Binding:</span>
                <span className="text-cyan-300">{selectedUser.ipAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account Status:</span>
                <span className="text-emerald-400 font-bold">{selectedUser.status}</span>
              </div>
            </div>

            {selectedUser.notes && (
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">SOC Analyst Notes</h4>
                <p className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
                  {selectedUser.notes}
                </p>
              </div>
            )}

            <button
              onClick={() => setSelectedUser(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono font-bold text-xs"
            >
              Close Profile Inspector
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
