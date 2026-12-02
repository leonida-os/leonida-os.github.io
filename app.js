{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
window.esc = esc;
const store = {
  get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* private mode */ } },
};
const LEO = window.LEO || {};
const phone = matchMedia("(max-width:820px)");
const S = (p, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${p}</svg>`;
const ICON = {
  browser: S('<circle cx="12" cy="12" r="9"/><path d="M3 12c3-3 6 3 9 0s6 3 9 0"/><path d="M12 3c-3.2 3.4-3.2 14.6 0 18"/>'),
  map: S('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
  people: S('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.7 3.1 2.4 3.5 5.2"/>'),
  radio: S('<rect x="3" y="8" width="18" height="12" rx="2"/><path d="m7 8 10-5"/><circle cx="15.5" cy="14" r="2.5"/><path d="M6 12h4M6 16h4"/>'),
  notes: S('<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 11h8M8 15h8M8 19h5"/>'),
  photos: S('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 8"/>'),
  progress: S('<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9 17h6"/>'),
  settings: S('<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>'),
  close: S('<path d="M6 6l12 12M18 6 6 18"/>'),
  min: S('<path d="M5 12h14"/>'),
  max: S('<rect x="5" y="5" width="14" height="14" rx="1"/>'),
  back: S('<path d="m15 5-7 7 7 7"/>'),
  fwd: S('<path d="m9 5 7 7-7 7"/>'),
  reload: S('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
  home: S('<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/>'),
  star: S('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  lock: S('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  wifi: S('<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>'),
  play: S('<path d="M7 4v16l13-8z" fill="currentColor"/>'),
  pause: S('<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor"/>'),
  plus: S('<path d="M12 5v14M5 12h14"/>'),
  trash: S('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  ext: S('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>'),
  search: S('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  mail: S('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  stocks: S('<path d="M3 17l5-5 4 4 8-9"/><path d="M15 7h5v5"/>'),
  bell: S('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
  cases: S('<path d="M3 6h6l2 2h10v11H3z"/><circle cx="13" cy="13.5" r="2.8"/><path d="m15 15.5 2.6 2.6"/>'),
  tab: S('<path d="M12 5v14M5 12h14"/>'),
};
window.ICON = ICON;
const APPS = {
  cases: { name: "Investigações", label: "Casos", bg: "linear-gradient(140deg,#ff3d7f,#7a1c4a)", w: 1120, h: 760 },
  browser: { name: "Wavelength", label: "Navegador", bg: "linear-gradient(140deg,#ff3d7f,#ff9a3c)", w: 1060, h: 720 },
  map: { name: "Mapa de Leonida", label: "Mapa", bg: "linear-gradient(140deg,#19c9b6,#1b6fb5)", w: 980, h: 680 },
  people: { name: "Pessoas", label: "Pessoas", bg: "linear-gradient(140deg,#ffc861,#ff6b5b)", w: 860, h: 620 },
  notes: { name: "Notas", label: "Notas", bg: "linear-gradient(140deg,#ffe08a,#ffb347)", w: 760, h: 540 },
  progress: { name: "Guia da Platina", label: "Platina", bg: "linear-gradient(140deg,#5d6bff,#9fd8ff)", w: 900, h: 720 },
  settings: { name: "Ajustes", label: "Ajustes", bg: "linear-gradient(140deg,#6b6380,#3a3350)", w: 640, h: 600 },
};
const tile = (id, cls = "") => `<span class="ic ${cls}" style="background:${APPS[id].bg}">${ICON[id]}</span>`;
window.tile = tile;

/* ---------- sound ---------- */
let actx = null;
const prefs = Object.assign({ sound: true, wall: (window.LEO_MEDIA?.walls?.[0]?.[0]) || "sunset", boot: true }, store.get("prefs", {}));
if (["motel", "costa", "brejo"].includes(prefs.wall)) prefs.wall = (window.LEO_MEDIA?.walls?.[0]?.[0]) || "sunset";
function ac() { if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch { actx = null; } } if (actx?.state === "suspended") actx.resume(); return actx; }
function blip(type = "open") {
  if (!prefs.sound) return;
  const c = ac(); if (!c) return;
  const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
  const f = { open: [520, 880], close: [700, 300], ping: [880, 1320], tick: [1200, 1200] }[type] || [600, 600];
  o.type = "sine"; o.frequency.setValueAtTime(f[0], t); o.frequency.exponentialRampToValueAtTime(f[1], t + 0.09);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(type === "tick" ? 0.02 : 0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.2);
}
window.ac = ac;

/* ---------- toast ---------- */
let tt;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600); }
window.toast = toast;

/* ---------- shell ---------- */
const root = $("#os");
const WALLS = { sunset: "", ...Object.fromEntries((window.LEO_MEDIA?.walls || []).map(([k, , s]) => [k, `url(${s})`])) };
/* céu dinâmico: muda com a hora do aparelho */
function skyNow() {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  const K = [[0, ["#05030c", "#120a24", "#1d1036", "#0b0716"]], [5, ["#1a1036", "#5b2a86", "#ff6b5a", "#2a1a3c"]], [7, ["#ffb36b", "#ffd27a", "#9fe3f0", "#2a5a6a"]], [11, ["#2b8fd6", "#6fc8f2", "#bfeaf7", "#1b4a5a"]], [16, ["#3a6fb5", "#ff9a6b", "#ffd27a", "#3a2a4a"]], [18.5, ["#1b0b33", "#c2307a", "#ff8a4c", "#2a1a3c"]], [20.5, ["#0d0820", "#2c1445", "#5b2a86", "#0b0716"]], [24, ["#05030c", "#120a24", "#1d1036", "#0b0716"]]];
  let i = 0; while (h >= K[i + 1][0]) i++;
  const c = K[i][1];
  return `radial-gradient(circle at 70% 66%, ${c[2]}aa 0 9%, transparent 9.3%), linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 45%, ${c[2]} 68%, ${c[3]} 68.3%, #0b0716 100%)`;
}
function applyWall() { $$(".wall").forEach((w) => { w.classList.toggle("sunset", prefs.wall === "sunset"); w.classList.toggle("dyn", prefs.wall === "dynamic"); w.style.backgroundImage = prefs.wall === "dynamic" ? skyNow() : WALLS[prefs.wall] || ""; }); }
const order = ["cases", "progress", "map", "browser", "people", "notes", "settings"];
const dockApps = ["cases", "progress", "map", "browser"];
const INVs = () => { const C = window.LEO_CASES, st = window.LEO_INV?.state().cases || {}; const by = (k) => C.cases.filter((c) => (st[c.id]?.status || "novo") === k); return { C, done: by("resolvido"), going: by("andamento"), fresh: by("novo") }; };
function invCard() { const { C, done, going, fresh } = INVs(); const nx = going[0] || fresh.slice().sort((a, b) => (a.min || 60) - (b.min || 60))[0]; const pct = Math.round(done.length / C.cases.length * 100); return `<div class="wcard inv-w"><h3>Investigações</h3><div class="inv-wbar"><i style="width:${pct}%"></i></div><p><b>${done.length}/${C.cases.length}</b> resolvidas · ${window.LEO_INV ? esc(window.LEO_INV.rank()) : ""}</p>${nx ? `<button data-opencase="${nx.id}"><small>${going.includes(nx) ? "Continuar" : "Sugestão"}</small>${esc(nx.title)}<small>${esc(nx.region)} · ~${nx.min || 60} min</small></button>` : ""}</div>`; }
function refreshInvCards() { $$(".inv-w").forEach((e) => (e.outerHTML = invCard())); }
window.LEO_REFRESH_INV = refreshInvCards;
function build() {
  const now = new Date();
  root.insertAdjacentHTML("beforeend", `
  <div class="wall"></div>
  <div class="home" aria-label="Tela inicial">
    <button class="home-search" data-act="spot">${ICON.search}<span>Buscar em Leonida</span></button>
    ${invCard()}
    <div class="grid">${order.map((id) => `<button data-open="${id}">${tile(id)}<span>${APPS[id].label}</span></button>`).join("")}</div>
  </div>
  <nav class="icons" aria-label="Área de trabalho">${order.map((id) => `<button class="dicon" data-open="${id}">${tile(id)}<span>${APPS[id].label}</span></button>`).join("")}</nav>
  <aside class="widget">
    ${invCard()}
    <div class="wcard"><h3>Lançamento</h3><p class="wrel">${esc(LEO.release?.date || "")}</p><button data-go="leonidapedia.lnd/jogo">Tudo sobre o jogo<small>Leonidapedia</small></button></div>
  </aside>
  <header class="bar">
    <button class="logo" data-open="settings" aria-label="Sobre o LEO OS"><b>LEO</b><span>OS</span></button>
    <span class="cur" id="cur">Área de trabalho</span>
    <span class="menu"><button data-go="gator.lnd">Início da web</button><button data-act="tile">Organizar janelas</button><button data-go="leonidapedia.lnd/ajuda">Ajuda</button></span>
    <span class="tray"><button class="tray-b" data-act="spot" aria-label="Buscar (Ctrl+K)">${ICON.search}</button><button class="tray-b bell" data-act="center" aria-label="Notificações">${ICON.bell}<i data-badge hidden></i></button><button class="tray-clock" data-act="center" data-clock></button><span class="tray-sys"><span title="LeoNet · Tidewater Cable">${ICON.wifi}</span><span>87%</span></span></span>
  </header>
  <div class="banners" id="banners" aria-live="polite"></div>
  <aside class="center" id="center" hidden><div class="center-h"><b>Notificações</b><button class="btn" data-act="clear">Limpar</button></div><div class="center-l" id="centerList"></div></aside>
  <div class="spot" id="spot" hidden><div class="spot-box" role="dialog" aria-label="Busca"><div class="spot-in">${ICON.search}<input id="spotq" placeholder="Apps, regiões, pessoas, sites…" autocomplete="off" aria-label="Buscar em Leonida"><kbd>Esc</kbd></div><div class="spot-res" id="spotres"></div></div></div>
  <div class="ctx" id="ctx" hidden role="menu"></div>
  <div class="wins" id="wins"></div>
  <nav class="dock" aria-label="Dock">${dockApps.map((id) => `<button data-open="${id}" data-tip="${APPS[id].label}" aria-label="${APPS[id].label}">${tile(id)}</button>`).join("")}<span class="sep"></span>${order.filter((i) => !dockApps.includes(i)).map((id) => `<button class="extra" data-open="${id}" data-tip="${APPS[id].label}" aria-label="${APPS[id].label}">${tile(id)}</button>`).join("")}</nav>
  <button class="homebar" aria-label="Tela inicial" data-act="home"></button>
  <div class="lock" id="lock" role="button" tabindex="0" aria-label="Desbloquear"><div class="wall"></div>
    <time data-clockbig></time><div class="ld" data-date></div><div class="lock-loc">Leonida · Horário do Leste</div>
    <div class="notes-stack">${lockNotes()}</div>
    <div class="unlock">Toque ou deslize para desbloquear</div>
  </div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  applyWall();
  tick(); setInterval(tick, 10000);
}
function lockNotes() {
  const { C, done, going, fresh } = INVs();
  const n = [{ app: "cases", from: "Investigações", text: `${done.length} de ${C.cases.length} casos resolvidos.` + (going[0] ? ` Em andamento: ${going[0].title}.` : ` Sugestão: ${fresh[0]?.title || "—"}.`), when: "agora" }, { app: "map", from: "Mapa de Leonida", text: "Mapa real com zoom por blocos e pinos de cada investigação.", when: "novo" }];
  return n.map((x) => `<div class="ntf">${tile(x.app)}<div><b>${esc(x.from)}</b><p>${esc(x.text)}</p></div><small>${esc(x.when)}</small></div>`).join("");
}
function tick() {
  const d = new Date();
  const hm = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  $$("[data-clock]").forEach((e) => (e.textContent = hm));
  const big = $("[data-clockbig]"); if (big) big.textContent = hm;
  const dt = $("[data-date]"); if (dt) dt.textContent = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
}

/* ---------- windows ---------- */
const wins = new Map();
let z = 20, cascade = 0;
function bounds() { return { W: innerWidth, H: innerHeight }; }
function openApp(id, arg) {
  if (!APPS[id]) return;
  let w = wins.get(id);
  if (w) { w.el.classList.remove("min"); focus(w); if (arg != null) w.api.go?.(arg); return w; }
  const a = APPS[id];
  const el = document.createElement("section");
  el.className = "win"; el.dataset.app = id; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", a.name);
  el.innerHTML = `<header class="tb"><button class="back" aria-label="Voltar à tela inicial">${ICON.back}</button>${tile(id)}<span class="t">${esc(a.name)}</span><div class="ctl"><button class="mn" aria-label="Minimizar">${ICON.min}</button><button class="mx" aria-label="Maximizar">${ICON.max}</button><button class="x" aria-label="Fechar">${ICON.close}</button></div></header><div class="wb"></div><i class="rz" aria-hidden="true"></i>`;
  const { W, H } = bounds();
  const ww = Math.min(a.w, W - 40), hh = Math.min(a.h, H - 140);
  const off = (cascade++ % 6) * 28;
  el.style.width = ww + "px"; el.style.height = hh + "px";
  el.style.left = Math.max(10, Math.min(W - ww - 10, (W - ww) / 2 - 80 + off)) + "px";
  el.style.top = Math.max(40, Math.min(H - hh - 90, (H - hh) / 2 - 50 + off)) + "px";
  $("#wins").appendChild(el);
  w = { id, el, body: $(".wb", el), title: (t) => { $(".t", el).textContent = t; if (w === active) $("#cur").textContent = t; }, api: {} };
  wins.set(id, w);
  const render = window.APP_RENDER?.[id];
  try { w.api = render ? render(w.body, w, arg) || {} : {}; } catch (e) { console.error(e); w.body.innerHTML = `<p class="empty">Este aplicativo travou. Típico de Leonida.</p>`; }
  wire(w); focus(w); blip("open"); syncDock();
  return w;
}
let active = null;
function focus(w) {
  active = w;
  w.el.style.zIndex = ++z;
  $$(".win").forEach((e) => e.classList.toggle("focus", e === w.el));
  $("#cur").textContent = $(".t", w.el).textContent;
  root.classList.add("app-open");
}
function closeApp(w) {
  w.api.destroy?.();
  w.el.classList.add("closing"); blip("close");
  setTimeout(() => { w.el.remove(); }, 200);
  wins.delete(w.id); afterHide();
}
function minimize(w) { w.el.classList.add("min"); afterHide(); }
function afterHide() {
  const vis = [...wins.values()].filter((x) => !x.el.classList.contains("min"));
  if (!vis.length) { active = null; $("#cur").textContent = "Área de trabalho"; root.classList.remove("app-open"); }
  else focus(vis.sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0]);
  syncDock();
}
function goHome() { refreshInvCards(); wins.forEach((w) => w.el.classList.add("min")); afterHide(); }
function syncDock() { $$(".dock button[data-open]").forEach((b) => b.classList.toggle("run", wins.has(b.dataset.open))); }
function wire(w) {
  const el = w.el, tb = $(".tb", el);
  el.addEventListener("pointerdown", () => active !== w && focus(w));
  $(".x", el).onclick = () => closeApp(w);
  $(".mn", el).onclick = () => minimize(w);
  $(".mx", el).onclick = () => el.classList.toggle("max");
  $(".back", el).onclick = () => { if (!w.api.back?.()) minimize(w); };
  tb.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) el.classList.toggle("max"); });
  drag(tb, (dx, dy, s) => { if (phone.matches || el.classList.contains("max")) return; el.style.left = Math.max(-el.offsetWidth + 80, Math.min(innerWidth - 80, s.l + dx)) + "px"; el.style.top = Math.max(30, Math.min(innerHeight - 60, s.t + dy)) + "px"; }, () => ({ l: el.offsetLeft, t: el.offsetTop }));
  drag($(".rz", el), (dx, dy, s) => { el.style.width = Math.max(320, s.w + dx) + "px"; el.style.height = Math.max(240, s.h + dy) + "px"; w.api.resize?.(); }, () => ({ w: el.offsetWidth, h: el.offsetHeight }));
  el.addEventListener("keydown", (e) => { if (e.key === "Escape" && !e.target.matches("input,textarea")) minimize(w); });
}
function drag(handle, move, start) {
  handle.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || e.button > 0) return;
    const x0 = e.clientX, y0 = e.clientY, s = start();
    handle.setPointerCapture(e.pointerId);
    const mv = (ev) => move(ev.clientX - x0, ev.clientY - y0, s);
    const up = () => { handle.removeEventListener("pointermove", mv); handle.removeEventListener("pointerup", up); handle.removeEventListener("pointercancel", up); };
    handle.addEventListener("pointermove", mv); handle.addEventListener("pointerup", up); handle.addEventListener("pointercancel", up);
  });
}
function tileWindows() {
  const vis = [...wins.values()].filter((x) => !x.el.classList.contains("min"));
  if (!vis.length || phone.matches) return;
  const cols = Math.ceil(Math.sqrt(vis.length)), rows = Math.ceil(vis.length / cols);
  const W = innerWidth, H = innerHeight - 30 - 90;
  vis.forEach((w, i) => { const c = i % cols, r = Math.floor(i / cols); Object.assign(w.el.style, { left: c * W / cols + 6 + "px", top: 36 + r * H / rows + "px", width: W / cols - 12 + "px", height: H / rows - 12 + "px" }); w.el.classList.remove("max"); w.api.resize?.(); });
}
/* ---------- notifications ---------- */
let feed = [], unread = 0;
function notify(n) {
  n = { when: new Date(), ...n };
  feed.unshift(n); feed = feed.slice(0, 30); unread++;
  const badge = $("[data-badge]"); badge.hidden = false; badge.textContent = unread > 9 ? "9+" : unread;
  const b = document.createElement("button");
  b.className = "banner"; b.innerHTML = `${tile(n.app)}<span><b>${esc(n.from)}</b><span>${esc(n.text)}</span></span><small>agora</small>`;
  b.onclick = () => { b.remove(); act(n); };
  $("#banners").prepend(b); blip("ping");
  setTimeout(() => { b.classList.add("out"); setTimeout(() => b.remove(), 400); }, 5200);
  drawCenter();
}
function act(n) { if (n.go) openApp("browser", n.go); else if (n.open) openApp(n.open, n.arg); }
function drawCenter() {
  $("#centerList").innerHTML = feed.map((n, i) => `<button class="ntf" data-n="${i}">${tile(n.app)}<div><b>${esc(n.from)}</b><p>${esc(n.text)}</p></div><small>${n.when.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</small></button>`).join("") || `<p class="empty">Nada novo. Leonida está estranhamente quieta.</p>`;
}
function toggleCenter(force) {
  const c = $("#center"); c.hidden = force != null ? !force : !c.hidden;
  if (!c.hidden) { unread = 0; $("[data-badge]").hidden = true; drawCenter(); }
}
const AMBIENT = () => {
  const { going, fresh } = INVs(), pick = (a) => a[Math.floor(Math.random() * a.length)];
  const c = going.length && Math.random() < 0.5 ? pick(going) : pick(fresh);
  if (!c) return null;
  return going.includes(c) ? { app: "cases", from: "Investigação em andamento", text: `${c.title} · ${c.region}. Ainda há pistas fechadas.`, open: "cases", arg: c.id } : { app: "cases", from: "Caso sugerido", text: `${c.title} · ${c.region} · ~${c.min || 60} min`, open: "cases", arg: c.id };
};
let ambT;
function ambient() { clearTimeout(ambT); ambT = setTimeout(() => { const n = AMBIENT(); if (!document.hidden && n) notify(n); ambient(); }, 180000 + Math.random() * 120000); }

/* ---------- spotlight ---------- */
const nrm = (s) => String(s).toLowerCase().normalize("NFD").replace(new RegExp("[\\u0300-\\u036f]", "g"), "");
let spotSel = 0, spotItems = [];
function spotIndex() {
  const out = Object.entries(APPS).map(([id, a]) => ({ kind: "App", title: a.label === a.name ? a.name : `${a.label} · ${a.name}`, icon: id, run: () => openApp(id) }));
  (window.LEO_CASES?.cases || []).forEach((c) => out.push({ kind: "Caso", title: c.title, sub: c.region + " · " + c.id, text: (c.tags || []).join(" ") + " " + c.summary, icon: "cases", run: () => openApp("cases", c.id) }));
  (LEO.regions || []).forEach((r) => out.push({ kind: "Região", title: r.name, sub: r.tag, icon: "map", run: () => openApp("map", r.id) }));
  (LEO.people || []).forEach((p) => out.push({ kind: "Pessoa", title: p.name, sub: p.role, icon: "people", run: () => openApp("browser", "leonidapedia.lnd/personagens/" + p.id) }));
  (window.LEO_UTIL?.allPages() || []).forEach((p) => out.push({ kind: "Site", title: p.title, sub: p.url, text: p.text, icon: "browser", run: () => openApp("browser", p.url) }));
  return out;
}
function spot(open = true) {
  const s = $("#spot"); s.hidden = !open;
  if (open) { const q = $("#spotq"); q.value = ""; spotRender(""); q.focus(); }
}
function spotRender(q) {
  const t = nrm(q).split(/\s+/).filter(Boolean);
  const all = spotIndex();
  spotItems = (t.length ? all.map((x) => { const a = nrm(x.title + " " + (x.sub || "")), b = nrm(x.text || ""); let s = 0; for (const w of t) { if (a.includes(w)) s += a.startsWith(w) ? 6 : 4; else if (b.includes(w)) s += 1; else s -= 9; } return [s + (x.kind === "App" ? 2 : 0), x]; }).filter((r) => r[0] > 0).sort((a, b) => b[0] - a[0]).map((r) => r[1]) : all.filter((x) => x.kind === "App" || x.kind === "Região")).slice(0, 12);
  spotSel = 0;
  $("#spotres").innerHTML = spotItems.map((x, i) => `<button data-si="${i}" class="${i === 0 ? "on" : ""}">${tile(x.icon)}<span><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span><em>${x.kind}</em></button>`).join("") || `<p class="empty">Nada encontrado. Tente “Vice City” ou “rádio”.</p>`;
}
function spotGo(i) { const x = spotItems[i]; if (!x) return; spot(false); x.run(); }

/* ---------- context menu ---------- */
function ctxMenu(x, y) {
  const m = $("#ctx");
  m.innerHTML = [["Buscar…", "spot"], ["Nova nota", "note"], ["Organizar janelas", "tile"], ["Trocar papel de parede", "wall"], ["Notificações", "center"], ["Sobre o LEO OS", "about"]].map(([t, a]) => `<button role="menuitem" data-act="${a}">${t}</button>`).join("");
  m.hidden = false;
  m.style.left = Math.min(x, innerWidth - 220) + "px"; m.style.top = Math.min(y, innerHeight - 260) + "px";
}

window.OS = { open: openApp, home: goHome, toast, blip, store, prefs, savePrefs: () => store.set("prefs", prefs), applyWall, browse: (url) => openApp("browser", url), notify };

/* ---------- global clicks ---------- */
document.addEventListener("click", (e) => {
  if (!e.target.closest("#ctx")) $("#ctx").hidden = true;
  if (!e.target.closest("#center,[data-act=center]")) $("#center").hidden = true;
  const si = e.target.closest("[data-si]"); if (si) { spotGo(+si.dataset.si); return; }
  if (e.target.id === "spot") { spot(false); return; }
  const cn = e.target.closest("#center [data-n]"); if (cn) { toggleCenter(false); act(feed[+cn.dataset.n]); return; }
  const oc = e.target.closest("[data-opencase]"); if (oc && !oc.closest(".wb")) { openApp("cases", oc.dataset.opencase); return; }
  const o = e.target.closest("[data-open]");
  if (o && !o.closest(".wb")) { openApp(o.dataset.open); return; }
  const g = e.target.closest("[data-go]");
  if (g && !g.closest(".wb")) { openApp("browser", g.dataset.go); return; }
  const a = e.target.closest("[data-act]");
  if (a && !a.closest(".wb")) {
    const k = a.dataset.act; $("#ctx").hidden = true;
    if (k === "tile") tileWindows(); if (k === "home") goHome(); if (k === "spot") spot(true); if (k === "center") toggleCenter();
    if (k === "clear") { feed = []; drawCenter(); }
    if (k === "note") { const w = openApp("notes"); w?.api.create?.(); }
    if (k === "wall") { const ks = [...(window.LEO_MEDIA?.walls || []).map((w) => w[0]), "sunset", "dynamic"]; prefs.wall = ks[(ks.indexOf(prefs.wall) + 1) % ks.length]; store.set("prefs", prefs); applyWall(); toast("Papel de parede trocado"); }
    if (k === "about") openApp("browser", "about.lnd");
  }
});
document.addEventListener("contextmenu", (e) => { if (e.target.closest(".wb,input,textarea,#lock")) return; e.preventDefault(); ctxMenu(e.clientX, e.clientY); });
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); spot($("#spot").hidden); return; }
  if (!$("#spot").hidden) {
    if (e.key === "Escape") spot(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); spotSel = (spotSel + (e.key === "ArrowDown" ? 1 : -1) + spotItems.length) % Math.max(1, spotItems.length); $$("#spotres [data-si]").forEach((b, i) => { b.classList.toggle("on", i === spotSel); if (i === spotSel) b.scrollIntoView({ block: "nearest" }); }); }
    if (e.key === "Enter") spotGo(spotSel);
  } else if (e.key === "Escape") { $("#ctx").hidden = true; $("#center").hidden = true; }
});
document.addEventListener("input", (e) => { if (e.target.id === "spotq") spotRender(e.target.value); });
setInterval(() => { if (prefs.wall === "dynamic") applyWall(); }, 60000);

/* ---------- boot + lock ---------- */
function unlock() {
  const l = $("#lock"); if (!l || l.classList.contains("gone")) return;
  l.classList.add("gone"); ac(); blip("ping");
  setTimeout(() => { const { C } = INVs(); notify({ app: "cases", from: "Investigações", text: `${C.cases.length} casos verificados em guias, com pistas graduais. Comece pelo quadro.`, open: "cases" }); }, 3500);
  ambient();
  setTimeout(() => { l.remove(); const h = location.hash.slice(1); if (h.startsWith("web-")) openApp("browser", h.slice(4).replace(/--/g, "/")); else if (h.startsWith("map=")) openApp("map"); else if (!phone.matches) openApp("cases"); }, 450);
}
function boot() {
  const lines = ["LEO OS · projeto de fã, não oficial", "Carregando investigações verificadas…", "Carregando mapa de Leonida (GTADB · CC BY 4.0)…", "Carregando Leonidapedia…", "Pronto."];
  const log = $("#bootlog"); let i = 0;
  const step = setInterval(() => { log.textContent = lines[Math.min(i++, lines.length - 1)]; }, 380);
  const done = () => { clearInterval(step); const b = $("#boot"); if (!b) return; b.classList.add("gone"); setTimeout(() => b.remove(), 600); };
  $("#boot").addEventListener("click", done);
  setTimeout(done, prefs.boot ? 2100 : 200);
  const l = $("#lock");
  l.addEventListener("click", unlock);
  l.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") unlock(); });
  let y0 = null;
  l.addEventListener("touchstart", (e) => (y0 = e.touches[0].clientY), { passive: true });
  l.addEventListener("touchmove", (e) => { if (y0 != null && y0 - e.touches[0].clientY > 60) unlock(); }, { passive: true });
  document.addEventListener("keydown", (e) => { if ($("#lock") && !e.metaKey && !e.ctrlKey) unlock(); }, { once: true });
}
build();
boot();
}
