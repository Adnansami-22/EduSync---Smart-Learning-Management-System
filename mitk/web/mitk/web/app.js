// ── Backend API Helpers ──
async function getDocs() {
  const b = S.user ? S.user.branch : '';
  try {
    const res = await fetch('/api/documents?branch=' + b);
    return await res.json();
  } catch(e) { return []; }
}
async function saveDoc(d) {
  // If d is FormData, send without Content-Type so browser sets boundary
  if (d instanceof FormData) {
    await fetch('/api/documents', { method: 'POST', body: d });
  } else {
    await fetch('/api/documents', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d)
    });
  }
}
async function getNotifs() {
  const b = S.user ? S.user.branch : '';
  try {
    const res = await fetch('/api/notifications?branch=' + b);
    return await res.json();
  } catch(e) { return []; }
}
async function saveNotif(n) {
  await fetch('/api/notifications', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(n)
  });
}
async function getLinks() {
  const b = S.user ? S.user.branch : '';
  try {
    const res = await fetch('/api/links?branch=' + b);
    return await res.json();
  } catch(e) { return []; }
}
async function saveLink(l) {
  await fetch('/api/links', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(l)
  });
}
async function getStudents() {
  try {
    const res = await fetch('/api/students');
    return await res.json();
  } catch(e) { return DATA.students; }
}

// ── State ──
const S = {
  page: 'dashboard',
  schedSem: '3rd',
  schedDay: 'Monday',
  courseSem: '3rd',
  teacherSearch: '',
  modal: null,
  user: JSON.parse(localStorage.getItem('edu_session') || 'null')
};

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
const today = days[Math.min(new Date().getDay()-1,4)] || 'Monday';
S.schedDay = today;

// ── Router ──
function nav(page, extra={}) {
  const authPages = ['login','register'];
  
  if(!S.user && !authPages.includes(page)) return nav('login');
  if(S.user && authPages.includes(page)) return nav('dashboard');

  if(S.user && S.user.role === 'student' && (page === 'students' || page === 'adminDashboard')) {
    return nav('dashboard');
  }

  // Dashboard branching
  if(page === 'dashboard' && S.user) {
    page = S.user.role === 'admin' ? 'adminDashboard' : 'studentDashboard';
  }

  Object.assign(S, extra);
  S.page = page;

  const navStudents = document.getElementById('nav-students');
  const navSchedule = document.getElementById('nav-schedule');
  const navCourses = document.getElementById('nav-courses');
  if(S.user) {
    const isAdmin = S.user.role === 'admin';
    if(navStudents) navStudents.style.display = isAdmin ? 'flex' : 'none';
    if(navSchedule) navSchedule.style.display = isAdmin ? 'none' : 'flex';
    if(navCourses) navCourses.style.display = isAdmin ? 'none' : 'flex';
  }

  const isAuth = authPages.includes(page);
  const sidebar = document.getElementById('sidebar');
  const topbar = document.getElementById('topbar');
  const bottomNav = document.getElementById('bottom-nav');
  const mainWrap = document.getElementById('main-wrap');
  
  if(sidebar) sidebar.classList.toggle('hide', isAuth);
  if(topbar) topbar.classList.toggle('hide', isAuth);
  if(bottomNav) bottomNav.classList.toggle('hide', isAuth);
  if(mainWrap) mainWrap.style.marginLeft = isAuth ? '0' : '';
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  document.querySelectorAll('.bottom-nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
  const titles = {
    dashboard:'Dashboard', studentDashboard:'Dashboard', adminDashboard:'Admin Dashboard',
    schedule:'Classroom & Schedule', teachers:'Faculty Directory', courses:'Course Materials',
    college:'College Info', students:'Student Directory',
    login:'', register:''
  };
  document.getElementById('topbar-title').textContent = titles[page] || '';
  
  const deptBadge = document.getElementById('topbar-dept-badge');
  if (deptBadge) {
    if (S.user && S.user.branch) {
      deptBadge.innerHTML = `<span class="dot"></span> ${S.user.branch} Dept · VTU`;
    } else {
      deptBadge.innerHTML = `<span class="dot"></span> All Depts · VTU`;
    }
  }

  document.getElementById('content').innerHTML = '<div class="empty"><div class="empty-text">Loading...</div></div>';
  
  (async () => {
    const pageHtml = await pages[page]();
    document.getElementById('content').innerHTML = '';
    document.getElementById('content').appendChild(pageHtml);
    document.getElementById('content').scrollTop = 0;
    closeSidebar();
    // After DOM is ready, populate subject dropdown for admin dashboard
    if (page === 'adminDashboard' && typeof updateAdminSubjects === 'function') {
      updateAdminSubjects();
    }
  })();
}

async function doLogin(usn, pwd, branch) {
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usn, password: pwd, branch })
    });
    if (res.ok) {
      const data = await res.json();
      return _setSession(data.user);
    }
  } catch(e) {
    console.error(e);
  }
  return false;
}
function doLogout() {
  localStorage.removeItem('edu_session');
  S.user = null;
  nav('login');
}
function _setSession(u) {
  S.user = u;
  localStorage.setItem('edu_session', JSON.stringify(u));
  nav('dashboard');
  return true;
}

