/* Mapa real de Leonida: tiles por nível de zoom (base GTADB.ORG, CC BY 4.0), pinos de investigação e sobreposição local opcional. */
{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const T = window.LEO_TILES || { 0: ["0_0"] };
const LEVELS = Object.keys(T).map(Number).sort((a, b) => a - b), MAXZ = LEVELS[LEVELS.length - 1];
const HAS = {}; for (const z of LEVELS) HAS[z] = new Set(T[z]);
/* coordenadas do jogo -> pixels do nível 0 (mapa 1024 px = 32768 unidades) */
const P = (gx, gy) => [(gx + 16384) / 32, (16384 - gy) / 32];
const G = (px, py) => [Math.round(px * 32 - 16384), Math.round(16384 - py * 32)];
const LAND = [175, 175, 655, 800];
const REG = { "vice-city": [-900, 400], "leonida-keys": [-2900, -6150], grassrivers: [-4455, -3748], "port-gellhorn": [-6243, 3800], ambrosia: [-2884, 3400], "mount-kalaga": [-2789, 7600] };
const HOODS = [["Ocean Beach", 1728, 739], ["Washington Beach", 1761, 1986], ["Little Cuba", -1191, 113], ["Downtown", -673, -110], ["Salton", -1478, -546], ["La Perle", -938, 1447], ["Balsero", -2246, 587], ["Southside", -1789, -2069], ["Tequesta", -892, -1072], ["Crosstown", -647, 1156], ["Rockridge", -1263, 867], ["Peacock Bay", -1199, -1910], ["Stockyard", -344, 1791], ["Decor District", -240, 2164], ["Leaf Links", 537, 2479], ["Hamlet", -2672, -3045], ["Key Lento", -2576, -6004], ["Goliath", -3738, -1452], ["Bobcat Key", -6807, -1010], ["Draper Island", -7013, 4698], ["Grayson", -5493, 6774], ["Millport", -578, 6415], ["Switchback Point", -2800, 6147], ["Zephyr Islands", -7572, 5766], ["Wild Hog Point", -7238, 3412], ["Belville", -1394, 2841], ["Starlet Motel", -5317, 3472], ["Sundown", -817, 4360], ["Buckskin", -3848, 715], ["Leonard County", -1761, 5858], ["Lummox County", -4143, 6235], ["Kelly County", -5372, 4200], ["Mariana County", -4495, -1823]];
const ST = { novo: "#ffc861", andamento: "#ff9a3c", resolvido: "#19c9b6" };
const store = { get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } } };

