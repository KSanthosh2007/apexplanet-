/* CAMPUSLY - LEO College event platform (frontend prototype)
   NOTE: permissions here are enforced in the browser only. See README notes in the chat:
   real deployments need backend authentication and server-side authorization. */

const STORAGE_KEY = 'campusly_v2';
const SESSION_KEY = 'campusly_user';
const CATEGORIES = ['Technical', 'Cultural', 'Sports', 'Academic', 'Workshop'];

// Demo accounts (plain-text passwords are for the prototype only)
const USERS = {
  student:   { name: 'Aarav Menon',     email: 'student@leo.edu',   password: 'student123',   role: 'student' },
  teacher:   { name: 'Dr. Meera Iyer',  email: 'teacher@leo.edu',   password: 'teacher123',   role: 'teacher' },
  principal: { name: 'Dr. R. Sundaram', email: 'principal@leo.edu', password: 'principal123', role: 'principal' }
};
// More student accounts (all use the password below, for demo only)
const EXTRA_STUDENTS = [
  { name: 'Priya Nair',   email: 'priya@leo.edu',   department: 'CSE' },
  { name: 'Rohan Das',    email: 'rohan@leo.edu',   department: 'ECE' },
  { name: 'Fatima Khan',  email: 'fatima@leo.edu',  department: 'Mechanical' },
  { name: 'Karthik Raj',  email: 'karthik@leo.edu', department: 'IT' },
  { name: 'Sneha Patel',  email: 'sneha@leo.edu',   department: 'Civil' }
].map(s => ({ ...s, password: 'student123', role: 'student' }));
const ALL_ACCOUNTS = [...Object.values(USERS), ...EXTRA_STUDENTS];

const NAV = [
  { id: 'dashboard',     label: 'Dashboard',        icon: '\u{1F3E0}', roles: ['student', 'teacher', 'principal'] },
  { id: 'events',        label: 'Events',           icon: '\u{1F4C5}', roles: ['student', 'teacher', 'principal'] },
  { id: 'proposals',     label: 'Proposals',        icon: '\u{1F4DD}', roles: ['student', 'teacher', 'principal'] },
  { id: 'clubs',         label: 'Clubs',            icon: '\u{1F465}', roles: ['student', 'teacher', 'principal'] },
  { id: 'announcements', label: 'Announcements',    icon: '\u{1F4E2}', roles: ['student', 'teacher', 'principal'] },
  { id: 'registrations', label: 'My Registrations', icon: '\u{1F3AB}', roles: ['student'] },
  { id: 'students',      label: 'Students',         icon: '\u{1F393}', roles: ['teacher', 'principal'] },
  { id: 'manage',        label: 'Management',       icon: '\u{1F4CA}', roles: ['teacher', 'principal'] }
];