// ── Helpers ──
function tag(cls, html, attrs='') {
  return `<div class="${cls}" ${attrs}>${html}</div>`;
}
function getTeacherName(id) {
  return DATA.teachers.find(t=>t.id===id)?.name || 'TBA';
}
function semSubjects(sem) {
  const branch = S.user ? S.user.branch : 'CSE';
  if(!DATA.subjects[branch]) DATA.subjects[branch] = {};
  return DATA.subjects[branch][sem] || [];
}
function typeClass(type) {
  const m = {Theory:'type-theory',Lab:'type-lab',break:'type-break',free:'type-free'};
  return m[type]||'type-free';
}
function colorForSem(sem) {
  const c = ['c-indigo','c-cyan','c-green','c-orange','c-purple','c-red','c-indigo','c-cyan'];
  return c[DATA.semesters.indexOf(sem)] || 'c-indigo';
}

// ── Pages ──
const pages = {};

// STUDENT DASHBOARD
pages.studentDashboard = async () => {
  const d = document.createElement('div');
  d.className = 'page';
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  
  const branch = S.user ? S.user.branch : 'CSE';
  if(!DATA.schedule[branch]) DATA.schedule[branch] = {};
  const sched = DATA.schedule[branch]['3rd'] ? DATA.schedule[branch]['3rd'][today] || [] : [];
  const todayPeriods = sched.filter(p=>p.type!=='break'&&p.type!=='free').length;
  
  const docs = await getDocs();
  const notifs = await getNotifs();
  const links = await getLinks();

  d.innerHTML = `
    <div class="welcome-banner">
      <div class="welcome-title">Good ${now.getHours()<12?'Morning':'Afternoon'}, <span class="gradient-text">KLE Students!</span> 👋</div>
      <div class="welcome-sub">Welcome to the EduSync Portal — a Smart Offline Learning Management System for clean and efficient academic content management.</div>
      <div class="welcome-meta">
        <div class="meta-chip">📅 ${dateStr}</div>
        <div class="meta-chip">🎓 VTU Affiliated</div>
        <div class="meta-chip">💻 ${S.user ? S.user.branch : 'All'} Department</div>
        <div class="meta-chip">📋 2021 Scheme</div>
      </div>
    </div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon c-indigo">🏛️</div><div class="stat-info"><div class="stat-num">4</div><div class="stat-label">Departments</div><div class="stat-sub">CSE · DS · EC · IS</div></div></div>
      <div class="stat-card"><div class="stat-icon c-cyan">👨‍🏫</div><div class="stat-info"><div class="stat-num">14</div><div class="stat-label">Faculty Members</div><div class="stat-sub">Professors & Asst. Profs</div></div></div>
      <div class="stat-card"><div class="stat-icon c-green">📚</div><div class="stat-info"><div class="stat-num">56</div><div class="stat-label">Subjects</div><div class="stat-sub">Across 8 semesters</div></div></div>
      <div class="stat-card"><div class="stat-icon c-orange">📅</div><div class="stat-info"><div class="stat-num">${todayPeriods}</div><div class="stat-label">Classes Today</div><div class="stat-sub">CSE 3rd Sem · ${today}</div></div></div>
    </div>
    <div class="page-grid">
      <div>
        <div class="sec-head"><div class="sec-title">📅 Today's Schedule <span>${S.user ? S.user.branch : 'CSE'} 3rd Sem</span></div><button class="btn btn-ghost" onclick="nav('schedule')">View All →</button></div>
        <div class="today-schedule" id="today-sched"></div>
      </div>
      <div>
        <div class="sec-head"><div class="sec-title">📢 Announcements <span>${notifs.length}</span></div></div>
        <div class="announce-list" style="margin-bottom:24px">
          ${notifs.slice(0,5).map(n=>`
            <div class="announce-item">
              <div class="announce-dot" style="background:var(--accent)"></div>
              <div><div class="announce-title">${n.title}</div><div class="announce-text">${n.desc}</div><div class="announce-date">${n.date}</div></div>
            </div>`).join('')}
          ${notifs.length===0?'<div style="font-size:0.85rem;color:var(--text3)">No announcements.</div>':''}
        </div>
        <div class="sec-head"><div class="sec-title">📚 Materials <span>${docs.length}</span></div></div>
        <div class="announce-list" style="margin-bottom:24px">
          ${docs.slice(0,5).map(doc => `
            <div class="announce-item" style="border-left:3px solid var(--cyan)">
              <div>
                <div class="announce-title">${doc.title} ${doc.subject ? `<span style="font-size:0.75rem;color:var(--text3)">(${doc.subject})</span>` : ''}</div>
                <div class="announce-text" style="color:var(--text2)">${doc.desc}</div>
                <div class="announce-date">Target: ${doc.branch} • ${doc.sem} Sem • ${doc.date}</div>
                ${doc.file_path ? `<a href="${doc.file_path}" target="_blank" class="btn btn-ghost" style="margin-top:8px;padding:4px 10px;font-size:0.75rem;">📥 Download File</a>` : ''}
              </div>
            </div>`).join('')}
          ${docs.length===0?'<div style="font-size:0.85rem;color:var(--text3)">No materials pushed yet.</div>':''}
        </div>
        <div class="sec-head"><div class="sec-title">🔗 Class Links <span>${links.length}</span></div></div>
        <div class="announce-list">
          ${links.slice(0,5).map(l=>`
            <div class="announce-item" style="border-left:3px solid var(--orange)">
              <div>
                <div class="announce-title">${l.title}</div>
                <a href="${l.url}" target="_blank" style="color:var(--accent2);font-size:0.8rem">${l.url}</a>
                <div class="announce-date">${l.date}</div>
              </div>
            </div>`).join('')}
          ${links.length===0?'<div style="font-size:0.85rem;color:var(--text3)">No links posted.</div>':''}
        </div>
      </div>
    </div>`;

  // render today's schedule
  const wrap = d.querySelector('#today-sched');
  sched.forEach(p => {
    const isNow = (() => {
      const [sh,sm] = p.time.split('–')[0].split(':').map(Number);
      const [eh,em] = p.time.split('–')[1].split(':').map(Number);
      const n = now.getHours()*60+now.getMinutes();
      return n>=sh*60+sm && n<eh*60+em;
    })();
    wrap.innerHTML += `
      <div class="today-period">
        <div class="today-time"><div class="today-time-text">${p.time.split('–')[0]}</div><div class="today-line"></div></div>
        <div class="today-card ${isNow?'current':''} ${p.type==='break'||p.type==='free'?'break':''}">
          ${p.type==='break'?'<span style="color:var(--text3);font-size:0.82rem">🍽️ Lunch Break</span>':
            p.type==='free'?`<span style="color:var(--text3);font-size:0.82rem">${p.subj}</span>`:
            `<div class="period-subj">${p.subj}${isNow?' <span style="color:var(--green);font-size:0.7rem">● Now</span>':''}</div>
             <div class="period-teacher">${p.teacher}</div>
             <div class="period-room">🚪 ${p.room}</div>
             <span class="period-type ${typeClass(p.type)}">${p.type}</span>`}
        </div>
      </div>`;
  });
  return d;
};

