(() => {
"use strict";
const D = window.NEXUS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* ---------- i18n ---------- */
const T = {
  en: { skip: "Skip to projects", nav_projects: "Projects", nav_stack: "Stack", nav_process: "Process", nav_team: "Team", nav_contact: "Contact", install: "Install app", cta_start: "Start a project",
    eyebrow: "PROJECTS · 2026", h1a: "Work we've", h1b: "and demos you can open.", lead: "Stores, company sites, SaaS platforms, desktop software and mobile apps we designed and built. Live products and try-it demos, each one labelled for what it is.",
    cta_browse: "Browse projects", cta_talk: "Let's talk", sec_work: "SELECTED WORK", sec_projects: "All projects", search: "Search projects, tech…", empty: "No projects match your search.", reset: "Reset filters",
    sec_tools: "TOOLS", sec_stack: "Our stack", sec_how: "HOW WE WORK", sec_process: "From idea to launch", sec_people: "THE TEAM", sec_team: "People behind the code",
    cta_h: "Have a project in mind?", cta_p: "Tell us what you need — a website, a SaaS, a desktop system or a mobile app. We reply within 24 hours.", cta_wa: "Chat on WhatsApp", cta_mail: "Send an email", rights: "All rights reserved.",
    prev: "← Previous", next: "Next →", share: "Share", s_projects: "Projects", s_cats: "Categories", s_stack: "Technologies", s_live: "Live", st_live: "Live", st_demo: "Demo", st_build: "Working build",
    sort_new: "Featured first", sort_az: "Name A–Z", sort_cat: "By category", fav: "Saved", shown: n => `${n} project${n === 1 ? "" : "s"}`, live: "Live demo", code: "Source code", store: "Get the app", soon: "Links coming soon",
    copied: "Link copied", offline: "You're offline — showing saved content", update: "New version available", reload: "Update", installed: "App installed ✓",
    steps: [["Discuss", "We learn your goals, users and requirements."], ["Design", "We craft the UI/UX and plan the solution."], ["Develop", "Clean, scalable, tested code."], ["Deploy", "Launch, monitor and ongoing support."]],
    types: ["built", "launched", "designed", "shipped"] },
  ar: { skip: "تخطي إلى المشاريع", nav_projects: "المشاريع", nav_stack: "التقنيات", nav_process: "طريقة العمل", nav_team: "الفريق", nav_contact: "تواصل", install: "ثبّت التطبيق", cta_start: "ابدأ مشروعك",
    eyebrow: "المشاريع · 2026", h1a: "شغل عملناه", h1b: "وتجارب تقدر تفتحها.", lead: "متاجر ومواقع شركات ومنصات SaaS وبرامج مكتبية وتطبيقات موبايل صممناها وبنيناها. منتجات شغّالة وتجارب تفتحها، وكل واحد مكتوب عليه إيه هو.",
    cta_browse: "تصفّح المشاريع", cta_talk: "كلّمنا", sec_work: "أعمال مختارة", sec_projects: "كل المشاريع", search: "ابحث في المشاريع أو التقنيات…", empty: "مفيش مشاريع مطابقة للبحث.", reset: "إعادة ضبط الفلاتر",
    sec_tools: "الأدوات", sec_stack: "التقنيات اللي بنستخدمها", sec_how: "طريقة شغلنا", sec_process: "من الفكرة للإطلاق", sec_people: "الفريق", sec_team: "الناس اللي ورا الكود",
    cta_h: "عندك مشروع في دماغك؟", cta_p: "قولنا محتاج إيه — موقع أو SaaS أو سيستم مكتبي أو تطبيق موبايل. بنرد خلال 24 ساعة.", cta_wa: "كلّمنا واتساب", cta_mail: "ابعت إيميل", rights: "جميع الحقوق محفوظة.",
    prev: "السابق ←", next: "→ التالي", share: "مشاركة", s_projects: "مشروع", s_cats: "تصنيفات", s_stack: "تقنية", s_live: "شغّال", st_live: "شغّال", st_demo: "ديمو", st_build: "نسخة شغالة",
    sort_new: "المميز أولاً", sort_az: "الاسم أ–ي", sort_cat: "حسب التصنيف", fav: "المحفوظة", shown: n => `${n} مشروع`, live: "تجربة مباشرة", code: "الكود المصدري", store: "حمّل التطبيق", soon: "الروابط قريباً",
    copied: "تم نسخ الرابط", offline: "أنت بدون إنترنت — عرض المحتوى المحفوظ", update: "إصدار جديد متاح", reload: "تحديث", installed: "تم تثبيت التطبيق ✓",
    steps: [["نتناقش", "نفهم أهدافك ومستخدميك ومتطلباتك."], ["نصمّم", "نصمم الواجهات وتجربة الاستخدام ونخطط الحل."], ["نبرمج", "كود نظيف وقابل للتوسع ومُختبر."], ["نُطلق", "إطلاق ومتابعة ودعم مستمر."]],
    types: ["بنيناها", "أطلقناها", "صمّمناها", "سلّمناها"] },
};
const st = { lang: ls.get("lang", (navigator.language || "").startsWith("ar") ? "ar" : "en"), cat: "All", q: "", sort: "feat", view: ls.get("view", "grid"), favs: new Set(ls.get("favs", [])), onlyFav: false };
const params = new URLSearchParams(location.search); if (D.cats.includes(params.get("cat"))) st.cat = params.get("cat");
const t = k => T[st.lang][k];
const L = o => (o && o[st.lang]) || (o && o.en) || "";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const P = D.projects, byId = Object.fromEntries(P.map(p => [p.id, p]));
const thumb = p => `/projects/${p.img}.webp`, full = p => `/projects/${p.img}-full.webp`;

function applyLang() {
  document.documentElement.lang = st.lang; document.documentElement.dir = st.lang === "ar" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(e => { const v = t(e.dataset.i18n); if (typeof v === "string") e.textContent = v; });
  $$("[data-i18n-ph]").forEach(e => e.placeholder = t(e.dataset.i18nPh));
  $("#lang").textContent = st.lang === "ar" ? "EN" : "ع";
  document.title = st.lang === "ar" ? "Nexus Arab — المشاريع" : "Nexus Arab — Projects";
  $("#sort").innerHTML = [["feat", "sort_new"], ["az", "sort_az"], ["cat", "sort_cat"]].map(([v, k]) => `<option value="${v}">${t(k)}</option>`).join(""); $("#sort").value = st.sort;
  $("#steps").innerHTML = t("steps").map(([a, b]) => `<li class="rv"><b>${a}</b><p>${b}</p></li>`).join("");
  $("#loc").textContent = L(D.brand.location);
  renderStats(); renderChips(); renderGrid(); renderTeam(); observe(); if (!$("#modal").hidden) openModal(current);
}

/* ---------- static bits ---------- */
function renderStats() {
  const tech = new Set(P.flatMap(p => p.tags)).size;
  const live = P.filter(p => p.st === "live").length;
  const items = [[P.length, t("s_projects")], [live, t("s_live")], [D.cats.length, t("s_cats")], [tech, t("s_stack")]];
  $("#stats").innerHTML = items.map(([n, l]) => `<div><dt data-n="${n}">${n}</dt><dd>${l}</dd></div>`).join("");
}
const STACK = [...new Set(P.flatMap(p => p.tags))];
$("#marq").innerHTML = [...STACK, ...STACK].map(s => `<span>${esc(s)}</span>`).join("");
$("#yr").textContent = new Date().getFullYear();
$("#wa").href = `https://wa.me/${D.brand.whatsapp}?text=${encodeURIComponent("Hi Nexus Arab 👋")}`;
$("#mail").href = `mailto:${D.brand.email}`; if (!D.brand.email) $("#mail").hidden = true;
$("#soc").innerHTML = Object.entries(D.brand.socials).filter(([, u]) => u).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${k}</a>`).join("") || (D.brand.whatsapp ? `<a href="https://wa.me/${D.brand.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : "");
function renderTeam() {
  $("#teamGrid").innerHTML = D.team.map(m => `<div class="member rv"><div class="av">${esc(m.name.trim()[0])}</div><h4>${esc(m.name)}</h4><p>${esc(L(m.role))}</p><div class="tags">${m.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("");
}

/* ---------- filters + grid ---------- */
function filtered() {
  const q = st.q.trim().toLowerCase();
  let r = P.filter(p => (st.cat === "All" || p.cat === st.cat) && (!st.onlyFav || st.favs.has(p.id)) &&
    (!q || [p.title, p.en, p.ar, p.cat, L(D.catLabels[p.cat]), ...p.tags].join(" ").toLowerCase().includes(q)));
  if (st.sort === "az") r.sort((a, b) => a.title.localeCompare(b.title));
  else if (st.sort === "cat") r.sort((a, b) => D.cats.indexOf(a.cat) - D.cats.indexOf(b.cat));
  else r.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  return r;
}
function renderChips() {
  const cnt = c => c === "All" ? P.length : P.filter(p => p.cat === c).length;
  const list = ["All", ...D.cats];
  $("#chips").innerHTML = list.map(c => `<button class="chip" role="tab" aria-selected="${st.cat === c}" data-cat="${c}">${L(D.catLabels[c])}<em>${cnt(c)}</em></button>`).join("") +
    `<button class="chip" role="tab" aria-selected="${st.onlyFav}" data-fav="1">♥ ${t("fav")}<em>${st.favs.size}</em></button>`;
}
const heart = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/></svg>`;
function renderGrid() {
  const r = filtered(), g = $("#grid");
  g.className = "grid-p" + (st.view === "list" ? " list" : "");
  g.innerHTML = r.map((p, i) => `<div class="card" tabindex="0" role="button" data-id="${p.id}" aria-label="${esc(p.title)}" style="animation-delay:${Math.min(i, 12) * 40}ms">
    <div class="c-img"><img src="${thumb(p)}" alt="${esc(p.title)}" loading="${i < 4 ? "eager" : "lazy"}" decoding="async" width="1000" height="563"><span class="badge">${L(D.catLabels[p.cat])}</span><span class="badge st ${p.st}">${t("st_" + p.st)}</span>${p.featured ? `<span class="star">★</span>` : ""}
    <button class="fav" data-fav-id="${p.id}" aria-pressed="${st.favs.has(p.id)}" aria-label="Save">${heart}</button></div>
    <div class="c-body"><div class="c-top"><h3>${esc(p.title)}</h3><small>${p.year}</small></div><p>${esc(L({ en: p.en, ar: p.ar }))}</p><div class="tags">${p.tags.map(x => `<span>${esc(x)}</span>`).join("")}</div></div></div>`).join("");
  $("#count").textContent = t("shown")(r.length); $("#empty").hidden = r.length > 0;
  $("#vGrid").setAttribute("aria-pressed", st.view !== "list"); $("#vList").setAttribute("aria-pressed", st.view === "list");
}
$("#chips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; if (b.dataset.fav) st.onlyFav = !st.onlyFav; else { st.cat = b.dataset.cat; } renderChips(); renderGrid(); });
$("#q").addEventListener("input", e => { st.q = e.target.value; renderGrid(); });
$("#sort").addEventListener("change", e => { st.sort = e.target.value; renderGrid(); });
$("#vGrid").onclick = () => { st.view = "grid"; ls.set("view", "grid"); renderGrid(); };
$("#vList").onclick = () => { st.view = "list"; ls.set("view", "list"); renderGrid(); };
$("#reset").onclick = () => { Object.assign(st, { cat: "All", q: "", onlyFav: false }); $("#q").value = ""; renderChips(); renderGrid(); };
$("#grid").addEventListener("click", e => {
  const f = e.target.closest("[data-fav-id]");
  if (f) { e.stopPropagation(); const id = f.dataset.favId; st.favs.has(id) ? st.favs.delete(id) : st.favs.add(id); ls.set("favs", [...st.favs]); f.setAttribute("aria-pressed", st.favs.has(id)); renderChips(); if (st.onlyFav) renderGrid(); return; }
  const c = e.target.closest(".card"); if (c) go(c.dataset.id);
});
$("#grid").addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("card")) { e.preventDefault(); go(e.target.dataset.id); } });
$("#grid").addEventListener("pointermove", e => { const c = e.target.closest(".card"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); });

/* ---------- modal + hash routing (#/p/id) ---------- */
let current = null, lastFocus = null;
const go = id => { location.hash = `#/p/${id}`; };
function openModal(id) {
  const p = byId[id]; if (!p) return; current = id; const m = $("#modal"); if (m.hidden) lastFocus = document.activeElement;
  $("#mImg").src = full(p); $("#mImg").alt = p.title; $("#mCat").textContent = L(D.catLabels[p.cat]); $("#mYear").textContent = p.year; $("#mSt").textContent = t("st_" + p.st); $("#mSt").className = "badge st " + p.st;
  const nt = p.note ? L(p.note) : ""; $("#mNote").textContent = nt; $("#mNote").hidden = !nt;
  $("#mTitle").textContent = p.title; $("#mDesc").textContent = L({ en: p.en, ar: p.ar }); $("#mTags").innerHTML = p.tags.map(x => `<span>${esc(x)}</span>`).join("");
  const link = (u, label, cls = "") => u ? `<a class="btn ${cls} sm" href="${esc(u)}" target="_blank" rel="noopener">${label}</a>` : "";
  $("#mAct").innerHTML = link(p.live, `${t("live")} ↗`) + link(p.store, t("store"), "ghost") + link(p.github, t("code"), "ghost") || `<span class="soon">${t("soon")}</span>`;
  if (!(p.live || p.store || p.github)) $("#mAct").innerHTML = `<span class="soon">${t("soon")}</span>`;
  m.hidden = false; document.body.style.overflow = "hidden"; $(".m-x").focus({ preventScroll: true });
  document.title = `${p.title} — Nexus Arab`;
}
function closeModal(push = true) {
  $("#modal").hidden = true; document.body.style.overflow = ""; current = null; applyTitle();
  if (push && location.hash.startsWith("#/p/")) history.pushState(null, "", location.pathname + location.search + "#projects");
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
}
const applyTitle = () => document.title = st.lang === "ar" ? "Nexus Arab — المشاريع" : "Nexus Arab — Projects";
function route() { const m = location.hash.match(/^#\/p\/([\w-]+)/); if (m && byId[m[1]]) openModal(m[1]); else if (!$("#modal").hidden) closeModal(false); }
window.addEventListener("hashchange", route);
$("#modal").addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
const step = d => { const l = filtered(); const i = l.findIndex(p => p.id === current); if (l.length) go(l[(i + d + l.length) % l.length].id); };
$("#mPrev").onclick = () => step(st.lang === "ar" ? 1 : -1); $("#mNext").onclick = () => step(st.lang === "ar" ? -1 : 1);
$("#mShare").onclick = async () => { const url = location.href; try { if (navigator.share) await navigator.share({ title: byId[current].title, url }); else { await navigator.clipboard.writeText(url); toast(t("copied")); } } catch {} };
document.addEventListener("keydown", e => { if ($("#modal").hidden) return; if (e.key === "Escape") closeModal(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

/* ---------- nav / misc ---------- */
const nav = $("#nav"), burger = $("#burger"), links = $("#links");
addEventListener("scroll", () => nav.classList.toggle("on", scrollY > 20), { passive: true }); nav.classList.toggle("on", scrollY > 20);
burger.onclick = () => { const o = links.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
links.addEventListener("click", () => { links.classList.remove("open"); burger.setAttribute("aria-expanded", false); });
$("#lang").onclick = () => { st.lang = st.lang === "ar" ? "en" : "ar"; ls.set("lang", st.lang); (() => { const v = $("#heroVis"); if (v && matchMedia("(hover:hover)").matches) { v.addEventListener("pointermove", e => { const r = v.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; v.style.transform = `perspective(1400px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`; }); v.addEventListener("pointerleave", () => v.style.transform = ""); } })();
applyLang(); typer(); };
function toast(msg, action) { const el = $("#toast"); el.innerHTML = `<span>${msg}</span>` + (action ? `<button>${action.label}</button>` : ""); el.hidden = false; if (action) el.querySelector("button").onclick = action.fn; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, action ? 12000 : 2600); }

const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
function observe() { $$(".rv:not(.in)").forEach(e => io ? io.observe(e) : e.classList.add("in")); }
const secs = $$("main section[id]"); const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$(".links a").forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-40% 0px -55% 0px" }); secs.forEach(s => spy.observe(s));
$$(".sec-h,.cta").forEach(e => e.classList.add("rv"));

/* count-up */
function countUp() { $$("#stats dt").forEach(el => { const n = +el.dataset.n, t0 = performance.now(); const f = now => { const k = Math.min(1, (now - t0) / 1200); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); }; el.textContent = 0; requestAnimationFrame(f); }); }

/* typewriter */
let tt; function typer() { clearTimeout(tt); const el = $("#type"), w = t("types"); let i = 0, j = 0, del = false; if (matchMedia("(prefers-reduced-motion:reduce)").matches) { el.textContent = w[0]; return; }
  (function tick() { const s = w[i]; el.textContent = s.slice(0, j); if (!del && j === s.length) { del = true; tt = setTimeout(tick, 1600); return; } if (del && j === 0) { del = false; i = (i + 1) % w.length; } j += del ? -1 : 1; tt = setTimeout(tick, del ? 45 : 95); })(); }

/* ---------- hero video ---------- */
(() => {
  const fig = $("#heroVis"), v = $("#heroVideo"); if (!fig || !v) return;
  const small = matchMedia("(max-width:700px)"), calm = matchMedia("(prefers-reduced-motion:reduce)");
  const still = () => fig.classList.add("no-video");
  const src = () => small.matches ? "/video/hero-540.mp4" : "/video/hero-720.mp4";
  if (calm.matches) { still(); return; }
  if (small.matches) v.setAttribute("poster", "/img/hero-900.webp");
  if (v.getAttribute("src") !== src()) v.setAttribute("src", src());
  v.addEventListener("error", still);
  v.addEventListener("playing", () => fig.classList.add("is-playing"));
  const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  if (v.readyState >= 2) go(); else v.addEventListener("loadeddata", go, { once: true });
  setTimeout(() => { if (v.readyState < 2) still(); }, 7000);
})();

/* ---------- PWA ---------- */
let deferred; addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; $("#install").hidden = false; });
$("#install").onclick = async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("#install").hidden = true; };
addEventListener("appinstalled", () => { $("#install").hidden = true; toast(t("installed")); });
addEventListener("offline", () => toast(t("offline")));
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("/sw.js").then(reg => {
  reg.addEventListener("updatefound", () => { const w = reg.installing; w && w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) toast(t("update"), { label: t("reload"), fn: () => { w.postMessage("skip"); } }); }); });
  let r; navigator.serviceWorker.addEventListener("controllerchange", () => { if (!r) { r = 1; location.reload(); } });
}).catch(() => {}));

