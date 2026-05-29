const app = document.getElementById("app");
const toast = document.getElementById("toast");
const modalRoot = document.getElementById("modal-root");

const icons = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
  notice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h6"/></svg>',
  complaint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>',
  poll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V5"/><path d="M8 17V9"/><path d="M12 19V7"/><path d="M16 17v-5"/><path d="M20 19V4"/></svg>',
  rule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.5 1.7L7.7 9.5a16 16 0 0 0 6.8 6.8l1.3-1.3a2 2 0 0 1 1.7-.5l2.8.4a2 2 0 0 1 1.7 2z"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>',
  admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3 4 7v6c0 5 3.4 7.5 8 9 4.6-1.5 8-4 8-9V7z"/><path d="m9 12 2 2 4-5"/></svg>',
  analytics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19h16"/><path d="M7 16V8M12 16V5M17 16v-6"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>'
};

const data = {
  notices: [
    { title: "Water Supply Maintenance", date: "29 May 2026", text: "Water supply will be unavailable on Saturday from 10 AM to 4 PM for tank cleaning.", priority: "Urgent" },
    { title: "Lift Servicing Schedule", date: "30 May 2026", text: "Tower B lift servicing will run from 2 PM to 5 PM. Please use the service lift.", priority: "Important" },
    { title: "Community Meeting", date: "2 June 2026", text: "Monthly committee meeting at the clubhouse to discuss parking and security updates.", priority: "Normal" },
    { title: "Independence Day Celebration", date: "15 August 2026", text: "Residents are invited for flag hoisting, breakfast, and cultural activities.", priority: "Normal" }
  ],
  rules: [
    { title: "Visitor Parking Limit", category: "Parking", text: "Visitor vehicles can be parked for up to 6 hours after security entry.", penalty: "Rs. 500", updated: "12 May 2026" },
    { title: "Pet Leash Requirement", category: "Pets", text: "Pets must be on leash in all common areas and elevators.", penalty: "Rs. 1,000", updated: "8 May 2026" },
    { title: "Night Entry Verification", category: "Security", text: "All guests entering after 10 PM require resident confirmation.", penalty: "None", updated: "1 April 2026" },
    { title: "Balcony Cleaning", category: "Maintenance", text: "Balcony washing is allowed only before 9 AM to avoid water dripping issues.", penalty: "Rs. 300", updated: "18 March 2026" },
    { title: "Clubhouse Booking", category: "Common Areas", text: "Clubhouse events must be booked at least 48 hours in advance.", penalty: "None", updated: "7 February 2026" }
  ],
  complaints: [
    { issue: "Water Leakage", date: "28 May 2026", status: "In Progress", team: "Maintenance Team", note: "Plumber scheduled for tomorrow." },
    { issue: "Basement Light Not Working", date: "26 May 2026", status: "Pending", team: "Electrical Team", note: "Team assigned, inspection pending." },
    { issue: "Parking Slot Blocked", date: "19 May 2026", status: "Resolved", team: "Security Desk", note: "Vehicle owner warned and slot cleared." }
  ],
  contacts: [
    ["Police", "100"], ["Ambulance", "108"], ["Fire", "101"], ["Security", "+91 98765 10000"],
    ["Secretary", "+91 98765 20000"], ["Electrician", "+91 98765 30000"], ["Plumber", "+91 98765 40000"], ["Lift Service", "+91 98765 50000"]
  ],
  adminComplaints: [
    { id: "CMP-1042", name: "Rahul Sharma", flat: "B-402", category: "Water", date: "28 May", status: "In Progress", priority: "High", note: "Leak detected near kitchen sink." },
    { id: "CMP-1038", name: "Anita Rao", flat: "A-1102", category: "Parking", date: "27 May", status: "Pending", priority: "Medium", note: "Visitor car blocking marked slot." },
    { id: "CMP-1029", name: "Meera Nair", flat: "C-803", category: "Cleaning", date: "24 May", status: "Resolved", priority: "Low", note: "Corridor cleaned and verified." }
  ],
  residents: [
    ["Rahul Sharma", "B-402", "+91 98765 12340", "B", "Owner", "Registered"],
    ["Anita Rao", "A-1102", "+91 98765 12341", "A", "Tenant", "Registered"],
    ["Karan Mehta", "C-706", "+91 98765 12342", "C", "Owner", "Pending"],
    ["Meera Nair", "C-803", "+91 98765 12343", "C", "Tenant", "Registered"]
  ]
};