// SCHEDULE
pages.schedule = () => {
  const d = document.createElement('div');
  d.className = 'page';
  const sems = ['3rd','4th','5th','6th'];
  const hasSched = sems.includes(S.schedSem);
  const branch = S.user ? S.user.branch : 'CSE';
  if(!DATA.schedule[branch]) DATA.schedule[branch] = {};
  const sched = hasSched ? (DATA.schedule[branch][S.schedSem]||{}) : {};
  const periods = sched[S.schedDay] || [];

  d.innerHTML = `
    <div class="tabs">
      ${days.map(day=>`<div class="tab ${S.schedDay===day?'active':''}" onclick="S.schedDay='${day}';nav('schedule')">${day}</div>`).join('')}
    </div>
    <div class="filter-bar">
      <span class="filter-label">📚 Semester:</span>
      <select onchange="S.schedSem=this.value;nav('schedule')">
        ${DATA.semesters.map(s=>`<option value="${s}" ${S.schedSem===s?'selected':''}>${s} Semester</option>`).join('')}
      </select>
      <span class="filter-label" style="margin-left:auto;color:var(--text3);font-size:0.78rem">${S.user ? S.user.branch : 'CSE'} Department · 2021 Scheme · VTU</span>
    </div>
    ${!hasSched?`<div class="empty"><div class="empty-icon">🚧</div><div class="empty-text">Schedule for ${S.schedSem} Semester coming soon.</div></div>`:
    periods.length===0?`<div class="empty"><div class="empty-icon">📭</div><div class="empty-text">No periods found.</div></div>`:
    `<div class="card"><div class="timetable-wrap"><table class="timetable">
      <thead><tr><th>Time</th><th>Subject</th><th>Faculty</th><th>Room</th><th>Type</th></tr></thead>
      <tbody>
      ${periods.map(p=>`<tr class="${S.schedDay===today?'today-row':''}">
        <td class="time-col">${p.time}</td>
        <td>${p.type==='break'?'<span style="color:var(--text3)">🍽️ Lunch Break</span>':p.type==='free'?`<span style="color:var(--text3)">${p.subj}</span>`:`<span class="period-subj">${p.subj}</span>`}</td>
        <td style="font-size:0.82rem;color:var(--text2)">${p.teacher||'—'}</td>
        <td style="font-size:0.78rem;color:var(--text3)">${p.room||'—'}</td>
        <td><span class="period-type ${typeClass(p.type)}">${p.type}</span></td>
      </tr>`).join('')}
      </tbody>
    </table></div></div>`}`;
  return d;
};

// TEACHERS
pages.teachers = () => {
  const d = document.createElement('div');
  d.className = 'page';
  const filtered = DATA.teachers.filter(t=>
    t.name.toLowerCase().includes(S.teacherSearch.toLowerCase()) ||
    t.subjects.some(s=>s.toLowerCase().includes(S.teacherSearch.toLowerCase()))
  );
  d.innerHTML = `
    <div class="filter-bar">
      <span class="filter-label">👨‍🏫 Faculty Directory</span>
      <div class="search-wrap" style="margin-left:auto">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="Search faculty or subject…" value="${S.teacherSearch}" oninput="S.teacherSearch=this.value;nav('teachers')">
      </div>
    </div>
    <div class="teachers-grid">
      ${filtered.map(t=>`
        <div class="teacher-card" onclick="showTeacher(${t.id})">
          <div class="teacher-avatar ${t.color}">${t.avatar}</div>
          <div class="teacher-name">${t.name}</div>
          <div class="teacher-role">${t.role} · ${t.dept}</div>
          <div class="teacher-tags">
            ${t.subjects.slice(0,2).map(s=>`<span class="tag tag-subj">${s}</span>`).join('')}
            ${t.subjects.length>2?`<span class="tag" style="background:var(--bg4);color:var(--text3)">+${t.subjects.length-2}</span>`:''}
          </div>
        </div>`).join('')}
    </div>
    ${filtered.length===0?'<div class="empty"><div class="empty-icon">🔍</div><div class="empty-text">No faculty found.</div></div>':''}
    <div class="modal-overlay" id="teacher-modal">
      <div class="modal">
        <div class="modal-head">
          <div><div id="m-name" style="font-size:1.1rem;font-weight:700;margin-bottom:4px"></div><div id="m-role" style="font-size:0.82rem;color:var(--text2)"></div></div>
          <button class="modal-close" onclick="closeModal('teacher-modal')">✕</button>
        </div>
        <div class="modal-body" id="m-body"></div>
      </div>
    </div>`;
  return d;
};

