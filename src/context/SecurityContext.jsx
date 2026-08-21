import React, { createContext, useContext, useState, useEffect } from 'react';

const SecurityContext = createContext();

const INITIAL_ALERTS = [
  { id: '1', level: 'critical', text: 'CVE-2026-9812: Remote Code Execution zero-day active in legacy web services' },
  { id: '2', level: 'warning', text: 'Global Ransomware alert: "CyberStorm" variant targeting API endpoints' },
  { id: '3', level: 'info', text: 'Security Advisory: Enforce MFA and update TLS 1.3 certificates across nodes' },
  { id: '4', level: 'critical', text: 'DDoS Amplification attack detected across EU edge datacenters' },
  { id: '5', level: 'warning', text: 'Credential stuffing campaign targeting cloud storage accounts' }
];

const INITIAL_USERS = {
  'admin@cybershield': {
    name: 'System Administrator',
    email: 'admin@cybershield',
    password: 'Admin@1992',
    role: 'System Administrator',
    department: 'Cyber Security Operations',
    clearance: 'Level 5 (Top Secret)',
    status: 'Active',
    joinedDate: '2025-01-15',
    ipAddress: '192.168.1.100',
    notes: 'Lead Security Administrator with full platform credentials.'
  },
  'analyst@cybershield.io': {
    name: 'Rohit Ghadge',
    email: 'analyst@cybershield.io',
    password: 'password123',
    role: 'Lead Threat Analyst',
    department: 'SOC Operations',
    clearance: 'Level 4 (Secret)',
    status: 'Active',
    joinedDate: '2025-06-20',
    ipAddress: '10.0.4.25',
    notes: 'Specializes in malware reverse engineering and log forensics.'
  },
  'sarah.connor@cybershield.io': {
    name: 'Sarah Connor',
    email: 'sarah.connor@cybershield.io',
    password: 'password123',
    role: 'Incident Responder',
    department: 'Threat Containment',
    clearance: 'Level 3 (Confidential)',
    status: 'Active',
    joinedDate: '2025-09-10',
    ipAddress: '10.0.4.88',
    notes: 'Primary handler for rapid threat mitigation.'
  },
  'alex.vance@cybershield.io': {
    name: 'Alex Vance',
    email: 'alex.vance@cybershield.io',
    password: 'password123',
    role: 'Infrastructure Specialist',
    department: 'DevOps Security',
    clearance: 'Level 3 (Confidential)',
    status: 'Active',
    joinedDate: '2026-02-01',
    ipAddress: '10.0.5.12',
    notes: 'Oversees firewall rules and network gateway routing.'
  }
};

const INITIAL_ASSETS = [
  { id: 'ast-1', name: 'Core Firewall 01', type: 'firewall', link: '192.168.1.1', monitoringActive: true, status: 'Healthy', latency: 14, cpu: 32, ram: 45 },
  { id: 'ast-2', name: 'Primary Web Gateway', type: 'website', link: 'https://cybershield.io', monitoringActive: true, status: 'Healthy', latency: 28, cpu: 58, ram: 62 },
  { id: 'ast-3', name: 'User Authentication DB', type: 'database', link: '10.0.2.15:5432', monitoringActive: true, status: 'Warning', latency: 45, cpu: 74, ram: 81 },
  { id: 'ast-4', name: 'SOC Telemetry Vault', type: 'server', link: '10.0.8.90', monitoringActive: true, status: 'Healthy', latency: 18, cpu: 22, ram: 38 }
];