const state = {
  roleChoice: "resident",
  role: null,
  residentRoute: "home",
  adminRoute: "dashboard",
  ruleFilter: "All",
  pollView: "Active"
};

function render() {
  if (!state.role) {
    renderLogin();
    return;
  }
  if (state.role === "resident") {
    renderResidentShell();
    return;
  }
  renderAdminShell();
}

function renderLogin() {
  app.innerHTML = `
    <section class="login-screen">
      <div class="brand-mark">${icons.admin}</div>
      <h1 class="login-title">Society management made clear.</h1>
      <div class="role-switch" aria-label="Choose login type">
        <button class="${state.roleChoice === "resident" ? "active" : ""}" onclick="chooseRole('resident')">Resident Login</button>
        <button class="${state.roleChoice === "admin" ? "active" : ""}" onclick="chooseRole('admin')">Admin Login</button>
      </div>
      <div class="field">
        <label for="society">Select Society</label>
        <select id="society">
          <option>Green Heights Residency</option>
          <option>Skyline Towers</option>
          <option>Sunrise Apartments</option>
        </select>
      </div>
      <div class="field">
        <label for="phone">Phone Number</label>
        <input id="phone" inputmode="tel" placeholder="+91 98765 12345" />
      </div>
      <div class="field">
        <label for="otp">OTP</label>
        <input id="otp" inputmode="numeric" placeholder="123456" />
      </div>
      <button class="primary-button" onclick="login()">Login</button>
    </section>`;
}

function chooseRole(role) {
  state.roleChoice = role;
  render();
}

function login() {
  state.role = state.roleChoice;
  state.residentRoute = "home";
  state.adminRoute = "dashboard";
  render();
  showToast(`${state.role === "admin" ? "Admin" : "Resident"} mock login successful`);
}

function logout() {
  state.role = null;
  render();
}

function renderResidentShell() {
  const route = residentRoutes[state.residentRoute] || residentRoutes.home;
  app.innerHTML = `
    <section class="screen">
      ${route.topbar ? topbar(route.title, route.subtitle, route.backTo) : residentHeader()}
      <div class="scroll ${route.topbar ? "with-topbar" : ""}">${route.render()}</div>
      ${residentNav()}
    </section>`;
}

function residentHeader() {
  return `
    <header class="topbar">
      <div>
        <h1>Green Heights Residency</h1>
        <p>Welcome, Rahul Sharma - Flat B-402</p>
      </div>
      <button class="icon-button" title="Notifications" onclick="showToast('You have 3 new society updates')">${icons.bell}</button>
    </header>`;
}

function topbar(title, subtitle, backTo) {
  return `
    <header class="topbar">
      <div class="headline-row">
        ${backTo ? `<button class="icon-button back-button" title="Back" onclick="${backTo}">${icons.back}</button>` : ""}
        <div><h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ""}</div>
      </div>
      <button class="icon-button" title="Log out" onclick="logout()">${icons.profile}</button>
    </header>`;
}

function residentNav() {
  const items = [
    ["home", "Home", icons.home],
    ["complaints", "Complaints", icons.complaint],
    ["polls", "Polls", icons.poll],
    ["profile", "Profile", icons.profile]
  ];
  return `<nav class="bottom-nav">${items.map(([route, label, icon]) => `
    <button class="${state.residentRoute === route ? "active" : ""}" onclick="goResident('${route}')"><span>${icon}</span>${label}</button>
  `).join("")}</nav>`;
}

function goResident(route) {
  state.residentRoute = route;
  render();
}

