/* Administration and management (PID SG-11, Sections 7, 11, 13, 18). */
(() => {
  const A = window.App, { esc, ic, bar } = A;
  const st = () => A.st;
  const ACT = A.actions, SH = A.sheets;
  const isSuper = () => st().admin.role === "super-admin";
  const isLeader = () => st().admin.role === "community-leader";

  A.adminTabs = () => [
    ["overview", "Reports", "chart"], ["members", "Members", "users"], ["programme", "Categories and pathways", "flag"],
    ["assessments", "Assessments", "compass"], ["learning", "Learning", "book"], ["mentors", "Mentors", "heart"],
    ["gatherings", "Gatherings", "cal"], ["communities", "Communities", "users"], ["rules", "Dating eligibility", "shield"],
    ["notifications", "Notifications", "bell"], ["permissions", "Permissions", "lock"], ["safeguarding", "Safeguarding", "flag"], ["audit", "Audit and data", "clock"],
  ].filter(([id]) => !isLeader() || ["overview", "members", "gatherings", "communities", "safeguarding"].includes(id));

  A.views.admin = () => {
    const s = st(); let tab = s.admin.tab;
    if (!A.adminTabs().some(([id]) => id === tab)) tab = s.admin.tab = "overview";
    return `<nav class="seg adminseg" aria-label="Admin sections" style="margin-bottom:18px;display:flex;flex-wrap:nowrap">${A.adminTabs().map(([id, l]) => `<button class="${tab === id ? "on" : ""}" data-act="aTab" data-id="${id}">${l}</button>`).join("")}</nav>` + T[tab]();
  };
  ACT.aTab = (el) => { st().admin.tab = el.dataset.id; A.save(); A.render(); window.scrollTo(0, 0); };
  ACT.aRole = (el) => { st().admin.role = el.value; A.log(`Viewing as ${A.roleName(el.value)}`); A.save(); A.render(); };
  ACT.toMember = () => { st().mode = "member"; A.save(); A.go("home"); };

  const csv = (rows) => rows.map((r) => r.map((c) => { const v = String(c ?? ""); return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }).join(",")).join("\n");
  ACT.copyCsv = (el) => A.copy(A.csvStore[el.dataset.id]);
  A.csvStore = {};
  const hbars = (rows, max, fmt = (n) => n.toLocaleString("en-GB")) => `<div class="hbars">${rows.map(([l, n]) => `<div class="r"><span title="${esc(l)}">${esc(l)}</span>${bar(Math.round((n / max) * 100))}<b>${fmt(n)}</b></div>`).join("")}</div>`;
  const copyBtn = (id, rows) => { A.csvStore[id] = csv(rows); return `<button class="btn sm" data-act="copyCsv" data-id="${id}">Copy as CSV</button>`; };
  const field = (label, html) => `<label class="field">${label}${html}</label>`;

  const T = {};

  /* Reports and analytics (Section 18) */
  T.overview = () => {
    const m = A.S.metrics, live = A.st.enrolment ? 1 : 0, s = st();
    const reports = s.reports.filter((r) => r.status !== "Resolved").length;
    return `<div class="head"><div><h1>Singles programme</h1><p class="muted">All singles, all cities. <span class="demo-tag">Sample figures for the demo; the live product reads them from shared reporting (RC-19).</span></p></div></div>
    <div class="kpis">
      <div class="kpi"><span>Registered singles</span><b>${(m.total + live).toLocaleString("en-GB")}</b><em>+${Math.round(((m.mau - m.mauPrev) / m.mauPrev) * 100)}% active this month</em></div>
      <div class="kpi"><span>Monthly active</span><b>${m.mau.toLocaleString("en-GB")}</b><span>${Math.round((m.mau / m.total) * 100)}% of members</span></div>
      <div class="kpi"><span>Satisfaction</span><b>${m.satisfaction} / 5</b><span>from gathering feedback</span></div>
      <div class="kpi"><span>Eligible for Dating</span><b>${m.funnel[4][1]}</b><span>${m.funnel[5][1]} opted in</span></div>
      <div class="kpi"><span>Open safeguarding reports</span><b style="color:${reports ? "var(--danger)" : "inherit"}">${reports}</b><span>${reports ? "needs review" : "all clear"}</span></div>
    </div>
    <div class="cols" style="margin-top:20px"><div class="grid">
      <div class="card"><div class="head"><h3 style="margin:0">Monthly active participants</h3>${copyBtn("mau", [["Month", "Active"], ...m.monthly])}</div><div class="vbars">${m.monthly.map(([mo, n]) => `<div><span style="font-weight:700;color:var(--ink)">${(n / 1000).toFixed(1)}k</span><i style="height:${Math.round((n / 2500) * 100)}%"></i>${mo}</div>`).join("")}</div></div>
      <div class="card"><div class="head"><h3 style="margin:0">Development progression</h3>${copyBtn("funnel", [["Stage", "Members"], ...m.funnel])}</div>${hbars(m.funnel, m.funnel[0][1])}<p class="tiny" style="margin-top:10px">Continued-singleness members are counted through every stage except the last two.</p></div>
      <div class="card"><div class="head"><h3 style="margin:0">Membership by category</h3>${copyBtn("cat", [["Category", "Members"], ...m.byCategory])}</div>${hbars(m.byCategory, m.byCategory[0][1])}<p class="tiny" style="margin-top:8px">Members may hold several categories.</p></div>
    </div><div class="grid">
      <div class="card"><div class="head"><h3 style="margin:0">Completion rates</h3>${copyBtn("comp", [["Area", "Percent"], ...m.completion])}</div>${hbars(m.completion, 100, (n) => `${n}%`)}</div>
      <div class="card"><div class="head"><h3 style="margin:0">Membership by city</h3>${copyBtn("city", [["City", "Members"], ...m.byCity])}</div>${hbars(m.byCity, 1974)}</div>
      <div class="card"><div class="head"><h3 style="margin:0">Gatherings this year</h3>${copyBtn("gath", [["Type", "Held", "Registered", "Attended"], ...m.gatherings])}</div><div class="scroll"><table><thead><tr><th>Type</th><th class="num">Held</th><th class="num">Registered</th><th class="num">Attended</th></tr></thead><tbody>${m.gatherings.map(([t, h, r, a]) => `<tr><td>${esc(t)}</td><td class="num">${h}</td><td class="num">${r.toLocaleString("en-GB")}</td><td class="num">${a.toLocaleString("en-GB")}</td></tr>`).join("")}</tbody></table></div></div>
    </div></div>`;
  };

  /* Members, with BR-06 masking */
  T.members = () => {
    const s = st(), f = s.ui.mf || { q: "", city: "All", path: "All" };
    const me = s.enrolment ? [{ id: s.me.id, nickname: `${s.me.nickname} (you)`, gender: s.me.gender, city: s.me.city, categories: s.enrolment.categories, pathway: s.enrolment.pathway, pip: A.pipPercent(), email: s.me.email, phone: s.me.phone, joined: s.enrolment.enrolledAt.slice(0, 10) }] : [];
    let rows = [...me, ...A.S.members];
    if (isLeader()) rows = rows.filter((r) => r.city === "Birmingham");
    const cities = ["All", ...new Set(rows.map((r) => r.city))];
    rows = rows.filter((r) => (f.city === "All" || r.city === f.city) && (f.path === "All" || r.pathway === f.path) && (!f.q || r.nickname.toLowerCase().includes(f.q.toLowerCase())));
    const pl = (id) => s.config.pathways.find((p) => p.id === id)?.label || id;
    const mask = (v) => (isSuper() ? esc(v) : `<span class="tiny">${ic("lock", 12)} Super Admin only</span>`);
    return `<div class="head"><div><h1>Members</h1><p class="muted">${isSuper() ? "You can see contact details as Super Admin. Every view is logged." : "You see nicknames only. Contact details are visible to Super Admin."}${isLeader() ? " As a community leader you see Birmingham members only." : ""}</p></div>${copyBtn("members", [["Nickname", "City", "Pathway", "Programme %", "Joined", ...(isSuper() ? ["Email", "Phone"] : [])], ...rows.map((r) => [r.nickname, r.city, pl(r.pathway), r.pip, r.joined, ...(isSuper() ? [r.email, r.phone] : [])])])}</div>
    <div class="row" style="margin-bottom:12px"><input type="search" placeholder="Search nickname" value="${esc(f.q)}" data-act="mfQ" aria-label="Search members" style="max-width:240px"><select data-act="mfCity" aria-label="City" style="width:auto">${cities.map((c) => `<option ${c === f.city ? "selected" : ""}>${esc(c)}</option>`).join("")}</select><select data-act="mfPath" aria-label="Pathway" style="width:auto"><option value="All">All pathways</option>${s.config.pathways.map((p) => `<option value="${p.id}" ${p.id === f.path ? "selected" : ""}>${esc(p.label)}</option>`).join("")}</select><span class="tiny">${rows.length} shown</span></div>
    <div class="card" style="padding:6px 14px"><div class="scroll"><table class="stackt"><thead><tr><th>Nickname</th><th>City</th><th>Categories</th><th>Pathway</th><th class="num">Programme</th><th>Joined</th><th>Email</th><th>Phone</th></tr></thead><tbody>
      ${rows.map((r) => `<tr><td data-l="Nickname"><strong>${esc(r.nickname)}</strong></td><td data-l="City">${esc(r.city)}</td><td data-l="Categories" class="small">${esc(r.categories.map(A.catLabel).join(", "))}</td><td data-l="Pathway">${esc(pl(r.pathway))}</td><td data-l="Programme" class="num">${r.pip}%</td><td data-l="Joined">${A.fmtDate(r.joined)}</td><td data-l="Email">${mask(r.email)}</td><td data-l="Phone">${mask(r.phone)}</td></tr>`).join("")}
    </tbody></table></div></div>
    <p class="tiny" style="margin-top:10px">Self-discovery answers, scores and counselling notes are never shown here (PID Section 12).</p>`;
  };
  ["mfQ", "mfCity", "mfPath"].forEach((k) => { ACT[k] = (el) => { const f = (st().ui.mf ||= { q: "", city: "All", path: "All" }); f[{ mfQ: "q", mfCity: "city", mfPath: "path" }[k]] = el.value; A.render(); if (k === "mfQ") { const i = document.querySelector("[data-act=mfQ]"); i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }; });

  /* Categories and pathways */
  T.programme = () => {
    const s = st();
    return `<div class="head"><div><h1>Categories and pathways</h1><p class="muted">Changes apply straight away to registration and My Singles. Retired categories stay on members' history.</p></div></div>
    <div class="cols"><div class="card"><h3>Singles categories</h3><div class="scroll"><table><thead><tr><th>Label</th><th>Status</th><th></th></tr></thead><tbody>${s.config.categories.sort((a, b) => a.order - b.order).map((c) => `<tr><td><input value="${esc(c.label)}" data-act="catLabel" data-id="${c.id}" aria-label="Label for ${esc(c.label)}"></td><td>${c.active ? `<span class="chip ok">Active</span>` : `<span class="chip">Retired</span>`}</td><td><button class="btn sm" data-act="catToggle" data-id="${c.id}">${c.active ? "Retire" : "Restore"}</button></td></tr>`).join("")}</tbody></table></div>
      <form class="row" style="margin-top:12px" data-form="addCat"><input name="l" placeholder="New category label" aria-label="New category"><button class="btn primary">Add</button></form></div>
    <div class="grid"><div class="card"><h3>Pathways</h3>${s.config.pathways.map((p) => `<div style="margin-bottom:14px">${field(esc(p.label), `<textarea data-act="pathDesc" data-id="${p.id}" style="min-height:70px">${esc(p.description)}</textarea>`)}<p class="tiny" style="margin-top:4px">${p.datingHandoverAvailable ? "Dating readiness offered" : "Full programme, no Dating prompts"}</p></div>`).join("")}</div>
    <div class="card">${field("Reassessment opens after (days)", `<input type="number" min="7" max="365" value="${s.config.reassessAfterDays}" data-act="reDays">`)}</div></div></div>`;
  };
  ACT.catLabel = (el) => { const c = st().config.categories.find((x) => x.id === el.dataset.id); if (!el.value.trim()) return A.toast("A label can't be empty"); A.log("Renamed category", `${c.label} → ${el.value}`); c.label = el.value.trim(); A.save(); A.toast("Saved"); };
  ACT.catToggle = (el) => { const c = st().config.categories.find((x) => x.id === el.dataset.id); c.active = !c.active; A.log(`${c.active ? "Restored" : "Retired"} category`, c.label); A.save(); A.render(); };
  A.forms.addCat = (f) => { const l = f.l.value.trim(); if (!l) return; const c = st().config.categories; c.push({ id: l.toLowerCase().replace(/[^a-z0-9]+/g, "-"), label: l, hint: "", active: true, order: c.length + 1 }); A.log("Added category", l); A.save(); A.render(); A.toast("Category added"); };
  ACT.pathDesc = (el) => { st().config.pathways.find((p) => p.id === el.dataset.id).description = el.value; A.log("Edited pathway description", el.dataset.id); A.save(); A.toast("Saved"); };
  ACT.reDays = (el) => { const n = Number(el.value); if (!(n >= 7 && n <= 365)) return A.toast("Between 7 and 365 days"); st().config.reassessAfterDays = n; A.log("Reassessment interval changed", `${n} days`); A.save(); A.toast("Saved"); };

  /* Assessments (SG-03, SG-05) */
  T.assessments = () => `<div class="head"><div><h1>Assessments</h1><p class="muted">Questions, scoring bands, interpretations and recommendations, without code. Each save creates a new version.</p></div></div>
    <div class="notice" style="margin-bottom:16px">${ic("info", 18)}<span>The PID requires specialist review before go-live. Every instrument here is sample content awaiting that review.</span></div>
    <div class="card" style="padding:6px 14px"><div class="scroll"><table class="stackt"><thead><tr><th>Assessment</th><th>Area</th><th>Type</th><th class="num">Questions</th><th class="num">Version</th><th>Review</th><th>Live</th><th></th></tr></thead><tbody>${st().config.assessments.map((a) => `<tr><td data-l="Assessment"><strong>${esc(a.title)}</strong></td><td data-l="Area">${esc(a.area)}</td><td data-l="Type">${{ likert: "Scored", choice: "Profile", preferences: "Preferences" }[a.kind]}</td><td data-l="Questions" class="num">${a.questions.length}</td><td data-l="Version" class="num">v${a.version}</td><td data-l="Review">${a.reviewed ? `<span class="chip ok">Reviewed</span>` : `<span class="chip gold">Pending</span>`}</td><td data-l="Live">${a.published ? "Yes" : "No"}</td><td><button class="btn sm" data-act="editAssess" data-id="${a.id}">Edit</button></td></tr>`).join("")}</tbody></table></div></div>`;
  ACT.editAssess = (el) => A.openSheet({ type: "editAssess", id: el.dataset.id, draft: JSON.parse(JSON.stringify(A.assessment(el.dataset.id))) });
  SH.editAssess = (sh) => {
    const d = sh.draft;
    return { title: `Edit: ${d.title}`, body: `
      ${field("Title", `<input data-act="eaTitle" value="${esc(d.title)}">`)}${field("Short description", `<input data-act="eaBlurb" value="${esc(d.blurb)}">`)}
      <div><h3 style="margin-bottom:8px">Questions</h3><div class="stack">${d.questions.map((q, i) => `<div class="row" style="flex-wrap:nowrap"><input value="${esc(q.t)}" data-act="eaQ" data-i="${i}" aria-label="Question ${i + 1}"><button class="icon-btn" data-act="eaDel" data-i="${i}" aria-label="Remove question ${i + 1}">${ic("x", 16)}</button></div>${q.options ? `<p class="tiny" style="margin:-4px 0 4px">Options: ${esc(q.options.join(" · "))}</p>` : ""}`).join("")}</div>
      ${d.kind === "likert" ? `<button class="btn sm" style="margin-top:8px" data-act="eaAdd">${ic("plus", 16)} Add question</button>` : ""}</div>
      ${d.kind === "likert" ? `<div><h3 style="margin-bottom:8px">Scoring bands and interpretations</h3>${d.bands.map((b, i) => `<div class="card flat" style="margin-bottom:8px"><div class="row"><strong class="grow1">${esc(b.label)}</strong><span class="tiny">from</span><input type="number" min="0" max="100" value="${b.min}" data-act="eaMin" data-i="${i}" style="width:84px" aria-label="${esc(b.label)} lower score"><span class="tiny">to ${b.max}</span></div><textarea data-act="eaBand" data-i="${i}" style="min-height:64px;margin-top:8px" aria-label="${esc(b.label)} interpretation">${esc(b.text)}</textarea><p class="tiny">Recommends: ${esc(b.recs.map((r) => A.S.catalogue[r]?.title).filter(Boolean).join(", ") || "nothing extra")}</p></div>`).join("")}<p class="tiny">Language must stay encouraging and must not read as a diagnosis.</p></div>` : `<p class="tiny">${esc(d.text)}</p>`}
      <label class="row small"><input type="checkbox" data-act="eaRev" ${d.reviewed ? "checked" : ""} ${isSuper() ? "" : "disabled"} style="width:22px;height:22px;accent-color:var(--wine)"> Specialist review recorded ${isSuper() ? "" : "(Super Admin only)"}</label>
      <label class="row small"><input type="checkbox" data-act="eaPub" ${d.published ? "checked" : ""} style="width:22px;height:22px;accent-color:var(--wine)"> Show to members</label>
      <button class="btn primary block" data-act="eaSave">Save as version ${d.version + 1}</button>` };
  };
  const draft = () => st().ui.sheet.draft;
  ACT.eaTitle = (el) => { draft().title = el.value; };
  ACT.eaBlurb = (el) => { draft().blurb = el.value; };
  ACT.eaQ = (el) => { draft().questions[+el.dataset.i].t = el.value; };
  ACT.eaDel = (el) => { if (draft().questions.length <= 2) return A.toast("Keep at least 2 questions"); draft().questions.splice(+el.dataset.i, 1); A.renderSheet(); };
  ACT.eaAdd = () => { draft().questions.push({ t: "New statement" }); A.renderSheet(); };
  ACT.eaMin = (el) => { const d = draft(), i = +el.dataset.i; d.bands[i].min = Number(el.value); if (i > 0) d.bands[i - 1].max = Number(el.value) - 1; A.renderSheet(); };
  ACT.eaBand = (el) => { draft().bands[+el.dataset.i].text = el.value; };
  ACT.eaRev = (el) => { draft().reviewed = el.checked; };
  ACT.eaPub = (el) => { draft().published = el.checked; };
  ACT.eaSave = () => {
    const d = draft(), s = st();
    if (d.kind === "likert" && !(d.bands[0].min === 0 && d.bands.every((b, i) => b.min <= b.max && (i === 0 || b.min === d.bands[i - 1].max + 1)))) return A.toast("Scoring bands overlap or leave gaps");
    d.version++; const i = s.config.assessments.findIndex((a) => a.id === d.id); s.config.assessments[i] = d;
    A.log(`Saved ${d.title} as v${d.version}`); A.closeSheet(); A.save(); A.render(); A.toast(`Saved as version ${d.version}. Past results keep their version.`);
  };

  /* Learning */
  T.learning = () => {
    const s = st();
    return `<div class="head"><div><h1>Learning</h1><p class="muted">Courses, lessons and live sessions. In the live product these sit on the shared learning platform (NLP-007).</p></div></div>
    <div class="cols"><div class="grid">${s.config.courses.map((c) => `<div class="card"><div class="head"><div><h3 style="margin:0">${esc(c.title)}</h3><p class="tiny">${esc(c.category)}${c.compulsory ? " · core for Dating readiness" : ""}</p></div></div><ul class="list">${c.lessons.map((l) => `<li class="small"><span class="grow1">${esc(l.title)}</span><span class="tiny">${esc(l.kind)} · ${l.mins} min</span></li>`).join("")}</ul>
      <form class="row" style="margin-top:10px" data-form="addLesson" data-id="${c.id}"><input name="t" placeholder="New lesson title" aria-label="New lesson for ${esc(c.title)}"><select name="k" style="width:auto" aria-label="Lesson type"><option>video</option><option>audio</option><option>reading</option><option>worksheet</option></select><button class="btn sm">Add</button></form></div>`).join("")}</div>
    <div class="grid"><div class="card"><h3>New course</h3><form class="stack" data-form="addCourse">${field("Title", `<input name="t" required>`)}${field("Category", `<input name="c" value="Identity">`)}<label class="row small"><input type="checkbox" name="core" style="width:22px;height:22px;accent-color:var(--wine)"> Compulsory</label><button class="btn primary">Create course</button></form></div>
    <div class="card"><h3>Live sessions</h3><ul class="list">${s.config.live.map((l) => `<li class="small"><div class="grow1"><strong>${esc(l.title)}</strong><div class="tiny">${A.fmtWhen(l.at)} · ${esc(l.host)}</div></div></li>`).join("")}</ul>
      <form class="stack" style="margin-top:10px" data-form="addLive">${field("Title", `<input name="t" required>`)}${field("Host", `<input name="h" required>`)}${field("Date and time", `<input type="datetime-local" name="at" value="2027-01-15T19:00" required>`)}<button class="btn">Schedule</button></form></div>
    <div class="card"><h3>Assignments to review</h3>${s.assignments.length ? `<ul class="list">${s.assignments.map((a) => `<li class="small"><div class="grow1"><strong>${esc(a.title.replace("Assignment: ", ""))}</strong><div class="tiny">${esc(s.me.nickname)} · ${A.fmtDate(a.at)}</div></div>${a.status === "Reviewed" ? `<span class="chip ok">Reviewed</span>` : `<button class="btn sm" data-act="review" data-id="${a.id}">Mark reviewed</button>`}</li>`).join("")}</ul>` : `<p class="small muted">No submissions waiting.</p>`}</div></div></div>`;
  };
  A.forms.addLesson = (f) => { const t = f.t.value.trim(); if (!t) return; const c = A.course(f.dataset.id); c.lessons.push({ id: A.uid("l"), title: t, mins: 10, kind: f.k.value }); A.log("Added lesson", `${c.title}: ${t}`); A.save(); A.render(); A.toast("Lesson added"); };
  A.forms.addCourse = (f) => { const t = f.t.value.trim(); if (!t) return; st().config.courses.push({ id: A.uid("c"), title: t, category: f.c.value.trim() || "General", compulsory: f.core.checked, lessons: [] }); A.log("Created course", t); A.save(); A.render(); A.toast("Course created"); };
  A.forms.addLive = (f) => { st().config.live.push({ id: A.uid("live"), title: `Live: ${f.t.value}`, host: f.h.value, at: f.at.value + ":00", mins: 60 }); A.log("Scheduled live session", f.t.value); A.save(); A.render(); A.toast("Scheduled"); };
  ACT.review = (el) => { const a = st().assignments.find((x) => x.id === el.dataset.id); a.status = "Reviewed"; A.log("Assignment reviewed", a.title); A.save(); A.render(); };

  /* Mentors */
  T.mentors = () => `<div class="head"><div><h1>Mentors and counsellors</h1><p class="muted">Providers, fees and session types. Booking runs on the shared booking component (NLP-011).</p></div></div>
    <div class="cols"><div class="card" style="padding:6px 14px"><div class="scroll"><table class="stackt"><thead><tr><th>Name</th><th>Type</th><th>City</th><th class="num">Fee</th><th>Modes</th></tr></thead><tbody>${st().config.mentors.map((m) => `<tr><td data-l="Name"><strong>${esc(m.name)}</strong><div class="tiny">${esc(m.focus)}</div></td><td data-l="Type">${esc(m.type)}</td><td data-l="City">${esc(m.city)}</td><td data-l="Fee" class="num">${A.money(m.fee)}</td><td data-l="Modes">${m.modes.map((x) => (x === "virtual" ? "Online" : "In person")).join(", ")}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="card"><h3>Add a provider</h3><form class="stack" data-form="addMentor">${field("Name", `<input name="n" required>`)}${field("Type", `<select name="t"><option>Spiritual mentor</option><option>Pastoral leader</option><option>Relationship mentor</option><option>Counsellor</option><option>Relevant professional</option></select>`)}${field("Focus", `<input name="f">`)}${field("City", `<input name="c" value="Birmingham">`)}${field("Fee per session (£, 0 for free)", `<input type="number" name="fee" min="0" value="0">`)}<button class="btn primary">Add provider</button></form></div></div>`;
  A.forms.addMentor = (f) => { const n = f.n.value.trim(); if (!n) return; const id = A.uid("mt"); st().config.mentors.push({ id, name: n, type: f.t.value, focus: f.f.value || "General support", fee: Number(f.fee.value) || 0, modes: ["virtual", "physical"], city: f.c.value, group: true }); A.S.slots[id] = ["2026-12-16T10:00:00", "2026-12-18T18:30:00", "2027-01-05T10:00:00"].map((at, i) => ({ id: `${id}-${i}`, at, full: false })); A.log("Added provider", n); A.save(); A.render(); A.toast("Provider added"); };

  /* Gatherings (SG-07) */
  T.gatherings = () => `<div class="head"><div><h1>Gatherings and connection centres</h1><p class="muted">All gatherings run on the shared events engine (NLP-008). Hosts are matched by postcode, capacity and travel limit (RC-33). Home addresses are released only to confirmed guests.</p></div></div>
    <div class="cols"><div class="card" style="padding:6px 14px"><div class="scroll"><table class="stackt"><thead><tr><th>Gathering</th><th>Type</th><th>When</th><th class="num">Booked</th><th class="num">Price</th><th>Host</th></tr></thead><tbody>${st().config.events.slice().sort((a, b) => new Date(a.at) - new Date(b.at)).map((e) => `<tr><td data-l="Gathering"><strong>${esc(e.title)}</strong><div class="tiny">${esc(e.area)}</div></td><td data-l="Type">${esc(e.type)}</td><td data-l="When">${A.fmtWhen(e.at)}${e.past ? ` <span class="chip">Past</span>` : ""}</td><td data-l="Booked" class="num">${e.taken} / ${e.capacity}</td><td data-l="Price" class="num">${A.money(e.price)}</td><td data-l="Host">${esc(e.host || "Venue")}</td></tr>`).join("")}</tbody></table></div></div>
    ${isLeader() ? `<div class="card tint"><h3>Your role</h3><p class="small">Community leaders see gatherings for their area and can take attendance on the night.</p></div>` : `<div class="card"><h3>New gathering</h3><form class="stack" data-form="addEvent">${field("Title", `<input name="t" required>`)}${field("Type", `<select name="ty"><option>Connection centre</option><option>Conference</option><option>Night of worship</option><option>Workshop</option><option>Social</option><option>Networking</option><option>Group meeting</option></select>`)}${field("Area (shown publicly)", `<input name="a" value="Erdington, Birmingham">`)}${field("City", `<input name="c" value="Birmingham">`)}${field("Date and time", `<input type="datetime-local" name="at" value="2027-01-21T19:00" required>`)}<div class="row">${field("Capacity", `<input type="number" name="cap" min="2" value="12">`)}${field("Price (£)", `<input type="number" name="p" min="0" value="0">`)}</div>${field("Host", `<input name="h" placeholder="Vetted host name">`)}<button class="btn primary">Create gathering</button></form></div>`}</div>`;
  A.forms.addEvent = (f) => { const t = f.t.value.trim(); if (!t) return; st().config.events.push({ id: A.uid("ev"), type: f.ty.value, title: t, area: f.a.value, city: f.c.value, at: f.at.value + ":00", capacity: Number(f.cap.value) || 10, taken: 0, price: Number(f.p.value) || 0, host: f.h.value || undefined }); A.log("Created gathering", t); A.save(); A.render(); A.toast("Gathering created"); };

  /* Communities */
  T.communities = () => `<div class="head"><div><h1>Communities and growth circles</h1><p class="muted">Members are placed automatically by city and category. Chat, audio and video run on the shared community component (NLP-004).</p></div></div>
    <div class="cols"><div class="card" style="padding:6px 14px"><div class="scroll"><table class="stackt"><thead><tr><th>Community</th><th>Kind</th><th>Placement rule</th><th class="num">Members</th></tr></thead><tbody>${st().config.communities.map((c) => `<tr><td data-l="Community"><strong>${esc(c.name)}</strong></td><td data-l="Kind">${esc(c.kind)}</td><td data-l="Rule" class="small">${c.city ? `City is ${esc(c.city)}` : c.for ? `Category: ${esc(A.catLabel(c.for))}` : "Everyone"}</td><td data-l="Members" class="num">${c.members.toLocaleString("en-GB")}</td></tr>`).join("")}</tbody></table></div></div>
    ${isLeader() ? `<div class="card tint"><h3>Growth circles</h3><p class="small">You host Growth Circle 7 (5 members). Circles are capped at 6, and accountability partners are always the same gender.</p></div>` : `<div class="card"><h3>New community</h3><form class="stack" data-form="addCom">${field("Name", `<input name="n" required>`)}${field("Place members by", `<select name="r"><option value="city">City</option>${A.cats().filter((c) => c.active).map((c) => `<option value="cat:${c.id}">Category: ${esc(c.label)}</option>`).join("")}</select>`)}${field("City (if by city)", `<input name="c">`)}<button class="btn primary">Create</button></form><p class="tiny" style="margin-top:10px">Growth circles hold 4 to 6 people. Accountability partners are matched by gender.</p></div>`}</div>`;
  A.forms.addCom = (f) => { const n = f.n.value.trim(); if (!n) return; const r = f.r.value; st().config.communities.push({ id: A.uid("c"), name: n, kind: r === "city" ? "Location" : "Shared need", members: 0, city: r === "city" ? f.c.value.trim() : undefined, for: r.startsWith("cat:") ? r.slice(4) : undefined, desc: "" }); A.log("Created community", n); A.save(); A.render(); A.toast("Community created"); };

  /* Dating eligibility rules (SG-09, SG-11) */
  T.rules = () => {
    const s = st(), r = s.rules, p = s.pendingRules;
    const v = (k) => (p || r)[k];
    return `<div class="head"><div><h1>Dating eligibility rules</h1><p class="muted">What a member must complete before they can choose to opt in to Dating & Matchmaking. Programme admins propose; Super Admin approves.</p></div></div>
    <div class="cols"><div class="card"><div class="head"><h3 style="margin:0">${p ? `Proposed version ${p.version}` : `Active version ${r.version}`}</h3>${p ? `<span class="chip gold">Awaiting approval</span>` : `<span class="chip ${r.status === "approved" ? "ok" : "gold"}">${r.status === "approved" ? "Approved" : "Default, not yet approved"}</span>`}</div>
      <form class="stack" data-form="propose">
        ${field("Minimum participation (days)", `<input type="number" name="days" min="0" value="${v("minParticipationDays")}"><span class="tiny">90 days is the PID's proposed three months, not yet approved.</span>`)}
        ${field("Minimum personal programme completion (%)", `<input type="number" name="pip" min="0" max="100" value="${v("minPipCompletionPercent")}">`)}
        ${field("Minimum assignments submitted", `<input type="number" name="as" min="0" value="${v("minAssignmentsSubmitted")}">`)}
        <fieldset style="border:1px solid var(--line);border-radius:12px;padding:10px 14px"><legend class="small" style="font-weight:600">Required baseline assessments</legend>${s.config.assessments.filter((a) => a.kind === "likert").map((a) => `<label class="row small" style="padding:4px 0"><input type="checkbox" name="req" value="${a.id}" ${v("requiredAssessments").includes(a.id) ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--wine)"> ${esc(a.title)}</label>`).join("")}</fieldset>
        <label class="row small"><input type="checkbox" name="re" ${v("requireReassessment") ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--wine)"> Reassessment required</label>
        <label class="row small"><input type="checkbox" name="rv" ${v("requireReadinessReview") ? "checked" : ""} style="width:20px;height:20px;accent-color:var(--wine)"> Readiness conversation with a mentor required</label>
        ${field("Note for reviewers", `<input name="note" value="${esc(v("note"))}">`)}
        <button class="btn primary">${p ? "Update proposal" : "Propose new version"}</button></form>
      ${p ? `<div class="row" style="margin-top:12px">${isSuper() ? `<button class="btn primary" data-act="approveRules">Approve version ${p.version}</button>` : `<span class="tiny">Switch to Super Admin (top bar) to approve.</span>`}<button class="btn ghost" data-act="discardRules">Discard proposal</button></div>` : ""}</div>
    <div class="grid"><div class="card"><h3>Version history</h3><ul class="list">${[{ ...r, current: true }, ...s.ruleHistory].map((h) => `<li class="small"><span class="ico ${h.current ? "ok" : ""}">${ic(h.current ? "check" : "clock", 16)}</span><div class="grow1"><strong>Version ${h.version}</strong>${h.current ? " (active)" : ""}<div class="tiny">${h.minParticipationDays} days · ${h.minPipCompletionPercent}% programme · ${h.minAssignmentsSubmitted} assignments · by ${esc(h.createdBy)}</div></div></li>`).join("")}</ul></div>
      <div class="notice">${ic("shield", 18)}<span>Only an eligibility status crosses to Dating, and only with the member's consent: six fields, never answers or scores. Matching happens in NLP-022.</span></div></div></div>`;
  };
  A.forms.propose = (f) => {
    const s = st(), base = s.pendingRules || s.rules;
    try {
      const next = A.N.proposeNewVersion(s.rules, { minParticipationDays: Number(f.days.value), minPipCompletionPercent: Number(f.pip.value), minAssignmentsSubmitted: Number(f.as.value), requiredAssessments: [...f.querySelectorAll("[name=req]:checked")].map((x) => x.value), requireReassessment: f.re.checked, requireReadinessReview: f.rv.checked, note: f.note.value }, A.roleName(s.admin.role), new Date());
      s.pendingRules = next; A.log(`Proposed eligibility rules v${next.version}`, `${next.minParticipationDays} days, ${next.minPipCompletionPercent}%`); A.save(); A.render(); A.toast("Proposal saved for approval");
    } catch (e) { s.errors.unshift({ at: new Date().toISOString(), where: "Eligibility rules", text: e.message, resolved: false }); A.save(); A.toast(e.message); }
    void base;
  };
  ACT.approveRules = () => { const s = st(); s.ruleHistory.unshift(s.rules); s.rules = { ...s.pendingRules, status: "approved" }; s.pendingRules = null; A.log(`Approved eligibility rules v${s.rules.version}`); A.save(); A.render(); A.toast("Approved. Members' readiness now uses the new rules."); };
  ACT.discardRules = () => { st().pendingRules = null; A.log("Discarded rules proposal"); A.save(); A.render(); };

  /* Notifications (Section 15) */
  T.notifications = () => `<div class="head"><div><h1>Notifications</h1><p class="muted">Sent by email and in-app through the shared notification service (RC-14), in each member's local time and preferences.</p></div></div>
    <div class="grid">${st().templates.map((t) => `<div class="card"><div class="row between"><h3 style="margin:0">${esc(t.name)}</h3><label class="row small"><input type="checkbox" data-act="tplOn" data-id="${t.id}" ${t.on ? "checked" : ""} style="width:22px;height:22px;accent-color:var(--wine)"> On</label></div><textarea data-act="tplText" data-id="${t.id}" style="min-height:60px;margin-top:10px" aria-label="${esc(t.name)} message">${esc(t.text)}</textarea><p class="tiny">Placeholders in braces, like {nickname}, are filled in for each member.</p></div>`).join("")}</div>`;
  ACT.tplOn = (el) => { const t = st().templates.find((x) => x.id === el.dataset.id); t.on = el.checked; A.log(`${t.on ? "Enabled" : "Disabled"} notification`, t.name); A.save(); };
  ACT.tplText = (el) => { const t = st().templates.find((x) => x.id === el.dataset.id); t.text = el.value; A.log("Edited notification", t.name); A.save(); A.toast("Saved"); };

  /* Permissions (Sections 5, 11) */
  T.permissions = () => {
    const roles = ["Participant", "Community leader", "Trainer", "Mentor or counsellor", "Programme admin", "Super Admin"];
    const caps = [
      ["Own records, assessments, plan", "●", "", "", "", "", ""], ["Nicknames and progress in assigned area", "", "●", "●", "●", "●", "●"], ["Email and phone numbers", "", "", "", "", "", "●"],
      ["Assessment answers and scores", "Own", "", "", "", "", ""], ["Counselling notes", "", "", "", "Own clients", "", ""], ["Assignments to review", "", "", "●", "", "●", "●"],
      ["Configure programme, assessments, courses", "", "", "", "", "●", "●"], ["Propose eligibility rules", "", "", "", "", "●", "●"], ["Approve eligibility rules and reviews", "", "", "", "", "", "●"],
      ["Safeguarding queue", "", "Report", "Report", "Report", "●", "●"], ["Audit log and data export", "", "", "", "", "View", "●"],
    ];
    return `<div class="head"><div><h1>Permissions</h1><p class="muted">Each role sees only what its responsibilities need, within its geographic scope. Enforced centrally by shared roles and masking (RC-03).</p></div></div>
    <div class="card" style="padding:6px 14px"><div class="scroll"><table><thead><tr><th>Can see or do</th>${roles.map((r) => `<th style="text-align:center">${r}</th>`).join("")}</tr></thead><tbody>${caps.map(([c, ...v]) => `<tr><td>${c}</td>${v.map((x) => `<td style="text-align:center;color:${x === "●" ? "var(--wine)" : "var(--soft)"}">${x || "–"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  };

  /* Safeguarding (Section 13) */
  T.safeguarding = () => {
    const s = st(), list = s.reports.length ? s.reports : [];
    return `<div class="head"><div><h1>Safeguarding</h1><p class="muted">Reports from members, blocks, moderation and escalation to the safeguarding lead (RC-27).</p></div></div>
    <div class="cols"><div class="card">${list.length ? `<ul class="list">${list.map((r) => `<li style="align-items:flex-start"><span class="ico ${r.status === "Resolved" ? "ok" : ""}" style="${r.status === "New" ? "background:var(--dangerSoft);color:var(--danger)" : ""}">${ic("flag", 18)}</span><div class="grow1"><div class="row" style="gap:6px"><strong class="small">${esc(r.reason)}</strong><span class="chip ${r.status === "New" ? "danger" : r.status === "Resolved" ? "ok" : "gold"}">${esc(r.status)}</span></div><p class="small" style="margin-top:4px">About <strong>${esc(r.about)}</strong>: "${esc(r.excerpt)}"</p>${r.note ? `<p class="tiny">Note: ${esc(r.note)}</p>` : ""}<p class="tiny">${A.fmtDate(r.at)} · reported by ${isSuper() ? esc(r.by) : "a member"}</p>
        ${r.status !== "Resolved" ? `<div class="row" style="margin-top:8px;gap:6px"><button class="btn sm" data-act="sgSet" data-id="${r.id}" data-v="Under review">Review</button><button class="btn sm" data-act="sgSet" data-id="${r.id}" data-v="Escalated">Escalate to lead</button><button class="btn sm" data-act="sgHide" data-id="${r.id}">Hide post</button><button class="btn sm" data-act="sgSet" data-id="${r.id}" data-v="Resolved">Resolve</button></div>` : ""}</div></li>`).join("")}</ul>` : `<div class="empty">${ic("shield", 32)}<p style="margin-top:8px">No reports. Try reporting a post from Community to see the flow.</p></div>`}</div>
    <div class="grid"><div class="card tint"><h3>Gathering safety</h3><ul class="list small"><li>Hosts are vetted before they can host</li><li>Home addresses go only to confirmed guests, the day before</li><li>Gathering guidelines shared at registration</li><li>Safeguarding lead and escalation route: TBC in PID</li></ul></div></div></div>`;
  };
  ACT.sgSet = (el) => { const r = st().reports.find((x) => x.id === el.dataset.id); r.status = el.dataset.v; A.log(`Safeguarding report ${el.dataset.v.toLowerCase()}`, r.reason); A.save(); A.render(); };
  ACT.sgHide = (el) => { const s = st(), r = s.reports.find((x) => x.id === el.dataset.id); s.posts = s.posts.filter((p) => p.id !== r.postId); r.status = "Under review"; A.log("Post hidden by moderator", r.about); A.save(); A.render(); A.toast("Post hidden from the community"); };

  /* Audit, errors, import and export */
  T.audit = () => {
    const s = st(), exp = JSON.stringify({ categories: s.config.categories, pathways: s.config.pathways, assessments: s.config.assessments, courses: s.config.courses, rules: s.rules, templates: s.templates }, null, 2);
    A.csvStore.cfg = exp;
    return `<div class="head"><div><h1>Audit and data</h1><p class="muted">Every change is recorded. Errors go to the shared error backlog (RC-21).</p></div></div>
    <div class="cols"><div class="card"><div class="head"><h3 style="margin:0">Audit trail</h3><span class="tiny">${s.audit.length} entries</span></div>${s.audit.length ? `<div class="scroll"><table class="stackt"><thead><tr><th>When</th><th>Who</th><th>What</th></tr></thead><tbody>${s.audit.slice(0, 60).map((a) => `<tr><td data-l="When" class="tiny">${new Date(a.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td><td data-l="Who">${esc(a.actor)}</td><td data-l="What">${esc(a.action)}${a.detail ? ` <span class="tiny">${esc(a.detail)}</span>` : ""}</td></tr>`).join("")}</tbody></table></div>` : `<p class="small muted">Nothing yet.</p>`}</div>
    <div class="grid"><div class="card"><h3>Errors</h3><ul class="list">${s.errors.map((e, i) => `<li class="small"><span class="ico" style="${e.resolved ? "" : "background:var(--dangerSoft);color:var(--danger)"}">${ic(e.resolved ? "check" : "info", 16)}</span><div class="grow1"><strong>${esc(e.where)}</strong><div class="tiny">${esc(e.text)}</div></div>${e.resolved ? "" : `<button class="btn sm" data-act="errFix" data-id="${i}">Resolve</button>`}</li>`).join("") || `<li class="muted small">No errors.</li>`}</ul></div>
      <div class="card"><h3>Export configuration</h3><p class="small muted">Categories, pathways, assessments, courses, rules and notifications as JSON.</p><button class="btn sm" style="margin-top:10px" data-act="copyCsv" data-id="cfg">Copy export</button></div>
      <div class="card"><h3>Import configuration</h3><textarea id="imp" placeholder="Paste exported JSON" aria-label="Configuration to import" style="min-height:90px"></textarea><button class="btn sm" style="margin-top:8px" data-act="importCfg">Import</button></div></div></div>`;
  };
  ACT.errFix = (el) => { st().errors[+el.dataset.id].resolved = true; A.log("Error resolved", st().errors[+el.dataset.id].where); A.save(); A.render(); };
  ACT.importCfg = () => {
    const s = st(), raw = document.getElementById("imp").value.trim();
    try {
      const d = JSON.parse(raw);
      if (!Array.isArray(d.categories) || !Array.isArray(d.assessments)) throw new Error("Missing categories or assessments");
      if (d.rules) { const errs = A.N.validateRuleSet(d.rules); if (errs.length) throw new Error(errs.join(" ")); }
      Object.assign(s.config, { categories: d.categories, pathways: d.pathways || s.config.pathways, assessments: d.assessments, courses: d.courses || s.config.courses });
      if (d.templates) s.templates = d.templates;
      A.log("Imported configuration"); A.save(); A.render(); A.toast("Imported");
    } catch (e) { s.errors.unshift({ at: new Date().toISOString(), where: "Configuration import", text: e.message, resolved: false }); A.save(); A.render(); A.toast(`Import failed: ${e.message}`); }
  };
})();