function showTeacher(id) {
  const t = DATA.teachers.find(x=>x.id===id);
  if(!t) return;
  document.getElementById('m-name').textContent = `${t.avatar} ${t.name}`;
  document.getElementById('m-role').textContent = `${t.role} · ${t.dept}`;
  document.getElementById('m-body').innerHTML = `
    <div class="detail-row"><span class="detail-key">Department</span><span class="detail-val">${t.dept}</span></div>
    <div class="detail-row"><span class="detail-key">Semesters Handling</span><span class="detail-val">${t.sems.join(', ')}</span></div>
    <div class="detail-row"><span class="detail-key">Subjects</span><span class="detail-val" style="text-align:right">${t.subjects.join('<br>')}</span></div>
    <div class="divider"></div>
    <div style="font-size:0.85rem;font-weight:600;margin-bottom:10px;color:var(--text2)">Subject Codes</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      ${t.subjects.map(s=>`<span class="tag tag-subj">${s}</span>`).join('')}
    </div>`;
  document.getElementById('teacher-modal').classList.add('open');
}

// COURSES
pages.courses = async () => {
  const d = document.createElement('div');
  d.className = 'page';
  const docs = await getDocs();
  window.currentDocs = docs;
  const subjs = semSubjects(S.courseSem);
  d.innerHTML = `
    <div class="tabs">
      ${DATA.semesters.map(s=>`<div class="tab ${S.courseSem===s?'active':''}" onclick="S.courseSem='${s}';nav('courses')">${s} Sem</div>`).join('')}
    </div>
    <div class="courses-grid">
      ${subjs.map(sub=>`
        <div class="course-card" onclick="showCourse('${sub.code}')">
          <div class="course-code">${sub.code}</div>
          <div class="course-name">${sub.name}</div>
          <div class="course-teacher">👨‍🏫 ${getTeacherName(sub.teacher)}</div>
          <div class="course-footer">
            <span class="course-credits">${sub.credits} Credits</span>
            <span class="course-type-badge ${sub.type==='Lab'?'c-cyan':sub.type==='Theory'?'c-indigo':'c-orange'}">${sub.type}</span>
          </div>
        </div>`).join('')}
      ${subjs.length===0?'<div class="empty"><div class="empty-icon">📚</div><div class="empty-text">No subjects found for this semester.</div></div>':''}
    </div>
    <div class="modal-overlay" id="course-modal">
      <div class="modal">
        <div class="modal-head">
          <div><div id="cm-code" style="font-size:0.75rem;color:var(--accent2);font-weight:700;margin-bottom:4px;text-transform:uppercase;letter-spacing:1px"></div><div id="cm-name" style="font-size:1.1rem;font-weight:700"></div></div>
          <button class="modal-close" onclick="closeModal('course-modal')">✕</button>
        </div>
        <div class="modal-body" id="cm-body"></div>
      </div>
    </div>`;
  return d;
};

function showCourse(code) {
  let sub = null;
  const branch = S.user ? S.user.branch : 'CSE';
  for(const sem of DATA.semesters) {
    if(!DATA.subjects[branch]) continue;
    sub = (DATA.subjects[branch][sem]||[]).find(s=>s.code===code);
    if(sub) break;
  }
  if(!sub) return;
  
  const subDocs = (window.currentDocs || []).filter(d => d.subject === sub.name && d.file_path);
  const docLinks = subDocs.length > 0 
    ? subDocs.map(d => `<a href="${d.file_path}" target="_blank" style="color:var(--cyan);text-decoration:none;display:block;margin-bottom:6px;">📄 ${d.title} (Download)</a>`).join('')
    : `<span style="color:var(--text3)">No files uploaded for this subject yet.</span>`;

  document.getElementById('cm-code').textContent = sub.code;
  document.getElementById('cm-name').textContent = sub.name;
  document.getElementById('cm-body').innerHTML = `
    <div class="detail-row"><span class="detail-key">Faculty</span><span class="detail-val">${getTeacherName(sub.teacher)}</span></div>
    <div class="detail-row"><span class="detail-key">Credits</span><span class="detail-val">${sub.credits}</span></div>
    <div class="detail-row"><span class="detail-key">Type</span><span class="detail-val">${sub.type}</span></div>
    <div class="divider"></div>
    <div style="font-size:0.85rem;font-weight:600;margin-bottom:10px;color:var(--text2)">📖 Topics Covered</div>
    <div class="topic-list">
      ${sub.topics.map((t,i)=>`
        <div class="topic-item-wrap">
          <div class="topic-item" onclick="toggleTopic(${i})">
            <div class="topic-num">${i+1}</div>${t}
          </div>
          <div class="topic-notes" id="notes-${i}">
            <strong>📖 Lecturer Notes</strong><br><br>
            Here are the comprehensive notes and study materials for <em>${t}</em>.<br><br>
            <strong>Available Downloads:</strong><br>
            ${docLinks}
          </div>
        </div>
      `).join('')}
    </div>`;
  document.getElementById('course-modal').classList.add('open');
}