const residentRoutes = {
  home: {
    render: renderResidentHome
  },
  notices: {
    title: "Notices",
    subtitle: "Announcements from your society",
    topbar: true,
    backTo: "goResident('home')",
    render: renderNotices
  },
  rules: {
    title: "Rule Book",
    subtitle: "Search and browse society rules",
    topbar: true,
    backTo: "goResident('home')",
    render: renderRules
  },
  complaints: {
    title: "My Complaints",
    subtitle: "Track and create service requests",
    topbar: true,
    render: renderComplaints
  },
  createComplaint: {
    title: "Create Complaint",
    subtitle: "Share the issue with the committee",
    topbar: true,
    backTo: "goResident('complaints')",
    render: renderCreateComplaint
  },
  polls: {
    title: "Polls & Voting",
    subtitle: "Vote and view society decisions",
    topbar: true,
    render: renderPolls
  },
  emergency: {
    title: "Emergency Contacts",
    subtitle: "One tap access to important numbers",
    topbar: true,
    backTo: "goResident('home')",
    render: renderContacts
  },
  profile: {
    title: "My Profile",
    subtitle: "Resident information",
    topbar: true,
    render: renderProfile
  }
};

function renderResidentHome() {
  return `
    <section class="banner">
      <h2>Important Announcement</h2>
      <p>Water supply maintenance on Saturday from 10 AM to 4 PM.</p>
      <button class="secondary-button" onclick="goResident('notices')">View Details</button>
    </section>
    <div class="section-title"><h2>Quick Actions</h2></div>
    <div class="grid-2">
      ${quickCard("Notices", "Latest updates", icons.notice, "goResident('notices')")}
      ${quickCard("My Complaints", "Track issues", icons.complaint, "goResident('complaints')")}
      ${quickCard("Polls", "Vote now", icons.poll, "goResident('polls')")}
      ${quickCard("Rule Book", "Society rules", icons.rule, "goResident('rules')")}
    </div>
    <div class="section-title"><h2>Emergency Contacts</h2></div>
    <section class="contact-preview">
      <div class="card-row"><h3>Police - Secretary - Ambulance - Fire - Security - Electrician - Plumber</h3></div>
      <p class="muted">Keep essential society and civic numbers close during urgent situations.</p>
      <button class="primary-button" onclick="goResident('emergency')" style="width:100%;margin-top:14px">${icons.contact} Quick Call</button>
    </section>
    <div class="section-title"><h2>Recent Announcements</h2><button class="pill" onclick="goResident('notices')">View All</button></div>
    ${data.notices.slice(0, 3).map(noticeCard).join("")}
    <div class="section-title"><h2>Active Poll</h2></div>
    <article class="card">
      <div class="card-row"><h3>Should gym timing be extended to 11 PM?</h3><span class="badge important">68%</span></div>
      <p>Deadline: 31 July - Residents can vote once.</p>
      <button class="primary-button" onclick="goResident('polls')" style="width:100%;margin-top:13px">Vote Now</button>
    </article>
    `;
}

function quickCard(title, text, icon, action) {
  return `<button class="quick-card" onclick="${action}"><span class="icon">${icon}</span><h3>${title}</h3><p>${text}</p></button>`;
}

function noticeCard(notice) {
  return `<article class="list-card" onclick="openModal('${notice.title}', '${notice.text}')">
    <div class="card-row"><h3>${notice.title}</h3><span class="badge ${badgeClass(notice.priority)}">${notice.priority}</span></div>
    <p>${notice.date}</p><p>${notice.text}</p>
  </article>`;
}

function renderNotices() {
  return data.notices.map(noticeCard).join("");
}

function renderRules() {
  const categories = ["All", "Parking", "Security", "Pets", "Maintenance", "Common Areas"];
  const rules = state.ruleFilter === "All" ? data.rules : data.rules.filter(rule => rule.category === state.ruleFilter);
  return `
    <div class="field"><label for="rule-search">Search Rules</label><input id="rule-search" placeholder="Search by rule title or keyword" oninput="filterRuleText(this.value)" /></div>
    <div class="pill-row">${categories.map(category => `<button class="pill ${state.ruleFilter === category ? "active" : ""}" onclick="setRuleFilter('${category}')">${category}</button>`).join("")}</div>
    <div id="rules-list">${rules.map(ruleCard).join("")}</div>`;
}

function setRuleFilter(category) {
  state.ruleFilter = category;
  render();
}