/* ---------- Sample data ---------- */
function seedData() {
  return {
    events: [
      { id: 1, title: 'Innovate 2027 Hackathon', description: '24-hour hackathon building tools for campus life.', date: '2027-01-22', time: '09:00', venue: 'Main Auditorium', category: 'Technical', organizer: 'Coding Club', createdBy: 'teacher@leo.edu', official: false },
      { id: 2, title: 'Annual Day Celebration', description: 'LEO College annual day with performances and awards.', date: '2027-02-05', time: '17:00', venue: 'Open Air Theatre', category: 'Cultural', organizer: 'Principal Office', createdBy: 'principal@leo.edu', official: true },
      { id: 3, title: 'Inter-Department Cricket Cup', description: 'Knockout cricket tournament between all departments.', date: '2027-01-10', time: '08:00', venue: 'College Ground', category: 'Sports', organizer: 'Sports Club', createdBy: 'teacher@leo.edu', official: false },
      { id: 4, title: 'AI Workshop Series', description: 'Hands-on introduction to machine learning with Python.', date: '2026-12-20', time: '10:00', venue: 'Seminar Hall B', category: 'Workshop', organizer: 'Dr. Meera Iyer', createdBy: 'teacher@leo.edu', official: false },
      { id: 5, title: 'Freshers Welcome 2026', description: 'Welcome party for the new first-year batch.', date: '2026-11-08', time: '16:00', venue: 'Main Auditorium', category: 'Cultural', organizer: 'Principal Office', createdBy: 'principal@leo.edu', official: true },
      { id: 6, title: 'Research Paper Symposium', description: 'Final-year students present their research papers.', date: '2026-11-25', time: '10:00', venue: 'Conference Room', category: 'Academic', organizer: 'Dr. Meera Iyer', createdBy: 'teacher@leo.edu', official: false }
    ],
    proposals: [
      { id: 1, title: 'Campus Photography Walk', description: 'Morning photo walk around the campus.', date: '2027-01-30', venue: 'Campus Gardens', category: 'Cultural', reason: 'Gives photography enthusiasts a shared outing.', status: 'pending', feedback: '', by: 'student@leo.edu', byName: 'Aarav Menon' },
      { id: 2, title: 'Open Mic Night', description: 'Evening of music, poetry and stand-up.', date: '2027-02-12', venue: 'Cafeteria Lawn', category: 'Cultural', reason: 'Students want a relaxed stage for new talent.', status: 'approved', feedback: '', by: 'student@leo.edu', byName: 'Aarav Menon' },
      { id: 3, title: 'Midnight Gaming Tournament', description: 'Overnight esports tournament.', date: '2027-01-18', venue: 'Computer Lab', category: 'Technical', reason: 'Popular request from the gaming community.', status: 'rejected', feedback: 'Overnight events are not allowed on campus. Please propose an evening slot.', by: 'student@leo.edu', byName: 'Aarav Menon' },
      { id: 4, title: 'Women in Tech Panel', description: 'Industry speakers share career journeys in technology.', date: '2027-02-20', venue: 'Seminar Hall A', category: 'Academic', reason: 'Inspires students and builds industry connections.', status: 'pending', feedback: '', by: 'priya@leo.edu', byName: 'Priya Nair' },
      { id: 5, title: 'Robotics Showcase', description: 'Live demos of student-built robots.', date: '2027-02-27', venue: 'Main Auditorium', category: 'Technical', reason: 'Lets the robotics club present a semester of work.', status: 'pending', feedback: '', by: 'rohan@leo.edu', byName: 'Rohan Das' },
      { id: 6, title: 'Charity Book Drive', description: 'Collect and donate books to local schools.', date: '2027-01-25', venue: 'Library Foyer', category: 'Cultural', reason: 'Community service for the whole campus.', status: 'approved', feedback: '', by: 'fatima@leo.edu', byName: 'Fatima Khan' },
      { id: 7, title: 'Sunrise Marathon', description: '5 km fun run around the campus.', date: '2027-02-08', venue: 'College Ground', category: 'Sports', reason: 'Promotes fitness and school spirit.', status: 'pending', feedback: '', by: 'karthik@leo.edu', byName: 'Karthik Raj' },
      { id: 8, title: 'Short Film Screening', description: 'Screening of student-made short films.', date: '2027-02-15', venue: 'Seminar Hall B', category: 'Cultural', reason: 'Showcases creative work from students.', status: 'rejected', feedback: 'Please share the film list and copyright permissions, then resubmit.', by: 'sneha@leo.edu', byName: 'Sneha Patel' }
    ],
    announcements: [
      { id: 1, title: 'Winter exams timetable released', body: 'The winter exam timetable is available at the examination cell notice board.', date: '2026-12-10', author: 'Dr. R. Sundaram', role: 'principal', official: true },
      { id: 2, title: 'AI Workshop registrations open', body: 'Register for the AI Workshop Series from the Events page. Seats are limited.', date: '2026-12-08', author: 'Dr. Meera Iyer', role: 'teacher', official: false }
    ],
    registrations: [
      [1, 'student'], [1, 'priya'], [1, 'rohan'], [1, 'karthik'], [2, 'priya'], [2, 'fatima'], [2, 'sneha'], [2, 'student'],
      [3, 'rohan'], [3, 'karthik'], [3, 'sneha'], [4, 'student'], [4, 'fatima'], [4, 'priya'],
      [5, 'priya'], [5, 'rohan'], [5, 'fatima'], [6, 'sneha'], [6, 'karthik']
    ].map(([eventId, name]) => ({ eventId, user: name + '@leo.edu' })),
    clubs: [
      { name: 'Coding Club', description: 'Peer learning, hackathons and open-source sessions.', activities: 'Weekly code jams, hackathons, mentoring' },
      { name: 'Sports Club', description: 'Teams and tournaments across cricket, football and athletics.', activities: 'Inter-department tournaments, fitness camps' },
      { name: 'Cultural Club', description: 'Music, dance, drama and fine arts.', activities: 'Annual day, open mics, theatre' },
      { name: 'Robotics Club', description: 'Build robots and compete in national contests.', activities: 'Build nights, workshops, contests' }
    ],
    profiles: {}
  };
}

