/* Shell, routing, sheets and event wiring. */
(() => {
  const A = window.App, { esc, ic } = A;
  const st = () => A.st;
  const root = document.getElementById("root");
  const sheetRoot = document.getElementById("sheet");

  const MEMBER_NAV = () => [
    ["home", "Home", "home"], ["grow", "My plan", "grow"], ["discover", "Self-discovery", "compass"], ["learn", "Learning", "book"],
    ["community", "Communities", "users"], ["mentors", "Mentors", "heart"], ["events", "Gatherings", "cal"],
    ["readiness", st().enrolment?.pathway === "seeking-marriage" ? "Dating readiness" : "My pathway", "shield"], ["me", "Profile", "user"],
  ];
  const TABS = [["home", "Home", "home"], ["grow", "Grow", "grow"], ["community", "Connect", "users"], ["events", "Gatherings", "cal"], ["me", "Me", "user"]];
  const TAB_OF = { discover: "grow", learn: "grow", mentors: "community", readiness: "me", notifications: "me" };
  const TITLES = { home: "My Singles", grow: "Grow", discover: "Grow", learn: "Grow", community: "Connect", mentors: "Connect", events: "Gatherings", readiness: "Readiness", me: "Profile", notifications: "Notifications", admin: "Admin" };

  const route = () => { const h = location.hash.slice(1); return A.views[h] ? h : st().mode === "admin" ? "admin" : "home"; };
  A.go = (r) => { if (location.hash.slice(1) === r) A.render(); else location.hash = r; };

  A.render = () => {
    const s = st();
    let r = route();
    if (r === "admin") s.mode = "admin";
    else if (s.mode === "admin" && r !== "admin") s.mode = "member";
    if (s.mode !== "admin" && (!s.enrolment || s.ui.editing)) {
      root.innerHTML = A.views.onboarding();
      root.querySelector(".onb .form")?.insertAdjacentHTML("afterbegin", `<div style="display:flex;justify-content:flex-end;margin-bottom:-8px">${themeBtn()}</div>`);
      document.title = "NLP Singles · Welcome";
      return renderSheet();
    }
    const admin = s.mode === "admin";
    const unread = s.notifications.filter((n) => !n.read).length;
    const nav = admin ? A.adminTabs().map(([id, l, i]) => `<a class="nav ${s.admin.tab === id ? "on" : ""}" href="#admin" data-act="aTab" data-id="${id}">${ic(i)}${esc(l)}</a>`).join("")
      : MEMBER_NAV().map(([id, l, i]) => `<a class="nav ${r === id ? "on" : ""}" href="#${id}" ${r === id ? 'aria-current="page"' : ""}>${ic(i)}${esc(l)}</a>`).join("");
    const body = A.views[r]();
    root.innerHTML = `
      ${admin ? `<div class="admin-banner">${ic("gear", 16)}<strong>Admin</strong><label class="row" style="gap:6px">Viewing as <select data-act="aRole" aria-label="Admin role"><option value="programme-admin" ${s.admin.role === "programme-admin" ? "selected" : ""}>Programme admin</option><option value="super-admin" ${s.admin.role === "super-admin" ? "selected" : ""}>Super Admin</option><option value="community-leader" ${s.admin.role === "community-leader" ? "selected" : ""}>Community leader (Birmingham)</option></select></label><span style="margin-left:auto"></span><button class="btn sm" data-act="toMember" style="min-height:32px">${ic("door", 16)} Member view</button></div>` : ""}
      <div class="brandline" aria-hidden="true"></div><div class="shell">
        <aside class="rail" aria-label="Main navigation">
          <div class="brand" style="display:block"><a href="#home" aria-label="NLP Singles home"><img class="logo-light" src="logo-dark.png" alt="Next Level"><img class="logo-darkmode" src="logo-white.png" alt="Next Level"></a><small>SINGLES · MyNLP</small></div>
          ${nav}
          ${admin ? "" : `<div class="sep"></div><a class="nav" href="#admin" data-act="toAdmin">${ic("gear")}Admin</a>`}
          <div class="foot">Next Level Prayers · Empowering believers to reach their next level in faith, purpose and community.<br><br>Demo with invented sample data. Not connected to MyNLP yet.</div>
        </aside>
        <div class="main">
          <header class="top">
            <a class="mobileBrand" href="#home" aria-label="NLP Singles home"><img class="logo-light" src="logo-dark.png" alt="Next Level"><img class="logo-darkmode" src="logo-white.png" alt="Next Level"></a>
            <span class="title"><span class="crumb">MyNLP · Singles</span>${esc(admin ? "Admin" : TITLES[r] || "Singles")}</span>
            ${themeBtn()}
            ${admin ? "" : `<a class="icon-btn" href="#notifications" aria-label="Notifications${unread ? `, ${unread} unread` : ""}">${ic("bell")}${unread ? `<span class="dot"></span>` : ""}</a>`}
          </header>
          <main class="page" id="page">${body}</main>
        </div>
      </div>
      ${admin ? "" : `<nav class="tabs" aria-label="Sections">${TABS.map(([id, l, i]) => `<a href="#${id}" class="${(TAB_OF[r] || r) === id ? "on" : ""}">${ic(i, 22)}${l}</a>`).join("")}</nav>`}`;
    document.title = `NLP Singles · ${admin ? "Admin" : TITLES[r] || ""}`;
    renderSheet();
  };

  const themeBtn = () => `<button class="icon-btn" data-act="toggleTheme" aria-label="Switch to ${A.isDark() ? "white" : "dark"} background" title="Switch to ${A.isDark() ? "white" : "dark"} background">${ic(A.isDark() ? "sun" : "moon")}</button>`;
  A.themeBtn = themeBtn;
  A.actions.toggleTheme = () => { A.setTheme(A.isDark() ? "light" : "dark"); A.render(); A.toast(A.isDark() ? "Dark background on" : "White background on"); };
  A.actions.setTheme = (el) => { A.setTheme(el.dataset.id); A.render(); };

  /* sheets */
  A.openSheet = (obj) => { st().ui.sheet = obj; A.lastFocus = document.activeElement; renderSheet(true); };
  A.closeSheet = () => { st().ui.sheet = null; renderSheet(); A.lastFocus?.focus?.(); };
  function renderSheet(focus) {
    const sh = st().ui.sheet;
    if (!sh) { sheetRoot.innerHTML = ""; return; }
    const v = A.sheets[sh.type](sh);
    sheetRoot.innerHTML = `<div class="sheet" data-act="sheetBg"><div class="panel" role="dialog" aria-modal="true" aria-labelledby="sh-t"><div class="phead"><h2 id="sh-t">${esc(v.title)}</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">${ic("x")}</button></div><div class="pbody">${v.body}</div></div></div>`;
    if (focus) sheetRoot.querySelector(".pbody button, .pbody input, .pbody textarea, .pbody select")?.focus();
  }
  A.renderSheet = () => renderSheet(true);
  A.actions.closeSheet = () => A.closeSheet();
  A.actions.sheetBg = (el, e) => { if (e.target === el) A.closeSheet(); };

  /* event wiring */
  const isField = (el) => ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName);
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || isField(el)) return;
    const fn = A.actions[el.dataset.act];
    if (!fn) return;
    if (el.tagName === "A" && el.dataset.act !== "aTab") e.preventDefault();
    try { fn(el, e); } catch (err) { report(err); }
  });
  document.addEventListener("change", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || !isField(el) || el.type === "search") return;
    try { A.actions[el.dataset.act]?.(el, e); } catch (err) { report(err); }
  });
  let qT;
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (el.type === "search" && el.dataset.act) { clearTimeout(qT); qT = setTimeout(() => A.actions[el.dataset.act](el), 250); }
    if (el.tagName === "TEXTAREA" && el.dataset.act?.startsWith("ea") || (el.tagName === "INPUT" && ["eaTitle", "eaBlurb", "eaQ"].includes(el.dataset.act))) A.actions[el.dataset.act](el);
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-form]");
    if (!f) return;
    e.preventDefault();
    try { A.forms[f.dataset.form](f); } catch (err) { report(err); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && st().ui.sheet) A.closeSheet(); });
  function report(err) {
    console.error(err);
    st().errors.unshift({ at: new Date().toISOString(), where: "Member app", text: String(err.message || err), resolved: false });
    A.save(); A.toast("Something went wrong. It has been logged.");
  }
  window.addEventListener("hashchange", () => { st().ui.sheet = null; A.render(); window.scrollTo(0, 0); });

  A.render();
})();
