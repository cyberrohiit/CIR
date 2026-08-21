// ============================================
// CyberShield — Incident Response & Security Operations
// Shared Core JavaScript Application Logic
// ============================================

// ===================== GLOBAL STATE =====================
let currentUser = null;
let threatData = [];

// Default Cybersecurity Alerts for Top Ticker Marquee Carousel
const DEFAULT_ALERTS = [
  { id: '1', level: 'critical', text: 'CVE-2026-9812: Remote Code Execution zero-day active in legacy web services' },
  { id: '2', level: 'warning', text: 'Global Ransomware alert: "CyberStorm" variant targeting API endpoints' },
  { id: '3', level: 'info', text: 'Security Advisory: Enforce MFA and update TLS 1.3 certificates across nodes' },
  { id: '4', level: 'critical', text: 'DDoS Amplification attack detected across EU edge datacenters' },
  { id: '5', level: 'warning', text: 'Credential stuffing campaign targeting cloud storage accounts' }
];

const LOG_MESSAGES = [
  'Scanning port 443...', 'Firewall rules validated', 'Traffic analysis: nominal',
  'TLS handshake verified', 'DNS resolution OK', 'Packet inspection passed',
  'Certificate valid until 2027', 'No anomalies detected', 'Heartbeat received',
  'Endpoint /api/health: 200 OK', 'Bandwidth within threshold', 'IDS signature update applied'
];

// ===================== INITIALIZATION =====================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons if available
  if (window.lucide) {
    lucide.createIcons();
  }

  // Initialize Global Cybersecurity Background Canvas & Effects across all pages
  initGlobalCyberBackground();

  // Check saved session & render navbar state
  checkAuthSession();

  // Initialize Top Alert Ticker Marquee
  renderAlertTicker();

  // Initialize Hero Cyber Radar Canvas Animation
  if (document.getElementById('cyber-hero-canvas')) {
    initCyberHeroCanvas();
  }

  // Start Background Animations & Simulators
  if (document.getElementById('matrix-bg')) {
    setInterval(createMatrixChar, 140);
  }
  if (document.getElementById('per-asset-monitors')) {
    setInterval(simulateScan, 2500);
    setInterval(updateAllGraphs, 900);
    setInterval(updateThreatGraph, 1200);
  }

  // Update UI stats if on main page
  updateStats();
});

// ===================== DATA STORAGE HELPERS =====================
function getUsers() {
  const raw = localStorage.getItem('cybershield_users');
  let users = raw ? JSON.parse(raw) : {};

  const adminAccount = {
    name: 'System Administrator',
    email: 'admin@cybershield',
    password: 'Admin@1992',
    role: 'System Administrator',
    department: 'Cyber Security Operations',
    clearance: 'Level 5 (Top Secret)',
    status: 'Active',
    joinedDate: '2025-01-15',
    ipAddress: '192.168.1.100',
    notes: 'Lead Security Administrator with full platform credentials.',
    assets: [
      { name: 'Core Firewall 01', type: 'firewall', link: '192.168.1.1', monitoringActive: true },
      { name: 'Primary Web Gateway', type: 'website', link: 'https://cybershield.io', monitoringActive: true }
    ],
    incidents: [
      { name: 'Suspicious Login Surge', severity: 'medium', desc: 'Multiple failed SSH login attempts from external subnet.', date: '2026-08-01' }
    ]
  };

  users['admin@cybershield'] = adminAccount;
  users['admin@cybershield.io'] = { ...adminAccount, email: 'admin@cybershield.io' };

  if (!users['analyst@cybershield.io']) {
    users['analyst@cybershield.io'] = {
      name: 'Rohit Ghadge',
      email: 'analyst@cybershield.io',
      password: 'password123',
      role: 'Lead Threat Analyst',
      department: 'SOC Operations',
      clearance: 'Level 4 (Secret)',
      status: 'Active',
      joinedDate: '2025-06-20',
      ipAddress: '10.0.4.25',
      notes: 'Specializes in malware reverse engineering and log forensics.',
      assets: [
        { name: 'Database Cluster 02', type: 'database', link: '10.0.4.50', monitoringActive: true }
      ],
      incidents: []
    };
  }

  localStorage.setItem('cybershield_users', JSON.stringify(users));
  return users;
}