/* ---------- State and helpers ---------- */
let db = loadData();
let user = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
let view = 'dashboard';
let filters = { q: '', cat: '' };

const $ = sel => document.querySelector(sel);

function loadData() {
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); if (saved) return saved; } catch (e) { /* fall through */ }
  const fresh = seedData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}
function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); }
function esc(text) { return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function nextId(list) { return list.reduce((max, item) => Math.max(max, item.id), 0) + 1; }
function todayStr() { return new Date().toISOString().slice(0, 10); }
function isCompleted(event) { return event.date < todayStr(); }
function formatDate(d) { return new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
function displayName() { return (db.profiles[user.email] && db.profiles[user.email].name) || user.name; }
function regCount(eventId) { return db.registrations.filter(r => r.eventId === eventId).length; }
function isRegistered(eventId) { return db.registrations.some(r => r.eventId === eventId && r.user === user.email); }
function badge(status) { return `<span class="badge ${status}">${status}</span>`; }

/* ---------- Permissions (client-side only) ---------- */
const isStaff = () => user && (user.role === 'teacher' || user.role === 'principal');
function canEditEvent(ev) { return user.role === 'principal' || (user.role === 'teacher' && ev.createdBy === user.email); }
function canReview() { return user.role === 'teacher'; }
function deny() { toast('You do not have permission to do that.', true); return false; }

/* ---------- Toasts and modals ---------- */
function toast(message, isError) {
  const el = document.createElement('div');
  el.className = 'toast' + (isError ? ' error' : '');
  el.textContent = message;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
function closeModal() { $('#modal-root').innerHTML = ''; }

/* Opens a form modal. fields: [{n, l, t, v, o}] (name, label, type, value, options). onSave(data) returns an error string or null. */
function openForm(title, fields, submitLabel, onSave) {
  const inputs = fields.map(f => {
    const val = esc(f.v || '');
    let control = `<input name="${f.n}" type="${f.t || 'text'}" value="${val}">`;
    if (f.t === 'textarea') control = `<textarea name="${f.n}" rows="3">${val}</textarea>`;
    if (f.t === 'select') control = `<select name="${f.n}">${f.o.map(o => `<option ${o === f.v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    return `<label>${f.l}${control}</label>`;
  }).join('');
  $('#modal-root').innerHTML = `<div class="modal-bg"><form class="modal" novalidate><h3>${title}</h3>${inputs}
    <p class="error" id="form-error"></p>
    <div class="actions"><button type="button" class="btn ghost" data-act="close">Cancel</button><button class="btn primary">${submitLabel}</button></div></form></div>`;
  $('#modal-root form').addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    Object.keys(data).forEach(k => data[k] = data[k].trim());
    const empty = fields.find(f => !f.optional && !data[f.n]);
    const error = empty ? `${empty.l} is required.` : onSave(data);
    if (error) { $('#form-error').textContent = error; return; }
    closeModal();
  });
}
function confirmBox(message, onYes) {
  $('#modal-root').innerHTML = `<div class="modal-bg"><div class="modal"><h3>Please confirm</h3><p>${esc(message)}</p><br>
    <div class="actions"><button class="btn ghost" data-act="close">Cancel</button><button class="btn danger" id="confirm-yes">Yes, continue</button></div></div></div>`;
  $('#confirm-yes').onclick = () => { closeModal(); onYes(); };
}

/* ---------- Login / logout ---------- */
function login(email, password) {
  const account = ALL_ACCOUNTS.find(u => u.email === email.toLowerCase() && u.password === password);
  if (!account) return false;
  user = { name: account.name, email: account.email, role: account.role };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  view = 'dashboard';
  startApp();
  return true;
}
function logout() { sessionStorage.removeItem(SESSION_KEY); user = null; startApp(); toast('You have been signed out.'); }

/* ---------- App shell ---------- */
function startApp() {
  $('#login-screen').classList.toggle('hidden', !!user);
  $('#app').classList.toggle('hidden', !user);
  if (user) renderApp();
}
function renderApp() {
  const items = NAV.filter(n => n.roles.includes(user.role));
  $('#sidebar').innerHTML = `
    <div class="brand"><div class="logo">C</div>CAMPUSLY</div><div class="college">LEO College</div>
    ${items.map(n => `<button class="nav-item ${n.id === view ? 'active' : ''}" data-act="nav" data-id="${n.id}"><span>${n.icon}</span>${n.label}</button>`).join('')}
    <div class="side-foot">
      <button class="user-chip" data-act="profile" title="Edit profile"><div class="avatar">${esc(displayName()[0])}</div><div>${esc(displayName())}<small>${user.role}</small></div></button>
      <button class="btn ghost block logout" data-act="logout">Log out</button>
    </div>`;
  $('#page-title').textContent = items.find(n => n.id === view).label;
  $('#content').innerHTML = VIEWS[view]();
  $('#sidebar').classList.remove('open');
}

/* ---------- Event images ---------- */
// Images are generated as tiny inline SVGs per category, so no image files or internet are needed.
const CATEGORY_ART = {
  Technical: ['#5b5bd6', '#0f1b3d', '&lt;/&gt;'], Cultural: ['#b04fd0', '#3b1a6b', '\u266A'],
  Sports: ['#1f9d6b', '#0f3d2e', '\u26BD'], Academic: ['#2f7fd6', '#0f2a5c', '\u{1F393}'], Workshop: ['#d68a2f', '#5c3a0f', '\u{1F6E0}']
};
function eventImage(category) {
  const [from, to, symbol] = CATEGORY_ART[category] || CATEGORY_ART.Technical;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="140"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="400" height="140" fill="url(#g)"/><text x="200" y="92" font-size="60" text-anchor="middle" fill="#fff" fill-opacity=".9" font-family="sans-serif">${symbol}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* ---------- Views ---------- */
function eventCard(ev) {
  const done = isCompleted(ev);
  let buttons = '';
  if (user.role === 'student' && !done) {
    buttons = isRegistered(ev.id)
      ? `<button class="btn ghost small" data-act="unregister" data-id="${ev.id}">Cancel registration</button>`
      : `<button class="btn primary small" data-act="register" data-id="${ev.id}">Register</button>`;
  }
  if (canEditEvent(ev)) {
    buttons += `<button class="btn ghost small" data-act="editEvent" data-id="${ev.id}">Edit</button><button class="btn danger small" data-act="deleteEvent" data-id="${ev.id}">Delete</button>`;
  }
  return `<article class="card event-card">
    <img class="event-img" src="${eventImage(ev.category)}" alt="${esc(ev.category)} event" width="400" height="140" loading="lazy" decoding="async">
    <span class="date-chip">${formatDate(ev.date)} &middot; ${esc(ev.time)}</span>
    <h3>${esc(ev.title)}</h3><p class="meta">${esc(ev.description)}</p>
    <p class="meta">${esc(ev.venue)} &middot; ${esc(ev.category)} &middot; by ${esc(ev.organizer)}</p>
    <div>${badge(done ? 'completed' : 'upcoming')} ${ev.official ? '<span class="badge official">Official</span>' : ''}
      ${isStaff() ? `<span class="meta"> ${regCount(ev.id)} registered</span>` : ''}</div>
    <div class="actions">${buttons}</div></article>`;
}
function filteredEvents() {
  const q = filters.q.toLowerCase();
  return db.events.filter(e => (!filters.cat || e.category === filters.cat) && (e.title + e.description + e.venue).toLowerCase().includes(q))
    .sort((a, b) => a.date.localeCompare(b.date));
}
function eventsGrid() {
  const list = filteredEvents();
  return list.length ? list.map(eventCard).join('') : '<div class="empty">No events match your search. Try another keyword or category.</div>';
}
function announcementItem(a) {
  const del = (isStaff() && (user.role === 'principal' || a.role === 'teacher' && a.author === displayName()))
    ? `<button class="btn danger small" data-act="deleteAnnouncement" data-id="${a.id}">Delete</button>` : '';
  return `<div class="list-item"><strong>${esc(a.title)}</strong> ${a.official ? '<span class="badge official">Official</span>' : ''}
    <p class="meta">${esc(a.body)}</p><p class="meta">${formatDate(a.date)} &middot; ${esc(a.author)} ${del}</p></div>`;
}
function statsBlock(items) {
  const icons = ['\u{1F4C5}', '\u{1F4DD}', '\u{1F3AB}', '\u2705', '\u{1F3C1}'];
  return `<div class="stats">${items.map(([n, l], i) => `<div class="card stat"><div class="stat-icon">${icons[i % icons.length]}</div><div><b>${n}</b><span>${l}</span></div></div>`).join('')}</div>`;
}
function proposalStats() {
  const count = s => db.proposals.filter(p => p.status === s).length;
  return { pending: count('pending'), approved: count('approved'), rejected: count('rejected') };
}

const VIEWS = {
  dashboard() {
    const upcoming = db.events.filter(e => !isCompleted(e)).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
    const mine = db.proposals.filter(p => p.by === user.email);
    const ps = proposalStats();
    const stats = user.role === 'student'
      ? statsBlock([[upcoming.length, 'Upcoming events'], [db.registrations.filter(r => r.user === user.email).length, 'My registrations'], [mine.filter(p => p.status === 'pending').length, 'Pending proposals']])
      : statsBlock([[db.events.length, 'Total events'], [ps.pending, 'Pending proposals'], [db.registrations.length, 'Registrations']]);
    const quick = {
      student:   '<button class="btn primary" data-act="newProposal">Propose an event</button><button class="btn ghost" data-act="nav" data-id="events">Browse events</button>',
      teacher:   '<button class="btn primary" data-act="addEvent">Create event</button><button class="btn ghost" data-act="nav" data-id="proposals">Review proposals</button><button class="btn ghost" data-act="newAnnouncement">Post announcement</button>',
      principal: '<button class="btn primary" data-act="addEvent">Publish official event</button><button class="btn ghost" data-act="newAnnouncement">Post announcement</button><button class="btn ghost" data-act="nav" data-id="manage">Open management</button>'
    }[user.role];
    const dateText = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    return `<section class="hero"><div><p class="hero-date">${dateText}</p><h2>Welcome back, ${esc(displayName().split(' ')[0])}</h2><p>Here is what is happening at LEO College.</p></div><div class="actions">${quick}</div></section>
      ${stats}
      <div class="two-col"><div><div class="section-head"><h3>Upcoming events</h3></div><div class="grid">${upcoming.length ? upcoming.map(eventCard).join('') : '<div class="empty">No upcoming events yet.</div>'}</div></div>
      <div><div class="section-head"><h3>Recent announcements</h3></div><div class="card">${[...db.announcements].reverse().slice(0, 3).map(announcementItem).join('') || '<div class="empty">No announcements.</div>'}</div></div></div>`;
  },

  events() {
    const add = isStaff() ? `<button class="btn primary" data-act="addEvent">${user.role === 'principal' ? 'Publish official event' : 'Create event'}</button>` : '';
    return `<div class="toolbar"><input id="search" placeholder="Search events" value="${esc(filters.q)}">
      <select id="category"><option value="">All categories</option>${CATEGORIES.map(c => `<option ${c === filters.cat ? 'selected' : ''}>${c}</option>`).join('')}</select>${add}</div>
      <div class="grid" id="events-grid">${eventsGrid()}</div>`;
  },

  proposals() {
    const list = user.role === 'student' ? db.proposals.filter(p => p.by === user.email) : db.proposals;
    const add = user.role === 'student' ? '<button class="btn primary" data-act="newProposal">New proposal</button>' : '';
    const rows = list.map(p => `<tr><td><strong>${esc(p.title)}</strong><p class="meta">${esc(p.description)}</p><p class="meta">Reason: ${esc(p.reason)}</p>
      ${p.feedback ? `<p class="feedback">Feedback: ${esc(p.feedback)}</p>` : ''}</td>
      <td>${esc(p.byName)}</td><td>${formatDate(p.date)}<br><span class="meta">${esc(p.venue)} &middot; ${esc(p.category)}</span></td><td>${badge(p.status)}</td>
      <td>${canReview() && p.status === 'pending' ? `<div class="actions"><button class="btn success small" data-act="approve" data-id="${p.id}">Approve</button><button class="btn danger small" data-act="reject" data-id="${p.id}">Reject</button></div>` : ''}</td></tr>`).join('');
    return `<div class="toolbar">${add}</div>` + (list.length
      ? `<div class="card table-wrap"><table><tr><th>Proposal</th><th>Submitted by</th><th>Date and venue</th><th>Status</th><th></th></tr>${rows}</table></div>`
      : '<div class="card empty">No proposals yet. Students can submit one with "New proposal".</div>');
  },

  clubs() {
    return `<div class="grid">${db.clubs.map(c => {
      const related = db.events.filter(e => e.organizer === c.name);
      return `<div class="card"><h3>${esc(c.name)}</h3><p class="meta">${esc(c.description)}</p><br><p class="meta"><strong>Activities:</strong> ${esc(c.activities)}</p><br>
        <strong class="meta">Club events</strong>${related.length ? related.map(e => `<p class="meta">${esc(e.title)} (${formatDate(e.date)})</p>`).join('') : '<p class="meta">No events scheduled.</p>'}</div>`;
    }).join('')}</div>`;
  },

  announcements() {
    const add = isStaff() ? '<div class="toolbar"><button class="btn primary" data-act="newAnnouncement">New announcement</button></div>' : '';
    const list = [...db.announcements].reverse();
    return add + `<div class="card">${list.length ? list.map(announcementItem).join('') : '<div class="empty">No announcements yet.</div>'}</div>`;
  },

  registrations() {
    const mine = db.registrations.filter(r => r.user === user.email).map(r => db.events.find(e => e.id === r.eventId)).filter(Boolean);
    return mine.length ? `<div class="card table-wrap"><table><tr><th>Event</th><th>Date</th><th>Venue</th><th>Status</th></tr>
      ${mine.map(e => `<tr><td><strong>${esc(e.title)}</strong></td><td>${formatDate(e.date)} ${esc(e.time)}</td><td>${esc(e.venue)}</td><td>${badge(isCompleted(e) ? 'completed' : 'registered')}</td></tr>`).join('')}</table></div>`
      : '<div class="card empty">You have not registered for any events. Open Events to find one.</div>';
  },

  students() {
    const students = ALL_ACCOUNTS.filter(a => a.role === 'student');
    const rows = students.map(st => {
      const dept = (db.profiles[st.email] && db.profiles[st.email].department) || st.department || 'CSE';
      const regs = db.registrations.filter(r => r.user === st.email).length;
      const props = db.proposals.filter(p => p.by === st.email).length;
      return `<tr><td><div class="person"><div class="avatar sm">${esc(st.name[0])}</div><div><strong>${esc(st.name)}</strong><p class="meta">${esc(st.email)}</p></div></div></td><td>${esc(dept)}</td><td>${regs}</td><td>${props}</td></tr>`;
    }).join('');
    return statsBlock([[students.length, 'Students'], [db.registrations.length, 'Registrations'], [db.proposals.length, 'Proposals']]) +
      `<div class="card table-wrap"><table><tr><th>Student</th><th>Department</th><th>Events registered</th><th>Proposals</th></tr>${rows}</table></div>`;
  },

  manage() {
    const ps = proposalStats();
    const done = db.events.filter(isCompleted).length;
    const supervisors = {};
    db.events.forEach(e => { supervisors[e.organizer] = (supervisors[e.organizer] || 0) + 1; });
    return statsBlock([[db.events.length, 'Total events'], [ps.pending, 'Pending proposals'], [ps.approved, 'Approved proposals'], [db.registrations.length, 'Registrations'], [done, 'Completed events']]) +
      `<div class="section-head"><h3>All events</h3></div><div class="card table-wrap"><table><tr><th>Event</th><th>Organizer</th><th>Date</th><th>Registrations</th><th>Status</th></tr>
      ${db.events.map(e => `<tr><td>${esc(e.title)}</td><td>${esc(e.organizer)}</td><td>${formatDate(e.date)}</td><td>${regCount(e.id)}</td><td>${badge(isCompleted(e) ? 'completed' : 'upcoming')}</td></tr>`).join('')}</table></div>
      <div class="section-head"><h3>Proposals overview</h3></div><div class="card table-wrap"><table><tr><th>Title</th><th>Student</th><th>Status</th></tr>
      ${db.proposals.map(p => `<tr><td>${esc(p.title)}</td><td>${esc(p.byName)}</td><td>${badge(p.status)}</td></tr>`).join('')}</table></div>` +
      (user.role === 'principal' ? `<div class="section-head"><h3>Event supervision</h3></div><div class="card table-wrap"><table><tr><th>Organizer / supervisor</th><th>Events</th></tr>
      ${Object.entries(supervisors).map(([n, c]) => `<tr><td>${esc(n)}</td><td>${c}</td></tr>`).join('')}</table></div>` : '');
  }
};

/* ---------- Actions ---------- */
function eventForm(id) {
  if (!isStaff()) return deny();
  const ev = id ? db.events.find(e => e.id === id) : null;
  if (ev && !canEditEvent(ev)) return deny();
  openForm(ev ? 'Edit event' : (user.role === 'principal' ? 'Publish official event' : 'Create event'), [
    { n: 'title', l: 'Title', v: ev && ev.title }, { n: 'description', l: 'Description', t: 'textarea', v: ev && ev.description },
    { n: 'date', l: 'Date', t: 'date', v: ev && ev.date }, { n: 'time', l: 'Time', t: 'time', v: ev ? ev.time : '10:00' },
    { n: 'venue', l: 'Venue', v: ev && ev.venue }, { n: 'category', l: 'Category', t: 'select', o: CATEGORIES, v: ev && ev.category }
  ], ev ? 'Save changes' : 'Publish', data => {
    if (data.title.length < 3) return 'Title must be at least 3 characters.';
    if (data.description.length < 10) return 'Description must be at least 10 characters.';
    if (ev) Object.assign(ev, data);
    else db.events.push({ id: nextId(db.events), ...data, organizer: displayName(), createdBy: user.email, official: user.role === 'principal' });
    saveData(); renderApp(); toast(ev ? 'Event updated.' : 'Event published.');
    return null;
  });
}
function proposalForm() {
  if (user.role !== 'student') return deny();
  openForm('Propose an event', [
    { n: 'title', l: 'Event name' }, { n: 'description', l: 'Description', t: 'textarea' }, { n: 'date', l: 'Proposed date', t: 'date' },
    { n: 'venue', l: 'Venue' }, { n: 'category', l: 'Category', t: 'select', o: CATEGORIES }, { n: 'reason', l: 'Why should we host it?', t: 'textarea' }
  ], 'Submit proposal', data => {
    if (data.title.length < 3) return 'Event name must be at least 3 characters.';
    if (data.date < todayStr()) return 'Proposed date must be today or later.';
    db.proposals.push({ id: nextId(db.proposals), ...data, status: 'pending', feedback: '', by: user.email, byName: displayName() });
    saveData(); renderApp(); toast('Proposal submitted for review.');
    return null;
  });
}
function reviewProposal(id, approve) {
  if (!canReview()) return deny();
  const p = db.proposals.find(x => x.id === id);
  if (approve) {
    p.status = 'approved'; p.feedback = '';
    db.events.push({ id: nextId(db.events), title: p.title, description: p.description, date: p.date, time: '10:00', venue: p.venue, category: p.category, organizer: p.byName, createdBy: user.email, official: false });
    saveData(); renderApp(); toast('Proposal approved and added to Events.');
  } else {
    openForm('Reject proposal', [{ n: 'feedback', l: 'Feedback for the student', t: 'textarea' }], 'Reject proposal', data => {
      p.status = 'rejected'; p.feedback = data.feedback;
      saveData(); renderApp(); toast('Proposal rejected with feedback.');
      return null;
    });
  }
}
function announcementForm() {
  if (!isStaff()) return deny();
  openForm('New announcement', [{ n: 'title', l: 'Title' }, { n: 'body', l: 'Message', t: 'textarea' }], 'Publish', data => {
    db.announcements.push({ id: nextId(db.announcements), ...data, date: todayStr(), author: displayName(), role: user.role, official: user.role === 'principal' });
    saveData(); renderApp(); toast('Announcement published.');
    return null;
  });
}
function profileForm() {
  const p = db.profiles[user.email] || {};
  openForm('Your profile', [{ n: 'name', l: 'Full name', v: displayName() }, { n: 'department', l: 'Department', v: p.department, optional: true }], 'Save profile', data => {
    db.profiles[user.email] = data; saveData(); renderApp(); toast('Profile updated.');
    return null;
  });
}

const ACTIONS = {
  nav: b => { view = b.dataset.id; renderApp(); },
  menu: () => $('#sidebar').classList.toggle('open'),
  close: closeModal,
  logout,
  profile: profileForm,
  addEvent: () => eventForm(),
  editEvent: b => eventForm(+b.dataset.id),
  deleteEvent: b => {
    const ev = db.events.find(e => e.id === +b.dataset.id);
    if (!canEditEvent(ev)) return deny();
    confirmBox(`Delete "${ev.title}"? Its registrations will be removed.`, () => {
      db.events = db.events.filter(e => e.id !== ev.id); db.registrations = db.registrations.filter(r => r.eventId !== ev.id);
      saveData(); renderApp(); toast('Event deleted.');
    });
  },
  register: b => {
    if (user.role !== 'student') return deny();
    db.registrations.push({ eventId: +b.dataset.id, user: user.email }); saveData(); renderApp(); toast('You are registered.');
  },
  unregister: b => {
    db.registrations = db.registrations.filter(r => !(r.eventId === +b.dataset.id && r.user === user.email)); saveData(); renderApp(); toast('Registration cancelled.');
  },
  newProposal: proposalForm,
  approve: b => reviewProposal(+b.dataset.id, true),
  reject: b => reviewProposal(+b.dataset.id, false),
  newAnnouncement: announcementForm,
  deleteAnnouncement: b => {
    if (!isStaff()) return deny();
    confirmBox('Delete this announcement?', () => { db.announcements = db.announcements.filter(a => a.id !== +b.dataset.id); saveData(); renderApp(); toast('Announcement deleted.'); });
  }
};

/* ---------- Event wiring ---------- */
document.addEventListener('click', e => {
  const demo = e.target.closest('[data-demo]');
  if (demo) { const u = USERS[demo.dataset.demo]; login(u.email, u.password); return; }
  const btn = e.target.closest('[data-act]');
  if (btn && ACTIONS[btn.dataset.act]) ACTIONS[btn.dataset.act](btn);
});
document.addEventListener('input', e => {
  if (e.target.id === 'search') { filters.q = e.target.value; $('#events-grid').innerHTML = eventsGrid(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'category') { filters.cat = e.target.value; $('#events-grid').innerHTML = eventsGrid(); }
});
$('#login-form').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('#login-email').value.trim(), password = $('#login-password').value;
  if (!email || !password) { $('#login-error').textContent = 'Enter your email and password.'; return; }
  $('#login-error').textContent = login(email, password) ? '' : 'Email or password is incorrect.';
});

startApp();