const INITIAL_INCIDENTS = [
  { id: 'inc-101', title: 'SSH Brute Force Burst', assetId: 'ast-1', assetName: 'Core Firewall 01', severity: 'high', desc: 'Over 450 failed SSH authentication attempts from IP 185.220.101.5 within 2 minutes.', status: 'Active', timestamp: '10 mins ago', cve: 'CVE-2026-1102' },
  { id: 'inc-102', title: 'Elevated Query Latency', assetId: 'ast-3', assetName: 'User Authentication DB', severity: 'medium', desc: 'Database connection pool saturation causing 250ms query delay.', status: 'Active', timestamp: '25 mins ago', cve: 'CVE-2026-8841' },
  { id: 'inc-103', title: 'Zero-Day Packet Pattern', assetId: 'ast-2', assetName: 'Primary Web Gateway', severity: 'critical', desc: 'Anomalous payload signature detected targeting NGINX buffer parsing.', status: 'Active', timestamp: '1 hour ago', cve: 'CVE-2026-9812' },
  { id: 'inc-104', title: 'TLS Certificate Expiry Warning', assetId: 'ast-2', assetName: 'Primary Web Gateway', severity: 'low', desc: 'SSL Certificate expires in 14 days. Renewal queued.', status: 'Resolved', timestamp: '3 hours ago', cve: 'N/A' }
];

const LOG_SNIPPETS = [
  'Scanning port 443... TLS 1.3 handshake verified',
  'Firewall rule ID #884 applied for subnet 192.168.1.0/24',
  'IDS signature engine updated to v2026.08.21',
  'Packet inspection passed: 0 malformed headers',
  'Endpoint /api/v2/telemetry: 200 OK (latency 12ms)',
  'DDoS mitigation scrubbing node online',
  'Encrypted token payload verified via SHA-256',
  'Node heartbeat OK — memory allocation stable'
];