function saveUsers(users) {
  localStorage.setItem('cybershield_users', JSON.stringify(users));
}

function getAlerts() {
  const raw = localStorage.getItem('cybershield_alerts');
  if (raw) return JSON.parse(raw);
  localStorage.setItem('cybershield_alerts', JSON.stringify(DEFAULT_ALERTS));
  return DEFAULT_ALERTS;
}

function saveAlerts(alerts) {
  localStorage.setItem('cybershield_alerts', JSON.stringify(alerts));
  renderAlertTicker();
}

function getSystemStatus() {
  return localStorage.getItem('cybershield_system_status') || 'Operational';
}

function setSystemStatus(status) {
  localStorage.setItem('cybershield_system_status', status);
  updateSystemAlertBar();
}

// ===================== AUTH & SESSION MANAGEMENT =====================
function openAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.style.display = 'flex';
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.style.display = 'none';
}

function requireAuth(callback) {
  if (currentUser) {
    if (callback) callback();
  } else {
    showToast('Please sign in or create an account to link assets or report incidents', 'warning');
    openAuthModal();
  }
}

function checkAuthSession() {
  const savedEmail = sessionStorage.getItem('cybershield_session');
  const authModal = document.getElementById('auth-modal');
  const appMain = document.getElementById('app-main');
  const navAuth = document.getElementById('nav-auth-container');
  const navAdmin = document.getElementById('nav-admin-link');

  if (savedEmail) {
    const users = getUsers();
    if (users[savedEmail]) {
      currentUser = { ...users[savedEmail] };
      
      if (navAuth) {
        navAuth.innerHTML = `
          <span class="text-xs font-semibold text-gray-300 hidden sm:inline">${currentUser.name} (${currentUser.role || 'User'})</span>
          <button onclick="logout()" class="btn-ghost text-xs flex items-center gap-1.5">
            <i data-lucide="log-out" style="width:14px;height:14px"></i> Sign Out
          </button>
        `;
      }

      if (navAdmin) {
        if (currentUser.role === 'System Administrator') {
          navAdmin.style.display = 'inline-flex';
        } else {
          navAdmin.style.display = 'none';
        }
      }

      if (authModal) authModal.style.display = 'none';
      if (appMain) appMain.style.display = 'block';

      renderUserAssets();
      renderPerAssetMonitors();
      renderUserIncidents();
      if (window.lucide) lucide.createIcons();
      return;
    }
  }

  // Guest Mode (Direct access allowed without automatic modal block)
  currentUser = null;
  if (authModal) authModal.style.display = 'none';
  if (appMain) appMain.style.display = 'block';

  if (navAdmin) navAdmin.style.display = 'none';
  if (navAuth) {
    navAuth.innerHTML = `
      <button onclick="openAuthModal()" class="btn-primary text-xs flex items-center gap-1.5 py-1.5 px-3">
        <i data-lucide="log-in" style="width:14px;height:14px"></i> Sign In / Register
      </button>
    `;
  }

  renderUserAssets();
  renderPerAssetMonitors();
  renderUserIncidents();
  if (window.lucide) lucide.createIcons();
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  if (tab === 'login') {
    document.getElementById('tab-login').classList.add('active');
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('signup-form').style.display = 'none';
  } else {
    document.getElementById('tab-signup').classList.add('active');
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const password = document.getElementById('login-password').value;
  const users = getUsers();

  if (users[email] && users[email].password === password) {
    currentUser = { ...users[email] };
    sessionStorage.setItem('cybershield_session', email);
    showToast('Welcome back, ' + currentUser.name + '!', 'success');
    checkAuthSession();
  } else {
    showToast('Invalid email or password', 'error');
  }
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim().toLowerCase();
  const password = document.getElementById('signup-password').value;
  const confirm = document.getElementById('signup-confirm').value;

  if (password !== confirm) {
    showToast('Passwords do not match', 'error');
    return;
  }

  const users = getUsers();
  if (users[email]) {
    showToast('An account with this email already exists', 'error');
    return;
  }

  const newUser = {
    name,
    email,
    password,
    role: 'Security Specialist',
    department: 'Incident Response',
    clearance: 'Level 1 (Basic)',
    status: 'Active',
    joinedDate: new Date().toISOString().split('T')[0],
    ipAddress: '127.0.0.1',
    notes: 'Registered via web portal.',
    assets: [],
    incidents: []
  };

  users[email] = newUser;
  saveUsers(users);
  currentUser = { ...newUser };
  sessionStorage.setItem('cybershield_session', email);
  showToast('Account created successfully!', 'success');
  checkAuthSession();
}

function logout() {
  sessionStorage.removeItem('cybershield_session');
  currentUser = null;
  showToast('Signed out successfully', 'info');
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 500);
}

