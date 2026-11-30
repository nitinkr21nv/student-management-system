// ============================================================
// AttendX / EduAdmin - Full Stack Frontend Controller
// ============================================================

let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let authToken = localStorage.getItem('authToken') || null;
let currentTab = 'dashboard';
let activeTimetableDay = 'Monday';
let isGateLoginMode = true;
let selectedGateRole = 'student';

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  let icon = 'fa-info-circle';
  if (type === 'success') icon = 'fa-check-circle';
  if (type === 'error') icon = 'fa-triangle-exclamation';

  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// --- MODAL UTILITIES ---
function openModal(id) {
  document.getElementById(id).classList.add('show');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

// --- TAB ROUTING ---
const tabTitles = {
  dashboard: { title: 'Dashboard Overview', subtitle: 'Real-time statistics & campus management' },
  students: { title: 'Students Management', subtitle: 'Directory, filters, academic records & role permissions' },
  teachers: { title: 'Faculty & Teachers', subtitle: 'Manage academic faculty, departments, and subjects' },
  classes: { title: 'Classes & Sections', subtitle: 'Classrooms, section capacities, and assigned mentors' },
  subjects: { title: 'Curriculum & Subjects', subtitle: 'Academic courses, course codes, and credit schemes' },
  timetable: { title: 'Academic Time Table', subtitle: 'Weekly schedules, period allocations, and lecture halls' },
  notices: { title: 'Notice & Announcement Board', subtitle: 'Campus broadcasts, exam schedules, and circulars' },
};

function navigateToTab(tabName) {
  currentTab = tabName;

  // Update navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.tab === tabName);
  });

  // Update active view
  document.querySelectorAll('.tab-view').forEach(view => {
    view.classList.remove('active');
  });
  const targetView = document.getElementById(`view-${tabName}`);
  if (targetView) targetView.classList.add('active');

  // Update header text
  const info = tabTitles[tabName] || { title: 'Admin Portal', subtitle: '' };
  document.getElementById('pageTitle').innerText = info.title;
  document.getElementById('pageSubtitle').innerText = info.subtitle;

  // Load relevant data
  if (tabName === 'dashboard') loadDashboard();
  if (tabName === 'students') loadStudents();
  if (tabName === 'teachers') loadTeachers();
  if (tabName === 'classes') loadClasses();
  if (tabName === 'subjects') loadSubjects();
  if (tabName === 'timetable') loadTimeTable(activeTimetableDay);
  if (tabName === 'notices') loadNotices();
}

// Attach nav link click handlers
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigateToTab(link.dataset.tab);
  });
});

// --- AUTHENTICATION GATE & ROLE PORTAL ---
function selectGateRole(role) {
  selectedGateRole = role;
  document.getElementById('roleCardStudent').classList.toggle('active', role === 'student');
  document.getElementById('roleCardAdmin').classList.toggle('active', role === 'admin');
  const emailInput = document.getElementById('gateEmail');
  if (emailInput) {
    emailInput.placeholder = role === 'admin' ? 'admin@university.edu' : 'student@university.edu';
  }
}

function setGateMode(isLogin) {
  isGateLoginMode = isLogin;
  document.getElementById('gateTabLogin').classList.toggle('active', isLogin);
  document.getElementById('gateTabRegister').classList.toggle('active', !isLogin);
  document.getElementById('gateHeading').innerText = isLogin ? 'Welcome Back' : 'Create Your Account';
  document.getElementById('gateSubheading').innerText = isLogin
    ? 'Choose your portal role and sign in to continue'
    : 'Register as a Student or Admin to access AttendX';
  document.getElementById('gateRoleLabel').innerText = isLogin ? 'Select Portal Role' : 'Register Account As';

  const nameGroup = document.getElementById('gateGroupName');
  const nameInput = document.getElementById('gateName');
  nameGroup.style.display = isLogin ? 'none' : 'block';
  nameInput.required = !isLogin;

  document.getElementById('btnGateSubmit').innerHTML = isLogin
    ? '<i class="fa-solid fa-arrow-right-to-bracket"></i> Sign In to Portal'
    : '<i class="fa-solid fa-user-plus"></i> Create Account & Enter';

  document.getElementById('gateDemoBox').style.display = isLogin ? 'block' : 'none';
}