window.toggleTopic = function(index) {
  const notes = document.getElementById('notes-' + index);
  if (notes) {
    notes.classList.toggle('open');
  }
};

// COLLEGE
pages.college = () => {
  const d = document.createElement('div');
  d.className = 'page';
  d.innerHTML = `
    <div class="college-hero">
      <div class="college-logo">🏛️</div>
      <div class="college-name">${DATA.college.name}</div>
      <div class="college-affil">Affiliated to ${DATA.college.affiliation}</div>
      <div class="college-loc">📍 ${DATA.college.location}</div>
    </div>
    
    <div class="card" style="margin-bottom:24px;background:var(--bg3);border-left:4px solid var(--indigo)">
      <div class="sec-title" style="margin-bottom:12px">🌟 Smart Offline Learning Management System</div>
      <div style="color:var(--text2);font-size:0.95rem;line-height:1.6">
        This project is a Smart Offline Learning Management System designed to organize academic resources in a clear and structured manner. Instead of sharing files through WhatsApp, teachers can upload notes, lessons, and daily updates into the system. Students can easily access subject-wise and date-wise materials without confusion or data mixing. The system works offline using a local Wi-Fi network, so internet connectivity is not required. It saves time for both teachers and students and makes academic content management simple, clean, and efficient.
      </div>
    </div>

    <div class="info-grid" style="margin-bottom:24px">
      <div class="info-card"><div class="info-icon">🎓</div><div class="info-title">Established</div><div class="info-val">${DATA.college.established}</div></div>
      <div class="info-card"><div class="info-icon">⭐</div><div class="info-title">NAAC Grade</div><div class="info-val">${DATA.college.naac}</div></div>
      <div class="info-card"><div class="info-icon">✅</div><div class="info-title">NBA Status</div><div class="info-val">${DATA.college.nba}</div></div>
      <div class="info-card"><div class="info-icon">📋</div><div class="info-title">Scheme</div><div class="info-val" style="font-size:0.85rem">${DATA.college.scheme}</div></div>
      <div class="info-card"><div class="info-icon">🏢</div><div class="info-title">Departments</div><div class="info-val">${DATA.departments.length}</div></div>
      <div class="info-card"><div class="info-icon">👩‍🏫</div><div class="info-title">Faculty</div><div class="info-val">${DATA.teachers.length}+</div></div>
    </div>
    <div class="card">
      <div class="sec-title" style="margin-bottom:16px">📚 Departments</div>
      <div class="grid-2">
        <div style="padding:16px;background:var(--bg4);border-radius:10px">
          <div style="font-weight:700;margin-bottom:4px">💻 Computer Science & Engineering</div>
          <div style="font-size:0.8rem;color:var(--text2)">AI, ML, Networks, Systems, Web Technology</div>
        </div>
        <div style="padding:16px;background:var(--bg4);border-radius:10px">
          <div style="font-weight:700;margin-bottom:4px">📡 Electronics & Communication</div>
          <div style="font-size:0.8rem;color:var(--text2)">Signals, VLSI, Communication Systems</div>
        </div>
        <div style="padding:16px;background:var(--bg4);border-radius:10px">
          <div style="font-weight:700;margin-bottom:4px">⚡ Electrical & Electronics</div>
          <div style="font-size:0.8rem;color:var(--text2)">Power Systems, Control Systems, Drives</div>
        </div>
        <div style="padding:16px;background:var(--bg4);border-radius:10px">
          <div style="font-weight:700;margin-bottom:4px">⚙️ Mechanical Engineering</div>
          <div style="font-size:0.8rem;color:var(--text2)">Thermodynamics, Design, Manufacturing</div>
        </div>
        <div style="padding:16px;background:var(--bg4);border-radius:10px">
          <div style="font-weight:700;margin-bottom:4px">🏗️ Civil Engineering</div>
          <div style="font-size:0.8rem;color:var(--text2)">Structures, Geotech, Environmental</div>
        </div>
        <div style="padding:16px;background:var(--bg4);border-radius:10px">
          <div style="font-weight:700;margin-bottom:4px">🤖 AI & Data Science</div>
          <div style="font-size:0.8rem;color:var(--text2)">Machine Learning, Big Data, Neural Networks</div>
        </div>
      </div>
    </div>`;
  return d;
};

