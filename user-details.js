// ============================================
// CyberShield — User Details & Data Storage Logic
// ============================================

let activeFilterRole = 'all';
let activeSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  renderUsersDirectory();
  updateUserStatsHeader();
});

// ===================== RENDER USER DIRECTORY =====================
function renderUsersDirectory() {
  const grid = document.getElementById('user-grid');
  if (!grid) return;

  const users = getUsers();
  let userList = Object.values(users);

  // Apply search query filter
  if (activeSearchQuery) {
    const q = activeSearchQuery.toLowerCase();
    userList = userList.filter(u => 
      (u.name && u.name.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.department && u.department.toLowerCase().includes(q)) ||
      (u.role && u.role.toLowerCase().includes(q))
    );
  }

  // Apply role filter
  if (activeFilterRole !== 'all') {
    userList = userList.filter(u => u.role === activeFilterRole);
  }

  if (userList.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full card p-8 text-center text-gray-500">
        <i data-lucide="user-x" style="width:36px;height:36px;margin:0 auto 12px;color:#64748b;"></i>
        <p class="text-sm font-semibold">No user records matched your criteria.</p>
        <p class="text-xs text-gray-600 mt-1">Try resetting your search query or role filter.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  let html = '';
  userList.forEach(u => {
    const assetsCount = u.assets ? u.assets.length : 0;
    const incidentsCount = u.incidents ? u.incidents.length : 0;
    const isSuspended = u.status === 'Suspended';

    html += `
      <div class="card p-5 space-y-4 ${isSuspended ? 'opacity-65 border-rose-900/40' : ''}">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-2xl bg-gradient-to-br ${isSuspended ? 'from-rose-600 to-red-800' : 'from-cyan-500 to-indigo-600'} flex items-center justify-center text-white font-bold text-lg shadow-md">
              ${u.name ? u.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h3 class="text-base font-extrabold text-white flex items-center gap-2">
                ${u.name}
              </h3>
              <p class="text-xs text-gray-400 font-mono">${u.email}</p>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${isSuspended ? 'bg-rose-950/80 text-rose-300 border border-rose-500/30' : 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30'}">
            ${u.status || 'Active'}
          </span>
        </div>

        <div class="p-3 rounded-xl bg-slate-900/70 border border-slate-800/80 space-y-1.5 text-xs font-mono">
          <div class="flex justify-between">
            <span class="text-gray-500">Role:</span>
            <span class="text-cyan-300 font-semibold">${u.role || 'Security Officer'}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Department:</span>
            <span class="text-gray-300">${u.department || 'SOC Operations'}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Clearance:</span>
            <span class="text-emerald-400 font-semibold">${u.clearance || 'Level 1'}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">IP Address:</span>
            <span class="text-gray-400">${u.ipAddress || '192.168.1.10'}</span>
          </div>
        </div>

        <div class="flex items-center justify-between text-xs text-gray-400 pt-1">
          <span class="flex items-center gap-1"><i data-lucide="server" style="width:13px;height:13px;color:#22d3ee;"></i> ${assetsCount} Assets</span>
          <span class="flex items-center gap-1"><i data-lucide="alert-triangle" style="width:13px;height:13px;color:#f43f5e;"></i> ${incidentsCount} Incidents</span>
          <span class="text-[10px] font-mono text-gray-500">Joined: ${u.joinedDate || '2025-01-01'}</span>
        </div>

        <div class="flex items-center gap-2 pt-2 border-t border-slate-800">
          <button onclick="inspectUserModal('${u.email}')" class="btn-primary text-xs flex-1 py-1.5">
            <i data-lucide="eye" style="width:13px;height:13px;"></i> Details
          </button>
          <button onclick="toggleUserStatus('${u.email}')" class="btn-ghost text-xs py-1.5" title="Toggle Active / Suspended">
            <i data-lucide="${isSuspended ? 'user-check' : 'user-x'}" style="width:13px;height:13px;"></i>
          </button>
          <button onclick="deleteUserRecord('${u.email}')" class="btn-ghost text-xs text-rose-400 hover:text-rose-300 py-1.5" title="Delete User">
            <i data-lucide="trash-2" style="width:13px;height:13px;"></i>
          </button>
        </div>
      </div>
    `;
  });

  grid.innerHTML = html;
  if (window.lucide) lucide.createIcons();
}

function updateUserStatsHeader() {
  const users = getUsers();
  const list = Object.values(users);

  const totalElem = document.getElementById('stat-total-users');
  const activeElem = document.getElementById('stat-active-users');
  const clearanceElem = document.getElementById('stat-high-clearance');

  if (totalElem) totalElem.textContent = list.length;
  if (activeElem) activeElem.textContent = list.filter(u => u.status === 'Active').length;
  if (clearanceElem) clearanceElem.textContent = list.filter(u => u.clearance && u.clearance.includes('Level 5')).length;
}

// ===================== SEARCH & FILTER HANDLERS =====================
function handleSearchInput(e) {
  activeSearchQuery = e.target.value;
  renderUsersDirectory();
}

function filterByRole(role) {
  activeFilterRole = role;
  document.querySelectorAll('.role-filter-btn').forEach(btn => {
    btn.classList.remove('active', 'btn-primary');
    btn.classList.add('btn-ghost');
  });

  const activeBtn = document.getElementById(`filter-role-${role.replace(/\s+/g, '-').toLowerCase()}`);
  if (activeBtn) {
    activeBtn.classList.remove('btn-ghost');
    activeBtn.classList.add('btn-primary', 'active');
  }

  renderUsersDirectory();
}

// ===================== CREATE NEW USER RECORD =====================
function toggleAddUserModal() {
  const modal = document.getElementById('add-user-modal');
  if (modal) {
    modal.style.display = modal.style.display === 'none' ? 'flex' : 'none';
  }
}

function handleCreateUserRecord(e) {
  e.preventDefault();
  const name = document.getElementById('new-user-name').value.trim();
  const email = document.getElementById('new-user-email').value.trim().toLowerCase();
  const password = document.getElementById('new-user-password').value;
  const role = document.getElementById('new-user-role').value;
  const department = document.getElementById('new-user-dept').value;
  const clearance = document.getElementById('new-user-clearance').value;
  const ipAddress = document.getElementById('new-user-ip').value.trim() || '192.168.1.' + Math.floor(Math.random() * 200 + 10);
  const notes = document.getElementById('new-user-notes').value.trim();

  if (!name || !email || !password) {
    showToast('Name, Email, and Password are required', 'warning');
    return;
  }

  const users = getUsers();
  if (users[email]) {
    showToast('A user with this email already exists', 'error');
    return;
  }

  users[email] = {
    name,
    email,
    password,
    role,
    department,
    clearance,
    status: 'Active',
    joinedDate: new Date().toISOString().split('T')[0],
    ipAddress,
    notes,
    assets: [],
    incidents: []
  };

  saveUsers(users);
  toggleAddUserModal();
  renderUsersDirectory();
  updateUserStatsHeader();
  showToast(`User profile for "${name}" stored in database!`, 'success');
}

// ===================== USER ACTIONS & MODAL =====================
function toggleUserStatus(email) {
  const users = getUsers();
  if (users[email]) {
    users[email].status = users[email].status === 'Suspended' ? 'Active' : 'Suspended';
    saveUsers(users);
    renderUsersDirectory();
    updateUserStatsHeader();
    showToast(`User status set to ${users[email].status}`, 'info');
  }
}

function deleteUserRecord(email) {
  if (confirm(`Are you sure you want to delete the user record for ${email}?`)) {
    const users = getUsers();
    delete users[email];
    saveUsers(users);
    renderUsersDirectory();
    updateUserStatsHeader();
    showToast('User record permanently removed', 'info');
  }
}

function inspectUserModal(email) {
  const users = getUsers();
  const u = users[email];
  if (!u) return;

  const modal = document.getElementById('user-inspect-modal');
  const body = document.getElementById('user-inspect-body');
  if (!modal || !body) return;

  const assetsHtml = u.assets && u.assets.length > 0 
    ? u.assets.map(a => `<li class="p-2 rounded bg-slate-900 border border-slate-800">${a.name} (${a.type}) — ${a.link}</li>`).join('')
    : '<li class="text-gray-500 italic">No assets linked to this account.</li>';

  const incidentsHtml = u.incidents && u.incidents.length > 0
    ? u.incidents.map(i => `<li class="p-2 rounded bg-slate-900 border border-rose-900/30 text-rose-300">${i.name} [${i.severity.toUpperCase()}] — ${i.desc}</li>`).join('')
    : '<li class="text-gray-500 italic">No security incidents reported.</li>';

  body.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
        <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
          ${u.name.charAt(0)}
        </div>
        <div>
          <h3 class="text-lg font-bold text-white">${u.name}</h3>
          <p class="text-xs text-gray-400 font-mono">${u.email}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3 text-xs font-mono">
        <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
          <span class="text-gray-500 block">Role:</span>
          <span class="text-cyan-400 font-bold">${u.role}</span>
        </div>
        <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
          <span class="text-gray-500 block">Department:</span>
          <span class="text-gray-200">${u.department}</span>
        </div>
        <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
          <span class="text-gray-500 block">Security Clearance:</span>
          <span class="text-emerald-400 font-bold">${u.clearance}</span>
        </div>
        <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
          <span class="text-gray-500 block">Current IP:</span>
          <span class="text-gray-300">${u.ipAddress}</span>
        </div>
      </div>

      <div class="space-y-1 text-xs">
        <span class="font-bold text-gray-400 uppercase tracking-wider font-mono">Linked Infrastructure Assets</span>
        <ul class="space-y-1 font-mono">${assetsHtml}</ul>
      </div>

      <div class="space-y-1 text-xs">
        <span class="font-bold text-gray-400 uppercase tracking-wider font-mono">Reported Incidents</span>
        <ul class="space-y-1 font-mono">${incidentsHtml}</ul>
      </div>

      <div class="space-y-1 text-xs">
        <span class="font-bold text-gray-400 uppercase tracking-wider font-mono">Administrator Notes</span>
        <p class="p-3 rounded-lg bg-slate-900 border border-slate-800 text-gray-300 font-mono">${u.notes || 'No custom notes attached.'}</p>
      </div>
    </div>
  `;

  modal.style.display = 'flex';
  if (window.lucide) lucide.createIcons();
}

function closeInspectModal() {
  const modal = document.getElementById('user-inspect-modal');
  if (modal) modal.style.display = 'none';
}

// ===================== DATA EXPORT (JSON & CSV) =====================
function exportUsersJSON() {
  const users = getUsers();
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(users, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "cybershield_users_database.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
  showToast('Exported users database as JSON!', 'success');
}

function exportUsersCSV() {
  const users = getUsers();
  const userList = Object.values(users);
  
  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Full Name,Email,Role,Department,Clearance,Status,IP Address,Joined Date\n";

  userList.forEach(u => {
    const row = [
      `"${u.name}"`,
      `"${u.email}"`,
      `"${u.role}"`,
      `"${u.department}"`,
      `"${u.clearance}"`,
      `"${u.status}"`,
      `"${u.ipAddress}"`,
      `"${u.joinedDate}"`
    ].join(",");
    csvContent += row + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "cybershield_users_export.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast('Exported users table as CSV!', 'success');
}