function toggleGatePassword() {
  const input = document.getElementById('gatePassword');
  const icon = document.getElementById('gatePassEyeIcon');
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  icon.className = show ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
}

function updateAuthUI() {
  const sidebarName = document.getElementById('sidebarName');
  const sidebarRole = document.getElementById('sidebarRole');
  const sidebarAvatar = document.getElementById('sidebarAvatar');
  const brandPortalLabel = document.getElementById('brandPortalLabel');
  const headerRoleBadge = document.getElementById('headerRoleBadge');

  document.body.classList.remove('role-admin', 'role-student');

  if (currentUser && authToken) {
    const isAdmin = currentUser.role === 'admin';
    document.body.classList.add(isAdmin ? 'role-admin' : 'role-student');

    sidebarName.innerText = currentUser.name || currentUser.email;
    sidebarRole.innerText = (currentUser.role || 'student').toUpperCase();
    sidebarAvatar.innerText = (currentUser.name || currentUser.email)[0].toUpperCase();
    brandPortalLabel.innerText = isAdmin ? 'Admin Portal' : 'Student Portal';

    headerRoleBadge.classList.toggle('student', !isAdmin);
    headerRoleBadge.innerHTML = isAdmin
      ? '<i class="fa-solid fa-shield-halved"></i><span>Admin Portal &bull; Full Access</span>'
      : '<i class="fa-solid fa-user-graduate"></i><span>Student Portal &bull; Read Only</span>';
  }
}

function enterPortal(targetTab = 'dashboard') {
  document.getElementById('authGate').style.display = 'none';
  document.getElementById('appLayout').style.display = 'flex';
  updateAuthUI();
  navigateToTab(targetTab);
}

function logoutToGate(silent = false) {
  authToken = null;
  currentUser = null;
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
  document.body.classList.remove('role-admin', 'role-student');
  document.getElementById('appLayout').style.display = 'none';
  document.getElementById('authGate').style.display = 'flex';
  const passInput = document.getElementById('gatePassword');
  if (passInput) passInput.value = '';
  if (!silent) {
    showToast('Signed out. Please sign in or create an account.', 'info');
  }
}