// STUDENTS
pages.students = async () => {
  const d = document.createElement('div');
  d.className = 'page';
  const apiStudents = await getStudents();
  // Merge API students with DATA.students (for fallback if API has none)
  const allStudents = apiStudents.length > 0 ? apiStudents : DATA.students;
  
  d.innerHTML = `
    <div style="text-align:center;margin-bottom:32px">
      <div style="font-family:Outfit,sans-serif;font-size:2rem;font-weight:800;margin-bottom:8px">Student <span class="gradient-text">Directory</span></div>
      <div style="font-size:0.9rem;color:var(--text2)">Information about students at EduSync</div>
    </div>
    <div class="team-grid">
      ${allStudents.map(p=>`
        <div class="profile-card" onclick="showStudent('${p.usn}')" style="cursor: pointer;">
          <div class="profile-banner" style="background:${p.banner}"></div>
          <div class="profile-avatar">${p.avatar}</div>
          <div class="profile-body">
            <div class="profile-name">${p.name}</div>
            <div class="profile-role">${p.usn} · ${p.branch} · ${p.sem} Sem · Sec ${p.section}</div>
            <div class="social-links" onclick="event.stopPropagation()">
              <a href="${p.github}" target="_blank" class="social-btn" title="GitHub">🐙</a>
              <a href="${p.linkedin}" target="_blank" class="social-btn" title="LinkedIn">💼</a>
              <a href="${p.instagram}" target="_blank" class="social-btn" title="Instagram">📸</a>
              <a href="${p.twitter}" target="_blank" class="social-btn" title="Twitter/X">🐦</a>
            </div>
          </div>
        </div>`).join('')}
    </div>
    <div class="modal-overlay" id="student-modal">
      <div class="modal">
        <div class="modal-head">
          <div><div id="sm-name" style="font-size:1.1rem;font-weight:700;margin-bottom:4px"></div><div id="sm-usn" style="font-size:0.82rem;color:var(--text2)"></div></div>
          <button class="modal-close" onclick="closeModal('student-modal')">✕</button>
        </div>
        <div class="modal-body" id="sm-body"></div>
      </div>
    </div>`;
  return d;
};

function showStudent(usn) {
  const s = DATA.students.find(x=>x.usn===usn);
  if(!s) return;
  document.getElementById('sm-name').textContent = `${s.avatar} ${s.name}`;
  document.getElementById('sm-usn').textContent = s.usn;
  document.getElementById('sm-body').innerHTML = `
    <div class="detail-row"><span class="detail-key">Department</span><span class="detail-val">${s.branch}</span></div>
    <div class="detail-row"><span class="detail-key">Semester</span><span class="detail-val">${s.sem}</span></div>
    <div class="detail-row"><span class="detail-key">Section</span><span class="detail-val">${s.section}</span></div>
    <div class="divider"></div>
    <div style="font-size:0.85rem;font-weight:600;margin-bottom:10px;color:var(--text2)">Social Profiles</div>
    <div style="display:flex;gap:12px;margin-top:12px">
      <a href="${s.github}" target="_blank" class="btn btn-ghost" style="flex:1;justify-content:center;text-decoration:none">GitHub</a>
      <a href="${s.linkedin}" target="_blank" class="btn btn-ghost" style="flex:1;justify-content:center;text-decoration:none">LinkedIn</a>
    </div>`;
  document.getElementById('student-modal').classList.add('open');
}

// ── Utilities ──
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}
function closeSidebar() {
  document.querySelector('.sidebar')?.classList.remove('open');
  document.getElementById('sidebar-overlay')?.classList.remove('open');
}
function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
  document.getElementById('sidebar-overlay')?.classList.toggle('open');
}

// close modals on overlay click
document.addEventListener('click', e => {
  if(e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

// ── Auth Pages ──
pages.login = () => {
  const d = document.createElement('div');
  d.className = 'auth-wrap';
  d.innerHTML = `
    <div class="auth-card">
      <div class="auth-logo">🎓</div>
      <div class="auth-title">Welcome Back</div>
      <div class="auth-sub">Sign in to EduSync Portal</div>
      <div class="auth-error" id="login-err">Invalid USN/ID or Password</div>
      <form class="auth-form" onsubmit="event.preventDefault(); handleLogin()">
        <div class="auth-field">
          <label>Department</label>
          <select id="l-branch" class="auth-input"><option>CSE</option><option>ECE</option><option>EEE</option><option>ME</option><option>CE</option><option>AI&DS</option></select>
        </div>
        <div class="auth-field">
          <label>USN / Admin ID</label>
          <input type="text" id="l-usn" class="auth-input" placeholder="e.g. 2KD22CS001 or admin" required>
        </div>
        <div class="auth-field">
          <label>Password</label>
          <input type="password" id="l-pwd" class="auth-input" placeholder="••••••••" required>
        </div>
        <button type="submit" class="auth-btn">Sign In</button>
      </form>
      <div class="auth-link">New student? <a href="javascript:void(0)" onclick="nav('register')">Create an account</a></div>
    </div>
  `;
  return d;
};

pages.register = () => {
  const d = document.createElement('div');
  d.className = 'auth-wrap';
  d.innerHTML = `
    <div class="auth-card">
      <div class="auth-logo">🧑‍🎓</div>
      <div class="auth-title">Student Registration</div>
      <div class="auth-sub">Create your EduSync account</div>
      <div class="auth-error" id="reg-err">USN already exists!</div>
      <form class="auth-form" onsubmit="event.preventDefault(); handleRegister()">
        <div class="auth-field">
          <label>Full Name</label>
          <input type="text" id="r-name" class="auth-input" placeholder="John Doe" required>
        </div>
        <div class="auth-field">
          <label>USN</label>
          <input type="text" id="r-usn" class="auth-input" placeholder="e.g. 2KD22CS001" required>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="auth-field">
            <label>Branch</label>
            <select id="r-branch" class="auth-input"><option>CSE</option><option>ECE</option><option>EEE</option><option>ME</option><option>CE</option><option>AI&DS</option></select>
          </div>
          <div class="auth-field">
            <label>Semester</label>
            <select id="r-sem" class="auth-input"><option>1st</option><option>2nd</option><option>3rd</option><option>4th</option><option>5th</option><option>6th</option><option>7th</option><option>8th</option></select>
          </div>
        </div>
        <div class="auth-field">
          <label>Password</label>
          <input type="password" id="r-pwd" class="auth-input" placeholder="Create a password" required>
        </div>
        <button type="submit" class="auth-btn">Register</button>
      </form>
      <div class="auth-link">Already have an account? <a href="javascript:void(0)" onclick="nav('login')">Sign in</a></div>
    </div>
  `;
  return d;
};

window.handleLogin = async function() {
  const b = document.getElementById('l-branch').value;
  const u = document.getElementById('l-usn').value.trim();
  const p = document.getElementById('l-pwd').value.trim();
  const success = await doLogin(u,p,b);
  if(!success) {
    document.getElementById('login-err').style.display = 'block';
  }
};

window.handleRegister = async function() {
  const u = document.getElementById('r-usn').value.trim();
  const n = document.getElementById('r-name').value.trim();
  const b = document.getElementById('r-branch').value;
  const s = document.getElementById('r-sem').value;
  const p = document.getElementById('r-pwd').value;
  
  try {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usn: u, name: n, branch: b, sem: s, password: p })
    });
    const data = await res.json();
    if (!res.ok) {
      document.getElementById('reg-err').textContent = data.error || 'Registration failed';
      document.getElementById('reg-err').style.display = 'block';
      return;
    }
    _setSession(data.user);
  } catch(e) {
    console.error(e);
  }
};

