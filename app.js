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
const sysReduce = matchMedia("(prefers-reduced-motion: reduce)");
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
  sound: S('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
  mute: S('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 5 6M22 9l-5 6"/>'),
  moon: S('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  motion: S('<circle cx="12" cy="12" r="3"/><path d="M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>'),
  grid: S('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  image: S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>'),
  sliders: S('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
  left: S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16" /><path d="M3 4h9v16H3z" fill="currentColor" opacity=".35"/>'),
  right: S('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/><path d="M12 4h9v16h-9z" fill="currentColor" opacity=".35"/>'),
  note: S('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  info: S('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
  power: S('<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>'),
  battery: S('<rect x="2.5" y="7" width="17" height="10" rx="2.5"/><path d="M22 10.5v3"/><rect x="4.5" y="9" width="11" height="6" rx="1" fill="currentColor" stroke="none"/>'),
  chev: S('<path d="m6 15 6-6 6 6"/>'),
  switcher: S('<rect x="3" y="6" width="12" height="13" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>'),
};
window.ICON = ICON;
const APPS = {
  cases: { name: "Investigações", label: "Casos", bg: "linear-gradient(140deg,#ff3d7f,#7a1c4a)", w: 1120, h: 760 },
  browser: { name: "Wavelength", label: "Navegador", bg: "linear-gradient(140deg,#ff3d7f,#ff9a3c)", w: 1060, h: 720 },
  map: { name: "Mapas", label: "Mapas", bg: "linear-gradient(140deg,#19c9b6,#1b6fb5)", w: 980, h: 680 },
  people: { name: "Pessoas", label: "Pessoas", bg: "linear-gradient(140deg,#ffc861,#ff6b5b)", w: 860, h: 620 },
  notes: { name: "Notas", label: "Notas", bg: "linear-gradient(140deg,#ffe08a,#ffb347)", w: 760, h: 540 },
  progress: { name: "Guia da Platina", label: "Platina", bg: "linear-gradient(140deg,#5d6bff,#9fd8ff)", w: 900, h: 720 },
  settings: { name: "Ajustes", label: "Ajustes", bg: "linear-gradient(140deg,#6b6380,#3a3350)", w: 640, h: 600 },
};
const tile = (id, cls = "") => `<span class="ic ${cls}" style="background:${(APPS[id] || APPS.settings).bg}">${ICON[id] || ICON.bell}</span>`;
window.tile = tile;

/* ---------- prefs ---------- */
const prefs = Object.assign({ sound: true, vol: 0.6, wall: (window.LEO_MEDIA?.walls?.[0]?.[0]) || "sunset", boot: true, dnd: false, still: false, awake: false, full: true, start: "" }, store.get("prefs", {}));
if (["motel", "costa", "brejo"].includes(prefs.wall)) prefs.wall = (window.LEO_MEDIA?.walls?.[0]?.[0]) || "sunset";
const reduced = () => prefs.still || sysReduce.matches;

/* ---------- sound: síntese WebAudio, sem arquivos ---------- */
let actx = null, master = null, gestured = false;
const markGesture = () => { gestured = true; };
addEventListener("pointerdown", markGesture, { capture: true, once: true });
addEventListener("keydown", markGesture, { capture: true, once: true });
function ac() {
  if (!gestured) return null;
  if (!actx) {
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const comp = actx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 4;
      master = actx.createGain(); master.connect(comp).connect(actx.destination);
    } catch { actx = null; }
  }
  if (actx?.state === "suspended") actx.resume().catch(() => {});
  if (master) master.gain.value = Math.max(0, Math.min(1, +prefs.vol || 0)) * 0.9;
  return actx;
}
window.ac = ac;
/* um tom: freq inicial→final, ataque curto, decaimento exponencial */
function tone(c, t, f0, f1, dur, gain, type = "sine", attack = 0.006, filt = 0) {
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.7);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let n = o;
  if (filt) { const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = filt; n = o.connect(lp); }
  n.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.02);
}
let noiseBuf = null;
function noise(c, t, dur, gain, hp = 2000) {
  if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf; f.type = "highpass"; f.frequency.value = hp;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(master); s.start(t); s.stop(t + dur + 0.02);
}
const NOTE = (n) => 440 * 2 ** ((n - 69) / 12);
const SFX = {
  tick: (c, t) => { tone(c, t, 1900, 1700, 0.035, 0.02); },
  tap: (c, t) => { noise(c, t, 0.018, 0.035, 3800); },
  key: (c, t) => { noise(c, t, 0.014, 0.025, 5200 + Math.random() * 1500); },
  open: (c, t) => { tone(c, t, NOTE(76), NOTE(83), 0.16, 0.045, "sine"); tone(c, t + 0.05, NOTE(83), NOTE(88), 0.18, 0.025, "triangle"); },
  close: (c, t) => { tone(c, t, NOTE(83), NOTE(74), 0.14, 0.035, "sine"); },
  min: (c, t) => { tone(c, t, 720, 260, 0.22, 0.04, "sine", 0.008, 2400); noise(c, t, 0.12, 0.012, 1200); },
  restore: (c, t) => { tone(c, t, 300, 760, 0.2, 0.04, "sine", 0.008, 2600); },
  snap: (c, t) => { tone(c, t, 180, 120, 0.09, 0.07, "sine"); noise(c, t, 0.03, 0.03, 3000); },
  switch: (c, t) => { tone(c, t, NOTE(81), NOTE(81), 0.09, 0.03, "triangle"); },
  toast: (c, t) => { tone(c, t, NOTE(84), NOTE(84), 0.18, 0.028, "triangle"); },
  notify: (c, t) => { tone(c, t, NOTE(81), NOTE(81), 0.45, 0.045, "triangle", 0.004); tone(c, t + 0.11, NOTE(88), NOTE(88), 0.6, 0.04, "triangle", 0.004); tone(c, t + 0.11, NOTE(100), NOTE(100), 0.25, 0.008, "sine"); },
  error: (c, t) => { tone(c, t, 220, 210, 0.11, 0.05, "square", 0.005, 900); tone(c, t + 0.12, 175, 165, 0.16, 0.05, "square", 0.005, 900); },
  trophy: (c, t) => { [72, 76, 79, 84].forEach((n, i) => tone(c, t + i * 0.075, NOTE(n), NOTE(n), 0.5 - i * 0.05, 0.04, "triangle", 0.004)); tone(c, t + 0.3, NOTE(96), NOTE(96), 0.6, 0.012, "sine"); tone(c, t + 0.36, NOTE(91), NOTE(91), 0.7, 0.01, "sine"); },
  unlock: (c, t) => { tone(c, t, NOTE(79), NOTE(79), 0.14, 0.035, "triangle"); tone(c, t + 0.07, NOTE(86), NOTE(86), 0.22, 0.03, "triangle"); },
  lock: (c, t) => { noise(c, t, 0.03, 0.05, 1800); tone(c, t, 160, 110, 0.08, 0.08, "sine"); },
  boot: (c, t) => { [[53, 0], [60, 0.02], [65, 0.04], [69, 0.06], [72, 0.09], [77, 0.14]].forEach(([n, d], i) => tone(c, t + d, NOTE(n), NOTE(n), 2.2 - i * 0.12, 0.05 - i * 0.004, i % 2 ? "triangle" : "sine", 0.06, 2600)); },
};
const SFX_ALIAS = { ping: "notify" };
const lastPlay = {};
function blip(type = "open") {
  if (!prefs.sound || !gestured || document.hidden) return;
  const name = SFX_ALIAS[type] || type, fn = SFX[name] || SFX.tick;
  const now = performance.now(); if (now - (lastPlay[name] || 0) < 45) return; lastPlay[name] = now;
  const c = ac(); if (!c || !master) return;
  try { fn(c, c.currentTime + 0.005); } catch { /* audio indisponível */ }
}