// ===================== TOP ALERT TICKER MARQUEE =====================
function renderAlertTicker() {
  const container = document.getElementById('ticker-scroll-content');
  if (!container) return;

  const alerts = getAlerts();
  if (alerts.length === 0) {
    container.innerHTML = '<span class="ticker-item"><span class="ticker-tag tag-info">INFO</span> All threats mitigated — No active advisories</span>';
    return;
  }

  let html = '';
  const renderItem = (a) => `
    <div class="ticker-item">
      <span class="ticker-tag tag-${a.level || 'info'}">${(a.level || 'info').toUpperCase()}</span>
      <span>${a.text}</span>
    </div>
  `;

  alerts.forEach(a => { html += renderItem(a); });
  alerts.forEach(a => { html += renderItem(a); });

  container.innerHTML = html;
}

// ===================== TOAST NOTIFICATION SYSTEM =====================
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = 'info';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'alert-triangle';
  if (type === 'warning') icon = 'alert-circle';

  toast.innerHTML = `
    <i data-lucide="${icon}" style="width:18px;height:18px;flex-shrink:0;"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(50px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ===================== ASSET MANAGEMENT & MONITORS =====================
function getAssetTypeDetails(type) {
  const map = {
    mobile: { label: 'Mobile Device', icon: 'smartphone', color: 'text-indigo-400' },
    cloud: { label: 'Cloud Infrastructure', icon: 'cloud', color: 'text-sky-400' },
    database: { label: 'Database Server', icon: 'database', color: 'text-amber-400' },
    api: { label: 'API Endpoint', icon: 'code-2', color: 'text-emerald-400' },
    workstation: { label: 'Workstation', icon: 'laptop', color: 'text-purple-400' },
    server: { label: 'Linux/Windows Server', icon: 'server', color: 'text-cyan-400' },
    website: { label: 'Web Gateway', icon: 'globe', color: 'text-teal-400' },
    firewall: { label: 'Core Firewall', icon: 'shield-check', color: 'text-rose-400' },
    router: { label: 'Border Router', icon: 'wifi', color: 'text-blue-400' },
    device: { label: 'IoT / ICS Device', icon: 'cpu', color: 'text-pink-400' }
  };
  return map[type] || { label: type || 'Infrastructure', icon: 'server', color: 'text-cyan-400' };
}

function toggleAssetForm() {
  const form = document.getElementById('asset-form');
  if (form) {
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
  }
}

function handleAddAsset(e) {
  e.preventDefault();
  if (!currentUser) {
    openAuthModal();
    return;
  }

  const name = document.getElementById('asset-name').value.trim();
  const type = document.getElementById('asset-type').value;
  const link = document.getElementById('asset-link').value.trim();

  if (!name || !link) {
    showToast('Please fill out all fields', 'warning');
    return;
  }

  const users = getUsers();
  if (!users[currentUser.email].assets) users[currentUser.email].assets = [];
  users[currentUser.email].assets.push({ name, type, link, monitoringActive: true });
  saveUsers(users);

  currentUser.assets = users[currentUser.email].assets;
  document.getElementById('asset-name').value = '';
  document.getElementById('asset-link').value = '';
  toggleAssetForm();

  renderUserAssets();
  renderPerAssetMonitors();
  updateStats();
  showToast(`Asset "${name}" linked & active monitor initialized!`, 'success');
}

function removeAsset(index) {
  if (!currentUser) return;
  const users = getUsers();
  if (users[currentUser.email] && users[currentUser.email].assets) {
    users[currentUser.email].assets.splice(index, 1);
    saveUsers(users);
    currentUser.assets = users[currentUser.email].assets;
    renderUserAssets();
    renderPerAssetMonitors();
    updateStats();
    showToast('Asset removed', 'info');
  }
}

function toggleAssetMonitor(idx) {
  if (!currentUser) {
    openAuthModal();
    return;
  }
  const users = getUsers();
  const userAssets = users[currentUser.email].assets || [];
  if (userAssets[idx]) {
    const currentState = userAssets[idx].monitoringActive !== false;
    userAssets[idx].monitoringActive = !currentState;
    saveUsers(users);
    currentUser.assets = userAssets;
    
    renderUserAssets();
    renderPerAssetMonitors();
    updateStats();
    showToast(`Monitor ${!currentState ? 'STARTED' : 'PAUSED'} for "${userAssets[idx].name}"`, !currentState ? 'success' : 'warning');
  }
}

function downloadAssetReport(idx) {
  const assets = (currentUser && currentUser.assets && currentUser.assets.length > 0) 
    ? currentUser.assets 
    : [
        { name: 'Core Firewall 01', type: 'firewall', link: '192.168.1.1', monitoringActive: true },
        { name: 'Primary Web Gateway', type: 'website', link: 'https://cybershield.io', monitoringActive: true }
      ];
  
  const ast = assets[idx];
  if (!ast) return;

  const info = getAssetTypeDetails(ast.type);
  const isMonitored = ast.monitoringActive !== false;
  const timeStr = new Date().toISOString();

  const reportText = `====================================================