// ADMIN DASHBOARD
pages.adminDashboard = async () => {
  const d = document.createElement('div');
  d.className = 'page';
  const docs = await getDocs();
  const notifs = await getNotifs();
  const links = await getLinks();
  d.innerHTML = `
    <div style="text-align:center;margin-bottom:32px">
      <div style="font-family:Outfit,sans-serif;font-size:2rem;font-weight:800;margin-bottom:8px">Admin <span class="gradient-text">Dashboard</span></div>
      <div style="font-size:0.9rem;color:var(--text2)">Push content to the student portal</div>
    </div>
    
    <div class="grid-3">
      <!-- Push Document -->
      <div class="card" style="border-top: 4px solid var(--accent);">
        <div class="sec-title" style="margin-bottom:16px">📤 Push Document</div>
        <form class="auth-form" onsubmit="event.preventDefault(); handlePushDocument()">
          <div class="auth-field"><label>Title</label><input type="text" id="doc-title" class="auth-input" required></div>
          <div class="auth-field">
            <label>Target Semester</label>
            <select id="doc-sem" class="auth-input" onchange="updateAdminSubjects()">
              <option value="1st" selected>1st</option><option value="2nd">2nd</option><option value="3rd">3rd</option><option value="4th">4th</option><option value="5th">5th</option><option value="6th">6th</option><option value="7th">7th</option><option value="8th">8th</option>
            </select>
          </div>
          <div class="auth-field">
            <label>Subject</label>
            <select id="doc-subject" class="auth-input">
              <option value="">Select Subject</option>
            </select>
          </div>
          <div class="auth-field"><label>Description</label><input type="text" id="doc-desc" class="auth-input" required></div>
          <div class="auth-field"><label>Attach File</label><input type="file" id="doc-file" class="auth-input" accept=".pdf,.doc,.docx,.ppt,.pptx"></div>
          <button type="submit" class="auth-btn" style="margin-top:10px">Push Document</button>
        </form>
      </div>
      
      <!-- Push Notification -->
      <div class="card" style="border-top: 4px solid var(--cyan);">
        <div class="sec-title" style="margin-bottom:16px">📢 Push Notification</div>
        <form class="auth-form" onsubmit="event.preventDefault(); handlePushNotification()">
          <div class="auth-field"><label>Title</label><input type="text" id="notif-title" class="auth-input" required></div>
          <div class="auth-field"><label>Message</label><input type="text" id="notif-desc" class="auth-input" required></div>
          <button type="submit" class="auth-btn" style="background:var(--cyan);margin-top:10px">Push Notification</button>
        </form>
      </div>

      <!-- Push Link -->
      <div class="card" style="border-top: 4px solid var(--orange);">
        <div class="sec-title" style="margin-bottom:16px">🔗 Push Class Link</div>
        <form class="auth-form" onsubmit="event.preventDefault(); handlePushLink()">
          <div class="auth-field"><label>Subject / Title</label><input type="text" id="link-title" class="auth-input" required></div>
          <div class="auth-field"><label>URL</label><input type="url" id="link-url" class="auth-input" required></div>
          <button type="submit" class="auth-btn" style="background:var(--orange);margin-top:10px">Push Link</button>
        </form>
      </div>
    </div>
    
    <div class="sec-title" style="margin-top:32px;margin-bottom:16px">📋 Recent Pushes Overview</div>
    <div class="page-grid">
      <div>
        <div class="sec-head"><div class="sec-title" style="font-size:0.9rem">Documents</div></div>
        <div class="announce-list">
          ${docs.slice(0,3).map(doc => `<div class="announce-item" style="border-left:2px solid var(--accent)"><div><div class="announce-title">${doc.title}</div><div class="announce-date">${doc.date}</div></div></div>`).join('')}
          ${docs.length===0?'<div style="font-size:0.8rem;color:var(--text3)">None</div>':''}
        </div>
      </div>
      <div>
        <div class="sec-head"><div class="sec-title" style="font-size:0.9rem">Notifications</div></div>
        <div class="announce-list">
          ${notifs.slice(0,3).map(n => `<div class="announce-item" style="border-left:2px solid var(--cyan)"><div><div class="announce-title">${n.title}</div><div class="announce-date">${n.date}</div></div></div>`).join('')}
          ${notifs.length===0?'<div style="font-size:0.8rem;color:var(--text3)">None</div>':''}
        </div>
      </div>
    </div>
  `;
  return d;
};