async function quickDemoLogin(role) {
  selectGateRole(role);
  const email = `${role}@university.edu`;
  const password = 'Password@123';

  try {
    let res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: role === 'admin' ? 'Admin Officer' : 'Student Viewer',
          email,
          password,
          role,
        }),
      });
      res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
    }

    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Demo login failed');

    authToken = result.data.token;
    currentUser = result.data;
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    enterPortal('dashboard');
    showToast(`Signed in as ${currentUser.name} (${currentUser.role.toUpperCase()})`, 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

document.getElementById('gateAuthForm').onsubmit = async (e) => {
  e.preventDefault();
  const email = document.getElementById('gateEmail').value.trim();
  const password = document.getElementById('gatePassword').value;
  const name = document.getElementById('gateName').value.trim();

  const endpoint = isGateLoginMode ? '/api/auth/login' : '/api/auth/register';
  const payload = isGateLoginMode
    ? { email, password }
    : { name, email, password, role: selectedGateRole };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Authentication failed');

    authToken = result.data.token;
    currentUser = result.data;
    localStorage.setItem('authToken', authToken);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    enterPortal('dashboard');
    const actionLabel = isGateLoginMode ? 'Welcome back' : 'Account created';
    showToast(`${actionLabel}, ${currentUser.name}! (${currentUser.role.toUpperCase()} Portal)`, 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
};

document.getElementById('logoutBtn').onclick = () => logoutToGate(false);
document.getElementById('btnSwitchAccount').onclick = () => logoutToGate(false);

// Helper for authenticated requests
function authHeaders() {
  const h = { 'Content-Type': 'application/json' };
  if (authToken) h['Authorization'] = `Bearer ${authToken}`;
  return h;
}

// ============================================================
// 1. DASHBOARD MODULE
// ============================================================
async function loadDashboard() {
  try {
    const res = await fetch('/api/stats');
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    const stats = result.data;
    document.getElementById('statStudentCount').innerText = stats.studentCount;
    document.getElementById('statTeacherCount').innerText = stats.teacherCount;
    document.getElementById('statClassCount').innerText = stats.classCount;
    document.getElementById('statAvgMarks').innerText = `${stats.avgMarks}%`;
    const deptCount = Object.keys(stats.deptDistribution || {}).length;
    const deptSub = document.getElementById('statDeptSub');
    if (deptSub) {
      deptSub.innerText = `Across ${deptCount} department${deptCount === 1 ? '' : 's'}`;
    }

    // Sidebar counts
    document.getElementById('studentNavCount').innerText = stats.studentCount;
    document.getElementById('teacherNavCount').innerText = stats.teacherCount;

    // Render Recent Notices
    const noticesBox = document.getElementById('dashboardNotices');
    if (!stats.recentNotices || stats.recentNotices.length === 0) {
      noticesBox.innerHTML = '<div class="empty-state">No active notices.</div>';
    } else {
      noticesBox.innerHTML = stats.recentNotices.map(n => `
        <div class="notice-item">
          <h5>${escapeHtml(n.title)} <span class="badge-count" style="font-size: 0.65rem;">${n.category}</span></h5>
          <p>${escapeHtml(n.content)}</p>
        </div>
      `).join('');
    }
  } catch (err) {
    console.error('Failed to load dashboard:', err);
  }
}

// ============================================================
// 2. STUDENTS MODULE (Core Assignment 1 Requirements)
// ============================================================
const filterSearch = document.getElementById('filterSearch');
const filterCity = document.getElementById('filterCity');
const filterDept = document.getElementById('filterDept');
const filterMinMarks = document.getElementById('filterMinMarks');
const filterMinAge = document.getElementById('filterMinAge');
const filterMaxAge = document.getElementById('filterMaxAge');
const sortOrder = document.getElementById('sortOrder');

async function loadStudents() {
  const tbody = document.getElementById('studentsTableBody');
  const countEl = document.getElementById('studentTotalCount');

  try {
    const params = new URLSearchParams();
    if (filterSearch.value.trim()) params.append('search', filterSearch.value.trim());
    if (filterCity.value.trim()) params.append('city', filterCity.value.trim());
    if (filterDept.value) params.append('department', filterDept.value);
    if (filterMinMarks.value) params.append('minMarks', filterMinMarks.value);
    if (filterMinAge.value) params.append('minAge', filterMinAge.value);
    if (filterMaxAge.value) params.append('maxAge', filterMaxAge.value);
    if (sortOrder.value) {
      params.append('sortBy', 'marks');
      params.append('order', sortOrder.value);
    }

    const res = await fetch(`/api/students?${params.toString()}`, {
      headers: authHeaders(),
    });
    const result = await res.json();

    if (!res.ok) {
      if (res.status === 401) {
        logoutToGate(true);
        showToast('Session expired. Please sign in again.', 'error');
        return;
      }
      throw new Error(result.message);
    }

    const students = result.data || [];
    countEl.innerText = `${students.length} Records`;
    document.getElementById('studentNavCount').innerText = students.length;

    if (students.length === 0) {
      tbody.innerHTML = '<tr><td colspan="10" class="empty-state">No matching student records found.</td></tr>';
      return;
    }

    tbody.innerHTML = students.map((s, idx) => {
      let markClass = 'marks-avg';
      if (s.marks >= 80) markClass = 'marks-top';
      else if (s.marks < 60) markClass = 'marks-low';

      return `
        <tr>
          <td><strong>${idx + 1}</strong></td>
          <td>
            <strong>${escapeHtml(s.name)}</strong>
          </td>
          <td><span class="badge-count">${escapeHtml(s.roll || 'N/A')}</span></td>
          <td>${escapeHtml(s.email)}</td>
          <td>${escapeHtml(s.phone || 'N/A')}</td>
          <td>${s.age}</td>
          <td><span class="marks-tag ${markClass}">${s.marks}%</span></td>
          <td>${escapeHtml(s.city)}</td>
          <td><span class="pill-dept">${escapeHtml(s.department)}</span></td>
          <td class="text-right">
            <div class="action-row">
              <button class="icon-action-btn view" title="View Student Profile" onclick="viewStudentProfile('${s._id}')">
                <i class="fa-solid fa-eye"></i>
              </button>
              <button class="icon-action-btn edit admin-only" title="Edit Student" onclick="openEditStudentModal('${s._id}', '${escapeAttr(s.name)}', '${escapeAttr(s.email)}', '${escapeAttr(s.roll || '')}', '${escapeAttr(s.phone || '')}', '${escapeAttr(s.dob || '')}', ${s.age}, ${s.marks}, '${escapeAttr(s.city)}', '${escapeAttr(s.department)}')">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button class="icon-action-btn delete admin-only" title="Delete Student" onclick="deleteStudent('${s._id}', '${escapeAttr(s.name)}')">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

  } catch (err) {
    showToast(err.message, 'error');
  }
}

window.viewStudentProfile = async (id) => {
  try {
    const res = await fetch(`/api/students/${id}`, { headers: authHeaders() });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Unable to load student profile');
    const s = result.data;
    const initial = (s.name || 'S')[0].toUpperCase();

    document.getElementById('studentViewBody').innerHTML = `
      <div class="profile-banner">
        <div class="profile-avatar-lg">${escapeHtml(initial)}</div>
        <div>
          <h4 style="font-size: 1.1rem; font-weight: 800;">${escapeHtml(s.name)}</h4>
          <p style="font-size: 0.82rem; color: var(--text-muted);">${escapeHtml(s.department)} &bull; Roll #${escapeHtml(s.roll || 'N/A')}</p>
        </div>
      </div>
      <div class="profile-meta-grid">
        <div class="profile-meta-item"><span>Email</span><strong>${escapeHtml(s.email)}</strong></div>
        <div class="profile-meta-item"><span>Phone</span><strong>${escapeHtml(s.phone || 'N/A')}</strong></div>
        <div class="profile-meta-item"><span>Age</span><strong>${s.age} Years</strong></div>
        <div class="profile-meta-item"><span>Marks</span><strong>${s.marks}%</strong></div>
        <div class="profile-meta-item"><span>City</span><strong>${escapeHtml(s.city)}</strong></div>
        <div class="profile-meta-item"><span>Date of Birth</span><strong>${escapeHtml(s.dob || 'N/A')}</strong></div>
      </div>
    `;
    openModal('studentViewModal');
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// Student Modal Functions
function openAddStudentModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can add student records (Requirement 17 & 18).', 'error');
    return;
  }
  document.getElementById('studentForm').reset();
  document.getElementById('studentFormId').value = '';
  document.getElementById('studentModalTitle').innerText = 'Add New Student';
  openModal('studentModal');
}

window.openEditStudentModal = (id, name, email, roll, phone, dob, age, marks, city, dept) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can update student records.', 'error');
    return;
  }
  document.getElementById('studentFormId').value = id;
  document.getElementById('formStudentName').value = name;
  document.getElementById('formStudentEmail').value = email;
  document.getElementById('formStudentRoll').value = roll;
  document.getElementById('formStudentPhone').value = phone;
  document.getElementById('formStudentDob').value = dob;
  document.getElementById('formStudentAge').value = age;
  document.getElementById('formStudentMarks').value = marks;
  document.getElementById('formStudentCity').value = city;
  document.getElementById('formStudentDept').value = dept;

  document.getElementById('studentModalTitle').innerText = 'Edit Student Record';
  openModal('studentModal');
};

document.getElementById('studentForm').onsubmit = async (e) => {
  e.preventDefault();
  const id = document.getElementById('studentFormId').value;
  const isEdit = !!id;

  const payload = {
    name: document.getElementById('formStudentName').value.trim(),
    email: document.getElementById('formStudentEmail').value.trim(),
    roll: document.getElementById('formStudentRoll').value.trim(),
    phone: document.getElementById('formStudentPhone').value.trim(),
    dob: document.getElementById('formStudentDob').value,
    age: Number(document.getElementById('formStudentAge').value),
    marks: Number(document.getElementById('formStudentMarks').value),
    city: document.getElementById('formStudentCity').value.trim(),
    department: document.getElementById('formStudentDept').value,
  };

  const endpoint = isEdit ? `/api/students/${id}` : '/api/students';
  const method = isEdit ? 'PUT' : 'POST';

  try {
    const res = await fetch(endpoint, {
      method,
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Operation failed');

    closeModal('studentModal');
    showToast(result.message || 'Student saved successfully!', 'success');
    loadStudents();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

window.deleteStudent = async (id, name) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can delete student records.', 'error');
    return;
  }
  if (!confirm(`Are you sure you want to delete student "${name}"?`)) return;

  try {
    const res = await fetch(`/api/students/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message || 'Delete failed');

    showToast(result.message || 'Student deleted successfully!', 'success');
    loadStudents();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// Filter debouncing & listeners
let filterTimer;
function debounceFilter() {
  clearTimeout(filterTimer);
  filterTimer = setTimeout(loadStudents, 250);
}

filterSearch.oninput = debounceFilter;
filterCity.oninput = debounceFilter;
filterDept.onchange = loadStudents;
filterMinMarks.oninput = debounceFilter;
filterMinAge.oninput = debounceFilter;
filterMaxAge.oninput = debounceFilter;
sortOrder.onchange = loadStudents;

document.getElementById('btnResetFilters').onclick = () => {
  filterSearch.value = '';
  filterCity.value = '';
  filterDept.value = '';
  filterMinMarks.value = '';
  filterMinAge.value = '';
  filterMaxAge.value = '';
  sortOrder.value = '';
  loadStudents();
};

// Export Students to CSV
function exportStudentsCSV() {
  fetch('/api/students', { headers: authHeaders() })
    .then(r => r.json())
    .then(result => {
      const students = result.data || [];
      if (students.length === 0) return showToast('No students to export.', 'error');

      const headers = ['Sl No', 'Name', 'Roll', 'Email', 'Phone', 'Age', 'Marks', 'City', 'Department'];
      const rows = students.map((s, i) => [
        i + 1,
        `"${s.name}"`,
        `"${s.roll || ''}"`,
        `"${s.email}"`,
        `"${s.phone || ''}"`,
        s.age,
        s.marks,
        `"${s.city}"`,
        `"${s.department}"`,
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `Students_Export_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Students directory exported to CSV!', 'success');
    });
}

// ============================================================
// 3. TEACHERS MODULE
// ============================================================
async function loadTeachers() {
  const tbody = document.getElementById('teachersTableBody');
  const countEl = document.getElementById('teacherTotalCount');

  try {
    const res = await fetch('/api/teachers');
    const result = await res.json();
    const teachers = result.data || [];

    countEl.innerText = `${teachers.length} Instructors`;
    document.getElementById('teacherNavCount').innerText = teachers.length;

    if (teachers.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No teachers found. Click "+ Add New Teacher"</td></tr>';
      return;
    }

    tbody.innerHTML = teachers.map((t, idx) => `
      <tr>
        <td><strong>${idx + 1}</strong></td>
        <td>
          <div style="font-weight: 700; color: var(--text-main);">${escapeHtml(t.name)}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${escapeHtml(t.designation || 'Faculty')}</div>
        </td>
        <td><span class="pill-dept">${escapeHtml(t.department)}</span></td>
        <td><strong>${escapeHtml(t.subject)}</strong></td>
        <td>${escapeHtml(t.email)}</td>
        <td>${escapeHtml(t.phone)}</td>
        <td><span class="badge-count">${escapeHtml(t.qualification || 'M.Tech')}</span></td>
        <td class="text-right admin-only">
          <button class="icon-action-btn delete" title="Delete Teacher" onclick="deleteTeacher('${t._id}', '${escapeAttr(t.name)}')">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openAddTeacherModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can add faculty.', 'error');
    return;
  }
  document.getElementById('teacherForm').reset();
  openModal('teacherModal');
}

document.getElementById('teacherForm').onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('formTeacherName').value.trim(),
    email: document.getElementById('formTeacherEmail').value.trim(),
    phone: document.getElementById('formTeacherPhone').value.trim(),
    department: document.getElementById('formTeacherDept').value,
    subject: document.getElementById('formTeacherSubject').value.trim(),
    designation: document.getElementById('formTeacherDesignation').value.trim(),
    qualification: document.getElementById('formTeacherQual').value.trim(),
  };

  try {
    const res = await fetch('/api/teachers', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    closeModal('teacherModal');
    showToast('Teacher added successfully!', 'success');
    loadTeachers();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

window.deleteTeacher = async (id, name) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can delete faculty.', 'error');
    return;
  }
  if (!confirm(`Are you sure you want to remove teacher "${name}"?`)) return;

  try {
    const res = await fetch(`/api/teachers/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    showToast('Teacher removed successfully.', 'success');
    loadTeachers();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// ============================================================
// 4. CLASSES MODULE
// ============================================================
async function loadClasses() {
  const container = document.getElementById('classesGridContainer');
  try {
    const res = await fetch('/api/classes');
    const result = await res.json();
    const classes = result.data || [];

    if (classes.length === 0) {
      container.innerHTML = '<div class="empty-state">No classes scheduled. Click "+ Add Class" to create one.</div>';
      return;
    }

    container.innerHTML = classes.map(c => `
      <div class="class-card">
        <div class="class-card-top">
          <h4>${escapeHtml(c.name)}</h4>
          <span class="badge-section">Section ${escapeHtml(c.section || 'A')}</span>
        </div>
        <div class="class-meta">
          <span><i class="fa-solid fa-door-open"></i> ${escapeHtml(c.room || 'Room 101')}</span>
          <span><i class="fa-solid fa-users"></i> Capacity: ${c.capacity} Students</span>
          <span><i class="fa-solid fa-chalkboard-user"></i> Mentor: ${escapeHtml(c.teacher || 'Unassigned')}</span>
        </div>
        <div class="text-right admin-only">
          <button class="icon-action-btn delete" title="Delete Class" onclick="deleteClass('${c._id}')">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openAddClassModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can create classes.', 'error');
    return;
  }
  document.getElementById('classForm').reset();
  openModal('classModal');
}

document.getElementById('classForm').onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('formClassName').value.trim(),
    section: document.getElementById('formClassSection').value.trim(),
    room: document.getElementById('formClassRoom').value.trim(),
    capacity: Number(document.getElementById('formClassCapacity').value),
    teacher: document.getElementById('formClassTeacher').value.trim(),
  };

  try {
    const res = await fetch('/api/classes', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    closeModal('classModal');
    showToast('Class created successfully!', 'success');
    loadClasses();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

window.deleteClass = async (id) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can delete classes.', 'error');
    return;
  }
  if (!confirm('Are you sure you want to remove this class?')) return;

  try {
    const res = await fetch(`/api/classes/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    showToast('Class removed.', 'success');
    loadClasses();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// ============================================================
// 5. SUBJECTS MODULE
// ============================================================
async function loadSubjects() {
  const tbody = document.getElementById('subjectsTableBody');
  const countEl = document.getElementById('subjectTotalCount');

  try {
    const res = await fetch('/api/subjects');
    const result = await res.json();
    const subjects = result.data || [];

    countEl.innerText = `${subjects.length} Subjects`;

    if (subjects.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="empty-state">No subjects registered yet.</td></tr>';
      return;
    }

    tbody.innerHTML = subjects.map(sub => `
      <tr>
        <td><strong style="color: var(--primary);">${escapeHtml(sub.code)}</strong></td>
        <td><strong>${escapeHtml(sub.name)}</strong></td>
        <td><span class="pill-dept">${escapeHtml(sub.department)}</span></td>
        <td><span class="badge-count">${sub.credits} Credits</span></td>
        <td class="text-right admin-only">
          <button class="icon-action-btn delete" title="Delete Subject" onclick="deleteSubject('${sub._id}')">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openAddSubjectModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can add subjects.', 'error');
    return;
  }
  document.getElementById('subjectForm').reset();
  openModal('subjectModal');
}

document.getElementById('subjectForm').onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    code: document.getElementById('formSubjectCode').value.trim(),
    name: document.getElementById('formSubjectName').value.trim(),
    credits: Number(document.getElementById('formSubjectCredits').value),
    department: document.getElementById('formSubjectDept').value,
  };

  try {
    const res = await fetch('/api/subjects', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    closeModal('subjectModal');
    showToast('Subject created successfully!', 'success');
    loadSubjects();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

window.deleteSubject = async (id) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can delete subjects.', 'error');
    return;
  }
  if (!confirm('Are you sure you want to remove this subject?')) return;

  try {
    const res = await fetch(`/api/subjects/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    showToast('Subject deleted.', 'success');
    loadSubjects();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// ============================================================
// 6. TIME TABLE MODULE
// ============================================================
async function loadTimeTable(day = 'Monday') {
  activeTimetableDay = day;

  // Update day buttons
  document.querySelectorAll('.day-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.day === day);
  });

  const container = document.getElementById('timetableSlotContainer');
  try {
    const res = await fetch(`/api/timetable?day=${day}`);
    const result = await res.json();
    const slots = result.data || [];

    if (slots.length === 0) {
      container.innerHTML = `<div class="empty-state">No lectures scheduled for ${day}. Click "+ Add Schedule Slot".</div>`;
      return;
    }

    container.innerHTML = slots.map(slot => `
      <div class="tt-slot-card">
        <div class="tt-period-badge">
          PERIOD
          <span>${slot.period}</span>
        </div>
        <div class="tt-slot-body">
          <h4>${escapeHtml(slot.subject)}</h4>
          <p>
            <span><i class="fa-solid fa-clock"></i> ${escapeHtml(slot.time || '09:00 - 10:00 AM')}</span>
            <span><i class="fa-solid fa-chalkboard-user"></i> ${escapeHtml(slot.teacher)}</span>
            <span><i class="fa-solid fa-school"></i> ${escapeHtml(slot.className)}</span>
            <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(slot.room || 'Lab')}</span>
          </p>
        </div>
        <button class="icon-action-btn delete admin-only" title="Delete Lecture Slot" onclick="deleteTimeTableSlot('${slot._id}')">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

document.querySelectorAll('.day-btn').forEach(btn => {
  btn.onclick = () => loadTimeTable(btn.dataset.day);
});

function openAddTimeTableModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can add timetable slots.', 'error');
    return;
  }
  document.getElementById('timetableForm').reset();
  document.getElementById('formTtDay').value = activeTimetableDay;
  openModal('timetableModal');
}

document.getElementById('timetableForm').onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    day: document.getElementById('formTtDay').value,
    period: Number(document.getElementById('formTtPeriod').value),
    time: document.getElementById('formTtTime').value.trim(),
    className: document.getElementById('formTtClass').value.trim(),
    subject: document.getElementById('formTtSubject').value.trim(),
    teacher: document.getElementById('formTtTeacher').value.trim(),
    room: document.getElementById('formTtRoom').value.trim(),
  };

  try {
    const res = await fetch('/api/timetable', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    closeModal('timetableModal');
    showToast('Lecture slot added to schedule!', 'success');
    loadTimeTable(activeTimetableDay);
  } catch (err) {
    showToast(err.message, 'error');
  }
};

window.deleteTimeTableSlot = async (id) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can delete timetable slots.', 'error');
    return;
  }
  if (!confirm('Are you sure you want to remove this lecture slot?')) return;

  try {
    const res = await fetch(`/api/timetable/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    showToast('Schedule slot removed.', 'success');
    loadTimeTable(activeTimetableDay);
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// ============================================================
// 7. NOTICES MODULE
// ============================================================
async function loadNotices() {
  const container = document.getElementById('noticesGridContainer');
  try {
    const res = await fetch('/api/notices');
    const result = await res.json();
    const notices = result.data || [];

    if (notices.length === 0) {
      container.innerHTML = '<div class="empty-state">No announcements currently active.</div>';
      return;
    }

    container.innerHTML = notices.map(n => {
      let badgeClass = 'badge-general';
      if (n.category === 'Academic') badgeClass = 'badge-academic';
      if (n.category === 'Exam') badgeClass = 'badge-exam';
      if (n.category === 'Event') badgeClass = 'badge-event';

      const dateStr = new Date(n.createdAt || n.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      return `
        <div class="notice-card">
          <span class="notice-badge ${badgeClass}">${escapeHtml(n.category)}</span>
          <h4>${escapeHtml(n.title)}</h4>
          <p>${escapeHtml(n.content)}</p>
          <div class="notice-footer">
            <span><i class="fa-solid fa-user-pen"></i> ${escapeHtml(n.postedBy || 'Admin')}</span>
            <span><i class="fa-solid fa-calendar"></i> ${dateStr}</span>
            <button class="icon-action-btn delete admin-only" title="Delete Notice" onclick="deleteNotice('${n._id}')">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openAddNoticeModal() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can post notices.', 'error');
    return;
  }
  document.getElementById('noticeForm').reset();
  openModal('noticeModal');
}

document.getElementById('noticeForm').onsubmit = async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById('formNoticeTitle').value.trim(),
    category: document.getElementById('formNoticeCategory').value,
    postedBy: document.getElementById('formNoticePostedBy').value.trim(),
    content: document.getElementById('formNoticeContent').value.trim(),
  };

  try {
    const res = await fetch('/api/notices', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    closeModal('noticeModal');
    showToast('Notice published successfully!', 'success');
    loadNotices();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

window.deleteNotice = async (id) => {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Permission Denied: Only ADMIN role can remove notices.', 'error');
    return;
  }
  if (!confirm('Are you sure you want to delete this notice?')) return;

  try {
    const res = await fetch(`/api/notices/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const result = await res.json();
    if (!res.ok) throw new Error(result.message);

    showToast('Notice removed.', 'success');
    loadNotices();
    loadDashboard();
  } catch (err) {
    showToast(err.message, 'error');
  }
};

// ============================================================
// HELPERS
// ============================================================
function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  if (!str) return '';
  return String(str).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// Initial bootstrap on load: require authentication before opening portal
(async () => {
  if (!authToken) {
    logoutToGate(true);
    return;
  }

  try {
    const res = await fetch('/api/auth/me', { headers: authHeaders() });
    const result = await res.json();
    if (!res.ok || !result.data) {
      logoutToGate(true);
      return;
    }

    currentUser = result.data;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    enterPortal('dashboard');
  } catch (err) {
    logoutToGate(true);
  }
})();