R.map = (body, win, arg) => {
  const L = window.LEO, C = window.LEO_CASES, INV = () => window.LEO_INV?.state() || { cases: {} };
  body.innerHTML = `<div class="lmap"><div class="lm-view" tabindex="0" aria-label="Mapa de Leonida. Arraste para mover, use + e − para zoom."><div class="lm-tiles"></div><img class="lm-user" alt="" hidden><div class="lm-marks"></div></div>
    <div class="lm-ctl"><button data-z="1" aria-label="Aproximar">+</button><button data-z="-1" aria-label="Afastar">−</button><button data-fit aria-label="Ver Leonida inteira">⤢</button></div>
    <div class="lm-filter" role="group" aria-label="Camadas"><button data-lay="cases" class="on">Casos</button><button data-lay="hoods" class="on">Lugares</button><button data-lay="user">Meu mapa</button></div>
    <div class="lm-coord" aria-live="off"></div>
    <div class="lm-ov" hidden><b>Sobrepor meu mapa</b><p>Escolha uma imagem do mapa (por exemplo, o mapa oficial que você baixou). Ela fica só neste aparelho e não é publicada.</p><label class="btn">Escolher imagem<input type="file" accept="image/*" hidden></label>
      <label>Opacidade <input type="range" data-ov="op" min="0" max="1" step=".05"></label><label>Escala <input type="range" data-ov="sc" min=".5" max="1.6" step=".005"></label><label>Horizontal <input type="range" data-ov="dx" min="-150" max="150" step="1"></label><label>Vertical <input type="range" data-ov="dy" min="-150" max="150" step="1"></label><button class="btn" data-ovreset>Restaurar ajuste</button></div>
    <aside class="lm-side" aria-live="polite"></aside>
    <p class="lm-attr">Mapa base: <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Map Tiles — GTADB.ORG &amp; GTA VI Mapping Community</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · reconstrução de fãs, recortada e reagrupada em blocos. Pode diferir do jogo.</p></div>`;
  const $ = (s) => body.querySelector(s);
  const view = $(".lm-view"), tilesEl = $(".lm-tiles"), marks = $(".lm-marks"), side = $(".lm-side"), uimg = $(".lm-user");
  const lay = { cases: true, hoods: true, user: false };
  let s = 1, cx = 415, cy = 490, W = 0, H = 0, raf = 0, sel = null;
  const cache = new Map();
  const OVD = { op: 0.6, sc: 1, dx: 0, dy: 0 };
  let ov = { ...OVD, ...store.get("mapov", {}) };
  const minS = () => Math.min(W / (LAND[2] - LAND[0]), H / (LAND[3] - LAND[1])) * 0.9;
  const maxS = () => 2 ** (MAXZ + 1.5);
  const clamp = () => { s = Math.max(minS() * 0.8, Math.min(maxS(), s)); cx = Math.max(LAND[0] - 60, Math.min(LAND[2] + 60, cx)); cy = Math.max(LAND[1] - 60, Math.min(LAND[3] + 60, cy)); };
  const fit = () => { s = minS(); cx = (LAND[0] + LAND[2]) / 2; cy = (LAND[1] + LAND[3]) / 2; };
  const toScr = (px, py) => [(px - cx) * s + W / 2, (py - cy) * s + H / 2];
  const toMap = (x, y) => [(x - W / 2) / s + cx, (y - H / 2) / s + cy];

  function tile(z, k) {
    const id = z + "/" + k; let im = cache.get(id);
    if (!im) { im = new Image(); im.decoding = "async"; im.alt = ""; im.draggable = false; im.className = "lm-t"; im.onload = () => im.classList.add("ok"); im.src = `tiles/${z}/${k}.jpg`; cache.set(id, im); }
    return im;
  }
  function drawLevel(z, frag) {
    const span = 1024 / 2 ** z, size = span * s;
    const [x0, y0] = toMap(0, 0), [x1, y1] = toMap(W, H);
    for (let ty = Math.max(0, Math.floor(y0 / span)); ty <= Math.floor(y1 / span); ty++) for (let tx = Math.max(0, Math.floor(x0 / span)); tx <= Math.floor(x1 / span); tx++) {
      const k = ty + "_" + tx; if (!HAS[z].has(k)) continue;
      const im = tile(z, k), [sx, sy] = toScr(tx * span, ty * span);
      im.style.cssText = `width:${size + 0.6}px;height:${size + 0.6}px;transform:translate3d(${sx}px,${sy}px,0);z-index:${z}`;
      frag.push(im);
    }
  }
  function render() {
    raf = 0; clamp();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const want = Math.max(0, Math.min(MAXZ, Math.ceil(Math.log2(s * dpr) - 0.25)));
    const list = []; drawLevel(0, list); if (want > 0) { if (want > 1) drawLevel(want - 1, list); drawLevel(want, list); }
    const keep = new Set(list);
    for (const el of [...tilesEl.children]) if (!keep.has(el)) el.remove();
    for (const el of list) if (el.parentNode !== tilesEl) tilesEl.appendChild(el);
    if (cache.size > 220) for (const [k, im] of cache) { if (!keep.has(im)) cache.delete(k); if (cache.size < 160) break; }
    /* sobreposição do usuário */
    if (lay.user && uimg.src) { const w = (LAND[2] - LAND[0]) * ov.sc, h = w * (uimg.naturalHeight / uimg.naturalWidth || 1.27); const [sx, sy] = toScr((LAND[0] + LAND[2]) / 2 - w / 2 + ov.dx, (LAND[1] + LAND[3]) / 2 - h / 2 + ov.dy); uimg.hidden = false; uimg.style.cssText = `width:${w * s}px;height:${h * s}px;transform:translate3d(${sx}px,${sy}px,0);opacity:${ov.op}`; } else uimg.hidden = true;
    /* rótulos e pinos */
    const st = INV().cases || {}, out = [];
    const regMode = s < 2.2;
    for (const r of L.regions) { const g = REG[r.id]; if (!g) continue; const [x, y] = toScr(...P(...g)); out.push(`<button class="lm-reg ${regMode ? "" : "sm"} ${sel === r.id ? "on" : ""}" data-r="${r.id}" style="transform:translate3d(${x}px,${y}px,0) translate(-50%,-50%)">${esc(r.name)}</button>`); }
    if (lay.hoods && s >= 2.2) for (const [n, gx, gy] of HOODS) { const [x, y] = toScr(...P(gx, gy)); if (x < -80 || y < -20 || x > W + 80 || y > H + 20) continue; out.push(`<span class="lm-hood" style="transform:translate3d(${x}px,${y}px,0) translate(-50%,-50%)">${esc(n)}</span>`); }
    if (lay.cases) for (const c of C.cases) { if (!c.at) continue; const [x, y] = toScr(...P(...c.at)); if (x < -30 || y < -40 || x > W + 30 || y > H + 10) continue; const k = st[c.id]?.status || "novo"; out.push(`<button class="lm-pin ${c.exact ? "" : "approx"}" data-case="${c.id}" style="--c:${ST[k]};transform:translate3d(${x}px,${y}px,0)" aria-label="${esc(c.title)} (${k === "resolvido" ? "resolvido" : k === "andamento" ? "em andamento" : "não iniciado"})"><i>${k === "resolvido" ? "✓" : "?"}</i>${s >= 1.6 ? `<span>${esc(c.title)}</span>` : ""}</button>`); }
    marks.innerHTML = out.join("");
    const [gx, gy] = G(cx, cy); $(".lm-coord").textContent = `x ${gx} · y ${gy} · zoom ${s.toFixed(1)}×`;
  }
  const draw = () => { if (!raf) raf = requestAnimationFrame(render); };
  const zoomAt = (f, x = W / 2, y = H / 2) => { const [mx, my] = toMap(x, y); s *= f; clamp(); cx = mx - (x - W / 2) / s; cy = my - (y - H / 2) / s; draw(); };
  const fly = (px, py, ts) => { const s0 = s, x0 = cx, y0 = cy, t0 = performance.now(); const step = (t) => { const k = Math.min(1, (t - t0) / 420), e = 1 - (1 - k) ** 3; s = s0 * (ts / s0) ** e; cx = x0 + (px - x0) * e; cy = y0 + (py - y0) * e; render(); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };

  /* gestos: arrastar, pinça, roda */
  const pts = new Map(); let last = null, moved = 0;
  view.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; view.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.offsetX, e.offsetY]); last = null; moved = 0; });
  view.addEventListener("pointermove", (e) => {
    const r = view.getBoundingClientRect(), p = [e.clientX - r.left, e.clientY - r.top];
    if (!pts.has(e.pointerId)) { const [gx, gy] = G(...toMap(...p)); $(".lm-coord").textContent = `x ${gx} · y ${gy} · zoom ${s.toFixed(1)}×`; return; }
    pts.set(e.pointerId, p);
    const a = [...pts.values()];
    if (a.length === 1) { if (last) { cx -= (p[0] - last[0]) / s; cy -= (p[1] - last[1]) / s; moved += Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]); draw(); } last = p; }
    else if (a.length === 2) { const d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), m = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2];
      if (last && last.d) { const [mx, my] = toMap(...last.m); s *= d / last.d; clamp(); cx = mx - (m[0] - W / 2) / s; cy = my - (m[1] - H / 2) / s; draw(); }
      last = { d, m }; moved = 99; }
  });
  const up = (e) => { pts.delete(e.pointerId); last = null; };
  view.addEventListener("pointerup", up); view.addEventListener("pointercancel", up);
  view.addEventListener("wheel", (e) => { e.preventDefault(); const r = view.getBoundingClientRect(); zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  view.addEventListener("dblclick", (e) => { if (e.target.closest("button")) return; const r = view.getBoundingClientRect(); zoomAt(2, e.clientX - r.left, e.clientY - r.top); });
  view.addEventListener("keydown", (e) => { const k = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key]; if (k) { e.preventDefault(); cx += k[0] / s; cy += k[1] / s; draw(); } if (e.key === "+" || e.key === "=") zoomAt(1.5); if (e.key === "-") zoomAt(1 / 1.5); });

  /* painel lateral */
  const casesIn = (rid) => C.cases.filter((c) => { const g = REG[rid]; if (!c.at || !g) return false; const near = Object.entries(REG).map(([id, q]) => [id, Math.hypot(q[0] - c.at[0], q[1] - c.at[1])]).sort((a, b) => a[1] - b[1])[0][0]; return near === rid; });
  const caseRow = (c) => { const k = INV().cases?.[c.id]?.status || "novo"; return `<button class="lm-crow" data-case="${c.id}"><i style="--c:${ST[k]}"></i><b>${esc(c.title)}<small>${esc(c.region)} · ~${c.min || 60} min · ${k === "resolvido" ? "resolvido" : k === "andamento" ? "em andamento" : "não iniciado"}</small></b></button>`; };
  function showRegion(id) {
    sel = id; const r = L.regions.find((x) => x.id === id);
    if (!r) { side.innerHTML = `<h2 class="apph">Leonida</h2><p class="sub">Toque numa região ou num pino. Pinos com borda tracejada estão em posição aproximada.</p><div class="lm-legend"><span><i style="--c:${ST.novo}"></i>Não iniciado</span><span><i style="--c:${ST.andamento}"></i>Em andamento</span><span><i style="--c:${ST.resolvido}"></i>Resolvido</span></div><div class="list">${L.regions.map((x) => `<button class="map-row" data-r="${x.id}"><span>${window.LEO_ART.scene(x.id, 120, 70)}</span><b>${x.name}<small>${esc(x.tagPt || x.tag)} · ${casesIn(x.id).length} casos</small></b></button>`).join("")}</div>`; draw(); return; }
    const g = P(...REG[id]); fly(g[0], g[1], Math.max(s, 2.6));
    const cs = casesIn(id);
    side.innerHTML = `<button class="btn map-back" data-r="">← Leonida inteira</button><h2 class="apph">${esc(r.name)}</h2><p class="map-tag">“${esc(r.tag)}” <span class="chip off">Lema oficial</span></p><p>${esc(r.desc)}</p><p class="sub">Inspiração: ${esc(r.inspo)} · Condado: ${esc(r.county)}</p><h3 class="lm-h">Investigações aqui · ${cs.length}</h3><div class="lm-clist">${cs.map(caseRow).join("") || `<p class="sub">Nenhuma investigação documentada nesta região.</p>`}</div><h3 class="lm-h">Lugares</h3><div class="map-places">${r.places.map(([n, d]) => `<div><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("")}</div><div class="map-acts"><button class="btn" data-go="leonidapedia.lnd/regioes/${r.id}">Leonidapedia</button><button class="btn hot" data-inv="${r.name}">Abrir casos da região</button></div>`;
    side.scrollTop = 0; root.classList.add("detail");
  }
  function showCase(id) {
    const c = C.cases.find((x) => x.id === id); if (!c) return;
    if (c.at) { const p = P(...c.at); fly(p[0], p[1], Math.max(s, 3.2)); }
    const k = INV().cases?.[c.id]?.status || "novo";
    side.innerHTML = `<button class="btn map-back" data-r="">← Leonida inteira</button><p class="inv-kind">${esc(c.id)} · ${esc(c.region)}</p><h2 class="apph">${esc(c.title)}</h2><p>${esc(c.summary)}</p><p class="sub">~${c.min || 60} min · ${esc(c.diff || "")}${c.req ? " · " + esc(c.req) : ""}</p><p class="sub">${c.at ? (c.exact ? "Posição verificada pelo nome do local no mapa." : "Posição aproximada: o pino marca a área, não o ponto exato.") : "Espalhado pelo estado inteiro."}</p><div class="map-acts"><button class="btn hot" data-open="${c.id}">${k === "resolvido" ? "Ver dossiê" : k === "andamento" ? "Continuar investigação" : "Abrir dossiê"}</button></div>`;
    side.scrollTop = 0; root.classList.add("detail");
  }
  const root = $(".lmap");
  body.addEventListener("click", (e) => {
    const t = e.target;
    if (moved > 6 && t.closest(".lm-view")) { moved = 0; return; }
    const z = t.closest("[data-z]"); if (z) { zoomAt(+z.dataset.z > 0 ? 1.8 : 1 / 1.8); return; }
    if (t.closest("[data-fit]")) { const s0 = minS(); fly((LAND[0] + LAND[2]) / 2, (LAND[1] + LAND[3]) / 2, s0); return; }
    const l = t.closest("[data-lay]"); if (l) { const k = l.dataset.lay; lay[k] = !lay[k]; l.classList.toggle("on", lay[k]); if (k === "user") $(".lm-ov").hidden = !lay.user; draw(); return; }
    if (t.closest("[data-ovreset]")) { ov = { ...OVD }; store.set("mapov", ov); syncOv(); draw(); return; }
    const pin = t.closest("[data-case]"); if (pin) { showCase(pin.dataset.case); return; }
    const op = t.closest("[data-open]"); if (op) { window.OS.open("cases", op.dataset.open); return; }
    const inv = t.closest("[data-inv]"); if (inv) { window.OS.open("cases", { region: inv.dataset.inv }); return; }
    const r = t.closest("[data-r]"); if (r) { if (r.dataset.r) showRegion(r.dataset.r); else { root.classList.remove("detail"); showRegion(null); } return; }
    const go = t.closest("[data-go]"); if (go) window.OS.browse(go.dataset.go);
  });
  const syncOv = () => body.querySelectorAll("[data-ov]").forEach((i) => (i.value = ov[i.dataset.ov]));
  body.addEventListener("input", (e) => { const i = e.target.closest("[data-ov]"); if (i) { ov[i.dataset.ov] = +i.value; store.set("mapov", ov); draw(); } });
  body.addEventListener("change", (e) => { if (e.target.type === "file" && e.target.files[0]) { if (uimg.src) URL.revokeObjectURL(uimg.src); uimg.src = URL.createObjectURL(e.target.files[0]); uimg.onload = draw; window.OS.toast("Imagem sobreposta. Ajuste com os controles."); } });
  syncOv();

  const ro = new ResizeObserver(() => { const first = !W; W = view.clientWidth; H = view.clientHeight; if (first) fit(); draw(); });
  ro.observe(view);
  showRegion(null);
  const go = (x) => { if (!x) return; if (typeof x === "string" && x.startsWith("LCF")) showCase(x); else if (typeof x === "string") showRegion(x); };
  setTimeout(() => go(arg), 60);
  return { go, back: () => { if (root.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { root.classList.remove("detail"); return true; } return false; }, destroy: () => { ro.disconnect(); if (uimg.src) URL.revokeObjectURL(uimg.src); } };
};
}