CYBERSHIELD SECURITY OPERATIONS CENTER — ASSET REPORT
====================================================
Asset Identifier : ${ast.name}
Asset Category   : ${info.label} (${ast.type})
Endpoint / IP    : ${ast.link}
Account / Owner  : ${currentUser ? currentUser.name + ' (' + currentUser.email + ')' : 'Guest / Demo Mode'}
Monitoring State : ${isMonitored ? 'ACTIVE (Continuous Deep Packet Inspection)' : 'PAUSED'}
Health Score     : ${isMonitored ? '98 / 100 [OPTIMAL]' : '70 / 100 [MONITORING PAUSED]'}
Generated At     : ${timeStr}

--- TRAFFIC ANALYZER & CONTROL TELEMETRY ---
Protocol Security: TLS 1.3 / HTTPS / Secure SSH
Firewall State   : Dynamic Stateful Inspection Active
Packet Rate      : ${isMonitored ? (Math.floor(Math.random() * 800) + 1200) + ' pkts/sec' : '0 pkts/sec'}
Bandwidth Stream : ${isMonitored ? (Math.random() * 45 + 10).toFixed(1) + ' Mbps' : '0 Mbps'}
Zero-Day Threat  : 0 Active Signatures Detected

--- RECENT INCIDENT & AUDIT LOGS ---
- [${timeStr}] Initialized SOC Telemetry Probe for ${ast.link}
- [${timeStr}] Encrypted Handshake verified via CyberShield Core
- [${timeStr}] Signature DB v2026.08 verified clean
- [${timeStr}] Compliance Status: ISO-27001 & SOC2 Compliant

Report Generated by CyberShield Incident Response & Command Platform v4.0.0
====================================================`;

  const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `CyberShield_Report_${ast.name.replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast(`Downloaded security detail report for "${ast.name}"`, 'success');
}