/* ---------- toast ---------- */
let tt;
function toast(msg, kind) {
  const t = $("#toast"); t.textContent = msg; t.classList.toggle("err", kind === "error"); t.classList.add("on");
  blip(kind === "error" ? "error" : "toast");
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 2600);
}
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
function applyWall() { const wi = prefs.wall === "dynamic" ? skyNow() : WALLS[prefs.wall]; if (wi) document.documentElement.style.setProperty("--wallimg", wi); else document.documentElement.style.removeProperty("--wallimg"); $$(".wall").forEach((w) => { w.classList.toggle("sunset", prefs.wall === "sunset"); w.classList.toggle("dyn", prefs.wall === "dynamic"); w.style.backgroundImage = prefs.wall === "dynamic" ? skyNow() : WALLS[prefs.wall] || ""; }); }
function applyPrefs() {
  root.classList.toggle("still", !!prefs.still);
  $$("[data-cc]").forEach((b) => { const k = b.dataset.cc; if (k in prefs) { b.classList.toggle("on", !!prefs[k]); b.setAttribute("aria-pressed", !!prefs[k]); } });
  const v = $("#ccVol"); if (v) { v.value = Math.round((+prefs.vol || 0) * 100); v.style.setProperty("--v", v.value + "%"); }
  const si = $("[data-cc=sound] .cc-ic"); if (si) si.innerHTML = prefs.sound ? ICON.sound : ICON.mute;
  $$("[data-dndmark]").forEach((e) => (e.hidden = !prefs.dnd));
  if (master) master.gain.value = Math.max(0, Math.min(1, +prefs.vol || 0)) * 0.9;
}
function savePrefs() { store.set("prefs", prefs); applyPrefs(); wake(); }
/* manter a tela ligada (Wake Lock): para usar o celular como segunda tela enquanto joga */
let wakeLock = null;
async function wake() {
  try {
    if (prefs.awake && !wakeLock && document.visibilityState === "visible" && navigator.wakeLock) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
    else if (!prefs.awake && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch { wakeLock = null; }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") wake(); });
const order = ["browser", "notes", "settings"];
const dockApps = ["browser", "notes", "settings"];
const INVs = () => { const L = window.LEO_TRAIL?.list?.() || []; const all = L.map((m) => ({ id: m.id, title: m.name, start: window.LEO_TRAIL.next(m.id), k: m.done === m.keys.length ? "resolvido" : m.done ? "andamento" : "novo" })); const by = (k) => all.filter((c) => c.k === k); return { C: { cases: all }, done: by("resolvido"), going: by("andamento"), fresh: by("novo") }; };
function invCard() { const { C, done, going, fresh } = INVs(); const nx = going[0] || fresh.slice().sort((a, b) => (a.min || 60) - (b.min || 60))[0]; const pct = Math.round(done.length / Math.max(1, C.cases.length) * 100); return `<div class="wcard inv-w"><h3>Mistérios da LeoNet</h3><div class="inv-wbar"><i style="width:${pct}%"></i></div><p><b>${done.length}/${C.cases.length}</b> resolvidos</p>${nx ? `<button data-opencase="${nx.id}"><small>${going.includes(nx) ? "Continuar" : "Pista nova"}</small>${esc(nx.title)}<small>${esc(nx.start.split("/")[0])}</small></button>` : ""}</div>`; }
function refreshInvCards() { $$(".inv-w").forEach((e) => (e.outerHTML = invCard())); }
window.LEO_REFRESH_INV = refreshInvCards;
const relDate = () => { const r = LEO.release; if (Array.isArray(r)) return (r.find((x) => Array.isArray(x) && x[0] === "Lançamento") || [])[1] || ""; return r?.date || ""; };
const dateLong = (d = new Date()) => { const s = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); return s.charAt(0).toUpperCase() + s.slice(1); };

function build() {
  root.insertAdjacentHTML("beforeend", `
  <div class="wall"></div>
  <div class="home" aria-label="Tela inicial">
    <div class="home-day"><b data-date></b></div>
    <button class="home-search" data-act="spot">${ICON.search}<span>Buscar em Leonida</span></button>
    ${invCard()}
    <div class="grid">${order.map((id) => `<button data-open="${id}">${tile(id)}<span>${APPS[id].label}</span></button>`).join("")}</div>
  </div>
  <nav class="icons" aria-label="Área de trabalho">${order.map((id) => `<button class="dicon" data-open="${id}">${tile(id)}<span>${APPS[id].label}</span></button>`).join("")}</nav>
  <aside class="widget">
    <div class="wcard w-clock"><time data-clock></time><span data-date></span></div>
    ${invCard()}
    <div class="wcard"><h3>Lançamento</h3><p class="wrel">${esc(relDate())}</p><button data-go="leonidapedia.lnd/jogo">Tudo sobre o jogo<small>Leonidapedia</small></button></div>
  </aside>
  <div class="snap-prev" id="snapPrev" aria-hidden="true"></div>
  <div class="wins" id="wins"></div>
  <header class="bar">
    <button class="logo" data-act="logo" aria-label="Menu iFruit" aria-haspopup="menu"><img class="mb-fruit" src="media/ifruit.webp" alt="" width="16" height="16"></button>
    <span class="cur" id="cur">Área de trabalho</span>
    <span class="menu"><button data-go="leoogle.lnd">Início da web</button><button data-act="tile">Organizar janelas</button><button data-go="leonidapedia.lnd/ajuda">Ajuda</button></span>
    <span class="tray">
      <button class="tray-b" data-act="spot" aria-label="Buscar (Ctrl+K)" title="Buscar · Ctrl+K">${ICON.search}</button>
      <button class="tray-b" data-act="cc" aria-label="Central de controle" title="Central de controle">${ICON.sliders}</button>
      <button class="tray-b bell" data-act="center" aria-label="Notificações">${ICON.bell}<i data-badge hidden></i></button>
      <button class="tray-clock" data-act="center" aria-label="Notificações e data"><span class="tc-d" data-dshort></span><span data-clock></span></button>
      <button class="tray-sys" data-act="cc" aria-label="Central de controle"><span class="tray-dnd" data-dndmark hidden>${ICON.moon}</span><span title="LeoNet · Tidewater Cable">${ICON.wifi}</span><span class="tray-bat">${ICON.battery}<small>87%</small></span></button>
    </span>
  </header>
  <div class="banners" id="banners" aria-live="polite"></div>
  <aside class="center panel" id="center" aria-label="Notificações" aria-hidden="true">
    <div class="center-top"><time data-clock></time><span data-date></span></div>
    <div class="center-h"><b>Notificações</b><button class="btn sm" data-act="clear">Limpar tudo</button></div>
    <div class="center-l" id="centerList"></div>
  </aside>
  <aside class="cc panel" id="cc" aria-label="Central de controle" aria-hidden="true">
    <div class="cc-grid">
      <button class="cc-t" data-cc="sound" aria-pressed="false"><span class="cc-ic">${ICON.sound}</span><span><b>Sons</b><small>Sons do sistema</small></span></button>
      <button class="cc-t" data-cc="dnd" aria-pressed="false"><span class="cc-ic">${ICON.moon}</span><span><b>Não perturbe</b><small>Silencia avisos</small></span></button>
      <label class="cc-vol"><span class="cc-lbl">${ICON.sound}Volume</span><input type="range" id="ccVol" min="0" max="100" step="1" aria-label="Volume do sistema"></label>
      <button class="cc-s" data-act="wall"><span class="cc-ic">${ICON.image}</span>Papel de parede</button>
      <button class="cc-s" data-cc="full" aria-pressed="false" title="Esc sai da tela cheia"><span class="cc-ic">${ICON.fit || ICON.max}</span>Tela cheia</button>
      <button class="cc-s" data-cc="awake" aria-pressed="false" title="Útil com o celular ao lado do jogo"><span class="cc-ic">${ICON.battery}</span>Manter tela ligada</button>
      <button class="cc-s" data-cc="still" aria-pressed="false"><span class="cc-ic">${ICON.motion}</span>Reduzir movimento</button>
      <button class="cc-s cc-desk" data-act="tile"><span class="cc-ic">${ICON.grid}</span>Organizar janelas</button>
      <button class="cc-s" data-act="lockscreen"><span class="cc-ic">${ICON.lock}</span>Bloquear tela</button>
    </div>
    <button class="cc-foot" data-open="settings">${ICON.settings}Ajustes do sistema</button>
  </aside>
  <div class="spot" id="spot" hidden><div class="spot-box" role="dialog" aria-label="Busca"><div class="spot-in">${ICON.search}<input id="spotq" placeholder="Apps, regiões, pessoas, sites…" autocomplete="off" aria-label="Buscar em Leonida"><kbd>Esc</kbd></div><div class="spot-res" id="spotres"></div><div class="spot-foot"><span><kbd>↑</kbd><kbd>↓</kbd> navegar</span><span><kbd>↵</kbd> abrir</span><span><kbd>Ctrl</kbd><kbd>K</kbd> buscar</span></div></div></div>
  <div class="ctx" id="ctx" hidden role="menu"></div>
  <div class="sw" id="sw" hidden role="listbox" aria-label="Alternar apps"><div class="sw-box"></div></div>
  <nav class="dock" aria-label="Dock"><span class="dock-bg" aria-hidden="true"></span>${dockApps.map((id) => `<button data-open="${id}" data-tip="${APPS[id].label}" aria-label="${APPS[id].label}">${tile(id)}</button>`).join("")}${order.some((i) => !dockApps.includes(i)) ? `<span class="sep"></span>` : ""}${order.filter((i) => !dockApps.includes(i)).map((id) => `<button class="extra" data-open="${id}" data-tip="${APPS[id].label}" aria-label="${APPS[id].label}">${tile(id)}</button>`).join("")}</nav>
  <button class="homebar" aria-label="Tela inicial (deslize para cima: apps abertos)" data-act="home"></button>
  ${lockHTML()}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  applyWall(); applyPrefs();
  tick(); setInterval(tick, 10000);
}
/* usuário do laptop (estilo macOS): Jason ou Lucia, salvo nas preferências */
const USERS = { jason: "Jason Duval", lucia: "Lucia Caminos" };
const who = () => (USERS[prefs.user] ? prefs.user : "jason");
const avatar = (id, cls) => { const m = window.LEO_MEDIA?.people?.[id]; return m ? `<img class="${cls}" src="${esc(m.src)}" alt="${esc(USERS[id])}" style="object-position:${m.pos}" draggable="false">` : `<span class="${cls}">${USERS[id][0]}</span>`; };
const LK_START = [["", "Mesa"], ["agora.lnd", "Agora"], ["leoogle.lnd/maps", "Maps"], ["clubeplatina.lnd", "Platina"]];
function lockHTML() {
  return `<div class="lock" id="lock" role="button" tabindex="0" aria-label="Desbloquear"><div class="wall"></div>
    <div class="lk-top">${ICON.lock}</div>
    <time data-clockbig></time><div class="ld" data-date></div><div class="lock-loc">Leonida · Horário do Leste</div>
    <div class="notes-stack">${lockNotes()}</div>
    <div class="lk-users" data-lkopts role="group" aria-label="Usuário">${Object.keys(USERS).map((id) => `<button type="button" data-lkwho="${id}" class="lk-u${who() === id ? " on" : ""}" aria-pressed="${who() === id}" aria-label="${who() === id ? "Entrar como " : "Trocar para "}${USERS[id]}">${avatar(id, "lk-av")}<b>${USERS[id].split(" ")[0]}</b></button>`).join("")}</div>
    <p class="lk-hint">Toque na sua foto para entrar</p>
    <div class="lk-set" data-lkopts><span class="lk-lbl">Abrir em</span><div class="lk-seg" role="group" aria-label="Abrir ao entrar">${LK_START.map(([u, t]) => `<button type="button" data-lkstart="${u}" class="${prefs.start === u ? "on" : ""}" aria-pressed="${prefs.start === u}">${t}</button>`).join("")}</div>
      <div class="lk-row"><button type="button" data-lkfull class="lk-sw${prefs.full ? " on" : ""}" role="switch" aria-checked="${!!prefs.full}"><i></i>Tela cheia</button><a class="lk-cred" href="${esc(window.LEO_MEDIA?.people?.[who()]?.page || "https://www.rockstargames.com/VI")}" target="_blank" rel="noopener">Fotos © Rockstar Games</a></div></div>
    <div class="unlock"><span class="lk-chev">${ICON.chev}</span><span class="lk-t lk-touch">Deslize para cima para desbloquear</span><span class="lk-t lk-mouse">Clique, arraste para cima ou pressione uma tecla</span></div>
  </div>`;
}
function lockNotes() {
  const { C, done, going } = INVs(), when = ["agora", "5 min", "18 min", "1 h"];
  const b = (window.LEO_BUZZ?.(3) || []).map((x, i) => ({ app: x.app || (x.from === "Leoogle Maps" ? "map" : "browser"), from: x.from, text: `${x.head}: ${x.text}`, when: when[i + 1] }));
  const n = [...(done.length || going.length ? [{ app: "browser", from: "Leonida Oculta", text: `${done.length} de ${C.cases.length} mistérios resolvidos.` + (going[0] ? ` Em andamento: ${going[0].title}.` : ""), when: "agora" }] : []), ...b].slice(0, 3);
  return n.map((x) => `<div class="ntf">${tile(x.app)}<div><b>${esc(x.from)}</b><p>${esc(x.text)}</p></div><small>${esc(x.when)}</small></div>`).join("");
}
function tick() {
  const d = new Date();
  const hm = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  $$("[data-clock]").forEach((e) => (e.textContent = hm));
  $$("[data-clockbig]").forEach((e) => (e.textContent = hm));
  const dl = dateLong(d);
  $$("[data-date]").forEach((e) => (e.textContent = dl));
  let ds = d.toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short" }).replace(/\./g, ""); ds = ds.charAt(0).toUpperCase() + ds.slice(1);
  $$("[data-dshort]").forEach((e) => (e.textContent = ds));
}

/* ---------- windows ---------- */
const wins = new Map();
let z = 20, cascade = 0, active = null, mru = [];
const barH = () => $(".bar")?.offsetHeight || 30;
const DOCK_RES = 92;
const geoms = store.get("winpos", {});
const saveGeoms = () => store.set("winpos", geoms);
function rectOf(el) { return { l: el.offsetLeft, t: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }; }
function snapRect(zone) {
  const W = innerWidth, H = innerHeight, t = barH(), g = 8, bottom = H; /* o dock flutua por cima */
  if (zone === "max") return { l: 0, t, w: W, h: bottom - t };
  if (zone === "left") return { l: g, t: t + g, w: Math.round(W / 2 - g * 1.5), h: bottom - t - g * 2 };
  if (zone === "right") return { l: Math.round(W / 2 + g / 2), t: t + g, w: Math.round(W / 2 - g * 1.5), h: bottom - t - g * 2 };
  return null;
}
function clampRect(r) {
  const W = innerWidth, H = innerHeight, t = barH();
  const w = Math.min(r.w, W - 16), h = Math.min(r.h, H - t - 20);
  return { w, h, l: Math.max(-w + 120, Math.min(W - 120, r.l)), t: Math.max(t, Math.min(H - 70, r.t)) };
}
function place(el, r) { Object.assign(el.style, { left: r.l + "px", top: r.t + "px", width: r.w + "px", height: r.h + "px" }); }
/* FLIP: muda a geometria e anima só transform */
function setGeom(w, r, animate = true) {
  const el = w.el, a = rectOf(el);
  place(el, r);
  w.api.resize?.();
  if (!animate || reduced() || phone.matches) return;
  const b = rectOf(el); if (!b.w || !b.h) return;
  el.animate([{ transformOrigin: "0 0", transform: `translate(${a.l - b.l}px,${a.t - b.t}px) scale(${a.w / b.w},${a.h / b.h})` }, { transformOrigin: "0 0", transform: "none" }], { duration: 260, easing: "cubic-bezier(.2,.85,.25,1)" });
}
function launcherRect(id) {
  const sels = phone.matches ? [`.home [data-open="${id}"] .ic`, `.dock [data-open="${id}"] .ic`] : [`.dock [data-open="${id}"] .ic`, `.icons [data-open="${id}"] .ic`];
  for (const s of sels) { const e = $(s); if (e) { const r = e.getBoundingClientRect(); if (r.width > 4 && r.bottom > 0 && r.top < innerHeight) return r; } }
  return null;
}
/* zoom de/para o ícone (efeito "gênio" simplificado), só transform+opacity */
function fly(w, dir, from) {
  const el = w.el, r = launcherRect(w.id);
  el.getAnimations().forEach((a) => a.cancel());
  if (reduced() || !r) {
    const k = dir === "in" ? [{ opacity: 0, transform: "scale(.98)" }, { opacity: 1, transform: "none" }] : [{ opacity: 1, transform: from || "none" }, { opacity: 0, transform: "scale(.98)" }];
    return el.animate(k, { duration: reduced() ? 1 : 170, easing: "ease-out", fill: dir === "out" ? "forwards" : "none" });
  }
  const b = rectOf(el);
  const to = `translate(${r.left - b.l}px,${r.top - b.t}px) scale(${r.width / b.w},${r.height / b.h})`;
  const k = dir === "in"
    ? [{ transformOrigin: "0 0", transform: to, opacity: 0.3 }, { transformOrigin: "0 0", opacity: 1, offset: 0.35 }, { transformOrigin: "0 0", transform: "none", opacity: 1 }]
    : [{ transformOrigin: "0 0", transform: from || "none", opacity: 1 }, { transformOrigin: "0 0", opacity: 1, offset: 0.6 }, { transformOrigin: "0 0", transform: to, opacity: 0 }];
  return el.animate(k, { duration: dir === "in" ? (phone.matches ? 380 : 340) : (phone.matches ? 320 : 300), easing: dir === "in" ? "cubic-bezier(.16,.9,.28,1)" : "cubic-bezier(.45,0,.75,.4)", fill: dir === "out" ? "forwards" : "none" });
}
function openApp(id, arg) {
  if (id === "cases") { window.LEO_TRAIL?.open(arg); return null; }
  /* Guia da Platina e Pessoas viraram páginas de sites (Clube Platina e Leonidapedia) */
  if (id === "progress") { const k = typeof arg === "string" ? arg : ""; return openApp("browser", "clubeplatina.lnd" + (k ? "/" + k : "")); }
  if (id === "people") return openApp("browser", "leonidapedia.lnd/personagens" + (typeof arg === "string" && arg ? "/" + arg : ""));
  if (id === "map") { const u = window.LEO_UTIL.mapsUrl(arg); const b = wins.get("browser"); if (b && b.api.go && b.api.current?.() === u) { if (b.el.classList.contains("min")) restore(b); else focus(b); return b; } return openApp("browser", u); }
  if (!APPS[id]) return;
  let w = wins.get(id);
  if (cardsOn) cardsExit(null, true);
  if (w) {
    if (w.el.classList.contains("min")) restore(w); else focus(w);
    if (phone.matches) hideOthers(w);
    if (arg != null) w.api.go?.(arg);
    return w;
  }
  const a = APPS[id];
  const el = document.createElement("section");
  el.className = "win"; el.dataset.app = id; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", a.name);
  el.innerHTML = `<header class="tb"><div class="ctl"><button class="x" aria-label="Fechar" title="Fechar">${ICON.close}</button><button class="mn" aria-label="Minimizar" title="Minimizar">${ICON.min}</button><button class="mx" aria-label="Maximizar" title="Maximizar">${ICON.max}</button></div><button class="back" aria-label="Voltar">${ICON.back}</button>${tile(id)}<span class="t">${esc(a.name)}</span><span class="tb-sp"></span></header><div class="wb"></div><i class="rz rz-e" data-rz="e" aria-hidden="true"></i><i class="rz rz-s" data-rz="s" aria-hidden="true"></i><i class="rz rz-w" data-rz="w" aria-hidden="true"></i><i class="rz rz-sw" data-rz="sw" aria-hidden="true"></i><i class="rz rz-se" data-rz="se" aria-hidden="true"></i>`;
  const W = innerWidth, H = innerHeight;
  const ww = Math.min(a.w, W - 40), hh = Math.min(a.h, H - 140);
  const off = (cascade++ % 6) * 28;
  let r = { w: ww, h: hh, l: Math.max(10, Math.min(W - ww - 10, (W - ww) / 2 - 80 + off)), t: Math.max(40, Math.min(H - hh - 90, (H - hh) / 2 - 50 + off)) };
  const g = geoms[id];
  w = { id, el, body: null, mode: null, prev: null, title: (t) => { $(".t", el).textContent = t; if (w === active) $("#cur").textContent = t; }, api: {} };
  if (g && g.w > 200 && g.h > 150) { r = clampRect(g); if (g.mode && snapRect(g.mode)) { w.prev = r; w.mode = g.mode; r = snapRect(g.mode); } }
  else if (id === "browser" && !phone.matches && snapRect("max")) { w.prev = r; w.mode = "max"; r = snapRect("max"); } /* 1ª vez: navegador ocupa a tela, como num laptop de verdade */
  place(el, r); el.classList.toggle("max", w.mode === "max"); el.classList.toggle("snapped", !!w.mode);
  $("#wins").appendChild(el);
  w.body = $(".wb", el);
  wins.set(id, w);
  const render = window.APP_RENDER?.[id];
  let crashed = false;
  try { w.api = render ? render(w.body, w, arg) || {} : {}; } catch (e) { console.error(e); crashed = true; w.body.innerHTML = `<p class="empty">Este aplicativo travou. Típico de Leonida.</p>`; }
  wire(w); focus(w); if (phone.matches) hideOthers(w);
  fly(w, "in"); blip(crashed ? "error" : "open"); bounce(id); syncDock();
  return w;
}
function hideOthers(w) { wins.forEach((x) => { if (x !== w) x.el.classList.add("min"); }); }
function focus(w) {
  active = w;
  w.el.style.zIndex = ++z;
  $$(".win").forEach((e) => e.classList.toggle("focus", e === w.el));
  $("#cur").textContent = $(".t", w.el).textContent;
  root.classList.add("app-open");
  mru = [w.id, ...mru.filter((x) => x !== w.id && wins.has(x))];
  syncDock();
}
function closeApp(w) {
  if (!wins.has(w.id)) return;
  try { w.api.destroy?.(); } catch (e) { console.error(e); }
  wins.delete(w.id); mru = mru.filter((x) => x !== w.id);
  blip("close");
  const el = w.el; el.classList.add("closing"); el.style.pointerEvents = "none";
  el.getAnimations().forEach((a) => a.cancel());
  const an = el.animate([{ opacity: 1, transform: getComputedStyle(el).transform === "none" ? "none" : getComputedStyle(el).transform }, { opacity: 0, transform: "scale(.94)" }], { duration: reduced() ? 1 : 180, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
  an.onfinish = () => el.remove();
  setTimeout(() => el.isConnected && el.remove(), 400);
  afterHide();
}
function minimize(w, silent) {
  if (w.el.classList.contains("min") || w.minimizing) return;
  w.minimizing = true;
  if (!silent) blip("min");
  const from = w.el.style.transform || "none"; w.el.style.transform = "";
  const an = fly(w, "out", from);
  const done = () => { if (!w.minimizing) return; w.minimizing = false; w.el.classList.add("min"); an.cancel(); };
  an.onfinish = done; setTimeout(done, 450);
  w.el.classList.remove("focus");
  afterHide(w);
}
function restore(w) {
  w.minimizing = false;
  w.el.classList.remove("min"); focus(w); fly(w, "in"); blip("restore");
}
function afterHide(skip) {
  const vis = [...wins.values()].filter((x) => x !== skip && !x.el.classList.contains("min"));
  if (!vis.length || phone.matches) { active = null; $("#cur").textContent = "Área de trabalho"; root.classList.remove("app-open"); $$(".win").forEach((e) => e.classList.remove("focus")); }
  else focus(vis.sort((a, b) => b.el.style.zIndex - a.el.style.zIndex)[0]);
  syncDock();
}
function goHome() {
  refreshInvCards();
  if (cardsOn) { cardsExit(null); return; }
  const vis = [...wins.values()].filter((x) => !x.el.classList.contains("min"));
  vis.forEach((w, i) => minimize(w, i > 0));
  if (!vis.length) afterHide();
}
function syncDock() {
  $$(".dock button[data-open]").forEach((b) => { const w = wins.get(b.dataset.open); b.classList.toggle("run", !!w); b.classList.toggle("act", !!w && w === active); });
}
function bounce(id) {
  if (reduced()) return;
  const b = $(`.dock [data-open="${id}"]`); if (!b) return;
  b.classList.remove("bounce"); void b.offsetWidth; b.classList.add("bounce");
  setTimeout(() => b.classList.remove("bounce"), 900);
}
function toggleMax(w) {
  if (phone.matches) return;
  if (w.mode === "max") unsnap(w);
  else snapTo(w, "max");
}
function snapTo(w, zone) {
  if (!w.mode) w.prev = rectOf(w.el);
  w.mode = zone;
  w.el.classList.toggle("max", zone === "max"); w.el.classList.add("snapped");
  setGeom(w, snapRect(zone)); blip("snap"); saveGeom(w);
}
function unsnap(w, animate = true) {
  const p = w.prev || rectOf(w.el);
  w.mode = null; w.el.classList.remove("max", "snapped");
  setGeom(w, clampRect(p), animate); saveGeom(w);
}
function saveGeom(w) {
  if (phone.matches) return;
  const r = w.mode ? (w.prev || rectOf(w.el)) : rectOf(w.el);
  geoms[w.id] = { l: r.l, t: r.t, w: r.w, h: r.h, mode: w.mode || null }; saveGeoms();
}
let suppressUntil = 0;
function wire(w) {
  const el = w.el, tb = $(".tb", el);
  el.addEventListener("pointerdown", () => { if (active !== w && !cardsOn) focus(w); }, true);
  $(".x", el).onclick = () => closeApp(w);
  $(".mn", el).onclick = () => minimize(w);
  $(".mx", el).onclick = () => toggleMax(w);
  $(".back", el).onclick = () => { if (!w.api.back?.()) phoneHome(); };
  tb.addEventListener("dblclick", (e) => { if (!e.target.closest("button")) toggleMax(w); });
  tb.addEventListener("contextmenu", (e) => { if (phone.matches) return; e.preventDefault(); e.stopPropagation(); winMenu(w, e.clientX, e.clientY); });
  /* arrastar: transform durante o gesto, geometria só no fim; encaixe nas bordas */
  tb.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || e.button > 0 || phone.matches || cardsOn) return;
    const x0 = e.clientX, y0 = e.clientY;
    let s = rectOf(el), moved = false, zone = null;
    try { tb.setPointerCapture(e.pointerId); } catch { /* */ }
    const mv = (ev) => {
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!moved) {
        if (Math.hypot(dx, dy) < 4) return;
        moved = true; el.classList.add("dragging"); root.classList.add("dragging");
        if (w.mode) { /* sai do encaixe mantendo o cursor na mesma proporção */
          const p = w.prev || { w: s.w * 0.7, h: s.h * 0.8 }, ratio = (x0 - s.l) / s.w;
          w.mode = null; el.classList.remove("max", "snapped");
          s = { l: x0 - ratio * p.w, t: Math.max(barH(), y0 - 18), w: p.w, h: p.h }; place(el, s); w.api.resize?.();
        }
      }
      const nl = Math.max(-s.w + 100, Math.min(innerWidth - 100, s.l + dx)), nt = Math.max(barH(), Math.min(innerHeight - 60, s.t + dy));
      el.style.transform = `translate3d(${nl - s.l}px,${nt - s.t}px,0)`;
      const x = ev.clientX, y = ev.clientY;
      const zn = y <= barH() + 2 ? "max" : x <= 6 ? "left" : x >= innerWidth - 7 ? "right" : null;
      if (zn !== zone) { zone = zn; snapPreview(zone); }
    };
    const up = (ev) => {
      tb.removeEventListener("pointermove", mv); tb.removeEventListener("pointerup", up); tb.removeEventListener("pointercancel", up);
      el.classList.remove("dragging"); root.classList.remove("dragging"); snapPreview(null);
      if (!moved) return;
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      const nl = Math.max(-s.w + 100, Math.min(innerWidth - 100, s.l + dx)), nt = Math.max(barH(), Math.min(innerHeight - 60, s.t + dy));
      el.style.transform = ""; place(el, { l: nl, t: nt, w: s.w, h: s.h });
      if (zone) { w.prev = { l: nl, t: nt, w: s.w, h: s.h }; snapTo(w, zone); } else saveGeom(w);
    };
    tb.addEventListener("pointermove", mv); tb.addEventListener("pointerup", up); tb.addEventListener("pointercancel", up);
  });
  /* redimensionar pelas bordas */
  $$(".rz", el).forEach((h) => h.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || phone.matches) return;
    e.preventDefault(); e.stopPropagation();
    const d = h.dataset.rz, x0 = e.clientX, y0 = e.clientY;
    if (w.mode) { w.mode = null; el.classList.remove("max", "snapped"); }
    const s = rectOf(el); let raf = 0, last = null;
    try { h.setPointerCapture(e.pointerId); } catch { /* */ } root.classList.add("resizing");
    const apply = () => {
      raf = 0; if (!last) return;
      const dx = last.x - x0, dy = last.y - y0, r = { ...s };
      if (d.includes("e")) r.w = Math.max(360, s.w + dx);
      if (d.includes("s")) r.h = Math.max(260, Math.min(innerHeight - s.t - 4, s.h + dy));
      if (d.includes("w")) { r.w = Math.max(360, s.w - dx); r.l = s.l + s.w - r.w; }
      place(el, r); w.api.resize?.();
    };
    const mv = (ev) => { last = { x: ev.clientX, y: ev.clientY }; if (!raf) raf = requestAnimationFrame(apply); };
    const up = () => { h.removeEventListener("pointermove", mv); h.removeEventListener("pointerup", up); h.removeEventListener("pointercancel", up); root.classList.remove("resizing"); if (raf) cancelAnimationFrame(raf); apply(); saveGeom(w); };
    h.addEventListener("pointermove", mv); h.addEventListener("pointerup", up); h.addEventListener("pointercancel", up);
  }));
  el.addEventListener("keydown", (e) => { if (e.key === "Escape" && !e.defaultPrevented && !e.target.matches("input,textarea,select") && !anyOverlay()) minimize(w); });
}
let snapZone = null;
function snapPreview(zone) {
  const p = $("#snapPrev");
  if (zone === snapZone) return; snapZone = zone;
  if (!zone) { p.classList.remove("on"); return; }
  place(p, snapRect(zone)); p.classList.toggle("max", zone === "max");
  void p.offsetWidth; p.classList.add("on"); blip("tick");
}
function tileWindows() {
  const vis = [...wins.values()].filter((x) => !x.el.classList.contains("min"));
  if (!vis.length || phone.matches) return;
  const cols = Math.ceil(Math.sqrt(vis.length)), rows = Math.ceil(vis.length / cols);
  const t0 = barH() + 6, W = innerWidth, H = innerHeight - t0 - DOCK_RES;
  vis.forEach((w, i) => { const c = i % cols, r = Math.floor(i / cols); w.mode = null; w.el.classList.remove("max", "snapped"); setGeom(w, { l: Math.round(c * W / cols + 6), t: Math.round(t0 + r * H / rows), w: Math.round(W / cols - 12), h: Math.round(H / rows - 10) }); saveGeom(w); });
  blip("snap");
}
addEventListener("resize", () => {
  if (phone.matches) return;
  wins.forEach((w) => { if (w.mode) place(w.el, snapRect(w.mode)); else { const r = rectOf(w.el), c = clampRect(r); if (c.l !== r.l || c.t !== r.t || c.w !== r.w || c.h !== r.h) place(w.el, c); } });
});

/* ---------- dock: ampliação (desktop), só transform ---------- */
(function dockMagnify() {
  let dock, btns = [], centers = [], raf = 0, px = null, dockW = 500;
  const fine = matchMedia("(hover:hover) and (pointer:fine)");
  const reset = () => { btns.forEach((b) => { b.style.removeProperty("--s"); b.style.removeProperty("--x"); }); dock?.style.removeProperty("--gs"); };
  const frame = () => {
    raf = 0; if (px == null) return;
    const base = 50, R = 120, MAX = 0.55;
    const sc = centers.map((c) => { const d = Math.abs(px - c); return d > R ? 1 : 1 + MAX * Math.cos((d / R) * Math.PI / 2) ** 2; });
    const extra = sc.map((s) => (s - 1) * base), total = extra.reduce((a, b) => a + b, 0);
    let acc = 0;
    btns.forEach((b, i) => { const shift = acc + extra[i] / 2 - total / 2; acc += extra[i]; b.style.setProperty("--s", sc[i].toFixed(3)); b.style.setProperty("--x", shift.toFixed(1) + "px"); });
    dock.style.setProperty("--gs", (1 + total / dockW).toFixed(4));
  };
  document.addEventListener("pointermove", (e) => {
    if (!dock) dock = $(".dock");
    if (!dock || phone.matches || !fine.matches || reduced() || e.pointerType !== "mouse") return;
    const over = e.target.closest?.(".dock");
    if (!over) { if (px != null) { px = null; dock.classList.remove("mag"); reset(); } return; }
    if (px == null) {
      btns = $$("button", dock).filter((b) => b.offsetParent);
      centers = btns.map((b) => { const r = b.getBoundingClientRect(); return r.left + r.width / 2; });
      dockW = dock.offsetWidth || 500; dock.classList.add("mag");
    }
    px = e.clientX; if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  document.addEventListener("pointerleave", () => { px = null; dock?.classList.remove("mag"); reset(); });
})();

/* ---------- notifications ---------- */
let feed = (store.get("feed", []) || []).map((n) => ({ ...n, when: new Date(n.when) })).filter((n) => !isNaN(n.when));
let unread = 0;
const saveFeed = () => store.set("feed", feed.slice(0, 30).map((n) => ({ ...n, when: n.when.toISOString() })));
const isAch = (n) => /conquista|platina|troféu/i.test((n.from || "") + " " + (n.app === "progress" ? n.text : ""));
function notify(n) {
  n = { when: new Date(), ...n };
  feed.unshift(n); feed = feed.slice(0, 30); saveFeed(); unread++;
  const badge = $("[data-badge]"); badge.hidden = false; badge.textContent = unread > 9 ? "9+" : unread;
  if (!$("#center").classList.contains("on")) drawCenter(); else drawCenter();
  if (prefs.dnd) return;
  /* com um painel aberto (central, controle) o aviso já está à vista na central: sem faixa por trás */
  if (document.querySelector(".panel.on")) return;
  const b = document.createElement("button");
  b.className = "banner" + (isAch(n) ? " gold" : ""); b.innerHTML = `${tile(n.app)}<span><b>${esc(n.from)}</b><span>${esc(n.text)}</span></span><small>agora</small>`;
  let gone = false;
  const out = (dir = "x") => { if (gone) return; gone = true; b.classList.add("out", "out-" + dir); setTimeout(() => b.remove(), 380); };
  b.onclick = () => { if (b.dataset.swiped) return; out(); act(n); };
  swipeAway(b, out);
  $("#banners").prepend(b); blip(isAch(n) ? "trophy" : "notify");
  [...$("#banners").children].slice(3).forEach((x) => x.remove());
  setTimeout(() => out(), phone.matches ? 3800 : 6000);
}
function swipeAway(el, out) {
  let x0, y0, id = null;
  el.addEventListener("pointerdown", (e) => { x0 = e.clientX; y0 = e.clientY; id = e.pointerId; });
  el.addEventListener("pointermove", (e) => {
    if (id !== e.pointerId) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.abs(dx) > 6 || dy < -6) { try { el.setPointerCapture(e.pointerId); } catch { /* */ } el.style.transform = phone.matches ? `translateY(${Math.min(0, dy)}px)` : `translateX(${Math.max(0, dx)}px)`; el.dataset.swiped = 1; }
  });
  const end = (e) => {
    if (id !== e.pointerId) return; id = null;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (phone.matches ? dy < -36 : dx > 60) { el.style.transform = ""; out(phone.matches ? "up" : "x"); }
    else el.style.transform = "";
    setTimeout(() => delete el.dataset.swiped, 0);
  };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
}
function act(n) { if (!n) return; if (n.go) openApp("browser", n.go); else if (n.open) openApp(n.open, n.arg); }
function whenLbl(d) {
  const now = new Date(), diff = (now - d) / 60000;
  if (diff < 1) return "agora";
  if (diff < 60) return `há ${Math.floor(diff)} min`;
  if (d.toDateString() === now.toDateString()) return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "short" }).replace(/\./g, "");
}
function drawCenter() {
  const today = new Date().toDateString();
  let lastGroup = "";
  $("#centerList").innerHTML = feed.map((n, i) => {
    const g = n.when.toDateString() === today ? "Hoje" : "Antes";
    const head = g !== lastGroup ? `<h4 class="center-g">${g}</h4>` : ""; lastGroup = g;
    return `${head}<div class="ntf-w"><button class="ntf${isAch(n) ? " gold" : ""}" data-n="${i}">${tile(n.app)}<div><b>${esc(n.from)}</b><p>${esc(n.text)}</p></div><small>${whenLbl(n.when)}</small></button><button class="ntf-x" data-nx="${i}" aria-label="Dispensar">${ICON.close}</button></div>`;
  }).join("") || `<p class="empty center-empty">${ICON.bell}Nada novo. Leonida está estranhamente quieta.</p>`;
}
function panel(id, force) {
  const p = $("#" + id), open = force != null ? force : !p.classList.contains("on");
  ["center", "cc"].forEach((k) => { if (k !== id) { $("#" + k).classList.remove("on"); $("#" + k).setAttribute("aria-hidden", "true"); } });
  p.classList.toggle("on", open); p.setAttribute("aria-hidden", String(!open));
  if (open) { if (id === "center") { unread = 0; $("[data-badge]").hidden = true; drawCenter(); } applyPrefs(); blip("tap"); }
}
function toggleCenter(force) { panel("center", force); }
const AMBIENT = () => {
  const { going, fresh } = INVs(), pick = (a) => a[Math.floor(Math.random() * a.length)];
  if (Math.random() < 0.6) { const x = window.LEO_BUZZ?.(4)?.[Math.floor(Math.random() * 3) + 1]; if (x) return { app: x.app || (x.from === "Leoogle Maps" ? "map" : "browser"), from: x.from, text: `${x.head}: ${x.text}`, open: "browser", arg: x.arg }; }
  const c = going.length && Math.random() < 0.5 ? pick(going) : pick(fresh);
  if (!c) return null;
  return going.includes(c) ? { app: "browser", from: "Leonida Oculta", text: `Nova resposta em “${c.title}”. Ainda há pistas fechadas.`, open: "browser", arg: c.start } : { app: "browser", from: "Leonida Oculta", text: `Tópico em alta: ${c.title}`, open: "browser", arg: c.start };
};
let ambT;
function ambient() { clearTimeout(ambT); ambT = setTimeout(() => { const n = AMBIENT(); if (!document.hidden && n) notify(n); ambient(); }, 180000 + Math.random() * 120000); }

/* ---------- spotlight ---------- */
const nrm = (s) => String(s).toLowerCase().normalize("NFD").replace(new RegExp("[\\u0300-\\u036f]", "g"), "");
let spotSel = 0, spotItems = [], spotOpen = false, spotT;
function spotIndex() {
  const out = Object.entries(APPS).filter(([id]) => ["browser", "notes", "settings"].includes(id)).map(([id, a]) => ({ kind: "App", title: a.label === a.name ? a.name : `${a.label} · ${a.name}`, icon: id, run: () => openApp(id) }));
  (window.LEO_CASES?.cases || []).forEach((c) => out.push({ kind: "Caso", title: c.title, sub: c.region + " · " + c.id, text: (c.tags || []).join(" ") + " " + c.summary, icon: "browser", run: () => window.LEO_TRAIL?.open(c.id) }));
  (LEO.regions || []).forEach((r) => out.push({ kind: "Região", title: r.name, sub: r.tag, icon: "map", run: () => openApp("map", r.id) }));
  (LEO.people || []).forEach((p) => out.push({ kind: "Pessoa", title: p.name, sub: p.role, icon: "people", run: () => openApp("browser", "leonidapedia.lnd/personagens/" + p.id) }));
  (window.LEO_UTIL?.allPages() || []).forEach((p) => out.push({ kind: "Site", title: p.title, sub: p.url, text: p.text, icon: "browser", run: () => openApp("browser", p.url) }));
  (window.LEO_TRAIL?.list?.() || []).forEach((m) => out.push({ kind: "Mistério", title: m.name, sub: (m.done === m.keys.length ? "Resolvido · " : m.done + "/" + m.keys.length + " · próximo: ") + window.LEO_TRAIL.next(m.id), icon: "browser", run: () => openApp("browser", window.LEO_TRAIL.next(m.id)) }));
  const seen = new Set(); (window.LEO_PLACES || []).forEach((p) => { const k = p[0] + "|" + p[2]; if (seen.has(k)) return; seen.add(k); out.push({ kind: "Lugar", title: p[0], sub: [p[1], p[2]].filter(Boolean).join(", "), icon: "map", run: () => openApp("map", { x: p[3], y: p[4], z: 14, label: p[0] }) }); });
  return out;
}
function spot(open = true) {
  const s = $("#spot");
  if (open === spotOpen) { if (open) $("#spotq").focus(); return; }
  spotOpen = open; clearTimeout(spotT);
  if (open) { closeMenus(); s.hidden = false; void s.offsetWidth; s.classList.add("on"); const q = $("#spotq"); q.value = ""; spotRender(""); q.focus(); blip("tap"); }
  else { s.classList.remove("on"); spotT = setTimeout(() => { if (!spotOpen) s.hidden = true; }, reduced() ? 0 : 160); $("#spotq").blur(); }
}
function spotRender(q) {
  const t = nrm(q).split(/\s+/).filter(Boolean);
  const all = spotIndex();
  spotItems = (t.length ? all.map((x) => { const a = nrm(x.title + " " + (x.sub || "")), b = nrm(x.text || ""); let s = 0; for (const w of t) { if (a.includes(w)) s += a.startsWith(w) ? 6 : 4; else if (b.includes(w)) s += 1; else s -= 9; } return [s + (x.kind === "App" ? 2 : 0), x]; }).filter((r) => r[0] > 0).sort((a, b) => b[0] - a[0]).map((r) => r[1]) : all.filter((x) => x.kind === "App" || x.kind === "Região")).slice(0, 12);
  spotSel = 0;
  $("#spotres").innerHTML = spotItems.map((x, i) => `<button data-si="${i}" class="${i === 0 ? "on" : ""}">${tile(x.icon)}<span><b>${esc(x.title)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span><em>${x.kind}</em></button>`).join("") || `<p class="empty">Nada encontrado. Tente “Vice City” ou “rádio”.</p>`;
}
function spotGo(i) { const x = spotItems[i]; if (!x) { blip("error"); return; } spot(false); x.run(); }

/* ---------- menus ---------- */
let menuItems = [];
function menu(x, y, items) {
  const m = $("#ctx");
  menuItems = items.filter((i) => i && i !== "-" ? !i.hide : true);
  m.innerHTML = menuItems.map((it, i) => it === "-" ? `<hr>` : `<button role="menuitem" data-mi="${i}" ${it.dis ? "disabled" : ""}>${it.ic ? `<span class="mi-ic">${ICON[it.ic] || ""}</span>` : `<span class="mi-ic"></span>`}<span>${esc(it.t)}</span>${it.k ? `<kbd>${esc(it.k)}</kbd>` : ""}</button>`).join("");
  m.hidden = false;
  const r = m.getBoundingClientRect();
  m.style.left = Math.max(6, Math.min(x, innerWidth - r.width - 6)) + "px"; m.style.top = Math.max(barH() + 2, Math.min(y, innerHeight - r.height - 6)) + "px";
  m.classList.remove("on"); void m.offsetWidth; m.classList.add("on");
  blip("tap");
}
function closeMenus() { const m = $("#ctx"); if (!m.hidden) { m.hidden = true; m.classList.remove("on"); } }
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = isMac ? "⌘" : "Ctrl";
function deskMenu(x, y) {
  menu(x, y, [
    { t: "Buscar…", ic: "search", k: MOD + " K", run: () => spot(true) },
    { t: "Nova nota", ic: "note", run: () => { const w = openApp("notes"); w?.api.create?.(); } },
    "-",
    { t: "Organizar janelas", ic: "grid", run: tileWindows, dis: !wins.size },
    { t: "Mostrar área de trabalho", ic: "home", run: goHome, dis: !wins.size },
    { t: "Trocar papel de parede", ic: "image", run: cycleWall },
    "-",
    { t: "Notificações", ic: "bell", run: () => panel("center", true) },
    { t: "Central de controle", ic: "sliders", run: () => panel("cc", true) },
    { t: "Sobre o LEO OS", ic: "info", run: () => openApp("browser", "about.lnd") },
  ]);
}
function winMenu(w, x, y) {
  menu(x, y, [
    { t: "Minimizar", ic: "min", k: "Alt M", run: () => minimize(w) },
    { t: w.mode === "max" ? "Restaurar tamanho" : "Maximizar", ic: "max", k: "Alt ↑", run: () => toggleMax(w) },
    { t: "Encaixar à esquerda", ic: "left", k: "Alt ⇧ ←", run: () => snapTo(w, "left") },
    { t: "Encaixar à direita", ic: "right", k: "Alt ⇧ →", run: () => snapTo(w, "right") },
    "-",
    { t: "Fechar", ic: "close", k: "Alt W", run: () => closeApp(w) },
  ]);
}
function dockMenu(id, x, y) {
  const w = wins.get(id);
  menu(x, y - 8, [
    { t: w ? (w.el.classList.contains("min") ? "Mostrar janela" : "Trazer para frente") : "Abrir", ic: id === "browser" ? "browser" : "ext", run: () => openApp(id) },
    w && { t: "Minimizar", ic: "min", run: () => minimize(w), hide: !w || w.el.classList.contains("min") },
    w && "-",
    w && { t: "Fechar", ic: "close", run: () => closeApp(w) },
  ].filter(Boolean));
}
function logoMenu() {
  const b = $(".bar .logo").getBoundingClientRect();
  menu(b.left, b.bottom + 4, [
    { t: "Sobre o LEO OS", ic: "info", run: () => openApp("browser", "about.lnd") },
    { t: "Ajustes…", ic: "settings", run: () => openApp("settings") },
    "-",
    { t: "Central de controle", ic: "sliders", run: () => panel("cc", true) },
    { t: "Alternar apps", ic: "switcher", k: "Alt `", run: () => switcher(1), dis: wins.size < 1 },
    "-",
    { t: "Bloquear tela", ic: "lock", run: lockScreen },
    { t: "Reiniciar", ic: "power", run: () => location.reload() },
  ]);
}
function cycleWall() { const ks = [...(window.LEO_MEDIA?.walls || []).map((w) => w[0]), "sunset", "dynamic"]; prefs.wall = ks[(ks.indexOf(prefs.wall) + 1) % ks.length]; savePrefs(); applyWall(); toast("Papel de parede trocado"); }

/* ---------- alternador de apps (desktop: Alt+` / Alt+Tab) ---------- */
let swList = [], swIdx = 0;
function switcher(step) {
  if (phone.matches) { cardsEnter(); return; }
  const s = $("#sw");
  if (s.hidden) {
    swList = mru.filter((id) => wins.has(id)); if (!swList.length) return;
    swIdx = swList.length > 1 ? 1 : 0; s.hidden = false; s.classList.remove("on"); void s.offsetWidth; s.classList.add("on");
  } else swIdx = (swIdx + step + swList.length) % swList.length;
  $(".sw-box", s).innerHTML = swList.map((id, i) => `<button role="option" data-sw="${id}" aria-selected="${i === swIdx}" class="${i === swIdx ? "on" : ""}">${tile(id)}<span>${esc(APPS[id].label)}</span></button>`).join("");
  blip("switch");
}
function switcherCommit(id) {
  const s = $("#sw"); if (s.hidden) return;
  const pick = id || swList[swIdx]; s.hidden = true; s.classList.remove("on");
  if (pick) openApp(pick);
}

/* ---------- telefone: gesto da barra inicial e cartões de apps ---------- */
let cardsOn = false, cardsX = 0;
const CARD_STEP = () => Math.min(innerWidth * 0.74, 300);
function phoneHome() { if (phone.matches) goHome(); else if (active) minimize(active); }
function cardsEnter() {
  const list = mru.filter((id) => wins.has(id));
  if (!list.length) { goHome(); return; }
  cardsOn = true; cardsX = 0; closeMenus(); panel("center", false); panel("cc", false);
  list.forEach((id, i) => { const w = wins.get(id); w.el.getAnimations().forEach((a) => a.cancel()); w.el.style.transform = ""; w.el.style.setProperty("--k", -i); w.el.classList.add("is-card"); });
  $("#wins").style.setProperty("--cx", "0px");
  root.classList.add("cards"); blip("switch");
}
function cardsExit(pickId, instant) {
  if (!cardsOn) return;
  cardsOn = false;
  const pick = pickId && wins.get(pickId);
  root.classList.remove("cards"); root.classList.add("cards-out");
  wins.forEach((w) => { if (w !== pick) { w.el.classList.add("min"); } w.el.classList.remove("is-card"); });
  if (pick) { pick.el.classList.remove("min"); focus(pick); blip("open"); }
  else { active = null; root.classList.remove("app-open"); $("#cur").textContent = "Área de trabalho"; syncDock(); }
  setTimeout(() => root.classList.remove("cards-out"), instant || reduced() ? 0 : 340);
}
function wireCards() {
  const wl = $("#wins");
  let st = null;
  wl.addEventListener("pointerdown", (e) => {
    if (!cardsOn) return;
    const card = e.target.closest(".win");
    st = { x: e.clientX, y: e.clientY, card, cx: cardsX, mode: null, t: performance.now() };
    try { wl.setPointerCapture(e.pointerId); } catch { /* */ }
    e.preventDefault();
  });
  wl.addEventListener("pointermove", (e) => {
    if (!cardsOn || !st) return;
    const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!st.mode) { if (Math.abs(dx) > 8) { st.mode = "pan"; wl.classList.add("panning"); } else if (dy < -8 && st.card) { st.mode = "fling"; st.card.style.transition = "none"; } else return; }
    if (st.mode === "pan") { const n = mru.filter((id) => wins.has(id)).length; cardsX = Math.max(-40, Math.min((n - 1) * CARD_STEP() + 40, st.cx + dx)); wl.style.setProperty("--cx", cardsX + "px"); }
    else { st.card.style.setProperty("--fy", Math.min(0, dy) + "px"); st.card.style.opacity = String(1 + Math.min(0, dy) / 500); }
  });
  const end = (e) => {
    if (!cardsOn || !st) return;
    const s = st; st = null; suppressUntil = performance.now() + 400;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    wl.classList.remove("panning"); if (s.card) s.card.style.transition = "";
    if (s.mode === "pan") { const step = CARD_STEP(), n = mru.filter((id) => wins.has(id)).length; cardsX = Math.max(0, Math.min((n - 1) * step, Math.round(cardsX / step) * step)); wl.style.setProperty("--cx", cardsX + "px"); return; }
    if (s.mode === "fling" && s.card) {
      const w = wins.get(s.card.dataset.app);
      if (dy < -110 || (dy < -40 && performance.now() - s.t < 220)) { s.card.style.setProperty("--fy", "-120vh"); s.card.style.opacity = "0"; setTimeout(() => { if (w) { w.api.destroy?.(); wins.delete(w.id); mru = mru.filter((x) => x !== w.id); w.el.remove(); syncDock(); blip("close"); if (!wins.size) cardsExit(null); } }, 260); }
      else { s.card.style.removeProperty("--fy"); s.card.style.opacity = ""; }
      return;
    }
    if (Math.hypot(dx, dy) < 10) { if (s.card) cardsExit(s.card.dataset.app); else cardsExit(null); }
  };
  wl.addEventListener("pointerup", end); wl.addEventListener("pointercancel", end);
}
function wireHomebar() {
  const hb = $(".homebar");
  let st = null;
  hb.addEventListener("pointerdown", (e) => {
    if (!phone.matches || !active || cardsOn) return;
    st = { x: e.clientX, y: e.clientY, t: performance.now(), w: active, still: 0, last: e.clientY, lt: performance.now() };
    try { hb.setPointerCapture(e.pointerId); } catch { /* */ } st.w.el.getAnimations().forEach((a) => a.cancel());
  });
  hb.addEventListener("pointermove", (e) => {
    if (!st) return;
    const dx = e.clientX - st.x, dy = Math.min(0, e.clientY - st.y), p = Math.min(1, -dy / 520);
    if (Math.abs(e.clientY - st.last) > 3) { st.last = e.clientY; st.lt = performance.now(); }
    if (Math.hypot(dx, dy) > 6) { st.moved = true; st.w.el.classList.add("lift"); }
    st.w.el.style.transform = `translate3d(${dx * 0.6}px,${dy}px,0) scale(${1 - p * 0.45})`;
  });
  const end = (e) => {
    if (!st) return;
    const s = st; st = null; const el = s.w.el;
    const dx = e.clientX - s.x, dy = e.clientY - s.y, dt = performance.now() - s.t, paused = performance.now() - s.lt > 220;
    el.classList.remove("lift");
    if (!s.moved) { el.style.transform = ""; return; } /* toque: o click cuida */
    suppressUntil = performance.now() + 400;
    if (Math.abs(dx) > 70 && dy > -60) { /* deslizar de lado: app anterior */
      el.style.transform = "";
      const prev = mru.find((id) => id !== s.w.id && wins.has(id));
      if (prev) { const w2 = wins.get(prev); w2.el.classList.remove("min"); focus(w2); hideOthers(w2); w2.el.animate([{ transform: `translateX(${dx > 0 ? -40 : 40}%)`, opacity: 0.4 }, { transform: "none", opacity: 1 }], { duration: reduced() ? 1 : 260, easing: "cubic-bezier(.2,.8,.2,1)" }); blip("switch"); }
      return;
    }
    if (-dy > 240 || (paused && -dy > 110)) { el.style.transform = ""; cardsEnter(); return; }
    if (-dy > 50 || (-dy > 20 && dt < 200)) { const from = el.style.transform; el.style.transform = ""; minimizePhone(s.w, from); return; }
    el.animate([{ transform: el.style.transform }, { transform: "none" }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" }); el.style.transform = "";
  };
  hb.addEventListener("pointerup", end); hb.addEventListener("pointercancel", end);
}
function minimizePhone(w, from) {
  w.minimizing = true; blip("min");
  const an = fly(w, "out", from);
  const done = () => { if (!w.minimizing) return; w.minimizing = false; w.el.classList.add("min"); an.cancel(); };
  an.onfinish = done; setTimeout(done, 450);
  afterHide(w); refreshInvCards();
}

window.OS = { close: (id) => { const w = wins.get(id); if (w) closeApp(w); }, open: openApp, home: goHome, toast, blip, store, prefs, savePrefs, applyWall, browse: (url) => openApp("browser", url), notify, lock: () => lockScreen(), applyPrefs };

/* ---------- cliques globais ---------- */
const anyOverlay = () => spotOpen || !$("#ctx").hidden || !$("#sw").hidden || $("#center").classList.contains("on") || $("#cc").classList.contains("on");
document.addEventListener("click", (e) => { if (performance.now() < suppressUntil) { e.stopPropagation(); e.preventDefault(); } }, true);
document.addEventListener("click", (e) => {
  const mi = e.target.closest("[data-mi]");
  if (mi) { const it = menuItems[+mi.dataset.mi]; closeMenus(); if (it?.run && !it.dis) { blip("tap"); it.run(); } return; }
  if (!e.target.closest("#ctx")) closeMenus();
  if (!e.target.closest("#center,[data-act=center]")) panel("center", false);
  if (!e.target.closest("#cc,[data-act=cc]")) panel("cc", false);
  const sw = e.target.closest("[data-sw]"); if (sw) { switcherCommit(sw.dataset.sw); return; }
  if (e.target.id === "sw") { $("#sw").hidden = true; return; }
  const si = e.target.closest("[data-si]"); if (si) { spotGo(+si.dataset.si); return; }
  if (e.target.id === "spot") { spot(false); return; }
  const nx = e.target.closest("#center [data-nx]"); if (nx) { feed.splice(+nx.dataset.nx, 1); saveFeed(); drawCenter(); return; }
  const cn = e.target.closest("#center [data-n]"); if (cn) { const n = feed[+cn.dataset.n]; toggleCenter(false); act(n); return; }
  const cc = e.target.closest("[data-cc]"); if (cc && cc.dataset.cc === "full") { const on = !fsEl(); prefs.full = on; savePrefs(); goFull(on); blip("tap"); return; }
  if (cc) { const k = cc.dataset.cc; prefs[k] = !prefs[k]; savePrefs(); if (k === "sound" && prefs.sound) blip("toast"); else blip("tap"); return; }
  const oc = e.target.closest("[data-opencase]"); if (oc && !oc.closest(".wb")) { window.LEO_TRAIL?.open(oc.dataset.opencase); return; }
  const o = e.target.closest("[data-open]");
  if (o && !o.closest(".wb")) {
    panel("cc", false);
    openApp(o.dataset.open); return;
  }
  const g = e.target.closest("[data-go]");
  if (g && !g.closest(".wb")) { openApp("browser", g.dataset.go); return; }
  const a = e.target.closest("[data-act]");
  if (a && !a.closest(".wb")) {
    const k = a.dataset.act; closeMenus();
    if (k === "tile") tileWindows(); if (k === "home") goHome(); if (k === "spot") spot(true); if (k === "center") toggleCenter(); if (k === "cc") panel("cc");
    if (k === "clear") { feed = []; saveFeed(); drawCenter(); blip("tap"); }
    if (k === "note") { const w = openApp("notes"); w?.api.create?.(); }
    if (k === "wall") cycleWall();
    if (k === "about") openApp("browser", "about.lnd");
    if (k === "logo") logoMenu();
    if (k === "lockscreen") { panel("cc", false); lockScreen(); }
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "spotq") { spotRender(e.target.value); blip("key"); }
  if (e.target.id === "ccVol") { prefs.vol = +e.target.value / 100; e.target.style.setProperty("--v", e.target.value + "%"); store.set("prefs", prefs); if (master) master.gain.value = prefs.vol * 0.9; }
});
document.addEventListener("change", (e) => { if (e.target.id === "ccVol") blip("toast"); });
document.addEventListener("contextmenu", (e) => {
  if (e.target.closest(".wb,input,textarea,#lock,#ctx") || phone.matches) return;
  e.preventDefault();
  const d = e.target.closest(".dock [data-open]"); if (d) { const r = d.getBoundingClientRect(); dockMenu(d.dataset.open, r.left, r.top - 150); return; }
  deskMenu(e.clientX, e.clientY);
});
const locked = () => { const l = $("#lock"); return !!l && !l.classList.contains("gone"); };
document.addEventListener("keydown", (e) => {
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (locked()) { if (!mod && !["Shift", "Control", "Alt", "Meta", "Tab"].includes(e.key)) { e.preventDefault(); unlock(); } return; }
  if (mod && k === "k" && !e.shiftKey) { e.preventDefault(); spot(!spotOpen); return; }
  if (spotOpen) {
    if (e.key === "Escape") { e.preventDefault(); spot(false); }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); spotSel = (spotSel + (e.key === "ArrowDown" ? 1 : -1) + spotItems.length) % Math.max(1, spotItems.length); $$("#spotres [data-si]").forEach((b, i) => { b.classList.toggle("on", i === spotSel); if (i === spotSel) b.scrollIntoView({ block: "nearest" }); }); blip("tick"); }
    if (e.key === "Enter") { e.preventDefault(); spotGo(spotSel); }
    return;
  }
  /* alternador */
  if (e.altKey && (e.key === "`" || e.code === "Backquote" || e.key === "Tab")) { e.preventDefault(); switcher(e.shiftKey ? -1 : 1); return; }
  if (!$("#sw").hidden) { if (e.key === "Escape") { $("#sw").hidden = true; } else if (e.key === "Enter") switcherCommit(); else if (e.key === "ArrowRight") switcher(1); else if (e.key === "ArrowLeft") switcher(-1); return; }
  /* menu de contexto: navegação por setas */
  if (!$("#ctx").hidden) {
    const items = $$("#ctx [data-mi]:not([disabled])"), i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); (items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length] || items[0])?.focus(); return; }
    if (e.key === "Escape") { closeMenus(); return; }
  }
  if (e.key === "Escape") {
    if (anyOverlay()) { closeMenus(); panel("center", false); panel("cc", false); return; }
    if (cardsOn) { cardsExit(mru[0]); return; }
  }
  const typing = e.target.matches?.("input,textarea,select,[contenteditable]");
  if (e.altKey && !mod && active?.id === "browser" && ["t", "x", "l"].includes(k) && !active.el.contains(e.target)) { e.preventDefault(); active.el.querySelector(".br-page")?.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, code: e.code, altKey: true, shiftKey: e.shiftKey, bubbles: true })); return; }
  if (e.altKey && !mod && active && !typing && !(active.id === "browser" && ["t", "x", "l"].includes(k))) {
    const w = active;
    if (k === "w") { e.preventDefault(); closeApp(w); return; }
    if (k === "m") { e.preventDefault(); minimize(w); return; }
    if (!e.shiftKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) return; /* deixa o navegador real em paz */
    if (e.key === "ArrowUp" || e.key === "Enter") { e.preventDefault(); toggleMax(w); return; }
    if (e.key === "ArrowLeft") { e.preventDefault(); w.mode === "right" ? unsnap(w) : snapTo(w, "left"); return; }
    if (e.key === "ArrowRight") { e.preventDefault(); w.mode === "left" ? unsnap(w) : snapTo(w, "right"); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); w.mode ? unsnap(w) : minimize(w); return; }
  }
});
document.addEventListener("keyup", (e) => { if ((e.key === "Alt" || e.key === "Meta") && !$("#sw").hidden) switcherCommit(); });
setInterval(() => { if (prefs.wall === "dynamic") applyWall(); }, 60000);
setInterval(() => { if ($("#center").classList.contains("on")) drawCenter(); }, 60000);