applyLang(); typer(); route(); renderChips();

/* ---------- splash: real progress (fonts + hero image + window load) ---------- */
(() => {
  const sp = $("#splash"), bar = $("#spBar"), pct = $("#spPct"); if (!sp) return;
  const seen = (() => { try { return sessionStorage.getItem("sp") === "1"; } catch { return false; } })();
  const MIN = seen ? 350 : 1900, t0 = performance.now(); let target = 8, shown = 0, done = false;
  const bump = v => { target = Math.max(target, v); };
  const parts = [
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(r => { const i = $("#heroVis img"); if (!i || i.complete) r(); else { i.addEventListener("load", r); i.addEventListener("error", r); } }),
    new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r)),
  ];
  let n = 0; parts.forEach(p => p.then(() => { n++; bump(Math.round(20 + n / parts.length * 70)); }));
  (function tick() {
    const el = performance.now() - t0, time = Math.min(92, el / MIN * 92);
    const goal = done ? 100 : Math.min(target, time + 8);
    shown += (goal - shown) * .14; if (goal - shown < .4) shown = goal;
    bar.style.width = shown + "%"; pct.textContent = Math.round(shown);
    if (shown >= 100) return finish(); requestAnimationFrame(tick);
  })();
  Promise.all(parts).then(() => { const wait = Math.max(0, MIN - (performance.now() - t0)); setTimeout(() => { bump(100); done = true; }, wait); });
  setTimeout(() => { bump(100); done = true; }, 6000); // failsafe
  function finish() {
    try { sessionStorage.setItem("sp", "1"); } catch {}
    sp.classList.add("out"); document.body.classList.remove("loading"); countUp();
    setTimeout(() => sp.remove(), 900);
  }
})();
})();
