/* Member experience: modules A to J. */
(() => {
  const A = window.App, { esc, ic, bar, ring, avatar } = A;
  const st = () => A.st;
  const V = (A.views = {});
  const SH = (A.sheets = {});
  const ACT = (A.actions = {});

  /* ---------- A. Registration and onboarding ---------- */
  V.onboarding = () => {
    const s = st(), o = (s.ui.onb ||= s.enrolment
      ? { step: 2, nickname: s.me.nickname, gender: s.me.gender, cats: [...s.enrolment.categories], pathway: s.enrolment.pathway, city: s.me.city, postcode: s.me.postcode, edit: true }
      : { step: 1, nickname: "", gender: "F", cats: [], pathway: null, city: "Birmingham", postcode: "B23" });
    const suggested = o.cats.length ? A.N.suggestPathway(o.cats, A.cats()) : null;
    const pw = o.pathway || suggested;
    const steps = `<div class="steps" aria-label="Step ${o.step} of 4">${[1, 2, 3, 4].map((n) => `<i class="${n <= o.step ? "on" : ""}"></i>`).join("")}</div>`;
    let body = "";
    if (o.step === 1) body = `
      <div><h1>Welcome. Let's set you up.</h1><p class="muted" style="margin-top:8px">You're signed in with your MyNLP account, so there's no new password. This takes about two minutes.</p></div>
      <label class="field">What should we call you in the community?<input id="nick" value="${esc(o.nickname)}" autocomplete="nickname" placeholder="A first name or nickname"></label>
      <div class="field" role="group" aria-label="Gender"><span style="font-weight:600;font-size:14px">Gender <span class="tiny">(used only for accountability partners)</span></span>
      <div class="pick">${[["F", "Female"], ["M", "Male"]].map(([v, l]) => `<label class="${o.gender === v ? "on" : ""}"><input type="radio" name="g" value="${v}" ${o.gender === v ? "checked" : ""} data-act="onbGender">${l}</label>`).join("")}</div></div>
      <button class="btn primary block" data-act="onbNext">Continue</button>`;
    if (o.step === 2) body = `
      <div><h1>${o.edit ? "Update your categories" : "Which describe you?"}</h1><p class="muted" style="margin-top:8px">Choose all that apply. You can change these any time and you keep all your progress.</p></div>
      <div class="pick" role="group" aria-label="Singles categories">${A.cats().filter((c) => c.active).sort((a, b) => a.order - b.order).map((c) => `<label class="${o.cats.includes(c.id) ? "on" : ""}" title="${esc(c.hint)}"><input type="checkbox" value="${esc(c.id)}" ${o.cats.includes(c.id) ? "checked" : ""} data-act="onbCat">${esc(c.label)}</label>`).join("")}</div>
      <div class="row">${o.edit ? `<button class="btn" data-act="onbCancel">Cancel</button>` : `<button class="btn" data-act="onbBack">Back</button>`}<button class="btn primary grow1" data-act="onbNext" ${o.cats.length ? "" : "disabled"}>Continue</button></div>`;
    if (o.step === 3) body = `
      <div><h1>Your pathway</h1><p class="muted" style="margin-top:8px">We've suggested one from your choices. Every pathway gets the full programme: learning, self-discovery, your personal plan, communities, mentors, devotionals and gatherings.</p></div>
      <div class="stack">${st().config.pathways.map((p) => `<button class="opt ${p.id === pw ? "on" : ""}" data-act="onbPath" data-id="${p.id}"><strong>${esc(p.label)}</strong>${p.id === suggested ? ` <span class="chip gold">Suggested</span>` : ""}<br><span class="muted small">${esc(p.description)}</span></button>`).join("")}</div>
      <div class="row"><button class="btn" data-act="onbBack">Back</button><button class="btn primary grow1" data-act="onbNext">Continue</button></div>`;
    if (o.step === 4) body = `
      <div><h1>Where are you based?</h1><p class="muted" style="margin-top:8px">We use this to place you in your city community and find gatherings nearby. Your postcode is never shown to other members.</p></div>
      <label class="field">Town or city<input id="city" value="${esc(o.city)}" autocomplete="address-level2"></label>
      <label class="field">Postcode area<input id="pc" value="${esc(o.postcode)}" placeholder="For example B23" autocomplete="postal-code"></label>
      <div class="notice">${ic("lock", 18)}<span>Your answers in self-discovery and anything you share with a counsellor stay private. Leaders only see what they need for their role.</span></div>
      <div class="row"><button class="btn" data-act="onbBack">Back</button><button class="btn primary grow1" data-act="onbFinish">${o.edit ? "Save changes" : "Enter the Playroom"}</button></div>`;
    return `<div class="onb"><section class="art"><div><img class="logo" src="logo-white.png" alt="Next Level"><div class="small" style="opacity:.8;margin-top:10px;letter-spacing:.08em;font-weight:600">SINGLES · SIGNS IN WITH MyNLP</div></div>
      <div><h1>Grow whole. Belong deeply. Walk your path.</h1><p style="margin-top:14px">A home for single Christians to discover who they are, grow in every area of life, and find community, with or without marriage in view.</p></div>
      <figure class="photo"><img src="couple.jpg" alt="A smiling couple talking together on a sofa" width="1400" height="933"></figure>
      <p class="small" style="opacity:.8">Demo with invented sample data</p></section>
      <section class="form">${steps}${body}</section></div>`;
  };
  function scene() {
    return `<svg class="scene" viewBox="0 0 400 220" role="img" aria-label="A circle of people around a warm light" style="width:100%;max-width:440px">
      <defs><radialGradient id="glow"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>
      <circle cx="200" cy="130" r="110" fill="url(#glow)" opacity=".55"/>
      <ellipse cx="200" cy="196" rx="170" ry="16" fill="#00000030"/>
      ${[[70, 150, "#d4d4d8"], [130, 130, "#eb1b24"], [200, 120, "#ffffff"], [270, 130, "#d4d4d8"], [330, 150, "#a1a1aa"]].map(([x, y, c], i) => `<g><circle cx="${x}" cy="${y - 34}" r="${14 + (i === 2 ? 3 : 0)}" fill="${c}"/><path d="M${x - 24} ${y + 36}c0-26 10-42 24-42s24 16 24 42z" fill="${c}" opacity=".92"/></g>`).join("")}
      <path d="M200 40l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#fff"/></svg>`;
  }
  ACT.onbGender = (el) => { st().ui.onb.gender = el.value; A.render(); };
  ACT.onbCat = (el) => { const o = st().ui.onb; o.cats = el.checked ? [...o.cats, el.value] : o.cats.filter((x) => x !== el.value); o.pathway = null; A.render(); };
  ACT.onbPath = (el) => { st().ui.onb.pathway = el.dataset.id; A.render(); };
  ACT.onbBack = () => { st().ui.onb.step--; A.render(); };
  ACT.onbCancel = () => { st().ui.onb = null; st().ui.editing = false; A.go("me"); };
  ACT.onbNext = () => {
    const o = st().ui.onb;
    if (o.step === 1) { o.nickname = document.getElementById("nick").value.trim(); if (!o.nickname) return A.toast("Add a name or nickname"); }
    if (o.step === 3 && !o.pathway) o.pathway = A.N.suggestPathway(o.cats, A.cats());
    o.step++; A.render();
  };
  ACT.onbFinish = () => {
    const o = st().ui.onb, s = st();
    o.city = document.getElementById("city").value.trim(); o.postcode = document.getElementById("pc").value.trim().toUpperCase();
    s.me.nickname = o.nickname; s.me.gender = o.gender;
    try { A.enrol(o.cats, o.pathway || A.N.suggestPathway(o.cats, A.cats()), o.city, o.postcode); } catch (e) { return A.toast(e.message); }
    const edit = o.edit; s.ui.onb = null; s.ui.editing = false; A.save();
    A.go(edit ? "me" : "home"); A.toast(edit ? "Saved. Your history is kept." : `Welcome, ${s.me.nickname}`);
  };

  /* ---------- B. My Singles dashboard ---------- */
  V.home = () => {
    const s = st(), pip = A.pipPercent(), items = A.pipItems(), ms = A.milestones(), pw = A.pathway();
    const dayN = s.devo["d-30"].length + 1, devoDone = s.devo["d-30"].includes(A.today());
    const word = A.S.devotional30[Math.min(29, s.devo["d-30"].length - (devoDone ? 1 : 0))];
    const next = nextSteps();
    const upcoming = [...s.bookings.filter((b) => b.status === "booked").map((b) => ({ at: b.at, title: `${b.kind} with ${A.mentor(b.mentorId)?.name}`, sub: b.mode === "virtual" ? "Video call" : "In person", ico: "users", go: "mentors" })),
      ...s.regs.map((id) => A.event(id)).filter((e) => e && !e.past).map((e) => ({ at: e.at, title: e.title, sub: e.area, ico: "cal", go: "events" })),
      ...s.config.live.map((l) => ({ at: l.at, title: l.title, sub: `Live with ${l.host}`, ico: "play", go: "learn" }))]
      .filter((x) => new Date(x.at) >= A.now()).sort((a, b) => new Date(a.at) - new Date(b.at)).slice(0, 4);
    const ev = A.eligibility();
    const outstanding = items.filter((i) => i.type === "assignment" && i.progress < 1);
    return `
    <section class="hero">
      <div><div class="kicker">${A.fmtDay(s.now)}</div><h1>Hello, ${esc(s.me.nickname)}</h1>
      <p>${esc(A.stage())} · ${esc(s.enrolment.categories.map(A.catLabel).join(", "))}</p>
      <div class="row" style="margin-top:12px;gap:8px"><span class="chip">${esc(pw?.label)}</span><span class="chip">${s.communities.length} communities</span></div></div>
      ${ring(pip, `${pip}%`, "your programme")}
    </section>
    <div class="cols" style="margin-top:20px">
      <div class="grid">
        <div class="card"><div class="head"><h3>Today's word</h3><span class="chip gold">Day ${Math.min(30, dayN - (devoDone ? 1 : 0))} of 30</span></div>
          <div class="word"><p style="font-size:19px;font-weight:700">${esc(word)}</p><p class="muted small" style="margin-top:4px">30-day devotional: Whole in Him</p></div>
          <div class="row" style="margin-top:14px"><button class="btn ${devoDone ? "" : "primary"}" data-act="devo" data-id="d-30">${devoDone ? `${ic("check", 18)} Done today` : "Read and check in"}</button><a class="btn ghost" href="#grow">See my plan ${ic("arrow", 16)}</a></div></div>
        <div class="card"><h3>Your next steps</h3><ul class="list">${next.map((n) => `<li><span class="ico ${n.tone || ""}">${ic(n.ico)}</span><div class="grow1"><strong>${esc(n.title)}</strong><div class="tiny">${esc(n.why)}</div></div><button class="btn sm" data-act="${n.act}" data-id="${esc(n.id || "")}">${esc(n.cta)}</button></li>`).join("") || `<li><span class="ico ok">${ic("check")}</span><div>You're all caught up. Well done.</div></li>`}</ul></div>
        <div class="card"><h3>Your journey</h3><div class="milestones">${ms.map((m) => `<div class="${m.r ? "r" : ""}"><i></i>${esc(m.label)}</div>`).join("")}</div></div>
        ${outstanding.length ? `<div class="card"><h3>Outstanding work</h3><ul class="list">${outstanding.map((i) => `<li><span class="ico gold">${ic("upload")}</span><div class="grow1"><strong>${esc(i.title.replace("Assignment: ", ""))}</strong><div class="tiny">Text, audio, video, picture, PDF or Word</div></div><button class="btn sm" data-act="openAssign" data-id="${i.id}">Submit</button></li>`).join("")}</ul></div>` : ""}
      </div>
      <div class="grid">
        <div class="card"><h3>Coming up</h3>${upcoming.length ? `<ul class="list">${upcoming.map((u) => `<li><span class="ico">${ic(u.ico, 18)}</span><div class="grow1"><strong class="small">${esc(u.title)}</strong><div class="tiny">${A.fmtWhen(u.at)} · ${esc(u.sub)}</div></div></li>`).join("")}</ul>` : `<p class="muted small">Nothing booked yet. Find a gathering or a mentor.</p>`}</div>
        ${ev && s.enrolment.pathway === "seeking-marriage" ? `<a class="card tint" href="#readiness" style="text-decoration:none;color:inherit"><div class="head"><h3 style="margin:0">Dating readiness</h3>${ev.status === "eligible" ? `<span class="chip ok">Ready</span>` : `<span class="chip">${ev.reasons.filter((r) => r.met).length} of ${ev.reasons.length}</span>`}</div><p class="small muted">Optional. See what's left before you can choose to join Dating &amp; Matchmaking.</p></a>`
        : `<div class="card tint"><h3>${esc(pw?.label)}</h3><p class="small muted">${esc(pw?.description)}</p></div>`}
        <div class="card"><h3>Achievements</h3><div class="row" style="gap:8px">${achievements().map((a) => `<span class="chip ${a.r ? "gold" : ""}" style="${a.r ? "" : "opacity:.55"}">${ic(a.r ? "spark" : "lock", 14)} ${esc(a.t)}</span>`).join("")}</div></div>
      </div>
    </div>`;
  };
  function nextSteps() {
    const s = st(), out = [];
    const firstA = s.config.assessments.find((a) => a.published && !A.baseline(a.id));
    if (firstA) out.push({ ico: "compass", title: `Discover: ${firstA.title}`, why: `${firstA.minutes} minutes · shapes your personal plan`, act: "openAssess", id: firstA.id, cta: "Start" });
    const re = s.config.assessments.find((a) => A.canReassess(a.id) && !A.followUp(a.id));
    if (re) out.push({ ico: "chart", tone: "gold", title: `Reassess: ${re.title}`, why: "See how you've grown", act: "openAssess", id: re.id, cta: "Start" });
    const sf = A.course("singles-foundations");
    const nextL = sf.lessons.find((l) => !s.lessons[l.id]);
    if (nextL) out.push({ ico: "book", title: nextL.title, why: `Singles Foundations · ${nextL.mins} min`, act: "openLesson", id: nextL.id, cta: "Open" });
    if (!s.circleJoined) out.push({ ico: "users", title: "Join a growth circle", why: "4 to 6 people who walk with you", act: "nav", id: "community", cta: "View" });
    if (!s.regs.length) out.push({ ico: "cal", title: "Find a gathering near you", why: "Meet people in person", act: "nav", id: "events", cta: "View" });
    if (!s.bookings.length) out.push({ ico: "heart", title: "Book a mentor conversation", why: "Someone to walk with you", act: "nav", id: "mentors", cta: "View" });
    return out.slice(0, 3);
  }
  function achievements() {
    const s = st();
    return [
      { t: "First discovery", r: s.config.assessments.some((a) => A.baseline(a.id)) },
      { t: "7-day devotional streak", r: s.devo["d-30"].length >= 7 },
      { t: "Foundations complete", r: A.courseDone(A.course("singles-foundations")) },
      { t: "In a circle", r: s.circleJoined },
      { t: "First gathering", r: s.regs.length > 0 },
      { t: "Grown since baseline", r: s.config.assessments.some((a) => A.followUp(a.id)) },
    ];
  }

  /* ---------- C. Self-discovery and assessment centre ---------- */
  V.discover = () => {
    const s = st(), list = s.config.assessments.filter((a) => a.published);
    const done = list.filter((a) => A.baseline(a.id)).length;
    const areas = [...new Set(list.map((a) => a.area))];
    return `${growTabs("discover")}
    <div class="head"><div><h1>Self-discovery</h1><p class="muted">${done} of ${list.length} complete. Your answers are private to you.</p></div></div>
    <div class="notice" style="margin-bottom:18px">${ic("info", 18)}<span>These are reflection tools, not medical or psychological diagnoses. Preferences are your choices, never deficits. If something brings up distress, you can talk to a counsellor from the Mentors page.</span></div>
    ${areas.map((ar) => `<h2 style="margin:22px 0 12px">${esc(ar)}</h2><div class="cols3">${list.filter((a) => a.area === ar).map(assessCard).join("")}</div>`).join("")}`;
  };
  function assessCard(a) {
    const b = A.baseline(a.id), f = A.followUp(a.id), r = A.latest(a.id), opens = A.reassessOpensOn(a.id);
    const tag = !b ? `<span class="chip">${a.minutes} min</span>` : r.band ? `<span class="chip ${r.band === "A strength" ? "ok" : r.band === "Developing" ? "gold" : "wine"}">${esc(r.band)}</span>` : r.top ? `<span class="chip wine">${esc(r.top)}</span>` : `<span class="chip ok">Saved</span>`;
    let action = !b ? `<button class="btn primary sm" data-act="openAssess" data-id="${a.id}">Start</button>` : `<button class="btn sm" data-act="viewResult" data-id="${a.id}">Results</button>`;
    if (b && a.kind === "likert") action += f ? `<button class="btn sm" data-act="openCompare" data-id="${a.id}">Compare</button>` : A.canReassess(a.id) ? `<button class="btn primary sm" data-act="openAssess" data-id="${a.id}">Reassess</button>` : `<span class="tiny">Reassess from ${A.fmtDate(opens)}</span>`;
    return `<div class="card"><div class="head" style="margin-bottom:6px"><h3 style="margin:0">${esc(a.title)}</h3>${tag}</div><p class="small muted" style="min-height:2.6em">${esc(a.blurb)}</p><div class="row" style="margin-top:12px;gap:8px">${action}</div></div>`;
  }
  ACT.openAssess = (el) => A.openSheet({ type: "assess", id: el.dataset.id, i: 0, answers: [] });
  ACT.viewResult = (el) => A.openSheet({ type: "assess", id: el.dataset.id, view: true });
  ACT.openCompare = (el) => A.openSheet({ type: "compare", id: el.dataset.id });
  SH.assess = (sh) => {
    const a = A.assessment(sh.id);
    if (sh.view || sh.result) {
      const r = sh.result || A.latest(sh.id);
      return { title: a.title, body: resultBody(a, r) + `<button class="btn primary block" data-act="closeSheet">${sh.result ? "Back to self-discovery" : "Close"}</button>` };
    }
    const q = a.questions[sh.i], total = a.questions.length, isRe = !!A.baseline(a.id);
    const choice = a.kind !== "likert";
    return { title: `${isRe ? "Reassess: " : ""}${a.title}`, body: `
      <div>${bar(Math.round((sh.i / total) * 100), "gold")}<p class="tiny" style="margin-top:6px">Question ${sh.i + 1} of ${total}</p></div>
      <p style="font-size:19px;font-weight:700">${esc(q.t)}</p>
      ${choice ? `<div class="stack">${q.options.map((o, i) => `<button class="opt ${sh.answers[sh.i] === i ? "on" : ""}" data-act="answer" data-v="${i}">${esc(o)}</button>`).join("")}</div>`
      : `<div><div class="likert" role="group" aria-label="Rate from 1, not like me, to 5, very like me">${[1, 2, 3, 4, 5].map((v) => `<button class="${sh.answers[sh.i] === v ? "on" : ""}" data-act="answer" data-v="${v}" aria-label="${v}">${v}</button>`).join("")}</div><div class="likert-l"><span>Not like me</span><span>Very like me</span></div></div>`}
      <div class="row">${sh.i > 0 ? `<button class="btn" data-act="qBack">Back</button>` : ""}<span class="grow1"></span><span class="tiny">${ic("lock", 14)} Private to you</span></div>` };
  };
  function resultBody(a, r) {
    if (a.kind === "likert") return `<div class="card gold"><p class="tiny">Your reflection · ${A.fmtDate(r.at)} · ${r.stage}</p><p style="font-size:22px;font-weight:800;margin:4px 0">${esc(r.band)}</p>${bar(r.score, "gold")}<p style="margin-top:12px">${esc(r.text)}</p></div>${recsBlock(r.recs)}<p class="tiny">This is a reflection, not a diagnosis. Instrument version ${r.version}, pending specialist review.</p>`;
    if (a.kind === "choice") return `<div class="card gold"><p class="tiny">Your love language</p><p style="font-size:22px;font-weight:800;margin:4px 0">${esc(r.top)}</p><p class="small muted">Then ${esc(r.second)}</p><p style="margin-top:12px">${esc(r.text)}</p></div>${recsBlock(r.recs)}`;
    return `<div class="card gold"><p class="tiny">Your preferences</p><ul class="list">${r.prefs.map((p, i) => `<li><div class="grow1"><span class="tiny">${esc(a.questions[i].t)}</span><br><strong>${esc(p)}</strong></div></li>`).join("")}</ul><p style="margin-top:12px">${esc(r.text)}</p></div>`;
  }
  const recsBlock = (recs) => recs?.length ? `<div><h3 style="margin-bottom:8px">Added to your personal plan</h3><ul class="list">${recs.filter((x) => A.S.catalogue[x]).map((x) => `<li><span class="ico">${ic(typeIco(A.S.catalogue[x].type), 18)}</span><span>${esc(A.S.catalogue[x].title)}</span></li>`).join("")}</ul></div>` : "";
  ACT.answer = (el) => {
    const sh = st().ui.sheet, a = A.assessment(sh.id);
    sh.answers[sh.i] = Number(el.dataset.v);
    if (sh.i < a.questions.length - 1) { sh.i++; return A.renderSheet(); }
    sh.result = A.submitAssessment(sh.id, sh.answers); sh.result.at = st().now; sh.result.version = a.version;
    A.save(); A.render(); A.toast("Saved. Your plan has been updated.");
  };
  ACT.qBack = () => { st().ui.sheet.i--; A.renderSheet(); };
  SH.compare = (sh) => {
    const a = A.assessment(sh.id), b = A.baseline(sh.id), f = A.followUp(sh.id), d = f.score - b.score;
    return { title: `Your growth: ${a.title}`, body: `
      <div class="compare">${[["Baseline", b], ["Follow-up", f]].map(([l, r]) => `<div class="r"><span>${l}<br><span class="tiny">${A.fmtDate(r.at)}</span></span><div>${bar(r.score, l === "Baseline" ? "" : "gold")}<span class="tiny">${esc(r.band)}</span></div></div>`).join("")}</div>
      <div class="card ${d >= 0 ? "gold" : "tint"}"><p style="font-weight:700">${d > 0 ? `You've grown by ${d} points.` : d === 0 ? "You've held steady." : "This area feels harder right now, and that's okay."}</p><p class="small muted" style="margin-top:6px">${d < 0 ? "Seasons change. Consider talking with a mentor; your plan now includes extra support." : "Keep going. Your plan has been refreshed from your latest answers."}</p></div>
      <button class="btn primary block" data-act="closeSheet">Close</button>` };
  };

  /* ---------- D. Personal Improvement Programme ---------- */
  const typeIco = (t) => ({ lesson: "book", practice: "spark", devotional: "heart", assignment: "upload", support: "users", community: "users" })[t] || "spark";
  const growTabs = (on) => `<nav class="seg" aria-label="Grow sections" style="margin-bottom:18px">${[["grow", "My plan"], ["discover", "Self-discovery"], ["learn", "Learning"]].map(([h, l]) => `<a href="#${h}" class="${on === h ? "on" : ""}">${l}</a>`).join("")}</nav>`;
  V.grow = () => {
    const s = st(), items = A.pipItems(), pip = A.pipPercent();
    const groups = [["Daily", items.filter((i) => i.freq === "daily")], ["Weekly", items.filter((i) => i.freq === "weekly")], ["Lessons and assignments", items.filter((i) => i.freq === "once" && ["lesson", "assignment"].includes(i.type))], ["Connection and support", items.filter((i) => ["support", "community"].includes(i.type))]];
    const d30 = s.devo["d-30"].length;
    return `${growTabs("grow")}
    <div class="head"><div><h1>My personal plan</h1><p class="muted">Built from your categories, pathway and self-discovery. It updates as you grow.</p></div></div>
    <div class="cols"><div class="grid">
      <div class="card"><div class="row between"><div><p class="tiny">Programme complete</p><p style="font-size:30px;font-weight:800;line-height:1">${pip}%</p></div><span class="chip wine">${items.length} activities</span></div><div style="margin-top:12px">${bar(pip)}</div></div>
      ${groups.filter(([, g]) => g.length).map(([t, g]) => `<div class="card"><h3>${t}</h3><ul class="list">${g.map(pipRow).join("")}</ul></div>`).join("")}
    </div><div class="grid">
      <div class="card gold"><h3>30-day devotional</h3><p class="small muted">Whole in Him · ${d30} of 30 days</p><div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin:12px 0">${Array.from({ length: 30 }, (_, i) => `<i style="height:14px;border-radius:4px;background:${i < d30 ? "var(--gold)" : "var(--surface)"}"></i>`).join("")}</div>
        <button class="btn ${s.devo["d-30"].includes(A.today()) ? "" : "primary"} block" data-act="devo" data-id="d-30">${s.devo["d-30"].includes(A.today()) ? "Done today" : `Check in: day ${Math.min(30, d30 + 1)}`}</button></div>
      <div class="card"><h3>90-day journey: Rooted</h3><p class="small muted">${s.devo["d-90"].length} of 90 days</p><div style="margin:10px 0">${bar(Math.round((s.devo["d-90"].length / 90) * 100), "gold")}</div><button class="btn block" data-act="devo" data-id="d-90">${s.devo["d-90"].includes(A.today()) ? "Done today" : s.devo["d-90"].length ? "Check in" : "Start the 90-day journey"}</button></div>
      <div class="card"><div class="head"><h3 style="margin:0">My goals</h3></div><ul class="list">${s.goals.map((g) => `<li><button class="check ${g.done ? "on" : ""}" data-act="goal" data-id="${g.id}" aria-label="${g.done ? "Mark not done" : "Mark done"}: ${esc(g.text)}">${ic("check", 16)}</button><span class="grow1 ${g.done ? "muted" : ""}">${esc(g.text)}</span></li>`).join("")}</ul>
        <form class="row" style="margin-top:10px" data-form="addGoal"><input name="t" placeholder="Add a personal goal" aria-label="New goal"><button class="btn sm">${ic("plus", 16)}</button></form></div>
      <div class="card"><h3>Weekly check-in</h3>${s.checkins[0] ? `<p class="small muted">Last check-in ${A.fmtDate(s.checkins[0].at)}: ${esc(s.checkins[0].mood)}</p>` : `<p class="small muted">A short, private reflection on your week.</p>`}<button class="btn block" style="margin-top:10px" data-act="openCheckin">Check in</button></div>
    </div></div>`;
  };
  function pipRow(i) {
    const s = st(), p = Math.round(i.progress * 100);
    let ctl;
    if (i.type === "practice") ctl = `<button class="check ${A.practicedToday(i.id) ? "on" : ""}" data-act="practice" data-id="${i.id}" aria-label="Done ${i.freq === "daily" ? "today" : "this week"}: ${esc(i.title)}">${ic("check", 16)}</button>`;
    else if (i.type === "lesson") ctl = `<button class="btn sm" data-act="openLesson" data-id="${i.ref}">${i.progress ? "Review" : "Open"}</button>`;
    else if (i.type === "assignment") ctl = i.progress ? `<span class="chip ok">Submitted</span>` : `<button class="btn sm" data-act="openAssign" data-id="${i.id}">Submit</button>`;
    else if (i.type === "devotional") ctl = `<span class="chip gold">${s.devo[i.ref].length} days</span>`;
    else ctl = i.progress ? `<span class="chip ok">Done</span>` : `<a class="btn sm" href="#${i.type === "support" ? "mentors" : i.id === "g-circle" ? "community" : "events"}">View</a>`;
    const sub = i.type === "practice" ? `${(s.practice[i.id] || []).length} times so far · counts as done at ${i.freq === "daily" ? 7 : 2}` : { lesson: "Lesson", assignment: "Practical assignment", devotional: "Devotional", support: "Support", community: "Community" }[i.type];
    return `<li><span class="ico ${p >= 100 ? "ok" : ""}">${ic(p >= 100 ? "check" : typeIco(i.type), 18)}</span><div class="grow1"><strong class="small">${esc(i.title)}</strong><div class="tiny">${esc(sub)}</div></div>${ctl}</li>`;
  }
  ACT.practice = (el) => { A.togglePractice(el.dataset.id); A.save(); A.render(); };
  ACT.devo = (el) => {
    const d = st().devo[el.dataset.id];
    if (d.includes(A.today())) return A.toast("Already done today. Come back tomorrow.");
    d.push(A.today()); A.log(`Devotional check-in (${el.dataset.id})`); A.save(); A.render(); A.toast("Checked in. Well done.");
  };
  ACT.goal = (el) => { const g = st().goals.find((x) => x.id === el.dataset.id); g.done = !g.done; A.save(); A.render(); };
  A.forms = { addGoal: (f) => { const t = f.t.value.trim(); if (!t) return; st().goals.push({ id: A.uid("g"), text: t, done: false }); A.save(); A.render(); } };
  ACT.openCheckin = () => A.openSheet({ type: "checkin" });
  SH.checkin = () => ({ title: "Weekly check-in", body: `
    <p class="muted">Private to you. Optional: ask for pastoral care if you'd like someone to reach out.</p>
    <div class="field" role="group" aria-label="How was your week"><span style="font-weight:600;font-size:14px">How was your week?</span><div class="pick">${["Flourishing", "Steady", "Stretched", "Struggling"].map((m, i) => `<label class="${i === 1 ? "on" : ""}"><input type="radio" name="mood" value="${m}" ${i === 1 ? "checked" : ""} data-act="pickRadio">${m}</label>`).join("")}</div></div>
    <label class="field">One thing you're grateful for<textarea id="ci-note" style="min-height:80px"></textarea></label>
    <label class="row small" style="align-items:flex-start"><input type="checkbox" id="ci-care" style="width:22px;height:22px;accent-color:var(--wine)"> I'd like someone from pastoral care to contact me</label>
    <button class="btn primary block" data-act="saveCheckin">Save check-in</button>` });
  ACT.pickRadio = (el) => { el.closest(".pick").querySelectorAll("label").forEach((l) => l.classList.toggle("on", l.contains(el))); };
  ACT.saveCheckin = () => {
    const mood = document.querySelector("input[name=mood]:checked")?.value, care = document.getElementById("ci-care").checked;
    st().checkins.unshift({ at: st().now, mood, note: document.getElementById("ci-note").value, care });
    if (care) { A.log("Pastoral care requested from wellbeing check-in", "", st().me.nickname); st().notifications.unshift({ id: A.uid("n"), at: st().now, text: "Thank you. Someone from pastoral care will contact you within 2 days.", read: false }); }
    A.closeSheet(); A.save(); A.render(); A.toast("Check-in saved");
  };
  ACT.openAssign = (el) => A.openSheet({ type: "assign", item: el.dataset.id, kind: "text" });
  SH.assign = (sh) => {
    const it = A.S.catalogue[sh.item];
    return { title: it.title.replace("Assignment: ", ""), body: `
      <p class="muted">Take your time. Your trainer or mentor will review it and may leave feedback.</p>
      <nav class="seg" aria-label="Submission type">${[["text", "Write"], ["audio", "Audio"], ["video", "Video"], ["image", "Picture"], ["doc", "PDF or Word"]].map(([k, l]) => `<button class="${sh.kind === k ? "on" : ""}" data-act="assignKind" data-id="${k}">${l}</button>`).join("")}</nav>
      ${sh.kind === "text" ? `<label class="field">Your response<textarea id="as-text" placeholder="Write freely..."></textarea></label>` : `<label class="field">Choose a file<input type="file" id="as-file" accept="${{ audio: "audio/*", video: "video/*", image: "image/*", doc: ".pdf,.doc,.docx" }[sh.kind]}" style="padding:10px;border:1px dashed var(--line);border-radius:12px"></label><p class="tiny">Files up to 200 MB. In the live product they're checked and stored privately (shared files component RC-18). In this demo only the file name is kept.</p>`}
      <button class="btn primary block" data-act="submitAssign">Submit assignment</button>` };
  };
  ACT.assignKind = (el) => { st().ui.sheet.kind = el.dataset.id; A.renderSheet(); };
  ACT.submitAssign = () => {
    const sh = st().ui.sheet, text = document.getElementById("as-text")?.value.trim(), f = document.getElementById("as-file")?.files?.[0];
    if (sh.kind === "text" && !text) return A.toast("Write something first");
    if (sh.kind !== "text" && !f) return A.toast("Choose a file first");
    st().assignments.push({ id: A.uid("as"), item: sh.item, title: A.S.catalogue[sh.item].title, kind: sh.kind, text: text || "", file: f ? { name: f.name, size: f.size, type: f.type } : null, at: st().now, status: "Awaiting review" });
    A.log(`Submitted ${A.S.catalogue[sh.item].title}`); A.closeSheet(); A.save(); A.render(); A.toast("Submitted. Your trainer will review it.");
  };

  /* ---------- E. Learning and development ---------- */
  V.learn = () => {
    const s = st(), cats = [...new Set(s.config.courses.map((c) => c.category))];
    const f = s.ui.learnCat || "All";
    const list = s.config.courses.filter((c) => f === "All" || c.category === f);
    return `${growTabs("learn")}
    <div class="head"><div><h1>Learning</h1><p class="muted">Courses, recorded teaching and live sessions.</p></div></div>
    <nav class="seg" aria-label="Course categories" style="margin-bottom:16px">${["All", ...cats].map((c) => `<button class="${f === c ? "on" : ""}" data-act="learnCat" data-id="${esc(c)}">${esc(c)}</button>`).join("")}</nav>
    <div class="cols"><div class="cols3" style="align-content:start">${list.map((c) => { const p = A.coursePct(c); return `<div class="card"><div class="row between" style="margin-bottom:6px"><span class="chip">${esc(c.category)}</span>${c.compulsory ? `<span class="chip wine">Core</span>` : ""}</div><h3>${esc(c.title)}</h3><p class="tiny">${c.lessons.length} lessons · ${c.lessons.reduce((t, l) => t + l.mins, 0)} min</p><div style="margin:12px 0 6px">${bar(p)}</div><div class="row between"><span class="tiny">${p}% complete</span><button class="btn sm ${p ? "" : "primary"}" data-act="openCourse" data-id="${c.id}">${p === 100 ? "Review" : p ? "Continue" : "Start"}</button></div></div>`; }).join("")}</div>
    <div class="grid"><div class="card"><h3>Live sessions</h3><ul class="list">${s.config.live.map((l) => `<li><span class="ico gold">${ic("play", 18)}</span><div class="grow1"><strong class="small">${esc(l.title.replace("Live: ", ""))}</strong><div class="tiny">${A.fmtWhen(l.at)} · ${esc(l.host)}</div></div><button class="btn sm" data-act="remind" data-id="${l.id}">${(s.ui.reminded || []).includes(l.id) ? "Reminder set" : "Remind me"}</button></li>`).join("")}</ul></div>
    <div class="card tint"><h3>Recorded teaching</h3><p class="small muted">Every live session is recorded and added to its course within 48 hours.</p></div></div></div>`;
  };
  ACT.learnCat = (el) => { st().ui.learnCat = el.dataset.id; A.render(); };
  ACT.remind = (el) => { const r = (st().ui.reminded ||= []); if (!r.includes(el.dataset.id)) r.push(el.dataset.id); A.render(); A.toast("We'll remind you 1 hour before"); };
  ACT.openCourse = (el) => A.openSheet({ type: "course", id: el.dataset.id });
  SH.course = (sh) => {
    const c = A.course(sh.id);
    return { title: c.title, body: `<div>${bar(A.coursePct(c))}<p class="tiny" style="margin-top:6px">${A.coursePct(c)}% complete</p></div>
      <ul class="list">${c.lessons.map((l, i) => `<li><span class="ico ${st().lessons[l.id] ? "ok" : ""}">${ic(st().lessons[l.id] ? "check" : l.kind === "reading" || l.kind === "worksheet" ? "book" : "play", 18)}</span><div class="grow1"><strong class="small">${i + 1}. ${esc(l.title)}</strong><div class="tiny">${esc(l.kind)} · ${l.mins} min</div></div><button class="btn sm" data-act="openLesson" data-id="${l.id}">Open</button></li>`).join("")}</ul>` };
  };
  ACT.openLesson = (el) => A.openSheet({ type: "lesson", id: el.dataset.id });
  SH.lesson = (sh) => {
    const l = A.lessonById(sh.id), done = st().lessons[l.id];
    return { title: l.title, body: `
      <div style="aspect-ratio:16/9;border-radius:16px;background:linear-gradient(135deg,var(--wine),var(--wineDeep));display:grid;place-items:center;color:#fff">${l.kind === "reading" || l.kind === "worksheet" ? `<div style="text-align:center">${ic("book", 40)}<p class="small" style="margin-top:6px">${esc(l.kind)} · ${l.mins} min</p></div>` : `<div style="text-align:center"><span style="display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#ffffff30">${ic("play", 30)}</span><p class="small" style="margin-top:8px">${esc(l.kind)} · ${l.mins} min · sample</p></div>`}</div>
      <p class="tiny">${esc(l.course.title)}</p>
      <p>In this ${esc(l.kind)}, we explore ${esc(l.title.toLowerCase())} and what it means for your life today. Pause, reflect, and note one thing to put into practice this week.</p>
      <div class="card tint flat"><strong>Reflect</strong><p class="small muted" style="margin-top:4px">What is one thing God is inviting you to believe or do differently after this lesson?</p></div>
      <button class="btn ${done ? "" : "primary"} block" data-act="lessonDone" data-id="${l.id}">${done ? `${ic("check", 18)} Completed` : "Mark as complete"}</button>` };
  };
  ACT.lessonDone = (el) => {
    const s = st(); s.lessons[el.dataset.id] = !s.lessons[el.dataset.id];
    if (s.lessons[el.dataset.id]) A.log(`Completed lesson ${A.lessonById(el.dataset.id).title}`);
    A.save(); A.render(); A.toast(s.lessons[el.dataset.id] ? "Lesson complete" : "Marked as not complete");
  };

  /* ---------- F. Communities and growth circles ---------- */
  const connectTabs = (on) => `<nav class="seg" aria-label="Connect sections" style="margin-bottom:18px">${[["community", "Communities"], ["mentors", "Mentors and counsellors"]].map(([h, l]) => `<a href="#${h}" class="${on === h ? "on" : ""}">${l}</a>`).join("")}</nav>`;
  V.community = () => {
    const s = st(), mine = s.config.communities.filter((c) => s.communities.includes(c.id)), others = s.config.communities.filter((c) => !s.communities.includes(c.id));
    const sel = s.ui.feed && s.communities.includes(s.ui.feed) ? s.ui.feed : mine.find((c) => c.city)?.id || mine[0]?.id;
    const feed = s.posts.filter((p) => p.community === sel && !s.blocked.includes(p.author)).sort((a, b) => (b.announcement ? 1 : 0) - (a.announcement ? 1 : 0) || new Date(b.at) - new Date(a.at));
    const circle = s.me.gender === "M" ? A.S.circleM : A.S.circle;
    return `${connectTabs("community")}
    <div class="head"><div><h1>Communities</h1><p class="muted">Placed by your city and the categories you chose.</p></div></div>
    <div class="cols"><div class="grid">
      <div class="card"><div class="head"><h3 style="margin:0">Conversation</h3>${mine.length ? `<select aria-label="Choose community" data-act="feedSel" style="width:auto">${mine.map((c) => `<option value="${c.id}" ${c.id === sel ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select>` : ""}</div>
        ${sel ? `<form class="stack" data-form="post" style="margin-bottom:6px"><textarea name="t" placeholder="Share an encouragement or a prayer request" style="min-height:70px" aria-label="New post"></textarea><div class="row between"><span class="tiny">Posting as ${esc(s.me.nickname)}. Be kind; posts are moderated.</span><button class="btn primary sm">Post</button></div></form>
        <div class="feed">${feed.map(postView).join("") || `<p class="empty">No posts yet. Start the conversation.</p>`}</div>` : `<p class="empty">Join a community to see the conversation.</p>`}</div>
    </div><div class="grid">
      <div class="card gold"><h3>Your growth circle</h3>${s.circleJoined ? `<p class="small"><strong>${esc(circle.name)}</strong><br><span class="muted">${esc(circle.meets)} · hosted by ${esc(circle.host)}</span></p><div class="avatars" style="margin:12px 0">${[s.me.nickname, ...circle.members].map(avatar).join("")}</div><p class="small">Accountability partner: <strong>${esc(circle.partner)}</strong> <span class="tiny">(same gender)</span></p><div class="row" style="margin-top:12px"><button class="btn sm" data-act="toast" data-msg="Video room opens 5 minutes before the session">${ic("play", 16)} Join video</button></div>`
        : `<p class="small muted">A small group of 4 to 6 people who meet weekly, pray together and keep each other going.</p><button class="btn primary block" style="margin-top:12px" data-act="joinCircle">Join a circle near me</button>`}</div>
      <div class="card"><h3>My communities</h3><ul class="list">${mine.map((c) => `<li><span class="ico">${ic(c.kind === "Location" ? "pin" : "heart", 18)}</span><div class="grow1"><strong class="small">${esc(c.name)}</strong><div class="tiny">${esc(c.kind)} · ${c.members.toLocaleString("en-GB")} members</div></div></li>`).join("") || `<li class="muted small">None yet.</li>`}</ul></div>
      <div class="card"><h3>Discover more</h3><ul class="list">${others.map((c) => `<li><div class="grow1"><strong class="small">${esc(c.name)}</strong><div class="tiny">${esc(c.desc)}</div></div><button class="btn sm" data-act="joinCom" data-id="${c.id}">Join</button></li>`).join("")}</ul></div>
    </div></div>`;
  };
  function postView(p) {
    return `<div class="post"><div class="row" style="gap:10px;align-items:flex-start">${avatar(p.author)}<div class="grow1"><div class="row" style="gap:6px"><strong class="small">${esc(p.author)}</strong>${p.role ? `<span class="chip wine" style="font-size:11.5px;padding:2px 8px">${esc(p.role)}</span>` : ""}${p.announcement ? `<span class="chip gold" style="font-size:11.5px;padding:2px 8px">Announcement</span>` : ""}<span class="tiny">${A.ago(p.at)}</span></div>
      <p style="margin-top:4px">${esc(p.text)}</p>
      ${p.replies.map((r) => `<div class="row small" style="margin-top:8px;gap:8px;padding-left:10px;border-left:2px solid var(--line)"><strong>${esc(r.author)}</strong><span>${esc(r.text)}</span></div>`).join("")}
      <div class="row" style="gap:4px;margin-top:6px"><button class="btn ghost sm" data-act="reply" data-id="${p.id}">${ic("chat", 16)} Reply</button>${p.author !== st().me.nickname ? `<button class="btn ghost sm" data-act="openReport" data-id="${p.id}" style="color:var(--soft)">${ic("flag", 16)} Report</button>` : ""}</div></div></div></div>`;
  }
  ACT.feedSel = (el) => { st().ui.feed = el.value; A.render(); };
  A.forms.post = (f) => { const t = f.t.value.trim(); if (!t) return; const s = st(); s.posts.unshift({ id: A.uid("p"), community: s.ui.feed && s.communities.includes(s.ui.feed) ? s.ui.feed : s.config.communities.find((c) => s.communities.includes(c.id) && c.city)?.id || s.communities[0], author: s.me.nickname, at: s.now, text: t, replies: [] }); A.save(); A.render(); A.toast("Posted"); };
  ACT.reply = (el) => A.openSheet({ type: "reply", id: el.dataset.id });
  SH.reply = () => ({ title: "Reply", body: `<textarea id="rp" placeholder="Write a reply" aria-label="Reply"></textarea><button class="btn primary block" data-act="sendReply">Send</button>` });
  ACT.sendReply = () => { const t = document.getElementById("rp").value.trim(); if (!t) return; const p = st().posts.find((x) => x.id === st().ui.sheet.id); p.replies.push({ author: st().me.nickname, text: t }); A.closeSheet(); A.save(); A.render(); };
  ACT.openReport = (el) => A.openSheet({ type: "report", id: el.dataset.id });
  SH.report = (sh) => { const p = st().posts.find((x) => x.id === sh.id); return { title: "Report or block", body: `
    <p class="muted">Reports go to the safeguarding team, not the person you report. If anyone is in immediate danger, call 999.</p>
    <label class="field">What's wrong?<select id="rr"><option>Inappropriate or sexual content</option><option>Harassment or bullying</option><option>Asking for money or personal details</option><option>Spam</option><option>I'm worried about someone's safety</option><option>Something else</option></select></label>
    <label class="field">Anything else we should know? (optional)<textarea id="rt" style="min-height:70px"></textarea></label>
    <label class="row small"><input type="checkbox" id="rb" style="width:22px;height:22px;accent-color:var(--wine)"> Also block ${esc(p.author)} so I don't see their posts</label>
    <button class="btn primary block" data-act="sendReport">Send report</button>` }; };
  ACT.sendReport = () => {
    const s = st(), p = s.posts.find((x) => x.id === s.ui.sheet.id);
    s.reports.unshift({ id: A.uid("r"), at: s.now, about: p.author, postId: p.id, excerpt: p.text.slice(0, 80), reason: document.getElementById("rr").value, note: document.getElementById("rt").value, by: s.me.nickname, status: "New" });
    if (document.getElementById("rb").checked) s.blocked.push(p.author);
    A.log("Safeguarding report submitted", "", s.me.nickname); A.closeSheet(); A.save(); A.render(); A.toast("Thank you. The safeguarding team will review this.");
  };
  ACT.joinCircle = () => { st().circleJoined = true; A.log("Joined growth circle"); A.save(); A.render(); A.toast("You're in. First meeting is Tuesday at 8pm."); };
  ACT.joinCom = (el) => { st().communities.push(el.dataset.id); A.log("Joined community", el.dataset.id); A.save(); A.render(); A.toast("Joined"); };

  /* ---------- G. Mentorship and counselling ---------- */
  V.mentors = () => {
    const s = st(), t = s.ui.mType || "All", types = ["All", ...new Set(s.config.mentors.map((m) => m.type))];
    const list = s.config.mentors.filter((m) => t === "All" || m.type === t);
    const mine = s.bookings.slice().sort((a, b) => new Date(a.at) - new Date(b.at));
    return `${connectTabs("mentors")}
    <div class="head"><div><h1>Mentors and counsellors</h1><p class="muted">Spiritual leaders, mentors, counsellors and professionals. One-to-one or group, online or in person.</p></div></div>
    <div class="cols"><div class="grid">
      <nav class="seg" aria-label="Filter by type">${types.map((x) => `<button class="${t === x ? "on" : ""}" data-act="mType" data-id="${esc(x)}">${esc(x)}</button>`).join("")}</nav>
      <div class="cols3">${list.map((m) => `<div class="card"><div class="row" style="gap:12px;align-items:flex-start">${avatar(m.name.replace(/^(Pastor|Dr|Sister|Elder) /, ""))}<div class="grow1"><h3 style="margin:0">${esc(m.name)}</h3><p class="tiny">${esc(m.type)} · ${esc(m.city)}</p></div></div>
        <p class="small" style="margin:10px 0">${esc(m.focus)}</p><div class="row" style="gap:6px"><span class="chip ${m.fee ? "gold" : "ok"}">${A.money(m.fee)}${m.fee ? " / session" : ""}</span>${m.modes.map((x) => `<span class="chip">${x === "virtual" ? "Online" : "In person"}</span>`).join("")}${m.group ? `<span class="chip">Group</span>` : ""}</div>
        <button class="btn primary block" style="margin-top:12px" data-act="openBook" data-id="${m.id}">See times</button></div>`).join("")}</div>
    </div><div class="grid">
      <div class="card"><h3>My appointments</h3>${mine.length ? `<ul class="list">${mine.map((b) => `<li><span class="ico ${b.status === "completed" ? "ok" : ""}">${ic(b.status === "completed" ? "check" : "clock", 18)}</span><div class="grow1"><strong class="small">${esc(b.kind)}</strong><div class="tiny">${esc(A.mentor(b.mentorId)?.name)} · ${A.fmtWhen(b.at)} · ${b.mode === "virtual" ? "Online" : "In person"}${b.fee ? ` · £${b.fee} paid` : ""}</div></div>${b.status === "booked" ? `<button class="btn sm" data-act="cancelBook" data-id="${b.id}">Cancel</button>` : `<span class="chip ok">Done</span>`}</li>`).join("")}</ul>` : `<p class="small muted">No appointments yet.</p>`}</div>
      <div class="notice">${ic("lock", 18)}<span>Counselling notes are kept separately and confidentially. Community leaders and admins can't see them.</span></div>
    </div></div>`;
  };
  ACT.mType = (el) => { st().ui.mType = el.dataset.id; A.render(); };
  ACT.openBook = (el) => { const m = A.mentor(el.dataset.id); A.openSheet({ type: "book", id: m.id, mode: m.modes[0], kind: m.type === "Counsellor" ? "Counselling session" : "Mentoring conversation", group: false }); };
  SH.book = (sh) => {
    const m = A.mentor(sh.id), slots = A.S.slots[m.id] || [];
    const kinds = m.type === "Counsellor" ? ["Counselling session"] : ["Mentoring conversation", ...(m.type.includes("Relationship") || m.type === "Pastoral leader" ? ["Readiness conversation"] : [])];
    const sel = slots.find((x) => x.id === sh.slot);
    return { title: `Book ${m.name}`, body: `
      <div class="field" role="group" aria-label="Session type"><span style="font-weight:600;font-size:14px">Session</span><div class="pick">${kinds.map((k) => `<label class="${sh.kind === k ? "on" : ""}"><input type="radio" name="k" data-act="bookKind" value="${esc(k)}" ${sh.kind === k ? "checked" : ""}>${esc(k)}</label>`).join("")}${m.group ? `<label class="${sh.group ? "on" : ""}"><input type="checkbox" data-act="bookGroup" ${sh.group ? "checked" : ""}>Group session</label>` : ""}</div></div>
      <div class="field" role="group" aria-label="Where"><span style="font-weight:600;font-size:14px">Where</span><div class="pick">${m.modes.map((x) => `<label class="${sh.mode === x ? "on" : ""}"><input type="radio" name="md" data-act="bookMode" value="${x}" ${sh.mode === x ? "checked" : ""}>${x === "virtual" ? "Online video" : `In person, ${esc(m.city)}`}</label>`).join("")}</div></div>
      <div><span style="font-weight:600;font-size:14px">Available times</span><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:8px">${slots.map((x) => `<button class="opt ${sh.slot === x.id ? "on" : ""}" ${x.full ? "disabled style='opacity:.45;text-decoration:line-through'" : ""} data-act="bookSlot" data-id="${x.id}">${A.fmtDay(x.at)}<br><strong>${A.fmtTime(x.at)}</strong>${x.full ? " · full" : ""}</button>`).join("")}</div>
      <p class="tiny" style="margin-top:8px">Time full? <button class="btn ghost sm" data-act="altMentor">Show another ${esc(m.type.toLowerCase())}</button></p></div>
      <div class="row between card flat"><span>${sel ? `${A.fmtWhen(sel.at)}` : "Pick a time"}</span><strong>${A.money(m.fee)}</strong></div>
      ${m.fee ? `<p class="tiny">Payment is taken securely at booking through the NLP checkout (RC-13). Demo: no real payment.</p>` : ""}
      <button class="btn primary block" data-act="confirmBook" ${sel ? "" : "disabled"}>${m.fee ? `Pay £${m.fee} and book` : "Confirm booking"}</button>` };
  };
  ACT.bookKind = (el) => { st().ui.sheet.kind = el.value; A.renderSheet(); };
  ACT.bookGroup = (el) => { st().ui.sheet.group = el.checked; A.renderSheet(); };
  ACT.bookMode = (el) => { st().ui.sheet.mode = el.value; A.renderSheet(); };
  ACT.bookSlot = (el) => { st().ui.sheet.slot = el.dataset.id; A.renderSheet(); };
  ACT.altMentor = () => { const s = st(), m = A.mentor(s.ui.sheet.id), alt = s.config.mentors.find((x) => x.id !== m.id && x.type === m.type) || s.config.mentors.find((x) => x.id !== m.id); s.ui.sheet = { type: "book", id: alt.id, mode: alt.modes[0], kind: alt.type === "Counsellor" ? "Counselling session" : "Mentoring conversation" }; A.renderSheet(); };
  ACT.confirmBook = () => {
    const s = st(), sh = s.ui.sheet, m = A.mentor(sh.id), slot = A.S.slots[m.id].find((x) => x.id === sh.slot);
    s.bookings.push({ id: A.uid("b"), mentorId: m.id, at: slot.at, mode: sh.mode, kind: sh.group ? `${sh.kind} (group)` : sh.kind, status: "booked", fee: m.fee });
    slot.full = true; A.notify("booking", { mentor: m.name, date: A.fmtWhen(slot.at) }); A.log(`Booked ${sh.kind}`, m.name);
    A.closeSheet(); A.save(); A.render(); A.toast("Booked. Confirmation sent.");
  };
  ACT.cancelBook = (el) => { const s = st(); s.bookings = s.bookings.filter((b) => b.id !== el.dataset.id); A.log("Cancelled appointment"); A.save(); A.render(); A.toast("Cancelled"); };

  /* ---------- H. Gatherings and connection centres ---------- */
  V.events = () => {
    const s = st(), t = s.ui.evType || "All";
    const list = s.config.events.filter((e) => !e.past && (t === "All" || e.type === t)).sort((a, b) => new Date(a.at) - new Date(b.at));
    const types = ["All", ...new Set(s.config.events.filter((e) => !e.past).map((e) => e.type))];
    const near = s.config.events.filter((e) => !e.past && e.type === "Connection centre" && e.city.toLowerCase() === (s.me.city || "").toLowerCase() && e.taken < e.capacity)[0];
    const past = s.config.events.filter((e) => e.past && (s.regs.includes(e.id) || true));
    return `<div class="head"><div><h1>Gatherings</h1><p class="muted">Conferences, nights of worship, workshops, socials and local connection centres.</p></div></div>
    ${near && !s.regs.includes(near.id) ? `<div class="hero" style="margin-bottom:20px"><div><div class="kicker">Your nearest connection centre</div><h2 style="font-size:24px;margin:6px 0">${esc(near.title)}</h2><p>${esc(near.area)} · ${A.fmtWhen(near.at)} · ${near.capacity - near.taken} places left</p><button class="btn" style="margin-top:14px;background:#fff;color:var(--wine);border:0" data-act="openEvent" data-id="${near.id}">Join this gathering</button></div><span class="ico" style="width:72px;height:72px;border-radius:20px;background:#ffffff26;color:#fff">${ic("pin", 34)}</span></div>`
      : !near ? `<div class="notice" style="margin-bottom:20px">${ic("info", 18)}<span>There's no connection centre near ${esc(s.me.city || "you")} yet. You stay in your city community, and we'll let you know when one opens.</span></div>` : ""}
    <nav class="seg" aria-label="Filter gatherings" style="margin-bottom:16px">${types.map((x) => `<button class="${t === x ? "on" : ""}" data-act="evType" data-id="${esc(x)}">${esc(x)}</button>`).join("")}</nav>
    <div class="cols3">${list.map(eventCard).join("")}</div>
    <h2 style="margin:28px 0 12px">Past gatherings</h2><div class="cols3">${past.map((e) => `<div class="card flat"><span class="chip">${esc(e.type)}</span><h3 style="margin:8px 0 4px">${esc(e.title)}</h3><p class="tiny">${A.fmtDate(e.at)} · ${esc(e.area)}</p>${s.feedback[e.id] ? `<p class="small" style="margin-top:10px">${ic("check", 14)} Thanks for your feedback (${s.feedback[e.id].rating}/5)</p>` : `<button class="btn sm" style="margin-top:10px" data-act="openFeedback" data-id="${e.id}">Give feedback</button>`}</div>`).join("")}</div>`;
  };
  function eventCard(e) {
    const s = st(), reg = s.regs.includes(e.id), full = e.taken >= e.capacity, left = e.capacity - e.taken;
    return `<div class="card"><div class="row between"><span class="chip ${e.type === "Connection centre" ? "wine" : ""}">${esc(e.type)}</span><span class="chip ${e.price ? "gold" : "ok"}">${A.money(e.price)}</span></div>
      <h3 style="margin:10px 0 4px">${esc(e.title)}</h3><p class="tiny">${A.fmtWhen(e.at)}</p><p class="tiny">${ic("pin", 13)} ${esc(e.area)}</p>
      <div style="margin:12px 0 6px">${bar(Math.round((e.taken / e.capacity) * 100), full ? "gold" : "")}</div><p class="tiny">${full ? "Full: join the waiting list" : `${left} of ${e.capacity} places left`}</p>
      ${reg ? `<div class="row" style="margin-top:12px"><span class="chip ok">${ic("check", 14)} Registered</span><button class="btn ghost sm" data-act="cancelReg" data-id="${e.id}">Cancel</button></div>` : `<button class="btn ${full ? "" : "primary"} block" style="margin-top:12px" data-act="openEvent" data-id="${e.id}">${full ? "Join waiting list" : "Register"}</button>`}</div>`;
  }
  ACT.evType = (el) => { st().ui.evType = el.dataset.id; A.render(); };
  ACT.openEvent = (el) => A.openSheet({ type: "event", id: el.dataset.id, qty: 1, seat: "Any" });
  SH.event = (sh) => {
    const e = A.event(sh.id), full = e.taken >= e.capacity;
    return { title: e.title, body: `
      <div class="stack small"><div class="row">${ic("cal", 18)} ${A.fmtWhen(e.at)}</div><div class="row">${ic("pin", 18)} ${esc(e.area)}</div>${e.host ? `<div class="row">${ic("user", 18)} Hosted by ${esc(e.host)}</div>` : ""}</div>
      ${e.type === "Connection centre" ? `<div class="notice">${ic("lock", 18)}<span>Connection centres often meet in vetted hosts' homes. The exact address is sent only to confirmed guests, the day before, and is never shown publicly.${e.linkedGroup ? ` You'll also join the "${esc(e.linkedGroup)}" chat.` : ""}</span></div>` : ""}
      ${e.price ? `<label class="field">Tickets<select id="qty">${[1, 2, 3, 4].map((n) => `<option ${n === sh.qty ? "selected" : ""}>${n}</option>`).join("")}</select></label>` : ""}
      ${e.seating ? `<label class="field">Seating preference<select id="seat"><option>Any</option><option>With my city community</option><option>Accessible seating</option></select></label>` : ""}
      <div class="row between card flat"><span>${full ? "Waiting list" : "Total"}</span><strong>${e.price ? `£${e.price * sh.qty}` : "Free"}</strong></div>
      <button class="btn primary block" data-act="confirmEvent">${full ? "Join waiting list" : e.price ? `Pay and register` : "Register"}</button>` };
  };
  ACT.confirmEvent = () => {
    const s = st(), e = A.event(s.ui.sheet.id), full = e.taken >= e.capacity;
    if (full) { A.closeSheet(); A.toast("You're on the waiting list. We'll let you know if a place opens."); return; }
    s.regs.push(e.id); e.taken++;
    if (e.linkedGroup && !s.posts.some((p) => p.community === "c-birmingham" && p.text.includes(e.linkedGroup))) s.notifications.unshift({ id: A.uid("n"), at: s.now, text: `You've joined the "${e.linkedGroup}" chat.`, read: false });
    A.notify("gathering", { event: e.title }); A.log("Registered for gathering", e.title);
    A.closeSheet(); A.save(); A.render(); A.toast("You're registered. Ticket sent.");
  };
  ACT.cancelReg = (el) => { const s = st(), e = A.event(el.dataset.id); s.regs = s.regs.filter((x) => x !== e.id); e.taken--; A.save(); A.render(); A.toast("Registration cancelled"); };
  ACT.openFeedback = (el) => A.openSheet({ type: "feedback", id: el.dataset.id, rating: 5 });
  SH.feedback = (sh) => ({ title: "How was it?", body: `<div class="likert" role="group" aria-label="Rating out of 5">${[1, 2, 3, 4, 5].map((v) => `<button class="${sh.rating === v ? "on" : ""}" data-act="fbRate" data-v="${v}">${v}</button>`).join("")}</div><div class="likert-l"><span>Not great</span><span>Wonderful</span></div><label class="field">Anything to share? A testimony is welcome too.<textarea id="fb"></textarea></label><label class="row small"><input type="checkbox" id="fbp" style="width:22px;height:22px;accent-color:var(--wine)"> You may share this as a testimony (first name only)</label><button class="btn primary block" data-act="sendFeedback">Send feedback</button>` });
  ACT.fbRate = (el) => { st().ui.sheet.rating = Number(el.dataset.v); A.renderSheet(); };
  ACT.sendFeedback = () => { const s = st(); s.feedback[s.ui.sheet.id] = { rating: s.ui.sheet.rating, text: document.getElementById("fb").value, publish: document.getElementById("fbp").checked }; A.log("Gathering feedback given"); A.closeSheet(); A.save(); A.render(); A.toast("Thank you for your feedback"); };

  /* ---------- I + J. Pathway and Dating readiness ---------- */
  V.readiness = () => {
    const s = st(), pw = s.enrolment.pathway;
    if (pw !== "seeking-marriage") return `<div class="head"><div><h1>${esc(A.pathway().label)}</h1><p class="muted">${esc(A.pathway().description)}</p></div></div>
      <div class="cols"><div class="card"><h3>Everything is yours</h3><ul class="list">${["Learning and live teaching", "Self-discovery and reassessment", "Your personal plan", "Communities and growth circles", "Mentors and counsellors", "Devotionals and challenges", "Gatherings and connection centres"].map((x) => `<li><span class="ico ok">${ic("check", 18)}</span><span>${x}</span></li>`).join("")}</ul></div>
      <div class="card tint"><h3>A complete path</h3><p class="small">Whatever your pathway, you're a full member of this community. Dating & Matchmaking is a separate, optional programme for those on the "Preparing for marriage" pathway. You can change pathway any time from your profile, and you keep all your progress.</p><a class="btn" href="#me" style="margin-top:12px">Go to my profile</a></div></div>`;
    const ev = A.eligibility(), met = ev.reasons.filter((r) => r.met).length;
    return `<figure class="banner"><img src="couple.jpg" alt="A smiling couple talking together on a sofa" width="1400" height="933"><figcaption><strong>Prepared, not rushed.</strong><span>Grow first. When you're ready, the choice to meet someone is yours.</span></figcaption></figure>
    <div class="head"><div><h1>Dating readiness</h1><p class="muted">Optional. When you meet the criteria, you can choose to join NLP Dating & Matchmaking. Nothing is shared without your permission.</p></div></div>
    <div class="cols"><div class="card"><div class="row between" style="margin-bottom:10px"><p style="font-size:22px;font-weight:800;color:${ev.status === "eligible" ? "var(--ok)" : "var(--ink)"}">${ev.status === "eligible" ? "You're ready" : "Not yet, and that's fine"}</p><span class="chip">${met} of ${ev.reasons.length}</span></div>${bar(Math.round((met / ev.reasons.length) * 100), "gold")}
      <ul class="list" style="margin-top:12px">${ev.reasons.map((r) => `<li><span class="check ${r.met ? "on" : ""}" aria-hidden="true">${ic("check", 16)}</span><span class="grow1 ${r.met ? "muted" : ""}">${esc(r.message)}</span></li>`).join("")}</ul>
      <p class="tiny" style="margin-top:10px">Criteria set by the programme team, rules version ${ev.ruleSetVersion}. The readiness conversation is a session marked "Readiness conversation" with a relationship mentor or pastoral leader.</p></div>
    <div class="grid">${ev.status === "eligible" ? `<div class="card gold"><h3>Your choice</h3>
      ${s.handover ? `<p class="small"><strong>Your readiness status was shared on ${A.fmtDate(s.handover.evaluatedAt)}.</strong> Dating & Matchmaking will be in touch.</p><details style="margin-top:10px"><summary class="small" style="cursor:pointer">Exactly what was shared</summary><pre class="code" style="margin-top:8px">${esc(JSON.stringify(s.handover, null, 2))}</pre></details><button class="btn danger sm" style="margin-top:12px" data-act="withdraw">Withdraw my consent</button>`
      : `<p class="small">Only your readiness status is shared. Never your answers, scores, notes or contact details.</p><label class="row small" style="align-items:flex-start;margin:12px 0"><input type="checkbox" data-act="consent" ${s.consent ? "checked" : ""} style="width:22px;height:22px;accent-color:var(--wine);flex:none"> I agree to share my readiness status with NLP Dating & Matchmaking. I can withdraw at any time.</label><button class="btn primary block" data-act="share" ${s.consent ? "" : "disabled"}>Share my readiness status</button>`}</div>`
      : `<div class="card tint"><h3>No rush</h3><p class="small">There's no deadline. Many people take longer, and growing well matters more than growing fast.</p></div>`}
      <div class="card"><h3>Not sure Dating is for you?</h3><p class="small muted">You can change pathway any time and keep all your progress.</p><a class="btn sm" href="#me" style="margin-top:10px">Change pathway</a></div></div></div>`;
  };
  ACT.consent = (el) => { const s = st(); s.consent = el.checked ? { id: A.uid("consent"), at: s.now, purpose: "singles-to-dating-eligibility" } : null; A.log(el.checked ? "Consent given: share eligibility with Dating" : "Consent removed"); A.save(); A.render(); };
  ACT.share = () => { try { A.handover(); A.save(); A.render(); A.toast("Shared. Dating & Matchmaking will be in touch."); } catch (e) { A.toast(e.message); } };
  ACT.withdraw = () => { const s = st(); s.consent = null; s.handover = null; A.log("Consent withdrawn; Dating notified to remove status"); A.save(); A.render(); A.toast("Consent withdrawn"); };

  /* ---------- Me, notifications ---------- */
  V.me = () => {
    const s = st(), e = s.enrolment;
    return `<div class="head"><div><h1>${esc(s.me.nickname)}</h1><p class="muted">Member since ${A.fmtDate(e.enrolledAt)} · ${esc(s.me.city)}</p></div><button class="btn" data-act="editProfile">Edit categories or pathway</button></div>
    <div class="cols"><div class="grid">
      <div class="card"><h3>Profile</h3><table><tbody>
        <tr><th>Categories</th><td>${e.categories.map((c) => `<span class="chip" style="margin:2px">${esc(A.catLabel(c))}</span>`).join("")}</td></tr>
        <tr><th>Pathway</th><td>${esc(A.pathway()?.label)}</td></tr>
        <tr><th>Location</th><td>${esc(s.me.city)} ${s.me.postcode ? `(${esc(s.me.postcode)}, private)` : ""}</td></tr>
        <tr><th>Sign-in</th><td>MyNLP account</td></tr></tbody></table></div>
      <div class="card"><h3>Pathway history</h3><ul class="list">${e.history.slice().reverse().map((h) => `<li><span class="ico">${ic("clock", 18)}</span><div class="grow1"><strong class="small">${esc(st().config.pathways.find((p) => p.id === h.pathway)?.label)}</strong><div class="tiny">${A.fmtDate(h.at)} · ${esc(h.categories.map(A.catLabel).join(", "))}</div></div></li>`).join("")}</ul></div>
      <div class="card"><h3>My submissions</h3>${s.assignments.length ? `<ul class="list">${s.assignments.map((a) => `<li><span class="ico gold">${ic("upload", 18)}</span><div class="grow1"><strong class="small">${esc(a.title.replace("Assignment: ", ""))}</strong><div class="tiny">${A.fmtDate(a.at)} · ${a.file ? esc(a.file.name) : "Written"}</div></div><span class="chip">${esc(a.status)}</span></li>`).join("")}</ul>` : `<p class="small muted">Nothing submitted yet.</p>`}</div>
    </div><div class="grid">
      <div class="card"><h3>Appearance</h3><p class="small muted">Choose the background for NLP Singles on this device.</p><nav class="seg" aria-label="Background" style="margin-top:10px">${[["light", "White"], ["dark", "Dark"], ["auto", "Match my device"]].map(([k, l]) => `<button class="${A.getTheme() === k ? "on" : ""}" data-act="setTheme" data-id="${k}" aria-pressed="${A.getTheme() === k}">${l}</button>`).join("")}</nav></div>
      <div class="card"><h3>Privacy</h3><ul class="list small"><li>${ic("lock", 18)}<span>Self-discovery answers: only you</span></li><li>${ic("lock", 18)}<span>Counselling notes: only your counsellor</span></li><li>${ic("lock", 18)}<span>Email and phone: only you and the Super Admin</span></li><li>${ic("users", 18)}<span>Leaders see your nickname and progress for their group</span></li></ul></div>
      <div class="card gold"><h3>Demo tools</h3><p class="small muted">Move the demo clock forward to see reassessment and readiness unlock. Today in the demo: ${A.fmtDate(s.now)}.</p><div class="row" style="margin-top:12px;gap:8px"><button class="btn sm" data-act="adv" data-id="7">+7 days</button><button class="btn sm" data-act="adv" data-id="30">+30 days</button><button class="btn sm" data-act="markDone">Mark my sessions as held</button></div><button class="btn danger sm" style="margin-top:10px" data-act="resetDemo">Reset demo</button></div>
      <div class="card"><h3>Staff view</h3><p class="small muted">See the Playroom as a programme admin or Super Admin.</p><button class="btn block" style="margin-top:10px" data-act="toAdmin">${ic("gear", 18)} Open admin</button></div>
    </div></div>`;
  };
  ACT.editProfile = () => { st().ui.onb = null; st().ui.editing = true; A.render(); };
  ACT.adv = (el) => { A.advance(Number(el.dataset.id)); A.save(); A.render(); A.toast(`Moved forward ${el.dataset.id} days`); };
  ACT.markDone = () => { const s = st(); let n = 0; s.bookings.forEach((b) => { if (b.status === "booked") { b.status = "completed"; n++; } }); A.log("Sessions marked as held", "", "Mentor"); A.save(); A.render(); A.toast(n ? `${n} session(s) marked as held` : "No booked sessions to mark"); };
  ACT.resetDemo = () => { A.reset(); location.hash = ""; A.render(); A.toast("Demo reset"); };
  ACT.toAdmin = () => { st().mode = "admin"; A.save(); A.go("admin"); };
  V.notifications = () => {
    const s = st(); s.notifications.forEach((n) => (n.read = true)); A.save();
    return `<div class="head"><h1>Notifications</h1></div><div class="card">${s.notifications.length ? `<ul class="list">${s.notifications.map((n) => `<li><span class="ico">${ic("bell", 18)}</span><div class="grow1"><p class="small">${esc(n.text)}</p><span class="tiny">${A.fmtDate(n.at)}</span></div></li>`).join("")}</ul>` : `<p class="empty">You're all caught up.</p>`}</div>`;
  };
  ACT.nav = (el) => A.go(el.dataset.id);
  ACT.toast = (el) => A.toast(el.dataset.msg);
})();
