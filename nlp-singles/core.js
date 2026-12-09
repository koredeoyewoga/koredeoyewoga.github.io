/* Singles Playroom core: state, programme logic, helpers. Uses NLP9 (the tested NLP-009 logic) and SEED (sample content). */
window.App = (() => {
  const N = window.NLP9, S = window.SEED;
  const KEY = "nlp009-playroom-v1";
  const DAY = 86400000;
  const clone = (o) => JSON.parse(JSON.stringify(o));

  function fresh() {
    return {
      v: 1,
      now: "2026-12-09T10:00:00",
      mode: "member",
      me: { id: "m-1", nickname: "", gender: "F", city: "", postcode: "", email: "you@example.org", phone: "+44 7700 900100" },
      enrolment: null,
      results: {},
      practice: {},          // itemId -> [date strings]
      devo: { "d-30": [], "d-90": [] },
      lessons: {},
      assignments: [],
      goals: [{ id: "g1", text: "Pray for 10 minutes every morning", done: false }, { id: "g2", text: "Reach out to one friend each week", done: false }],
      checkins: [],
      communities: [],
      circleJoined: false,
      posts: clone(S.posts),
      reports: [],
      blocked: [],
      bookings: [],
      regs: [],
      feedback: {},
      consent: null,
      handover: null,
      notifications: [],
      rules: { ...clone(N.DEFAULT_ELIGIBILITY_RULES), requiredAssessments: ["identity-in-christ", "marriage-readiness"] },
      ruleHistory: [],
      admin: { role: "programme-admin", tab: "overview" },
      audit: [],
      errors: [{ at: "2026-12-08T22:14:00", where: "RC-14 notifications", text: "Reminder email bounced for 1 member (sample)", resolved: false }],
      templates: [
        { id: "welcome", name: "Welcome to Singles", on: true, text: "Welcome, {nickname}. Your journey starts with a short self-discovery." },
        { id: "allocated", name: "Community allocation", on: true, text: "You've joined {community}." },
        { id: "work-due", name: "Outstanding work reminder", on: true, text: "{assignment} is due on {date}." },
        { id: "reassess", name: "Reassessment open", on: true, text: "Your reassessment is open. See how you've grown." },
        { id: "booking", name: "Appointment confirmed", on: true, text: "Your session with {mentor} is booked for {date}." },
        { id: "gathering", name: "Gathering registration", on: true, text: "You're registered for {event}." },
        { id: "eligible", name: "Readiness reached", on: true, text: "You've met the readiness criteria for Dating & Matchmaking. It's your choice whether to opt in." },
      ],
      config: {
        categories: clone(N.DEFAULT_CATEGORIES),
        pathways: clone(N.DEFAULT_PATHWAYS),
        assessments: clone(S.assessments).map((a) => ({ ...a, reviewed: false, published: true })),
        courses: clone(S.courses),
        live: clone(S.liveSessions),
        mentors: clone(S.mentors),
        events: clone(S.events),
        communities: clone(S.communities),
        reassessAfterDays: 28,
      },
      ui: {},
    };
  }

  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)) || fresh(); if (st.v !== 1) st = fresh(); } catch { st = fresh(); }
  st.ui = st.ui || {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ ...st, ui: {} })); } catch {} };
  const reset = () => { st = fresh(); App.st = st; save(); };

  /* appearance: white or dark background, remembered on this device */
  const TKEY = "nlp009-theme";
  const viewerTheme = document.documentElement.getAttribute("data-theme");
  const getTheme = () => { try { return localStorage.getItem(TKEY) || "auto"; } catch { return "auto"; } };
  function applyTheme(t) {
    const el = document.documentElement;
    if (t === "light" || t === "dark") el.setAttribute("data-theme", t);
    else if (viewerTheme) el.setAttribute("data-theme", viewerTheme); else el.removeAttribute("data-theme");
  }
  function setTheme(t) { try { localStorage.setItem(TKEY, t); } catch {} applyTheme(t); }
  const isDark = () => { const a = document.documentElement.getAttribute("data-theme"); return a ? a === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; };
  applyTheme(getTheme());

  /* helpers */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const now = () => new Date(st.now);
  const today = () => st.now.slice(0, 10);
  const fmtDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const fmtDay = (d) => new Date(d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const fmtTime = (d) => new Date(d).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const fmtWhen = (d) => `${fmtDay(d)}, ${fmtTime(d)}`;
  const money = (n) => (n ? `£${n}` : "Free");
  const ago = (d) => { const m = Math.round((now() - new Date(d)) / 60000); return m < 60 ? `${Math.max(1, m)}m ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : fmtDay(d); };
  const pct = (n) => Math.round(n);
  const uid = (p) => `${p}-${Math.random().toString(36).slice(2, 8)}`;

  function log(action, detail, actor) { st.audit.unshift({ at: new Date().toISOString(), actor: actor || (st.mode === "admin" ? roleName(st.admin.role) : st.me.nickname || "member"), action, detail: detail || "" }); }
  function notify(templateId, vars) {
    const t = st.templates.find((x) => x.id === templateId);
    if (!t || !t.on) return;
    const text = t.text.replace(/\{(\w+)\}/g, (_, k) => vars?.[k] ?? "");
    st.notifications.unshift({ id: uid("n"), at: st.now, text, read: false });
  }
  const roleName = (r) => ({ "programme-admin": "Programme admin", "super-admin": "Super Admin", "community-leader": "Community leader", trainer: "Trainer", mentor: "Mentor" })[r] || r;

  /* config lookups */
  const cats = () => st.config.categories;
  const catLabel = (id) => cats().find((c) => c.id === id)?.label || id;
  const pathway = () => st.config.pathways.find((p) => p.id === st.enrolment?.pathway);
  const assessment = (id) => st.config.assessments.find((a) => a.id === id);
  const course = (id) => st.config.courses.find((c) => c.id === id);
  const lessonById = (id) => { for (const c of st.config.courses) { const l = c.lessons.find((x) => x.id === id); if (l) return { ...l, course: c }; } return null; };
  const mentor = (id) => st.config.mentors.find((m) => m.id === id);
  const event = (id) => st.config.events.find((e) => e.id === id);

  /* assessments */
  const baseline = (id) => (st.results[id] || []).find((r) => r.stage === "baseline");
  const followUp = (id) => (st.results[id] || []).filter((r) => r.stage === "follow-up").at(-1);
  const latest = (id) => (st.results[id] || []).at(-1);
  function scoreLikert(a, answers) {
    const s = answers.reduce((t, v) => t + v, 0), max = answers.length * 5, min = answers.length;
    const score = Math.round(((s - min) / (max - min)) * 100);
    const band = a.bands.find((b) => score >= b.min && score <= b.max) || a.bands[0];
    return { score, band: band.label, text: band.text, recs: band.recs };
  }
  function scoreChoice(a, answers) {
    const counts = a.labels.map(() => 0); answers.forEach((i) => counts[i]++);
    const order = counts.map((c, i) => [c, i]).sort((x, y) => y[0] - x[0]);
    return { top: a.labels[order[0][1]], second: a.labels[order[1][1]], counts, text: a.text, recs: a.recs };
  }
  function submitAssessment(id, answers) {
    const a = assessment(id);
    const stage = baseline(id) ? "follow-up" : "baseline";
    let res;
    if (a.kind === "likert") res = scoreLikert(a, answers);
    else if (a.kind === "choice") res = scoreChoice(a, answers);
    else res = { prefs: answers.map((i, q) => a.questions[q].options[i]), text: a.text, recs: [] };
    (st.results[id] ||= []).push({ stage, at: st.now, version: a.version, ...res });
    log(`Completed ${stage}: ${a.title}`);
    return { stage, ...res };
  }
  function reassessOpensOn(id) { const b = baseline(id); return b ? new Date(new Date(b.at).getTime() + st.config.reassessAfterDays * DAY) : null; }
  const canReassess = (id) => { const o = reassessOpensOn(id); return o && now() >= o && assessment(id).kind === "likert"; };

  /* Personal Improvement Programme */
  function pipItems() {
    if (!st.enrolment) return [];
    const ids = new Set(["c-identity-1", "d-30", "a-letter", "p-prayer"]);
    const pw = st.enrolment.pathway;
    if (pw === "seeking-marriage") ["c-marriage-1", "a-expect", "e-gathering"].forEach((x) => ids.add(x));
    if (pw === "continued-singleness") ["p-serve", "g-circle", "e-gathering"].forEach((x) => ids.add(x));
    if (pw === "undecided") ["c-relate-1", "g-circle"].forEach((x) => ids.add(x));
    if (pw === "in-relationship") ["c-relate-1", "a-expect"].forEach((x) => ids.add(x));
    if (st.enrolment.categories.includes("single-parent")) ids.add("p-sabbath");
    if (st.enrolment.categories.includes("divorced") || st.enrolment.categories.includes("widowed")) ids.add("c-heal-1");
    for (const a of st.config.assessments) { const r = latest(a.id); (r?.recs || []).forEach((x) => ids.add(x)); }
    return [...ids].filter((id) => S.catalogue[id]).map((id) => ({ id, ...S.catalogue[id], progress: itemProgress(id, S.catalogue[id]) }));
  }
  function itemProgress(id, it) {
    if (it.type === "lesson") return st.lessons[it.ref] ? 1 : 0;
    if (it.type === "assignment") return st.assignments.some((a) => a.item === id) ? 1 : 0;
    if (it.type === "devotional") return Math.min(1, st.devo[it.ref].length / (it.ref === "d-30" ? 30 : 90));
    if (it.type === "practice") return Math.min(1, (st.practice[id] || []).length / (it.freq === "daily" ? 7 : 2));
    if (it.type === "support") return st.bookings.length ? 1 : 0;
    if (id === "g-circle") return st.circleJoined ? 1 : 0;
    if (id === "e-gathering") return st.regs.length ? 1 : 0;
    return 0;
  }
  const pipPercent = () => { const it = pipItems(); return it.length ? pct((it.reduce((t, i) => t + i.progress, 0) / it.length) * 100) : 0; };
  const practicedToday = (id) => (st.practice[id] || []).includes(today());
  function togglePractice(id) {
    const a = (st.practice[id] ||= []);
    const i = a.indexOf(today()); if (i >= 0) a.splice(i, 1); else a.push(today());
  }
  const courseDone = (c) => c.lessons.every((l) => st.lessons[l.id]);
  const coursePct = (c) => pct((c.lessons.filter((l) => st.lessons[l.id]).length / c.lessons.length) * 100);

  /* eligibility (NLP-009 tested logic) */
  function eligibility() {
    if (!st.enrolment) return null;
    const snap = {
      enrolledAt: st.enrolment.enrolledAt,
      completedBaselines: st.config.assessments.filter((a) => baseline(a.id)).map((a) => a.id),
      hasReassessment: st.config.assessments.some((a) => followUp(a.id)),
      pipCompletionPercent: pipPercent(),
      completedCourseIds: st.config.courses.filter(courseDone).map((c) => c.id),
      assignmentsSubmitted: st.assignments.length,
      readinessReviewRecorded: st.bookings.some((b) => b.kind === "Readiness conversation" && b.status === "completed"),
    };
    const ev = N.evaluateEligibility(st.rules, snap, now());
    ev.reasons = ev.reasons.map((r) => ({ ...r, message: r.message.replace("Marriage Readiness", "Relationship and marriage readiness") }));
    return ev;
  }

  /* milestones and stage */
  function milestones() {
    const anyBase = st.config.assessments.some((a) => baseline(a.id));
    return [
      { label: "Joined", r: !!st.enrolment },
      { label: "Discovered", r: anyBase },
      { label: "Connected", r: st.communities.length > 0 },
      { label: "Halfway", r: pipPercent() >= 50 },
      { label: "Reassessed", r: st.config.assessments.some((a) => followUp(a.id)) },
    ];
  }
  function stage() {
    const n = milestones().filter((m) => m.r).length;
    return n <= 1 ? "Getting started" : n <= 2 ? "Discovering" : n <= 3 ? "Growing" : n <= 4 ? "Deepening" : "Flourishing";
  }

  /* community allocation (SG-02) */
  function allocate() {
    const before = new Set(st.communities);
    const add = (id) => { if (!st.communities.includes(id)) st.communities.push(id); };
    add("c-global"); add("c-uk");
    const city = st.config.communities.find((c) => c.city && c.city.toLowerCase() === (st.me.city || "").toLowerCase());
    if (city) add(city.id);
    for (const c of st.config.communities) if (c.for && st.enrolment.categories.includes(c.for)) add(c.id);
    const added = st.communities.filter((id) => !before.has(id));
    added.forEach((id) => notify("allocated", { community: st.config.communities.find((c) => c.id === id)?.name }));
    if (added.length) log("Allocated to communities", added.join(", "), "system");
    return added;
  }

  function enrol(categories, pathwayId, city, postcode) {
    const errs = N.validateCategories(categories, cats());
    if (errs.length) throw new Error(errs.join(" "));
    st.me.city = city; st.me.postcode = postcode;
    const at = st.now;
    if (!st.enrolment) {
      st.enrolment = { categories, pathway: pathwayId, enrolledAt: at, history: [{ at, categories, pathway: pathwayId }] };
      log("Enrolled in Singles", pathwayId);
      notify("welcome", { nickname: st.me.nickname });
    } else {
      st.enrolment = { ...st.enrolment, categories, pathway: pathwayId, history: [...st.enrolment.history, { at, categories, pathway: pathwayId }] };
      log("Updated categories or pathway", pathwayId);
      if (pathwayId !== "seeking-marriage" && st.consent) { st.consent = null; log("Dating consent withdrawn on pathway change"); }
    }
    allocate();
  }

  function handover() {
    const ev = eligibility();
    if (!ev || ev.status !== "eligible") throw new Error("Not yet eligible.");
    if (st.enrolment.pathway !== "seeking-marriage") throw new Error("Only offered on the 'Preparing for marriage' pathway.");
    if (!st.consent) throw new Error("Consent is needed first.");
    st.handover = { memberId: st.me.id, status: "eligible", ruleSetId: ev.ruleSetId, ruleSetVersion: ev.ruleSetVersion, evaluatedAt: ev.evaluatedAt, consentId: st.consent.id };
    log("Eligibility status shared with NLP-022", `rules v${ev.ruleSetVersion}`);
    return st.handover;
  }

  function advance(days) {
    st.now = new Date(now().getTime() + days * DAY).toISOString().slice(0, 19);
    for (const a of st.config.assessments) if (canReassess(a.id) && !followUp(a.id) && !st.notifications.some((n) => n.text.includes("reassessment"))) notify("reassess");
    const ev = eligibility();
    if (ev?.status === "eligible" && st.enrolment.pathway === "seeking-marriage" && !st.notifications.some((n) => n.text.includes("readiness criteria"))) notify("eligible");
  }

  /* icons (stroke) */
  const P = {
    home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
    grow: "M12 21v-9m0 0C12 8 9 5 4 5c0 4 3 7 8 7zm0 0c0-4 3-7 8-7 0 4-3 7-8 7",
    compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3.5 5.5-2 5-5 2 2-5z",
    book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zm0 0v16M8 7h7",
    users: "M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm13 9v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    heart: "M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21.5l8.8-8.8a5 5 0 0 0 0-7.1z",
    cal: "M4 6h16v14H4zM4 10h16M8 3v4m8-4v4",
    user: "M20 21v-1a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v1m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    bell: "M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8m4 12a2 2 0 0 0 4 0",
    shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
    chart: "M4 20V10m6 10V4m6 16v-7m4 7H2",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-3a7.4 7.4 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14.5 3h-5l-.4 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2l.4 2.6h5l.4-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z",
    check: "M5 12.5l4.5 4.5L19 7.5",
    arrow: "M5 12h14m-6-6 6 6-6 6",
    back: "M19 12H5m6-6-6 6 6 6",
    x: "M6 6l12 12M18 6 6 18",
    plus: "M12 5v14M5 12h14",
    pin: "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13v4.5l3 2",
    lock: "M6 11h12v10H6zm2 0V8a4 4 0 0 1 8 0v3",
    info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-5v-4m0-4h.01",
    chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-5A8 8 0 1 1 21 12z",
    play: "M7 4.5v15l12-7.5z",
    flag: "M5 21V4m0 0h11l-2 4 2 4H5",
    spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
    upload: "M12 16V4m0 0-5 5m5-5 5 5M4 17v3h16v-3",
    door: "M14 4h5v16h-5M10 17l5-5-5-5m5 5H3",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0-15v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  };
  const ic = (n, s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
  const ring = (p, label, sub, color = "#eb1b24") => `<div class="ring" role="img" aria-label="${esc(label)} ${esc(sub)}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="#ffffff30" stroke-width="10"/><circle cx="60" cy="60" r="50" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(p / 100) * 314.16} 314.16"/></svg><div class="lbl"><div><b>${esc(label)}</b><span>${esc(sub)}</span></div></div></div>`;
  const bar = (p, cls = "") => `<div class="bar ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><b style="width:${p}%"></b></div>`;
  const avatar = (name) => `<span class="avatar" aria-hidden="true">${esc((name || "?").slice(0, 1))}</span>`;

  let toastT;
  function toast(msg) {
    document.querySelector(".toast")?.remove();
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2600);
  }
  async function copy(text) { try { await navigator.clipboard.writeText(text); toast("Copied"); } catch { toast("Copy is blocked here. Select the text and copy it."); } }

  return {
    N, S, get st() { return st; }, set st(v) { st = v; }, save, reset, esc, now, today, fmtDate, fmtDay, fmtTime, fmtWhen, money, ago, pct, uid,
    log, notify, roleName, cats, catLabel, pathway, assessment, course, lessonById, mentor, event,
    baseline, followUp, latest, submitAssessment, reassessOpensOn, canReassess,
    pipItems, pipPercent, practicedToday, togglePractice, courseDone, coursePct,
    eligibility, milestones, stage, allocate, enrol, handover, advance,
    ic, ring, bar, avatar, toast, copy, DAY, getTheme, setTheme, isDark,
  };
})();