// VTU 2021 Scheme subject names fallback (used when DATA.subjects is missing for a branch/sem)
const VTU_SUBJECTS = {
  '1st': [
    'Calculus and Linear Algebra','Engineering Physics','Elements of Civil Engineering',
    'Computer Programming in C','Basic Electrical Engineering','Engineering Chemistry',
    'Physics Lab','C Programming Lab','Chemistry Lab'
  ],
  '2nd': [
    'Advanced Calculus & Numerical Methods','Engineering Chemistry','Elements of Electrical Engineering',
    'Elements of Mechanical Engineering','Basic Electronics','C Programming',
    'Chemistry Lab','Electrical Engineering Lab','C Programming Lab'
  ],
  '3rd': [
    'Data Structures & Applications','Digital Design & Computer Organization','Computer Architecture',
    'OOP with Java','Transform Calculus','Analog Electronics','Signals & Systems',
    'Data Structures Lab','Java Programming Lab'
  ],
  '4th': [
    'Analysis & Design of Algorithms','Database Management System','Microcontrollers & Embedded Systems',
    'Operating Systems','Complex Analysis & Probability','DBMS Lab','OS Lab'
  ],
  '5th': [
    'Software Engineering','Computer Networks','Theory of Computation','Unix System Programming',
    'Management & Entrepreneurship','Digital Signal Processing','VLSI Design',
    'Networks Lab','Unix Programming Lab'
  ],
  '6th': [
    'Computer Graphics & Visualization','System Software & Compiler Design',
    'Cryptography & Network Security','Data Warehousing & Mining','OOAD & UML',
    'Wireless Communication','Computer Graphics Lab','Compiler Design Lab'
  ],
  '7th': [
    'Artificial Intelligence','Resource Management Techniques','Web Technology',
    'Machine Learning','Deep Learning','Cloud Computing','AI Lab','Web Technology Lab'
  ],
  '8th': [
    'Project Work','Seminar','Deep Learning','Cloud Computing','IoT & Embedded AI',
    'Big Data Analytics','Cyber Security'
  ]
};

window.updateAdminSubjects = function() {
  const sem = document.getElementById('doc-sem')?.value;
  const branch = (S.user && S.user.branch) ? S.user.branch : 'CSE';
  const subjSelect = document.getElementById('doc-subject');
  if (!subjSelect) return;
  subjSelect.innerHTML = '<option value="">Select Subject</option>';

  let subjects = [];

  // Try from DATA first
  if (sem && DATA.subjects[branch] && DATA.subjects[branch][sem]) {
    subjects = DATA.subjects[branch][sem].map(s => s.name);
  } else if (sem && VTU_SUBJECTS[sem]) {
    // Fallback to VTU subject list
    subjects = VTU_SUBJECTS[sem];
  }

  subjects.forEach(name => {
    const opt = document.createElement('option');
    opt.value = name;
    opt.textContent = name;
    subjSelect.appendChild(opt);
  });
};

window.handlePushDocument = async function() {
  const fileInput = document.getElementById('doc-file');
  const formData = new FormData();
  formData.append('title', document.getElementById('doc-title').value.trim());
  formData.append('branch', S.user.branch || 'CSE');
  formData.append('sem', document.getElementById('doc-sem').value);
  formData.append('subject', document.getElementById('doc-subject').value);
  formData.append('desc', document.getElementById('doc-desc').value.trim());
  formData.append('date', new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short'}));
  
  if (fileInput.files.length > 0) {
    formData.append('file', fileInput.files[0]);
  }

  await saveDoc(formData);
  nav('dashboard');
};

window.handlePushNotification = async function() {
  await saveNotif({
    title: document.getElementById('notif-title').value.trim(),
    desc: document.getElementById('notif-desc').value.trim(),
    branch: S.user.branch || 'All',
    date: new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short'})
  });
  nav('dashboard');
};

window.handlePushLink = async function() {
  await saveLink({
    title: document.getElementById('link-title').value.trim(),
    url: document.getElementById('link-url').value.trim(),
    branch: S.user.branch || 'All',
    date: new Date().toLocaleDateString('en-IN', {day:'numeric', month:'short'})
  });
  nav('dashboard');
};

// ── Init ──
document.addEventListener('DOMContentLoaded', () => nav(S.user ? 'dashboard' : 'login'));