function filterRuleText(value) {
  const term = value.toLowerCase();
  const base = state.ruleFilter === "All" ? data.rules : data.rules.filter(rule => rule.category === state.ruleFilter);
  document.getElementById("rules-list").innerHTML = base
    .filter(rule => `${rule.title} ${rule.text} ${rule.category}`.toLowerCase().includes(term))
    .map(ruleCard).join("") || `<article class="card"><h3>No rules found</h3><p>Try a different search term.</p></article>`;
}

function ruleCard(rule) {
  return `<article class="list-card" onclick="openModal('${rule.title}', '${rule.text} Penalty: ${rule.penalty}.')">
    <div class="card-row"><h3>${rule.title}</h3><span class="badge normal">${rule.category}</span></div>
    <p>${rule.text}</p>
    <div class="status-line"><span class="badge important">Penalty: ${rule.penalty}</span><span class="muted">Updated ${rule.updated}</span></div>
  </article>`;
}

function renderComplaints() {
  return `
    <button class="fab-button" aria-label="Create Complaint" title="Create Complaint" onclick="goResident('createComplaint')">${icons.plus}</button>
    ${data.complaints.map(complaint => `<article class="list-card" onclick="openModal('${complaint.issue}', '${complaint.note}')">
      <div class="card-row"><h3>${complaint.issue}</h3><span class="badge ${statusClass(complaint.status)}">${complaint.status}</span></div>
      <p>${complaint.date} - Assigned to ${complaint.team}</p>
      <p>${complaint.note}</p>
    </article>`).join("")}`;
}

function renderCreateComplaint() {
  return `
    <section class="form-card">
      <div class="field"><label>Complaint Category</label><select><option>Water</option><option>Electricity</option><option>Parking</option><option>Security</option><option>Cleaning</option><option>Other</option></select></div>
      <div class="field"><label>Description</label><textarea placeholder="Describe the issue clearly"></textarea></div>
      <div class="field"><label>Priority</label><select><option>Normal</option><option>Important</option><option>Urgent</option></select></div>
      <div class="upload">Upload Photo Placeholder</div>
      <button class="primary-button" onclick="showToast('Complaint submitted in mock mode')" style="width:100%">Submit Complaint</button>
    </section>`;
}

function renderPolls() {
  return `
    <div class="pill-row">
      ${["Active", "Closed", "Results"].map(item => `<button class="pill ${state.pollView === item ? "active" : ""}" onclick="setPollView('${item}')">${item}</button>`).join("")}
    </div>
    <article class="card">
      <h3>Should gym timing be extended to 11 PM?</h3>
      <p>Deadline: 31 July - Participation: 68%</p>
      <div class="result-row"><button class="secondary-button" onclick="showToast('Your vote for Yes was recorded')">Yes</button><strong>62%</strong></div>
      <div class="result-row"><button class="secondary-button" onclick="showToast('Your vote for No was recorded')">No</button><strong>38%</strong></div>
    </article>
    <article class="card">
      <h3>Closed Poll: Add EV charging points?</h3>
      <p>Result announced: Approved by 74% of voters.</p>
    </article>`;
}

function setPollView(view) {
  state.pollView = view;
  render();
}

function renderContacts() {
  return `<div class="contact-grid">${data.contacts.map(([name, number]) => `
    <article class="contact-card">
      <strong>${name}</strong>
      <p>${number}</p>
      <button class="secondary-button" onclick="showToast('Calling ${name} in mock mode')">${icons.contact} Call</button>
    </article>`).join("")}</div>`;
}

function renderProfile() {
  return `
    <section class="form-card">
      ${profileRow("Name", "Rahul Sharma")}
      ${profileRow("Flat Number", "B-402")}
      ${profileRow("Phone Number", "+91 98765 12340")}
      ${profileRow("Society Name", "Green Heights Residency")}
      ${profileRow("Member Since", "January 2023")}
      <button class="primary-button" onclick="showToast('Edit profile opened in mock mode')" style="width:100%;margin-top:10px">Edit Profile</button>
    </section>`;
}