/* ---------- boot + bloqueio ---------- */
let firstUnlock = true;
window.LEO_INSTALLED = !!(navigator.standalone || matchMedia("(display-mode: standalone)").matches || (matchMedia("(display-mode: fullscreen)").matches && !document.fullscreenElement && !document.webkitFullscreenElement));
document.documentElement.classList.toggle("installed", window.LEO_INSTALLED);
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); window.LEO_INSTALL = e; });
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
function goFull(on) {
  try {
    const d = document.documentElement;
    if (on && !fsEl()) { const r = (d.requestFullscreen || d.webkitRequestFullscreen)?.call(d, { navigationUI: "hide" }); r?.catch?.(() => {}); }
    else if (!on && fsEl()) { const r = (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); r?.catch?.(() => {}); }
  } catch { /* navegador sem suporte */ }
}
let fsTipped = (() => { try { return !!localStorage.getItem("leo:fsTip"); } catch { return false; } })();
document.addEventListener("fullscreenchange", () => {
  $$("[data-cc=full]").forEach((b) => { b.classList.toggle("on", !!fsEl()); b.setAttribute("aria-pressed", !!fsEl()); });
  if (fsEl() && !fsTipped && matchMedia("(pointer:fine)").matches) { fsTipped = true; try { localStorage.setItem("leo:fsTip", "1"); } catch { /* */ } setTimeout(() => toast("Tela cheia. Esc sai; para voltar, use a central de controle ou F11."), 900); }
});
function unlock() {
  const l = $("#lock"); if (!l || l.classList.contains("gone")) return;
  l.style.transition = ""; l.style.transform = ""; l.style.opacity = "";
  l.classList.add("gone"); root.classList.remove("locked");
  ac(); blip(firstUnlock ? "boot" : "unlock");
  const first = firstUnlock; firstUnlock = false;
  if (prefs.full) goFull(true);
  /* celular fora do app instalado: um aviso só, que fica na central e abre o passo a passo nos Ajustes */
  if (first && matchMedia("(pointer:coarse)").matches && !window.LEO_INSTALLED) { let tip = false; try { tip = !!localStorage.getItem("leo:iosTip"); localStorage.setItem("leo:iosTip", "1"); } catch { /* */ } if (!tip) setTimeout(() => notify({ app: "settings", from: "LEO OS", text: "Quer o LEO OS em tela cheia, como app? Toque aqui para ver como instalar no celular.", open: "settings", arg: "instalar" }), 1600); }
  if (first && prefs.start) setTimeout(() => openApp("browser", prefs.start), 650);
  setTimeout(() => l.remove(), reduced() ? 0 : 560);
  if (!first) return;
  setTimeout(() => { const u = window.LEO_UPD?.latest(); let seen = null; try { seen = localStorage.getItem("leo:updSeen"); localStorage.setItem("leo:updSeen", u?.d || ""); } catch { /* */ } if (u && seen && seen !== u.d) notify({ app: "browser", from: "LeoNet", text: `Atualização da semana: ${u.t}`, open: "browser", arg: "leoogle.lnd/novidades" }); }, 6500);
  setTimeout(() => { const { C } = INVs(); notify({ app: "browser", from: "LeoNet", text: `Oi, ${USERS[who()].split(" ")[0]}. Diga ao Leoogle onde você está no jogo e veja o que corre por lá.`, open: "browser", arg: "leoogle.lnd" }); }, 3500);
  ambient(); wake();
  setTimeout(() => { const h = location.hash.slice(1); if (h.startsWith("web-")) { try { history.replaceState(null, "", location.pathname + location.search); } catch { /* */ } } else if (h.startsWith("map=")) openApp("map"); }, 450);
}
function wireLock(l) {
  let st = null, dragged = false;
  l.addEventListener("click", (e) => {
    const o = e.target.closest("[data-lkopts]");
    if (o) {
      const b = e.target.closest("button"); if (!b) return;
      if ("lkstart" in b.dataset) { prefs.start = b.dataset.lkstart; o.querySelectorAll("[data-lkstart]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); }
      if ("lkwho" in b.dataset) {
        if (b.dataset.lkwho === who()) { unlock(); return; }
        prefs.user = b.dataset.lkwho; o.querySelectorAll("[data-lkwho]").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); x.setAttribute("aria-label", (on ? "Entrar como " : "Trocar para ") + USERS[x.dataset.lkwho]); });
        const cr = l.querySelector(".lk-cred"); if (cr) cr.href = window.LEO_MEDIA?.people?.[who()]?.page || cr.href;
      }
      if ("lkfull" in b.dataset) { prefs.full = !prefs.full; b.classList.toggle("on", prefs.full); b.setAttribute("aria-checked", prefs.full); }
      savePrefs(); blip("tap"); return;
    }
    if (dragged) { dragged = false; return; } unlock();
  });
  l.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") unlock(); });
  l.addEventListener("pointerdown", (e) => { if (e.button > 0 || e.target.closest("[data-lkopts]")) return; st = { y: e.clientY, t: performance.now() }; dragged = false; });
  l.addEventListener("pointermove", (e) => {
    if (!st) return;
    const dy = Math.min(0, e.clientY - st.y);
    if (dy < -8) { if (!dragged) { try { l.setPointerCapture(e.pointerId); } catch { /* */ } } dragged = true; l.style.transition = "none"; l.style.transform = `translate3d(0,${dy}px,0)`; l.style.opacity = String(1 - Math.min(0.6, -dy / innerHeight)); }
  });
  const end = (e) => {
    if (!st) return;
    const dy = e.clientY - st.y, v = -dy / Math.max(1, performance.now() - st.t); st = null;
    if (!dragged) return;
    if (-dy > innerHeight * 0.16 || v > 0.6) unlock();
    else { l.style.transition = ""; l.style.transform = ""; l.style.opacity = ""; }
    setTimeout(() => (dragged = false), 0);
  };
  l.addEventListener("pointerup", end); l.addEventListener("pointercancel", end);
}
function lockScreen() {
  if ($("#lock")) return;
  closeMenus(); spot(false); panel("center", false); panel("cc", false);
  $("#toast").insertAdjacentHTML("beforebegin", lockHTML());
  const l = $("#lock"); l.classList.add("gone", "relock");
  applyWall(); tick(); wireLock(l); root.classList.add("locked");
  void l.offsetWidth; l.classList.remove("gone"); blip("lock");
  setTimeout(() => l.focus({ preventScroll: true }), 50);
}
function boot() {
  const logo = $(".crk-logo"), log = $("#bootlog"); let i = 0, t1 = 0, t2 = 0;
  const fast = !prefs.boot || reduced();
  const LOGO = 2600, total = LOGO;
  const showLogo = () => { logo.hidden = false; const ls = ["montando LeoNet…", "carregando Leoogle…", "abrindo Leonida…"]; let j = 0; log.textContent = ls[0]; t2 = setInterval(() => { log.textContent = ls[Math.min(++j, ls.length - 1)]; }, LOGO / 3); };
  showLogo();
  const done = () => { clearTimeout(t1); clearInterval(t2); const b = $("#boot"); if (!b) return; b.classList.add("gone"); setTimeout(() => b.remove(), 600); };
  $("#boot").addEventListener("click", done);
  setTimeout(done, fast ? 1200 : total);
  root.classList.add("locked");
  wireLock($("#lock")); wireHomebar(); wireCards();
}
phone.addEventListener?.("change", () => { if (cardsOn) cardsExit(mru[0], true); if (phone.matches && active) hideOthers(active); });
build();
boot();
}