function renderUserAssets() {
  const list = document.getElementById('asset-list');
  const empty = document.getElementById('asset-empty');
  const incSelect = document.getElementById('inc-asset');
  if (!list) return;

  const assets = (currentUser && currentUser.assets) ? currentUser.assets : [];

  if (assets.length === 0) {
    list.innerHTML = '';
    if (empty) empty.style.display = 'block';
    if (incSelect) incSelect.innerHTML = '<option value="">Link to an asset...</option>';
    return;
  }

  if (empty) empty.style.display = 'none';

  let html = '';
  let optionsHtml = '<option value="">Link to an asset...</option>';

  assets.forEach((ast, idx) => {
    const info = getAssetTypeDetails(ast.type);
    const isMonitored = ast.monitoringActive !== false;
    optionsHtml += `<option value="${ast.name}">${ast.name}</option>`;

    html += `
      <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800 hover:border-cyan-500/30 transition-all space-y-2">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/20 flex items-center justify-center ${info.color}">
              <i data-lucide="${info.icon}" style="width:16px;height:16px;"></i>
            </div>
            <div>
              <div class="text-sm font-semibold text-white flex items-center gap-2">
                ${ast.name}
                <span class="px-2 py-0.5 text-[10px] font-mono rounded font-bold ${isMonitored ? 'badge-monitoring' : 'badge-paused'}">
                  ${isMonitored ? 'MONITORING' : 'PAUSED'}
                </span>
              </div>
              <div class="text-[11px] text-gray-400 font-mono">${ast.link} • <span class="capitalize">${info.label}</span></div>
            </div>
          </div>
          <button onclick="removeAsset(${idx})" class="text-gray-500 hover:text-rose-400 p-1 transition-colors" title="Remove asset">
            <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
          </button>
        </div>

        <div class="flex items-center justify-between pt-1 border-t border-gray-800/60 text-xs">
          <button onclick="toggleAssetMonitor(${idx})" class="text-[11px] font-semibold flex items-center gap-1 ${isMonitored ? 'text-amber-400 hover:text-amber-300' : 'text-emerald-400 hover:text-emerald-300'}">
            <i data-lucide="${isMonitored ? 'pause-circle' : 'play-circle'}" style="width:13px;height:13px;"></i>
            ${isMonitored ? 'Pause Monitor' : 'Start Monitor'}
          </button>
          <button onclick="downloadAssetReport(${idx})" class="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
            <i data-lucide="download" style="width:13px;height:13px;"></i> Download Report
          </button>
        </div>
      </div>
    `;
  });

  list.innerHTML = html;
  if (incSelect) incSelect.innerHTML = optionsHtml;
  if (window.lucide) lucide.createIcons();
}