function profileRow(label, value) {
  return `<article class="card-row" style="padding:12px 0;border-bottom:1px solid var(--line)"><span class="muted">${label}</span><strong>${value}</strong></article>`;
}

function renderAdminShell() {
  const route = adminRoutes[state.adminRoute] || adminRoutes.dashboard;
  app.innerHTML = `
    <section class="screen admin-screen">
      ${adminHeader(route)}
      <div class="scroll with-topbar">${route.render()}</div>
      ${adminNav()}
    </section>`;
}

function adminHeader(route) {
  const isDashboard = state.adminRoute === "dashboard";
  return `
    <header class="topbar">
      <div class="headline-row">
        ${!isDashboard ? `<button class="icon-button back-button" title="Back" onclick="goAdmin('dashboard')">${icons.back}</button>` : ""}
        <div>
          <h1>${route.title}</h1>
          <p>${route.subtitle}</p>
        </div>
      </div>
      <button class="icon-button" title="Notifications" onclick="showToast('Admin has 5 pending actions')">${icons.bell}</button>
    </header>`;
}

function adminNav() {
  const items = [
    ["dashboard", "Dashboard", icons.home],
    ["complaints", "Complaints", icons.complaint],
    ["polls", "Polls", icons.poll],
    ["analytics", "Analytics", icons.analytics]
  ];
  return `<nav class="bottom-nav">${items.map(([route, label, icon]) => `
    <button class="${state.adminRoute === route ? "active" : ""}" onclick="goAdmin('${route}')"><span>${icon}</span>${label}</button>
  `).join("")}</nav>`;
}

function goAdmin(route) {
  state.adminRoute = route;
  render();
}

const adminRoutes = {
  dashboard: { title: "Secretary Dashboard", subtitle: "Green Heights Residency", render: renderAdminDashboard },
  announcements: { title: "Announcements", subtitle: "Create, schedule, archive", render: renderAdminAnnouncements },
  complaints: { title: "Complaint Management", subtitle: "Assign, update, and resolve", render: renderAdminComplaints },
  polls: { title: "Poll Management", subtitle: "Create and monitor polls", render: renderAdminPolls },
  rules: { title: "Rule Book Management", subtitle: "Maintain society rules", render: renderAdminRules },
  contacts: { title: "Emergency Contacts", subtitle: "Manage call list", render: renderAdminContacts },
  directory: { title: "Resident Directory", subtitle: "Search flats and residents", render: renderResidentDirectory },
  analytics: { title: "Analytics", subtitle: "Society health and reports", render: renderAnalytics }
};

function renderAdminDashboard() {
  return `
    <div class="stat-grid">
      ${statCard("Residents Registered", "278")}
      ${statCard("Total Flats", "320")}
      ${statCard("Open Complaints", "12")}
      ${statCard("Overdue Complaints", "3")}
      ${statCard("Active Polls", "2")}
      ${statCard("Announcements Published", "18")}
    </div>
    <section class="card">
      <div class="card-row"><h3>Society Health</h3><span class="badge success">86%</span></div>
      <p>Residents Registered: 278 / 320</p>
      <div class="metric-bar"><span style="width:86%"></span></div>
    </section>
    <section class="card">
      <h3>Complaint Summary</h3>
      <p>Open: 12 - In Progress: 8 - Overdue: 3 - Resolved This Month: 42</p>
    </section>
    <div class="section-title"><h2>Quick Actions</h2></div>
    <div class="admin-menu">
      ${quickCard("Send Announcement", "Reach residents", icons.notice, "goAdmin('announcements')")}
      ${quickCard("View Complaints", "Assign work", icons.complaint, "goAdmin('complaints')")}
      ${quickCard("Create Poll", "Collect votes", icons.poll, "goAdmin('polls')")}
      ${quickCard("Edit Rules", "Update policy", icons.rule, "goAdmin('rules')")}
      ${quickCard("View Analytics", "Track health", icons.analytics, "goAdmin('analytics')")}
      ${quickCard("Manage Contacts", "Emergency list", icons.contact, "goAdmin('contacts')")}
      ${quickCard("Resident Directory", "Find people", icons.people, "goAdmin('directory')")}
      ${quickCard("Log Out", "Return to login", icons.profile, "logout()")}
    </div>`;
}

