// ============================================
// CyberShield — Admin Panel Control Center Logic
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  checkAdminGuard();
});

function checkAdminGuard() {
  const savedEmail = sessionStorage.getItem('cybershield_session');
  let user = null;
  if (savedEmail && typeof getUsers === 'function') {
    const users = getUsers();
    user = users[savedEmail];
  }

  const modal = document.getElementById('admin-auth-modal');
  const mainContent = document.getElementById('admin-main-content');

  if (user && user.role === 'System Administrator') {
    if (modal) modal.style.display = 'none';
    if (mainContent) mainContent.style.display = 'block';

    renderAdminAlertsList();
    renderAdminSystemStatus();
    renderAdminUsersOverview();
    renderAuditLogs();
    if (window.lucide) lucide.createIcons();
    return true;
  } else {
    if (modal) modal.style.display = 'flex';
    if (mainContent) mainContent.style.display = 'none';
    if (window.lucide) lucide.createIcons();
    return false;
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const username = document.getElementById('admin-username-input').value.trim().toLowerCase();
  const password = document.getElementById('admin-password-input').value;

  const users = typeof getUsers === 'function' ? getUsers() : {};

  if ((username === 'admin@cybershield' || username === 'admin@cybershield.io') && password === 'Admin@1992') {
    const adminAccount = users['admin@cybershield'] || users['admin@cybershield.io'];
    sessionStorage.setItem('cybershield_session', adminAccount.email);
    if (typeof showToast === 'function') {
      showToast('System Administrator authenticated successfully!', 'success');
    }
    checkAdminGuard();
  } else if (users[username] && users[username].password === password) {
    if (users[username].role === 'System Administrator') {
      sessionStorage.setItem('cybershield_session', username);
      if (typeof showToast === 'function') {
        showToast('System Administrator authenticated successfully!', 'success');
      }
      checkAdminGuard();
    } else {
      if (typeof showToast === 'function') {
        showToast('Access Denied: Account lacks System Administrator privileges.', 'error');
      }
    }
  } else {
    if (typeof showToast === 'function') {
      showToast('Invalid Admin Username or Password', 'error');
    }
  }
}

// ===================== MARQUEE TICKER ALERT MANAGER =====================
function renderAdminAlertsList() {
  const container = document.getElementById('admin-alerts-list');
  if (!container) return;

  const alerts = getAlerts();
  if (alerts.length === 0) {
    container.innerHTML = '<div class="text-gray-500 text-xs py-4 text-center">No breach alert strings active.</div>';
    return;
  }

  let html = '';
  alerts.forEach((alert) => {
    let tagClass = 'tag-info';
    if (alert.level === 'warning') tagClass = 'tag-warning';
    if (alert.level === 'critical') tagClass = 'tag-critical';

    html += `
      <div class="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800 gap-3">
        <div class="flex items-center gap-3 overflow-hidden">
          <span class="ticker-tag ${tagClass}">${(alert.level || 'info').toUpperCase()}</span>
          <span class="text-xs text-gray-200 truncate">${alert.text}</span>
        </div>
        <button onclick="handleDeleteAlert('${alert.id}')" class="btn-ghost text-xs text-rose-400 hover:text-rose-300 p-1.5 flex-shrink-0" title="Delete alert string">
          <i data-lucide="trash-2" style="width:14px;height:14px;"></i>
        </button>
      </div>
    `;
  });

  container.innerHTML = html;
  if (window.lucide) lucide.createIcons();
}

function handleAddAlert(e) {
  e.preventDefault();
  const text = document.getElementById('alert-text-input').value.trim();
  const level = document.getElementById('alert-level-select').value;

  if (!text) {
    showToast('Alert message text is required', 'warning');
    return;
  }

  const alerts = getAlerts();
  const newAlert = {
    id: Date.now().toString(),
    text,
    level
  };

  alerts.unshift(newAlert);
  saveAlerts(alerts);

  document.getElementById('alert-text-input').value = '';
  renderAdminAlertsList();
  logAdminAction(`Added cybersecurity breach alert: "${text}" [Severity: ${level.toUpperCase()}]`);
  showToast('Alert string added to top marquee ticker!', 'success');
}

function handleDeleteAlert(id) {
  let alerts = getAlerts();
  alerts = alerts.filter(a => a.id !== id);
  saveAlerts(alerts);
  renderAdminAlertsList();
  logAdminAction(`Deleted breach alert ID ${id} from marquee ticker`);
  showToast('Alert string removed from marquee', 'info');
}

// ===================== SYSTEM STATUS CONTROL =====================
function renderAdminSystemStatus() {
  const currentStatus = getSystemStatus();
  const statusDisplay = document.getElementById('admin-status-display');
  const statusSelect = document.getElementById('admin-status-select');

  if (statusDisplay) {
    statusDisplay.textContent = currentStatus.toUpperCase();
    if (currentStatus === 'Operational') {
      statusDisplay.className = 'text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-500/30';
    } else if (currentStatus === 'Degraded') {
      statusDisplay.className = 'text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-3 py-1 rounded-lg border border-amber-500/30';
    } else {
      statusDisplay.className = 'text-xs font-mono font-bold text-rose-400 bg-rose-950/60 px-3 py-1 rounded-lg border border-rose-500/30';
    }
  }

  if (statusSelect) {
    statusSelect.value = currentStatus;
  }
}

function handleStatusChange() {
  const statusSelect = document.getElementById('admin-status-select');
  if (!statusSelect) return;

  const newStatus = statusSelect.value;
  setSystemStatus(newStatus);
  renderAdminSystemStatus();
  logAdminAction(`Changed platform operational status to: ${newStatus.toUpperCase()}`);
  showToast(`System status set to: ${newStatus}`, newStatus === 'Operational' ? 'success' : 'warning');
}

// ===================== THREAT SIMULATION CONTROLS =====================
function triggerThreatSimulation(type) {
  const alerts = getAlerts();

  if (type === 'ddos') {
    alerts.unshift({
      id: Date.now().toString(),
      level: 'critical',
      text: 'SIMULATED ATTACK: 45 Gbps DDoS flood target link /api/v1/ingest'
    });
    showToast('Simulated DDoS Attack Vector Triggered!', 'error');
    logAdminAction('Triggered simulated DDoS attack vector');
  } else if (type === 'ransomware') {
    alerts.unshift({
      id: Date.now().toString(),
      level: 'critical',
      text: 'SIMULATED ATTACK: Ransomware payload "BlackByte" detected on subnet 10.0.8.0/24'
    });
    showToast('Simulated Ransomware Incident Generated!', 'error');
    logAdminAction('Triggered simulated Ransomware incident');
  } else if (type === 'phishing') {
    alerts.unshift({
      id: Date.now().toString(),
      level: 'warning',
      text: 'SIMULATED ATTACK: Mass Phishing advisory — fake Okta SSO verification email'
    });
    showToast('Simulated Phishing Campaign Logged!', 'warning');
    logAdminAction('Triggered simulated Phishing alert');
  }

  saveAlerts(alerts);
  renderAdminAlertsList();
}

// ===================== USERS OVERVIEW =====================
function renderAdminUsersOverview() {
  const container = document.getElementById('admin-users-list');
  if (!container) return;

  const users = getUsers();
  const userList = Object.values(users);

  document.getElementById('admin-user-count').textContent = userList.length;

  let html = '';
  userList.forEach(u => {
    html += `
      <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
        <div>
          <span class="font-bold text-white">${u.name}</span> 
          <span class="text-gray-400 font-mono">(${u.email})</span>
          <div class="text-[10px] text-cyan-400 font-mono mt-0.5">${u.role || 'User'} • Clearance: ${u.clearance || 'Basic'}</div>
        </div>
        <span class="px-2 py-0.5 rounded font-mono text-[10px] bg-emerald-950/60 text-emerald-300 border border-emerald-500/20">${u.status || 'Active'}</span>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ===================== AUDIT LOG TERMINAL =====================
function getAuditLogs() {
  const raw = localStorage.getItem('cybershield_audit_logs');
  if (raw) return JSON.parse(raw);
  const defaults = [
    `[${new Date().toLocaleTimeString()}] Admin logged into Security Command Center.`,
    `[${new Date().toLocaleTimeString()}] Top alert ticker marquee initialized with 5 breach notices.`
  ];
  localStorage.setItem('cybershield_audit_logs', JSON.stringify(defaults));
  return defaults;
}

function logAdminAction(actionText) {
  const logs = getAuditLogs();
  logs.unshift(`[${new Date().toLocaleTimeString()}] ${actionText}`);
  if (logs.length > 50) logs.pop();
  localStorage.setItem('cybershield_audit_logs', JSON.stringify(logs));
  renderAuditLogs();
}

function renderAuditLogs() {
  const terminal = document.getElementById('audit-log-terminal');
  if (!terminal) return;

  const logs = getAuditLogs();
  terminal.innerHTML = logs.map(l => `<p class="text-[11px] font-mono text-cyan-300/90 hover:text-cyan-200 transition-colors">> ${l}</p>`).join('');
}

function clearAuditLogs() {
  localStorage.setItem('cybershield_audit_logs', JSON.stringify([]));
  renderAuditLogs();
  showToast('Audit logs cleared', 'info');
}