export const SecurityProvider = ({ children }) => {
  // Users state
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('cybershield_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  // Current user auth session
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('cybershield_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Assets state
  const [assets, setAssets] = useState(INITIAL_ASSETS);

  // Incidents state
  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS);

  // Alerts ticker state
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);

  // Live telemetry graphs state
  const [telemetryHistory, setTelemetryHistory] = useState({
    cpu: Array(15).fill(40),
    ram: Array(15).fill(55),
    network: Array(15).fill(25),
    latency: Array(15).fill(20)
  });

  // Live Terminal Logs
  const [terminalLogs, setTerminalLogs] = useState([
    '[INIT] CyberShield SOC Core initialized',
    '[INFO] System operational - 4 active monitors',
    '[NET] Threat telemetry stream synced'
  ]);

  // Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Save users & current user to localStorage
  useEffect(() => {
    localStorage.setItem('cybershield_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('cybershield_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('cybershield_current_user');
    }
  }, [currentUser]);

  // Simulated Telemetry Loop
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => (prev || []).map(ast => {
        if (!ast || !ast.monitoringActive) return ast;
        const cpuDelta = Math.floor(Math.random() * 11) - 5;
        const ramDelta = Math.floor(Math.random() * 7) - 3;
        const newCpu = Math.min(99, Math.max(10, ast.cpu + cpuDelta));
        const newRam = Math.min(99, Math.max(20, ast.ram + ramDelta));
        const newLat = Math.min(180, Math.max(8, ast.latency + Math.floor(Math.random() * 9) - 4));
        const status = newCpu > 85 ? 'Critical' : newCpu > 65 ? 'Warning' : 'Healthy';
        return { ...ast, cpu: newCpu, ram: newRam, latency: newLat, status };
      }));

      setTelemetryHistory(prev => ({
        cpu: [...(prev.cpu || []).slice(1), Math.floor(Math.random() * 40) + 30],
        ram: [...(prev.ram || []).slice(1), Math.floor(Math.random() * 30) + 50],
        network: [...(prev.network || []).slice(1), Math.floor(Math.random() * 60) + 20],
        latency: [...(prev.latency || []).slice(1), Math.floor(Math.random() * 35) + 10]
      }));

      if (Math.random() > 0.4) {
        const randomLog = LOG_SNIPPETS[Math.floor(Math.random() * LOG_SNIPPETS.length)];
        const timestamp = new Date().toLocaleTimeString();
        setTerminalLogs(prev => [`[${timestamp}] ${randomLog}`, ...(prev || []).slice(0, 30)]);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Auth Functions
  const login = (email, password) => {
    const trimmed = email.trim();
    const user = users[trimmed];
    if (user && user.password === password) {
      setCurrentUser(user);
      setIsAuthModalOpen(false);
      return { success: true, message: `Welcome back, Commander ${user.name}` };
    }
    return { success: false, message: 'Invalid CyberShield credentials. Check email or password.' };
  };

  const signup = (name, email, password) => {
    const trimmed = email.trim();
    if (users[trimmed]) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const newUser = {
      name,
      email: trimmed,
      password,
      role: 'Threat Analyst',
      department: 'SOC Operations',
      clearance: 'Level 2 (Internal)',
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0],
      ipAddress: '10.0.' + Math.floor(Math.random() * 250) + '.' + Math.floor(Math.random() * 250),
      notes: 'Self-registered SOC analyst.'
    };
    setUsers(prev => ({ ...prev, [trimmed]: newUser }));
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    return { success: true, message: 'CyberShield Security Account Created Successfully!' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Asset Handlers
  const addAsset = (name, type, link) => {
    const newAsset = {
      id: `ast-${Date.now()}`,
      name,
      type,
      link,
      monitoringActive: true,
      status: 'Healthy',
      latency: Math.floor(Math.random() * 25) + 10,
      cpu: Math.floor(Math.random() * 30) + 20,
      ram: Math.floor(Math.random() * 40) + 30
    };
    setAssets(prev => [newAsset, ...(prev || [])]);
  };

  const toggleAssetMonitoring = (id) => {
    setAssets(prev => (prev || []).map(ast => ast.id === id ? { ...ast, monitoringActive: !ast.monitoringActive } : ast));
  };

  const deleteAsset = (id) => {
    setAssets(prev => (prev || []).filter(ast => ast.id !== id));
  };

  // Incident Handlers
  const resolveIncident = (id) => {
    setIncidents(prev => (prev || []).map(inc => inc.id === id ? { ...inc, status: 'Resolved' } : inc));
  };

  const addSimulatedIncident = (title, severity, desc, assetName = 'Core Firewall 01') => {
    const newInc = {
      id: `inc-${Date.now()}`,
      title,
      assetId: 'ast-1',
      assetName,
      severity,
      desc,
      status: 'Active',
      timestamp: 'Just now',
      cve: `CVE-2026-${Math.floor(Math.random() * 8000 + 1000)}`
    };
    setIncidents(prev => [newInc, ...(prev || [])]);
  };

  // User Management Admin Handlers
  const updateUserClearance = (email, clearance) => {
    setUsers(prev => {
      if (!prev[email]) return prev;
      return {
        ...prev,
        [email]: { ...prev[email], clearance }
      };
    });
  };

  const toggleUserStatus = (email) => {
    setUsers(prev => {
      if (!prev[email]) return prev;
      const current = prev[email].status;
      return {
        ...prev,
        [email]: { ...prev[email], status: current === 'Active' ? 'Suspended' : 'Active' }
      };
    });
  };

  return (
    <SecurityContext.Provider value={{
      users: users || {},
      currentUser,
      assets: assets || [],
      incidents: incidents || [],
      incidentLogs: incidents || [],
      alerts: alerts || [],
      telemetryHistory: telemetryHistory || {},
      telemetryData: { networkLoad: 42, ...(telemetryHistory || {}) },
      terminalLogs: terminalLogs || [],
      isAuthModalOpen,
      setIsAuthModalOpen,
      login,
      signup,
      logout,
      addAsset,
      toggleAssetMonitoring,
      deleteAsset,
      resolveIncident,
      addSimulatedIncident,
      updateUserClearance,
      toggleUserStatus
    }}>
      {children}
    </SecurityContext.Provider>
  );
};

export const useSecurity = () => useContext(SecurityContext) || {};