function statCard(label, value) {
  return `<article class="stat-card"><h3>${label}</h3><strong>${value}</strong></article>`;
}

function renderAdminAnnouncements() {
  return `
    <section class="form-card">
      <div class="field"><label>Title</label><input placeholder="Water Supply Maintenance" /></div>
      <div class="field"><label>Description</label><textarea placeholder="Write announcement details"></textarea></div>
      <div class="field"><label>Urgency Level</label><select><option>Normal</option><option>Important</option><option>Urgent</option></select></div>
      <button class="primary-button" onclick="showToast('Announcement published in mock mode')" style="width:100%">Publish Announcement</button>
    </section>
    ${data.notices.map(notice => `<article class="list-card">
      <div class="card-row"><h3>${notice.title}</h3><span class="badge ${badgeClass(notice.priority)}">${notice.priority}</span></div>
      <p>${notice.text}</p>
      <div class="inline-actions"><button class="secondary-button" onclick="showToast('Edit opened')">Edit</button><button class="danger-button" onclick="showToast('Announcement archived')">Archive</button></div>
    </article>`).join("")}`;
}

function renderAdminComplaints() {
  return data.adminComplaints.map(complaint => `
    <article class="list-card">
      <div class="card-row"><h3>${complaint.id}</h3><span class="badge ${statusClass(complaint.status)}">${complaint.status}</span></div>
      <p>${complaint.name} - Flat ${complaint.flat} - ${complaint.category} - ${complaint.date}</p>
      <p>Priority: ${complaint.priority}. Latest note: ${complaint.note}</p>
      <div class="inline-actions">
        <button class="secondary-button" onclick="showToast('Staff assigned')">Assign Staff</button>
        <button class="secondary-button" onclick="openModal('Flat ${complaint.flat} History', 'Water Leakage resolved in April 2026. Parking Issue resolved in January 2026.')">History</button>
        <button class="secondary-button" onclick="showToast('Note added')">Add Note</button>
        <button class="primary-button" onclick="showToast('Complaint marked resolved')">Mark Resolved</button>
      </div>
    </article>`).join("");
}

function renderAdminPolls() {
  return `
    <section class="form-card">
      <div class="field"><label>Question</label><input placeholder="Should gym timing be extended to 11 PM?" /></div>
      <div class="field"><label>Options</label><input placeholder="Yes, No" /></div>
      <div class="field"><label>Deadline</label><input placeholder="31 July 2026" /></div>
      <button class="primary-button" onclick="showToast('Poll published in mock mode')" style="width:100%">Publish Poll</button>
    </section>
    <article class="card">
      <div class="card-row"><h3>Gym timing extension</h3><span class="badge important">68% live</span></div>
      <p>Yes: 62% - No: 38%</p>
      <div class="tiny-chart"><span style="height:62%"></span><span style="height:38%;background:var(--warning)"></span><span style="height:68%;background:var(--success)"></span></div>
      <div class="inline-actions"><button class="secondary-button" onclick="showToast('Poll closed')">Close Poll</button><button class="primary-button" onclick="showToast('Results announced')">Announce Results</button></div>
    </article>`;
}

function renderAdminRules() {
  return `
    <section class="form-card">
      <div class="field"><label>Title</label><input placeholder="Parking Rule" /></div>
      <div class="field"><label>Category</label><select><option>Parking</option><option>Security</option><option>Pets</option><option>Maintenance</option><option>Common Areas</option></select></div>
      <div class="field"><label>Description</label><textarea placeholder="Write the society rule"></textarea></div>
      <div class="field"><label>Penalty Amount</label><input placeholder="Rs. 500" /></div>
      <div class="field"><label>Effective Date</label><input placeholder="1 June 2026" /></div>
      <button class="primary-button" onclick="showToast('Rule saved in mock mode')" style="width:100%">Save Rule</button>
    </section>
    ${data.rules.slice(0, 3).map(rule => `<article class="list-card">
      <div class="card-row"><h3>${rule.title}</h3><span class="badge normal">${rule.category}</span></div>
      <p>${rule.text}</p>
      <p>Version History: Version 1 January 2025 - Version 2 May 2026</p>
      <div class="inline-actions"><button class="secondary-button" onclick="showToast('Edit opened')">Edit</button><button class="danger-button" onclick="showToast('Rule deleted in mock mode')">Delete</button></div>
    </article>`).join("")}`;
}