function renderPerAssetMonitors() {
  const container = document.getElementById('per-asset-monitors');
  if (!container) return;

  const assets = (currentUser && currentUser.assets && currentUser.assets.length > 0)
    ? currentUser.assets
    : [
        { name: 'Core Firewall 01', type: 'firewall', link: '192.168.1.1', monitoringActive: true },
        { name: 'Primary Web Gateway', type: 'website', link: 'https://cybershield.io', monitoringActive: true }
      ];

  let html = '';
  assets.forEach((ast, idx) => {
    const info = getAssetTypeDetails(ast.type);
    const isMonitored = ast.monitoringActive !== false;

    html += `
      <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="text-gray-200 font-semibold flex items-center gap-2">
            <span class="w-2 h-2 rounded-full ${isMonitored ? 'bg-emerald-400 pulse-dot' : 'bg-amber-400'}"></span>
            ${ast.name} Traffic Analyzer
          </span>
          <span class="font-mono ${isMonitored ? 'text-emerald-400' : 'text-amber-400'} text-[11px]">
            ${isMonitored ? 'STATUS: MONITORING ACTIVE' : 'STATUS: PAUSED'}
          </span>
        </div>

        <div class="p-3 bg-black/60 rounded-lg font-mono text-[11px] text-emerald-300/90 space-y-1 max-h-32 overflow-hidden border border-slate-900">
          <p>> Target: ${ast.link} (${info.label})</p>
          <p>> Encryption: TLS 1.3 / AES-256</p>
          <p>> Deep packet inspection: ${isMonitored ? 'RUNNING' : 'STANDBY'}</p>
          <p class="text-cyan-400">> Traffic rate: ${isMonitored ? Math.floor(Math.random() * 600 + 1200) + ' pkts/sec' : '0 pkts/sec'}</p>
          <p class="text-emerald-400">> Threat signatures: 0 Zero-day matches</p>
        </div>

        <div class="flex items-center justify-between pt-1 text-xs">
          <span class="text-[11px] text-gray-400 font-mono">Realtime Vector: Nominal</span>
          <button onclick="downloadAssetReport(${idx})" class="btn-ghost text-xs text-cyan-400 flex items-center gap-1 py-1 px-2">
            <i data-lucide="file-text" style="width:13px;height:13px;"></i> Download Asset Report
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  if (window.lucide) lucide.createIcons();
}

// ===================== SUB-NAV VIEW SWITCHER =====================
function switchMainView(view) {
  const panelAssets = document.getElementById('panel-assets');
  const panelTelemetry = document.getElementById('panel-telemetry');
  const panelIncidents = document.getElementById('panel-incidents');

  document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
  const activeTab = document.getElementById(`vtab-${view}`);
  if (activeTab) activeTab.classList.add('active');

  if (view === 'all') {
    if (panelAssets) panelAssets.style.display = 'block';
    if (panelTelemetry) panelTelemetry.style.display = 'block';
    if (panelIncidents) panelIncidents.style.display = 'block';
  } else if (view === 'assets') {
    if (panelAssets) panelAssets.style.display = 'block';
    if (panelTelemetry) panelTelemetry.style.display = 'none';
    if (panelIncidents) panelIncidents.style.display = 'none';
  } else if (view === 'telemetry') {
    if (panelAssets) panelAssets.style.display = 'none';
    if (panelTelemetry) panelTelemetry.style.display = 'block';
    if (panelIncidents) panelIncidents.style.display = 'none';
  } else if (view === 'incidents') {
    if (panelAssets) panelAssets.style.display = 'none';
    if (panelTelemetry) panelTelemetry.style.display = 'none';
    if (panelIncidents) panelIncidents.style.display = 'block';
  }
}

// ===================== INCIDENT MANAGEMENT =====================
function toggleIncidentForm() {
  const form = document.getElementById('incident-form');
  if (form) {
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
  }
}

function handleAddIncident(e) {
  e.preventDefault();
  if (!currentUser) {
    openAuthModal();
    return;
  }

  const name = document.getElementById('inc-name').value.trim();
  const severity = document.getElementById('inc-severity').value;
  const asset = document.getElementById('inc-asset').value;
  const desc = document.getElementById('inc-desc').value.trim();

  if (!name) {
    showToast('Incident title is required', 'warning');
    return;
  }

  const users = getUsers();
  if (!users[currentUser.email].incidents) users[currentUser.email].incidents = [];
  
  const incident = {
    name,
    severity,
    asset: asset || 'General Infrastructure',
    desc: desc || 'No detailed description provided.',
    date: new Date().toISOString().split('T')[0]
  };

  users[currentUser.email].incidents.push(incident);
  saveUsers(users);

  currentUser.incidents = users[currentUser.email].incidents;
  document.getElementById('inc-name').value = '';
  document.getElementById('inc-desc').value = '';
  toggleIncidentForm();

  renderUserIncidents();
  updateStats();
  showToast(`Incident "${name}" reported!`, 'warning');
}

function renderUserIncidents() {
  const list = document.getElementById('incident-list');
  const empty = document.getElementById('incident-empty');
  if (!list) return;

  const incidents = (currentUser && currentUser.incidents) ? currentUser.incidents : [];

  if (incidents.length === 0) {
    list.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }

  if (empty) empty.style.display = 'none';

  let html = '';
  incidents.forEach((inc) => {
    let badgeClass = 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    if (inc.severity === 'high') badgeClass = 'bg-amber-500/20 text-amber-400 border-amber-500/30';
    if (inc.severity === 'critical') badgeClass = 'bg-rose-500/20 text-rose-400 border-rose-500/30';

    html += `
      <div class="p-3 rounded-xl bg-gray-900/60 border border-gray-800 space-y-1">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-white">${inc.name}</span>
          <span class="text-[10px] px-2 py-0.5 rounded border uppercase font-mono font-bold ${badgeClass}">${inc.severity}</span>
        </div>
        <div class="text-[11px] text-gray-400">${inc.desc}</div>
        <div class="text-[10px] text-gray-500 font-mono">Target: ${inc.asset} • Reported: ${inc.date}</div>
      </div>
    `;
  });

  list.innerHTML = html;
}

// ===================== STATS COUNTER UPDATER =====================
function updateStats() {
  const statAssets = document.getElementById('stat-assets');
  const statActive = document.getElementById('stat-active');
  const statCritical = document.getElementById('stat-critical');
  const statResolved = document.getElementById('stat-resolved');

  if (!statAssets) return;

  const users = getUsers();
  let totalAssets = 0;
  let activeMonitors = 0;
  let criticalCount = 0;
  let resolvedCount = 12;

  Object.values(users).forEach(u => {
    if (u.assets) {
      totalAssets += u.assets.length;
      u.assets.forEach(ast => {
        if (ast.monitoringActive !== false) activeMonitors++;
      });
    }
    if (u.incidents) {
      u.incidents.forEach(inc => {
        if (inc.severity === 'critical' || inc.severity === 'high') criticalCount++;
        else resolvedCount++;
      });
    }
  });

  statAssets.textContent = totalAssets;
  if (statActive) statActive.textContent = activeMonitors;
  if (statCritical) statCritical.textContent = criticalCount;
  if (statResolved) statResolved.textContent = resolvedCount;
}

// ===================== MATRIX & CANVAS ANIMATIONS =====================
function createMatrixChar() {
  const bg = document.getElementById('matrix-bg');
  if (!bg) return;

  const char = document.createElement('div');
  char.className = 'matrix-char';
  char.style.left = Math.random() * 100 + '%';

  const chars = '01ABCDEFGHJKLMNPQRSTUVWXYZ#$@%&*';
  char.textContent = chars.charAt(Math.floor(Math.random() * chars.length));

  bg.appendChild(char);
  setTimeout(() => char.remove(), 4000);
}

function initCyberHeroCanvas() {
  const canvas = document.getElementById('cyber-hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  function resize() {
    if (!canvas.parentElement) return;
    canvas.width = canvas.parentElement.offsetWidth || 800;
    canvas.height = canvas.parentElement.offsetHeight || 220;
  }
  resize();
  window.addEventListener('resize', resize);

  let sweepAngle = 0;
  const nodes = [];
  for (let i = 0; i < 18; i++) {
    nodes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 2,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      threat: Math.random() > 0.75
    });
  }

  function draw() {
    if (!canvas || canvas.offsetWidth === 0) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const centerX = canvas.width * 0.85;
    const centerY = canvas.height * 0.5;
    const maxRadius = Math.min(canvas.width, canvas.height) * 0.75;

    // Draw Radar Rings
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.12)';
    ctx.lineWidth = 1;
    for (let r = 30; r < maxRadius; r += 35) {
      ctx.beginPath();
      ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Sweep Line
    sweepAngle += 0.02;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX + Math.cos(sweepAngle) * maxRadius, centerY + Math.sin(sweepAngle) * maxRadius);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
    ctx.stroke();

    // Nodes and Interconnects
    nodes.forEach((n, i) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      ctx.fillStyle = n.threat ? 'rgba(244, 63, 94, 0.75)' : 'rgba(34, 211, 238, 0.75)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.2 * (1 - dist / 110)})`;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
}

// ===================== TELEMETRY & GRAPH SIMULATORS =====================
function simulateScan() {
  const monitorCount = document.getElementById('monitor-count');
  if (monitorCount) {
    const users = getUsers();
    let active = 0;
    Object.values(users).forEach(u => {
      if (u.assets) {
        u.assets.forEach(a => {
          if (a.monitoringActive !== false) active++;
        });
      }
    });
    monitorCount.textContent = `${active} Active Engine(s)`;
  }
}

function updateAllGraphs() {
  // Telemetry loop
}

function updateThreatGraph() {
  const line = document.getElementById('threat-line');
  const area = document.getElementById('threat-area');
  if (!line || !area) return;

  if (threatData.length > 20) threatData.shift();
  threatData.push(Math.floor(Math.random() * 65) + 15);

  let linePts = '';
  let areaPts = '0,100 ';

  threatData.forEach((val, i) => {
    const x = (i / 19) * 400;
    const y = 100 - val;
    linePts += `${x},${y} `;
    areaPts += `${x},${y} `;
  });

  areaPts += '400,100';

  line.setAttribute('points', linePts.trim());
  area.setAttribute('points', areaPts.trim());
}

// ===================== GLOBAL CYBERSECURITY BACKGROUND ANIMATION =====================
function initGlobalCyberBackground() {
  let canvas = document.getElementById('global-cyber-bg');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'global-cyber-bg';
    document.body.prepend(canvas);
  }

  const ctx = canvas.getContext('2d');
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Nodes & network particles
  const nodes = [];
  const nodeCount = Math.min(35, Math.floor(window.innerWidth / 40));
  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 2.5 + 1.5,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.03 + Math.random() * 0.02,
      type: Math.random() > 0.85 ? 'threat' : (Math.random() > 0.5 ? 'emerald' : 'cyan')
    });
  }

  // Binary data rain drops
  const binaryDrops = [];
  const dropCount = Math.min(25, Math.floor(window.innerWidth / 65));
  const chars = ['0', '1', 'SSH', 'TLS', '443', 'AES', 'KEY', 'IP', 'FW', 'SYN', 'ACK', 'PKT'];
  for (let i = 0; i < dropCount; i++) {
    binaryDrops.push({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: 0.8 + Math.random() * 1.2,
      text: chars[Math.floor(Math.random() * chars.length)],
      opacity: 0.12 + Math.random() * 0.2,
      fontSize: Math.floor(Math.random() * 4 + 10)
    });
  }

  // Data packets traveling on grid
  const packets = [];
  const gridSpacing = 70;
  for (let i = 0; i < 14; i++) {
    const isHoriz = Math.random() > 0.5;
    const lineIndex = Math.floor(Math.random() * (isHoriz ? 30 : 40));
    packets.push({
      isHoriz,
      pos: Math.random() * (isHoriz ? width : height),
      linePos: lineIndex * gridSpacing,
      speed: (Math.random() * 1.5 + 1) * (Math.random() > 0.5 ? 1 : -1),
      len: Math.random() * 40 + 20
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // 1. Draw Cyber Tech Grid Lines
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.035)';
    ctx.lineWidth = 1;

    for (let x = 0; x < width; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y < height; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // 2. Draw Traveling Data Packets on Grid Lines
    packets.forEach(p => {
      p.pos += p.speed;
      const max = p.isHoriz ? width : height;
      if (p.pos > max + 50) p.pos = -50;
      if (p.pos < -50) p.pos = max + 50;

      ctx.beginPath();
      if (p.isHoriz) {
        const grad = ctx.createLinearGradient(p.pos - p.len, p.linePos, p.pos, p.linePos);
        grad.addColorStop(0, 'rgba(34, 211, 238, 0)');
        grad.addColorStop(1, 'rgba(34, 211, 238, 0.35)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.moveTo(p.pos - p.len, p.linePos);
        ctx.lineTo(p.pos, p.linePos);
      } else {
        const grad = ctx.createLinearGradient(p.linePos, p.pos - p.len, p.linePos, p.pos);
        grad.addColorStop(0, 'rgba(16, 185, 129, 0)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0.35)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.moveTo(p.linePos, p.pos - p.len);
        ctx.lineTo(p.linePos, p.pos);
      }
      ctx.stroke();
    });

    // 3. Draw Binary Code Stream Particles
    ctx.font = '11px JetBrains Mono, monospace';
    binaryDrops.forEach(d => {
      d.y += d.speed;
      if (d.y > height + 20) {
        d.y = -20;
        d.x = Math.random() * width;
        d.text = chars[Math.floor(Math.random() * chars.length)];
      }

      ctx.fillStyle = `rgba(34, 211, 238, ${d.opacity})`;
      ctx.fillText(d.text, d.x, d.y);
    });

    // 4. Draw Security Nodes & Interconnect Neural Vectors
    nodes.forEach((n, i) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      n.pulse += n.pulseSpeed;
      const alpha = 0.4 + Math.sin(n.pulse) * 0.25;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      if (n.type === 'threat') {
        ctx.fillStyle = `rgba(244, 63, 94, ${alpha})`;
      } else if (n.type === 'emerald') {
        ctx.fillStyle = `rgba(16, 185, 129, ${alpha})`;
      } else {
        ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
      }
      ctx.fill();

      // Connect nearby security nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dist = Math.hypot(n.x - n2.x, n.y - n2.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.15 * (1 - dist / 140)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(render);
  }

  render();
}