function renderAdminContacts() {
  return `
    <button class="primary-button" onclick="showToast('Add contact form opened')" style="width:100%;margin-bottom:14px">${icons.plus} Add Contact</button>
    <div class="contact-grid">${data.contacts.map(([name, number]) => `
      <article class="contact-card">
        <strong>${name}</strong><p>${number}</p>
        <button class="secondary-button" onclick="showToast('${name} moved up')">Reorder</button>
        <button class="secondary-button" onclick="showToast('Edit ${name}')">Edit</button>
      </article>`).join("")}</div>`;
}

function renderResidentDirectory() {
  return `
    <div class="field"><label>Search Residents</label><input placeholder="Name, flat, or phone" oninput="filterResidents(this.value)" /></div>
    <div class="pill-row"><button class="pill active">All Towers</button><button class="pill">Tower A</button><button class="pill">Tower B</button><button class="pill">Owner</button><button class="pill">Tenant</button></div>
    <div id="resident-list">${residentCards(data.residents)}</div>`;
}

function filterResidents(value) {
  const term = value.toLowerCase();
  const matches = data.residents.filter(row => row.join(" ").toLowerCase().includes(term));
  document.getElementById("resident-list").innerHTML = residentCards(matches);
}

function residentCards(rows) {
  return rows.map(([name, flat, phone, tower, type, status]) => `
    <article class="list-card">
      <div class="card-row"><h3>${name}</h3><span class="badge ${status === "Registered" ? "success" : "important"}">${status}</span></div>
      <p>Flat ${flat} - Tower ${tower} - ${type}</p>
      <p>${phone}</p>
    </article>`).join("") || `<article class="card"><h3>No residents found</h3></article>`;
}

function renderAnalytics() {
  return `
    <div class="stat-grid">
      ${statCard("Total Complaints", "164")}
      ${statCard("Resolved Complaints", "142")}
      ${statCard("Resolution %", "87%")}
      ${statCard("Avg. Resolution", "1.8 days")}
    </div>
    <section class="card"><h3>Most Common Complaint Category</h3><p>Water issues account for 31% of all complaints this quarter.</p><div class="tiny-chart"><span style="height:72%"></span><span style="height:48%;background:var(--success)"></span><span style="height:38%;background:var(--warning)"></span><span style="height:25%;background:var(--danger)"></span></div></section>
    <section class="card"><h3>Poll Analytics</h3><p>Total Polls: 14 - Average Participation Rate: 61% - Highest Participation: EV charging poll.</p></section>
    <section class="card"><h3>Society Engagement</h3><p>Registered Residents: 278 - Active Users: 213 - Announcement Views: 1,842</p></section>
    <div class="section-title"><h2>Reports</h2></div>
    <div class="grid-2">
      <button class="secondary-button" onclick="showToast('Monthly report export mocked')">Monthly Report</button>
      <button class="secondary-button" onclick="showToast('Complaint report export mocked')">Complaint Report</button>
      <button class="secondary-button" onclick="showToast('Poll report export mocked')">Poll Report</button>
      <button class="secondary-button" onclick="showToast('Society summary export mocked')">Society Summary</button>
    </div>`;
}

function badgeClass(priority) {
  return priority.toLowerCase();
}

function statusClass(status) {
  if (status === "Pending") return "pending";
  if (status === "In Progress") return "progress";
  return "resolved";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function openModal(title, body) {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" onclick="closeModal(event)">
      <section class="modal" role="dialog" aria-modal="true" aria-label="${title}">
        <h2>${title}</h2>
        <p>${body}</p>
        <button class="primary-button" onclick="modalRoot.innerHTML=''" style="width:100%">Done</button>
      </section>
    </div>`;
}

function closeModal(event) {
  if (event.target.classList.contains("modal-backdrop")) {
    modalRoot.innerHTML = "";
  }
}

render();
