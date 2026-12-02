/* Mapa real de Leonida: tiles por nível de zoom (base GTADB.ORG, CC BY 4.0), lugares do GTADB, busca, marcadores pessoais, régua,
   link profundo, filtro por status dos casos e sobreposição local opcional. */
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
const REG = window.LEO_REGC = { "vice-city": [-900, 400], "leonida-keys": [-2900, -6150], grassrivers: [-4455, -3748], "port-gellhorn": [-6243, 3800], ambrosia: [-2884, 3400], "mount-kalaga": [-2789, 7600] };
const HOODS = [["Ocean Beach", 1728, 739], ["Washington Beach", 1761, 1986], ["Little Cuba", -1191, 113], ["Downtown", -673, -110], ["Salton", -1478, -546], ["La Perle", -938, 1447], ["Balsero", -2246, 587], ["Southside", -1789, -2069], ["Tequesta", -892, -1072], ["Crosstown", -647, 1156], ["Rockridge", -1263, 867], ["Peacock Bay", -1199, -1910], ["Stockyard", -344, 1791], ["Decor District", -240, 2164], ["Leaf Links", 537, 2479], ["Hamlet", -2672, -3045], ["Key Lento", -2576, -6004], ["Goliath", -3738, -1452], ["Bobcat Key", -6807, -1010], ["Draper Island", -7013, 4698], ["Grayson", -5493, 6774], ["Millport", -578, 6415], ["Switchback Point", -2800, 6147], ["Zephyr Islands", -7572, 5766], ["Wild Hog Point", -7238, 3412], ["Belville", -1394, 2841], ["Starlet Motel", -5317, 3472], ["Sundown", -817, 4360], ["Buckskin", -3848, 715], ["Leonard County", -1761, 5858], ["Lummox County", -4143, 6235], ["Kelly County", -5372, 4200], ["Mariana County", -4495, -1823]];
const ST = { novo: "#ffc861", andamento: "#ff9a3c", resolvido: "#19c9b6" };
const STN = { novo: "Não iniciado", andamento: "Em andamento", resolvido: "Resolvido" };
/* tipos de lugar (etiquetas resumidas do GTADB) */
const CAT = { casa: ["Esconderijos", "#ff3d7f"], bar: ["Bares e baladas", "#c86bff"], comida: ["Comida", "#ff9a3c"], posto: ["Postos", "#ffd84a"], saude: ["Saúde", "#ff6b6b"], policia: ["Polícia", "#5aa8ff"], armas: ["Armas", "#ff5a36"], oficina: ["Oficinas", "#a0e04a"], loja: ["Lojas", "#ff8fc8"], transp: ["Transporte", "#7fd8ff"], marco: ["Pontos turísticos", "#ffc861"], lazer: ["Lazer", "#19c9b6"], hotel: ["Hotéis", "#ffb37a"], res: ["Residencial", "#d6c7e8"], natural: ["Natureza", "#5fd38a"], publico: ["Serviços públicos", "#9fb4ff"], industria: ["Indústria", "#b7a58f"], escritorio: ["Escritórios", "#c4d0dd"], outro: ["Outros", "#ffffff"] };
const ICONS = ["★", "⚑", "●", "▲", "◆", "$", "✚", "⌂", "✈", "♥", "!", "?"];
const COLORS = ["#ff3d7f", "#ffc861", "#19c9b6", "#7fd8ff", "#c86bff", "#a0e04a"];
const TX = "︎";
const store = { get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } } };
const norm = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const fmt = (n) => Math.round(n).toLocaleString("pt-BR");
const SVG = {
  ruler: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15.5 15.5 3 21 8.5 8.5 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m7 12 2 2m1-5 2 2m1-5 2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v6M9 10h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  panel: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  fit: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
};

/* pinos desenhados pelo Open GTA 6 Map (CC BY 4.0), em media/pins; sem pino, fica o glifo colorido */
const PINS = { ammunation: "ammu-nation", paynspray: "pay-n-spray", modshop: "garage", clothes: "clothing", barber: "haircut", tattoo: "tattoo", hospital: "hospital", police: "police-station", gas: "gas-station", safehouse: "safehouse", bank: "bank", club: "nightclub", gym: "gym", marina: "marina", other: "landmark", package: "hidden-package", meteorite: "meteorite", card: "collectible-card", treasure: "treasure", waink: "waink-landmark", magazine: "magazine", streetart: "ahol-street-art", mural: "mural", bottle: "message-bottle", bookswap: "book-swap", playlist: "playlist", stunt: "stunt-jump", race: "race", drone: "drone-race", bridge: "under-the-bridge", knife: "knife-flight", basejump: "base-jump", fishing: "fishing", hunting: "hunting", range: "shooting-range", arcade: "arcade", hoop: "basketball", safe: "safe", weapon: "weapon-spawn", towatm: "towable-atm", smash: "smash-n-grab" };
/* região de um ponto = centro regional mais próximo; pendente = coordenada válida + região + ainda não marcado */
window.LEO_REGOF = (x, y) => { if (!Number.isFinite(x) || !Number.isFinite(y)) return ""; let best = "", d = Infinity; for (const [id, c] of Object.entries(REG)) { const dd = Math.hypot(c[0] - x, c[1] - y); if (dd < d) { d = dd; best = id; } } return best; };
window.LEO_PENDING = (key, x, y, rid, vis) => !!rid && window.LEO_REGOF(x, y) === rid && !vis.has(key);
window.LEO_PIN = (k) => (PINS[k] ? `media/pins/${PINS[k]}.webp` : "");
const pinImg = (k, fb) => (PINS[k] ? `<img class="lmx-pin" src="media/pins/${PINS[k]}.webp" alt="" width="28" height="32" loading="lazy" draggable="false">` : fb);
R.map = (body, win, arg) => {
  const L = window.LEO, C = window.LEO_CASES || { cases: [] }, INV = () => window.LEO_INV?.state() || { cases: {} };
  const PL = window.LEO_PLACES || [];
  const PO = window.LEO_POIS || { cats: {}, list: [], nums: [], src: [] }; let poiCat = null;
  const CO = window.LEO_COLLECT || { kinds: [], src: [] }; let colKind = null;
  let flt = null, undo = null; /* flt = { r } quando aberto pelo Agora; undo = último item marcado nesse modo */
  const fok = (key, x, y) => !flt || window.LEO_PENDING(key, x, y, flt.r, vis);
  const colMeta = (k) => CO.kinds.find((x) => x[0] === k);
  const colLoad = window.LEO_COLLOAD;
  const poiSrc = (ix) => (ix || []).map((i) => PO.src[i]).filter(Boolean).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)} ↗</a>`).join(" · ");
  const caseSt = (id) => window.LEO_TRAIL?.status?.(id) || "novo";
  body.innerHTML = `<div class="lmap lmx">
    <div class="lmx-stage">
      <div class="lm-view" tabindex="0" aria-label="Mapa de Leonida. Arraste para mover, use + e − para zoom, toque e segure para criar um marcador."><div class="lm-tiles"></div><img class="lm-user" alt="" hidden><svg class="lmx-svg" aria-hidden="true"></svg><div class="lm-marks"></div></div>
      <div class="lmx-top">
        <div class="lmx-search" role="search"><span class="lmx-sic">${SVG.search}</span><input class="lmx-q" type="search" placeholder="Pesquise no Leoogle Maps" aria-label="Buscar no mapa" autocomplete="off" spellcheck="false"><div class="lmx-res" role="listbox" hidden></div></div>
        <div class="lmx-lay" role="group" aria-label="Camadas"></div>
      </div>
      <div class="lmx-ctl">
        <div class="lmx-cg lmx-cg-z"><button data-z="1" aria-label="Aproximar" title="Aproximar">+</button><button data-z="-1" aria-label="Afastar" title="Afastar">−</button><button data-fit aria-label="Ver Leonida inteira" title="Ver Leonida inteira">${SVG.fit}</button></div>
        <div class="lmx-cg"><button data-tool="ruler" aria-label="Régua de distância" title="Régua (R)">${SVG.ruler}</button><button data-tool="pin" aria-label="Criar marcador no centro" title="Novo marcador (M)">${SVG.pin}</button><button data-tool="link" aria-label="Copiar link desta vista" title="Copiar link desta vista">${SVG.link}</button><button data-tool="panel" class="lmx-pbtn" aria-label="Abrir ou fechar o painel" title="Painel">${SVG.panel}</button></div>
      </div>
      <div class="lmx-tip" hidden aria-live="polite"></div>
      <div class="lmx-card" hidden aria-live="polite"></div>
      <div class="lm-coord" aria-live="off"></div>
      <div class="lm-ov lmx-ov" hidden><b>Sobrepor meu mapa</b><p>Escolha uma imagem do mapa (por exemplo, o mapa oficial que você baixou). Ela fica só neste aparelho e não é publicada.</p><label class="btn">Escolher imagem<input type="file" accept="image/*" hidden></label>
        <label>Opacidade <input type="range" data-ov="op" min="0" max="1" step=".05"></label><label>Escala <input type="range" data-ov="sc" min=".5" max="1.6" step=".005"></label><label>Horizontal <input type="range" data-ov="dx" min="-150" max="150" step="1"></label><label>Vertical <input type="range" data-ov="dy" min="-150" max="150" step="1"></label><button class="btn" data-ovreset>Restaurar ajuste</button></div>
    </div>
    <aside class="lm-side lmx-side"><button class="lmx-grip" data-tool="panel" aria-expanded="false"><i></i><span>Painel do mapa</span></button><div class="lmx-sbody" aria-live="polite"></div></aside>
    <p class="lm-attr">Mapa base e lugares: <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Map Tiles &amp; Landmarks Data — GTADB.ORG &amp; GTA VI Mapping Community</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · reconstrução de fãs, recortada e resumida. Pode diferir do jogo.</p></div>`;
  const $ = (q) => body.querySelector(q);
  const root = $(".lmap"), view = $(".lm-view"), tilesEl = $(".lm-tiles"), marks = $(".lm-marks"), svgEl = $(".lmx-svg"), sbody = $(".lmx-sbody"), uimg = $(".lm-user");
  const qIn = $(".lmx-q"), resEl = $(".lmx-res"), card = $(".lmx-card"), tip = $(".lmx-tip"), coordEl = $(".lm-coord");
  const phone = () => matchMedia("(max-width:820px)").matches;

  const lay = { cases: true, hoods: true, places: true, mine: true, user: false, ...store.get("maplay", {}) }; lay.user = false;
  const stOn = new Set(store.get("mapst", ["novo", "andamento", "resolvido"]));
  const catOff = new Set(store.get("mapcat", []));
  let pins = store.get("mappins", []); if (!Array.isArray(pins)) pins = [];
  let s = 1, cx = 415, cy = 490, W = 0, H = 0, raf = 0, sel = null, mode = "home", hit = null, measure = false, ruler = { a: null, b: null, h: null }, cardKind = null, saveT = 0;
  const cache = new Map();
  const OVD = { op: 0.6, sc: 1, dx: 0, dy: 0 };
  let ov = { ...OVD, ...store.get("mapov", {}) };
  const minS = () => Math.min(W / (LAND[2] - LAND[0]), H / (LAND[3] - LAND[1])) * 0.9;
  const maxS = () => 2 ** (MAXZ + 1);
  const clamp = () => { s = Math.max(minS() * 0.8, Math.min(maxS(), s)); cx = Math.max(LAND[0] - 60, Math.min(LAND[2] + 60, cx)); cy = Math.max(LAND[1] - 60, Math.min(LAND[3] + 60, cy)); };
  const fit = () => { s = minS(); cx = (LAND[0] + LAND[2]) / 2; cy = (LAND[1] + LAND[3]) / 2; };
  const toScr = (px, py) => [(px - cx) * s + W / 2, (py - cy) * s + H / 2];
  const toMap = (x, y) => [(x - W / 2) / s + cx, (y - H / 2) / s + cy];
  const gScr = (gx, gy) => toScr(...P(gx, gy));
  const off = (x, y, m = 40) => x < -m || y < -m || x > W + m || y > H + m;

  /* ---------- tiles ---------- */
  function tile(z, k) {
    const id = z + "/" + k; let im = cache.get(id);
    if (!im) { im = new Image(); im.decoding = "async"; im.alt = ""; im.draggable = false; im.className = "lm-t"; im.onload = () => im.classList.add("ok"); im.src = `tiles/${z}/${k}.jpg`; cache.set(id, im); }
    return im;
  }
  function drawLevel(z, frag) {
    const span = 1024 / 2 ** z, size = span * s;
    if (z < MAXZ && size > 8192) return; /* imagem esticada demais o navegador não desenha: deixa só os níveis próximos */
    const [x0, y0] = toMap(0, 0), [x1, y1] = toMap(W, H);
    for (let ty = Math.max(0, Math.floor(y0 / span)); ty <= Math.floor(y1 / span); ty++) for (let tx = Math.max(0, Math.floor(x0 / span)); tx <= Math.floor(x1 / span); tx++) {
      const k = ty + "_" + tx; if (!HAS[z].has(k)) continue;
      const im = tile(z, k), [sx, sy] = toScr(tx * span, ty * span);
      im.style.cssText = `width:${size + 0.6}px;height:${size + 0.6}px;transform:translate3d(${sx}px,${sy}px,0);z-index:${z}`;
      frag.push(im);
    }
  }

  /* ---------- camada de lugares (desbaste por grade de tela) ---------- */
  const PL_MIN = 3, CELL = 64;
  function placesLayer(out) {
    if (!lay.places || !PL.length) return;
    if (s < PL_MIN) return;
    /* grade presa ao MAPA (em unidades do jogo), com tamanho por nível de zoom inteiro:
       arrastar não muda os grupos; eles só se reorganizam ao cruzar um nível de zoom */
    const cg = (CELL * 32) / 2 ** Math.floor(Math.log2(s));
    const [ax0, ay0] = G(...toMap(-20, -20)), [ax1, ay1] = G(...toMap(W + 20, H + 20)); /* y do jogo invertido */
    const mx0 = Math.floor(ax0 / cg) * cg, mx1 = Math.ceil(ax1 / cg) * cg, my1 = Math.floor(ay1 / cg) * cg, my0 = Math.ceil(ay0 / cg) * cg;
    const all = s >= maxS() * 0.7, buckets = new Map();
    for (let i = 0; i < PL.length; i++) {
      const p = PL[i]; if (p[3] < mx0 || p[3] > mx1 || p[4] > my0 || p[4] < my1 || catOff.has(p[5])) continue;
      const k = all ? i : Math.floor(p[3] / cg) + "," + Math.floor(p[4] / cg);
      let b = buckets.get(k); if (!b) buckets.set(k, (b = { n: 0, x: 0, y: 0, i: [] }));
      b.n++; b.x += p[3]; b.y += p[4]; b.i.push(i);
    }
    const singles = [...buckets.values()].filter((b) => b.n === 1).length;
    const labels = s >= 9 && singles <= 70;
    for (const b of buckets.values()) {
      if (b.n === 1 || all) {
        for (const i of b.i) { const p = PL[i], [x, y] = gScr(p[3], p[4]), c = CAT[p[5]] || CAT.outro;
          out.push(`<button class="lmx-pl" data-pl="${i}" style="--c:${c[1]};transform:translate3d(${x}px,${y}px,0)" aria-label="${esc(p[0])}${p[1] ? ", " + esc(p[1]) : ""}"><i></i>${labels ? `<span>${esc(p[0])}</span>` : ""}</button>`); }
      } else {
        const [x, y] = gScr(b.x / b.n, b.y / b.n), d = b.n > 99 ? 34 : b.n > 19 ? 29 : 24;
        if (x < -40 || y < -40 || x > W + 40 || y > H + 40) continue;
        out.push(`<button class="lmx-cl" data-cl="${x.toFixed(1)},${y.toFixed(1)}" style="--d:${d}px;transform:translate3d(${x}px,${y}px,0)" aria-label="${b.n} lugares, toque para aproximar">${b.n}</button>`);
      }
    }
  }

  /* ---------- desenho ---------- */
  function render() {
    raf = 0; clamp();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const want = Math.max(0, Math.min(MAXZ, Math.ceil(Math.log2(s * dpr) - 0.25)));
    const list = []; for (let z = 0; z <= want; z++) drawLevel(z, list); /* níveis de baixo tapam os buracos onde falta tile de detalhe */
    const keep = new Set(list);
    for (const el of [...tilesEl.children]) if (!keep.has(el)) el.remove();
    for (const el of list) if (el.parentNode !== tilesEl) tilesEl.appendChild(el);
    if (cache.size > 220) for (const [k, im] of cache) { if (!keep.has(im)) cache.delete(k); if (cache.size < 160) break; }
    /* sobreposição do usuário */
    if (lay.user && uimg.src) { const w = (LAND[2] - LAND[0]) * ov.sc, h = w * (uimg.naturalHeight / uimg.naturalWidth || 1.27); const [sx, sy] = toScr((LAND[0] + LAND[2]) / 2 - w / 2 + ov.dx, (LAND[1] + LAND[3]) / 2 - h / 2 + ov.dy); uimg.hidden = false; uimg.style.cssText = `width:${w * s}px;height:${h * s}px;transform:translate3d(${sx}px,${sy}px,0);opacity:${ov.op}`; } else uimg.hidden = true;
    /* rótulos e pinos */
    const out = [];
    const regMode = s < 2.2;
    for (const r of L.regions) { const g = REG[r.id]; if (!g) continue; const [x, y] = gScr(...g); if (off(x, y, 200)) continue; out.push(`<button class="lm-reg ${regMode ? "" : "sm"} ${sel === r.id ? "on" : ""}" data-r="${r.id}" style="transform:translate3d(${x}px,${y}px,0) translate(-50%,-50%)">${esc(r.name)}</button>`); }
    if (lay.hoods && s >= 2.2) for (const [n, gx, gy] of HOODS) { const [x, y] = gScr(gx, gy); if (off(x, y, 80)) continue; out.push(`<span class="lm-hood" style="transform:translate3d(${x}px,${y}px,0) translate(-50%,-50%)">${esc(n)}</span>`); }
    placesLayer(out);
    if (lay.mine) for (const p of pins) { const [x, y] = gScr(p.x, p.y); if (off(x, y)) continue; out.push(`<button class="lmx-my" data-my="${esc(p.id)}" style="--c:${esc(p.c || COLORS[0])};transform:translate3d(${x}px,${y}px,0)" aria-label="Marcador: ${esc(p.n)}"><i>${esc(p.ic || "★")}${TX}</i>${s >= 2 ? `<span>${esc(p.n)}</span>` : ""}</button>`); }
    const casePins = [];
    if (lay.cases && !poiCat && !colKind) for (const c of C.cases) { if (!c.at) continue; const k = caseSt(c.id); if (!stOn.has(k)) continue; const [x, y] = gScr(...c.at); if (off(x, y)) continue; casePins.push({ x, y, at: c.at, h: `<button class="lm-pin ${c.exact ? "" : "approx"}" data-case="${c.id}" style="--c:${ST[k]};transform:translate3d(${x}px,${y}px,0)" aria-label="${esc(c.title)} (${STN[k].toLowerCase()})"><i>${k === "resolvido" ? "✓" : "?"}</i>${s >= 4 ? `<span>${esc(c.title)}</span>` : ""}</button>` }); }
    /* agrupa mistérios próximos (zoom afastado): círculo com número; tocar aproxima */
    if (s < 3.2) { const R2 = 34, groups = []; for (const p of casePins) { const g = groups.find((g) => Math.hypot(g.x - p.x, g.y - p.y) < R2); if (g) { g.list.push(p); } else groups.push({ x: p.x, y: p.y, list: [p] }); }
      for (const g of groups) { if (g.list.length === 1) { out.push(g.list[0].h); continue; } const gx = g.list.reduce((n, p) => n + p.at[0], 0) / g.list.length, gy = g.list.reduce((n, p) => n + p.at[1], 0) / g.list.length; out.push(`<button class="lm-clu" data-clu="${gx},${gy}" style="transform:translate3d(${g.x}px,${g.y}px,0)" aria-label="${g.list.length} mistérios aqui, toque para aproximar">${g.list.length}</button>`); } }
    else for (const p of casePins) out.push(p.h);
    if (poiCat) PO.list.forEach((p, i) => { if (p[0] !== poiCat || p[4] == null || !fok(vkey(p), p[4], p[5])) return; const [x, y] = gScr(p[4], p[5]); if (off(x, y)) return; const c = PO.cats[p[0]]; out.push(`<button class="lmx-poi${PINS[p[0]] ? " pin" : ""}${p[7] ? " ap" : ""}${vis.has(vkey(p)) ? " v" : ""}" data-poigo="${i}" style="--c:${c[1]};transform:translate3d(${x}px,${y}px,0)" aria-label="${esc(p[1])}" title="${esc(p[1])}">${pinImg(p[0], c[2] + TX)}</button>`); });
    if (colKind && window.LEO_COL?.[colKind]) { const m = colMeta(colKind), pts = [];
      window.LEO_COL[colKind].forEach((r, i) => { if (!fok("c:" + colKind + ":" + r[5], r[0], r[1])) return; const [x, y] = gScr(r[0], r[1]); if (off(x, y)) return; pts.push({ x, y, i, v: vis.has("c:" + colKind + ":" + r[5]) }); });
      const one = (p) => `<button class="lmx-poi lmx-col${PINS[colKind] ? " pin" : ""}${p.v ? " v" : ""}" data-colgo="${p.i}" style="--c:${m[4]};transform:translate3d(${p.x}px,${p.y}px,0)" title="${esc(window.LEO_COL[colKind][p.i][2])}">${pinImg(colKind, m[3])}</button>`;
      if (s < 3.2 && pts.length > 40) { const groups = []; for (const p of pts) { const g = groups.find((g) => Math.hypot(g.x - p.x, g.y - p.y) < 30); if (g) g.list.push(p); else groups.push({ x: p.x, y: p.y, list: [p] }); }
        for (const g of groups) { if (g.list.length === 1) { out.push(one(g.list[0])); continue; } const rr = g.list.map((p) => window.LEO_COL[colKind][p.i]); out.push(`<button class="lm-clu lmx-cclu" style="--c:${m[4]};transform:translate3d(${g.x}px,${g.y}px,0)" data-clu="${rr.reduce((n, r) => n + r[0], 0) / rr.length},${rr.reduce((n, r) => n + r[1], 0) / rr.length}">${g.list.length}</button>`); } }
      else pts.forEach((p) => out.push(one(p))); }
    if (hit) { const [x, y] = gScr(hit.x, hit.y); out.push(`<div class="lmx-hit" style="transform:translate3d(${x}px,${y}px,0)"><i></i>${hit.label ? `<span>${esc(hit.label)}</span>` : ""}</div>`); }
    /* régua */
    let svg = "";
    const ra = ruler.a, rb = ruler.b || (measure && ruler.a ? ruler.h : null);
    if (ra) {
      const [ax, ay] = gScr(...ra); out.push(`<div class="lmx-rpt" style="transform:translate3d(${ax}px,${ay}px,0)">A</div>`);
      if (rb) { const [bx, by] = gScr(...rb), d = Math.hypot(rb[0] - ra[0], rb[1] - ra[1]);
        svg = `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" class="lmx-rl0"/><line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" class="lmx-rl"/>`;
        if (ruler.b) out.push(`<div class="lmx-rpt" style="transform:translate3d(${bx}px,${by}px,0)">B</div>`);
        out.push(`<div class="lmx-rlab" style="transform:translate3d(${(ax + bx) / 2}px,${(ay + by) / 2}px,0) translate(-50%,-130%)">${fmt(d)} unidades</div>`); }
    }
    svgEl.innerHTML = svg;
    marks.innerHTML = out.join("");
    const [gx, gy] = G(cx, cy); coordEl.textContent = `x ${gx} · y ${gy} · zoom ${s.toFixed(1)}×`;
    hint();
    clearTimeout(saveT); saveT = setTimeout(() => store.set("mapview", { x: gx, y: gy, z: +s.toFixed(3) }), 400);
  }
  const draw = () => { if (!raf) raf = requestAnimationFrame(render); };
  const zoomAt = (f, x = W / 2, y = H / 2) => { const [mx, my] = toMap(x, y); s *= f; clamp(); cx = mx - (x - W / 2) / s; cy = my - (y - H / 2) / s; draw(); };
  let flyId = 0;
  const fly = (px, py, ts) => { ts = Math.max(minS() * 0.8, Math.min(maxS(), ts)); const id = ++flyId, s0 = s, x0 = cx, y0 = cy, t0 = performance.now(); const step = (t) => { if (id !== flyId) return; const k = Math.min(1, (t - t0) / 480), e = 1 - (1 - k) ** 3; s = s0 * (ts / s0) ** e; cx = x0 + (px - x0) * e; cy = y0 + (py - y0) * e; render(); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const flyG = (gx, gy, ts) => fly(...P(gx, gy), ts);
  function hint() {
    let t = "";
    if (measure) t = !ruler.a ? "Régua: toque no ponto A" : !ruler.b ? "Régua: agora toque no ponto B" : `Distância: ${fmt(Math.hypot(ruler.b[0] - ruler.a[0], ruler.b[1] - ruler.a[1]))} unidades do jogo · toque para recomeçar`;
    else if (lay.places && PL.length && s < PL_MIN && !hit) t = "Aproxime para ver os lugares";
    tip.hidden = !t; if (t && tip.dataset.t !== t) (tip.dataset.t = t), tip.innerHTML = measure ? `${esc(t)} <button data-tool="ruler" class="lmx-x" aria-label="Sair da régua">×</button>` : esc(t);
    tip.classList.toggle("lmx-tip-m", measure);
  }

  /* ---------- gestos: arrastar, pinça, roda, toque longo ---------- */
  const pts = new Map(); let last = null, moved = 0, lpT = 0, lpAt = null, lastNew = 0;
  const rel = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  view.addEventListener("pointerdown", (e) => {
    flyId++;
    if (!e.target.closest("button")) view.setPointerCapture(e.pointerId); /* em botões não captura, para o clique chegar ao botão; a pinça continua */
    const p = rel(e); pts.set(e.pointerId, p); last = null; moved = 0;
    clearTimeout(lpT);
    if (pts.size === 1 && e.button === 0) { lpAt = p; lpT = setTimeout(() => { if (pts.size === 1 && moved < 8) { moved = 99; newPinAt(...lpAt); } }, 560); }
  });
  view.addEventListener("pointermove", (e) => {
    const p = rel(e);
    if (!pts.has(e.pointerId)) { const [gx, gy] = G(...toMap(...p)); coordEl.textContent = `x ${gx} · y ${gy} · zoom ${s.toFixed(1)}×`; if (measure && ruler.a && !ruler.b && e.pointerType === "mouse") { ruler.h = [gx, gy]; draw(); } return; }
    pts.set(e.pointerId, p);
    const a = [...pts.values()];
    if (a.length === 1) { if (last) { cx -= (p[0] - last[0]) / s; cy -= (p[1] - last[1]) / s; moved += Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]); if (moved >= 8) clearTimeout(lpT); draw(); } last = p; }
    else if (a.length === 2) { clearTimeout(lpT); const d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), m = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2];
      if (last && last.d) { const [mx, my] = toMap(...last.m); s *= d / last.d; clamp(); cx = mx - (m[0] - W / 2) / s; cy = my - (m[1] - H / 2) / s; draw(); }
      last = { d, m }; moved = 99; }
  });
  const up = (e) => { pts.delete(e.pointerId); last = null; clearTimeout(lpT); };
  window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  view.addEventListener("contextmenu", (e) => { e.preventDefault(); clearTimeout(lpT); moved = 99; newPinAt(...rel(e)); });
  view.addEventListener("wheel", (e) => { e.preventDefault(); flyId++; const r = view.getBoundingClientRect(); zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0022)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  view.addEventListener("dblclick", (e) => { if (e.target.closest("button") || measure) return; const r = view.getBoundingClientRect(); zoomAt(2, e.clientX - r.left, e.clientY - r.top); });
  view.addEventListener("keydown", (e) => {
    const k = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key];
    if (k) { e.preventDefault(); cx += k[0] / s; cy += k[1] / s; draw(); return; }
    if (e.key === "+" || e.key === "=") zoomAt(1.5); else if (e.key === "-") zoomAt(1 / 1.5);
    else if (e.key === "r" || e.key === "R") setMeasure(!measure);
    else if (e.key === "m" || e.key === "M") newPinAt(W / 2, H / 2);
    else if (e.key === "/") { e.preventDefault(); qIn.focus(); }
    else if (e.key === "Escape") { if (measure) setMeasure(false); else closeCard(); }
  });

  /* ---------- toque simples no mapa ---------- */
  function mapTap(x, y) {
    if (measure) { const g = G(...toMap(x, y)); if (!ruler.a || ruler.b) ruler = { a: g, b: null, h: null }; else ruler.b = g; window.OS?.blip?.("tick"); draw(); return; }
    resEl.hidden = true;
    if (cardKind && cardKind !== "edit") closeCard();
  }

  /* ---------- cartão flutuante ---------- */
  function openCard(kind, html) { cardKind = kind; card.innerHTML = `<button class="lmx-x lmx-cx" data-cclose aria-label="Fechar">×</button>${html}`; card.hidden = false; }
  function closeCard() { if (cardKind === "edit" && hit?.draft) hit = null; cardKind = null; card.hidden = true; card.innerHTML = ""; draw(); }
  const cardActs = (gx, gy, extra = "") => `<div class="lmx-cacts">${extra}<button class="btn" data-mk="${gx},${gy}">Marcar aqui</button><button class="btn" data-from="${gx},${gy}">Medir daqui</button><button class="btn" data-share="${gx},${gy}">Link</button></div>`;
  /* descrição do lugar (map-info.js): tipo, texto com fontes, correspondente real, mesma marca e casos por perto */
  const host = (u) => { try { const x = new URL(u), seg = decodeURIComponent(x.pathname).split("/").filter(Boolean).pop() || ""; return x.hostname.replace(/^www\./, "") + (seg ? "/" + (seg.length > 28 ? seg.slice(0, 27) + "…" : seg) : ""); } catch { return u; } };
  function placeInfoHtml(p, i) {
    let I = null; try { I = window.LEO_PLACE_INFO?.info?.(p, i) || null; } catch { I = null; }
    if (!I) return "";
    const b = I.brand, nx = b ? b.items[b.at % b.n] : -1;
    return `<div class="lmx-pi">${I.rich ? `<p class="lmx-prich">${esc(I.rich.text).replace(/\b([a-z0-9-]+\.lnd(?:\/[a-z0-9\/-]*[a-z0-9])?)/g, (u) => `<button type="button" class="lmx-lnk" data-go="${u}">${u}</button>`)}</p>` : ""}<p class="lmx-pgen">${esc(I.gen)}</p>${I.rwTxt ? `<p class="lmx-prw">${esc(I.rwTxt)}</p>` : ""}`
      + (b ? `<p class="lmx-pbr"><span>${b.at} de ${b.n} pontos “${esc(b.label)}” no mapa da comunidade</span><button class="lmx-pnx" data-plgo="${nx}" aria-label="Ir para o próximo local ${esc(b.label)}">Próximo →</button></p>` : "")
      + (I.cases.length ? `<div class="lmx-pcs"><b>Casos por perto</b>${I.cases.map((c) => `<button class="lmx-pcase" data-open="${esc(c.id)}"><i style="--c:${ST[caseSt(c.id)]}"></i><em>${esc(c.id)}</em> ${esc(c.title)}<small>${c.exact ? "" : "~"}${fmt(c.d)} un.</small></button>`).join("")}</div>` : "")
      + (I.rich?.src?.length ? `<p class="lmx-psrc">Fontes: ${I.rich.src.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(host(u))}</a>`).join(" · ")}</p>` : "")
      + `</div>`;
  }
  function placeCard(i) {
    const p = PL[i]; if (!p) return; const c = CAT[p[5]] || CAT.outro;
    let kind = c[0]; try { const k = window.LEO_PLACE_INFO?.kind?.(p); if (k && k !== "local") kind = k; } catch { /* */ }
    hit = { x: p[3], y: p[4], label: "" };
    const pk = { casa: "safehouse", posto: "gas", saude: "hospital", policia: "police", armas: "ammunation", oficina: "modshop", marco: "other" }[p[5]];
    openCard("place", `<p class="lmx-ck">${pk ? pinImg(pk) : `<i style="--c:${c[1]}"></i>`}${esc(kind)}</p><p class="lmx-inter">${window.LEO_INTER ? window.LEO_INTER.chip(p[6] ? "in" : "no") : ""}</p><h3>${esc(p[0])}</h3><p class="lmx-cs">${esc([p[1], p[2]].filter(Boolean).join(" · ") || "Leonida")}</p>${placeInfoHtml(p, i)}<p class="lmx-cc">x ${p[3]} · y ${p[4]} · dados de fãs (GTADB, CC BY 4.0), nome e posição podem mudar</p>${cardActs(p[3], p[4])}`);
    card.scrollTop = 0;
    draw();
  }
  function myCard(id) {
    const p = pins.find((q) => q.id === id); if (!p) return;
    hit = null;
    openCard("my", `<p class="lmx-ck"><i style="--c:${esc(p.c)}"></i>Meu marcador</p><h3><span class="lmx-ic" style="--c:${esc(p.c)}">${esc(p.ic)}${TX}</span> ${esc(p.n)}</h3>${p.note ? `<p class="lmx-note">${esc(p.note)}</p>` : ""}<p class="lmx-cc">x ${p.x} · y ${p.y}</p><div class="lmx-cacts"><button class="btn hot" data-edit="${esc(p.id)}">Editar</button><button class="btn" data-from="${p.x},${p.y}">Medir daqui</button><button class="btn" data-share="${p.x},${p.y}">Link</button><button class="btn lmx-del" data-del="${esc(p.id)}">Excluir</button></div>`);
    draw();
  }

  /* ---------- marcadores pessoais ---------- */
  const savePins = () => { store.set("mappins", pins); if (mode === "home") home(); draw(); };
  function newPinAt(x, y) {
    const now = Date.now(); if (now - lastNew < 900) return; lastNew = now;
    if (measure) setMeasure(false);
    const [gx, gy] = G(...toMap(x, y));
    editPin({ id: "", n: "", ic: "★", c: COLORS[0], note: "", x: gx, y: gy });
    try { navigator.vibrate?.(12); } catch { /* */ }
  }
  function editPin(p) {
    hit = p.id ? null : { x: p.x, y: p.y, label: "", draft: true };
    if (!lay.mine) { lay.mine = true; syncLay(); }
    openCard("edit", `<form class="lmx-form" data-pid="${esc(p.id)}" data-x="${p.x}" data-y="${p.y}"><h3>${p.id ? "Editar marcador" : "Novo marcador"}</h3>
      <label class="lmx-fl">Nome<input name="n" maxlength="40" required value="${esc(p.n)}" placeholder="Ex.: esconderijo, colecionável, loja"></label>
      <div class="lmx-fl" role="radiogroup" aria-label="Ícone"><span>Ícone</span><div class="lmx-icons">${ICONS.map((ic) => `<button type="button" role="radio" aria-checked="${ic === p.ic}" data-ic="${ic}" class="${ic === p.ic ? "on" : ""}">${ic}${TX}</button>`).join("")}</div></div>
      <div class="lmx-fl" role="radiogroup" aria-label="Cor"><span>Cor</span><div class="lmx-cols">${COLORS.map((c) => `<button type="button" role="radio" aria-checked="${c === p.c}" aria-label="Cor ${c}" data-col="${c}" class="${c === p.c ? "on" : ""}" style="--c:${c}"></button>`).join("")}</div></div>
      <label class="lmx-fl">Nota<textarea name="note" maxlength="300" rows="2" placeholder="Opcional">${esc(p.note)}</textarea></label>
      <p class="lmx-cc">x ${p.x} · y ${p.y} · salvo só neste aparelho</p>
      <div class="lmx-cacts"><button class="btn hot" type="submit">Salvar</button><button class="btn" type="button" data-cclose>Cancelar</button>${p.id ? `<button class="btn lmx-del" type="button" data-del="${esc(p.id)}">Excluir</button>` : ""}</div></form>`);
    card.dataset.selIc = p.ic; card.dataset.selCol = p.c;
    draw();
    if (!phone()) setTimeout(() => card.querySelector("input[name=n]")?.focus(), 30);
  }
  card.addEventListener("submit", (e) => {
    e.preventDefault(); const f = e.target.closest(".lmx-form"); if (!f) return;
    const n = f.n.value.trim(); if (!n) { f.n.focus(); return; }
    const d = { n, note: f.note.value.trim(), ic: card.dataset.selIc || "★", c: card.dataset.selCol || COLORS[0], x: +f.dataset.x, y: +f.dataset.y };
    let id = f.dataset.pid;
    if (id) pins = pins.map((q) => (q.id === id ? { ...q, ...d } : q));
    else { id = "p" + Date.now().toString(36); pins.push({ id, t: Date.now(), ...d }); }
    hit = null; savePins(); window.OS?.toast?.(f.dataset.pid ? "Marcador atualizado." : "Marcador salvo."); myCard(id);
  });

  /* ---------- régua ---------- */
  function setMeasure(on) {
    measure = on; ruler = { a: null, b: null, h: null };
    body.querySelector('.lmx-ctl [data-tool="ruler"]').classList.toggle("on", on);
    if (on && cardKind) closeCard();
    view.classList.toggle("lmx-measuring", on);
    draw();
  }

  /* ---------- link profundo ---------- */
  const linkFor = (gx, gy, z) => `${location.origin}${location.pathname}#map=${gx},${gy},${(+z).toFixed(2)}`;
  async function share(gx, gy, z) {
    const url = linkFor(gx, gy, z);
    try { await navigator.clipboard.writeText(url); window.OS?.toast?.("Link copiado. Ele abre o mapa neste ponto."); }
    catch { openCard("link", `<h3>Link desta vista</h3><p class="lmx-cs">Copie o endereço abaixo:</p><input class="lmx-link" readonly value="${esc(url)}" onfocus="this.select()">`); }
  }

  /* ---------- busca ---------- */
  let IDX = null;
  function buildIdx() {
    const it = [], seen = new Set();
    const add = (o) => { const k = o.t + "|" + norm(o.n); if (o.t !== "place" && seen.has(k)) return; seen.add(k); o.k = norm(o.n + " " + (o.sub || "") + " " + (o.w || "")); o.kn = norm(o.n); it.push(o); };
    for (const r of L.regions) if (REG[r.id]) add({ t: "reg", n: r.name, sub: "Região" + (r.tagPt ? " · " + r.tagPt : ""), x: REG[r.id][0], y: REG[r.id][1], z: 2.6, ref: r.id });
    for (const [n, x, y] of HOODS) add({ t: "hood", n, sub: "Área", x, y, z: 5 });
    const grp = (key) => { const m = new Map(); for (const p of PL) { const n = key(p); if (!n) continue; let g = m.get(n); if (!g) m.set(n, (g = { n, xs: [], ys: [], d: p[2] })); g.xs.push(p[3]); g.ys.push(p[4]); } return m; };
    const zFor = (g) => { const mx = g.xs.reduce((a, b) => a + b, 0) / g.xs.length, my = g.ys.reduce((a, b) => a + b, 0) / g.ys.length; let r = 300; for (let i = 0; i < g.xs.length; i++) r = Math.max(r, Math.hypot(g.xs[i] - mx, g.ys[i] - my)); return [Math.round(mx), Math.round(my), Math.max(3, Math.min(14, 260 / (r / 32)))]; };
    for (const g of grp((p) => p[1]).values()) if (g.xs.length > 1) { const [x, y, z] = zFor(g); add({ t: "hood", n: g.n, sub: "Bairro" + (g.d ? " · " + g.d : "") + ` · ${g.xs.length} lugares`, x, y, z }); }
    for (const g of grp((p) => p[2]).values()) if (g.xs.length > 2) { const [x, y, z] = zFor(g); add({ t: "hood", n: g.n, sub: `Distrito · ${g.xs.length} lugares`, x, y, z }); }
    for (const c of C.cases) if (c.at) add({ t: "case", n: c.title, sub: "Caso " + c.id + " · " + c.region, x: c.at[0], y: c.at[1], z: 6, ref: c.id });
    const PI = window.LEO_PLACE_INFO, pw = (p) => { try { return PI?.words?.(p) || ""; } catch { return ""; } }, pk = (p) => { try { const k = PI?.kind?.(p); return k && k !== "local" ? k : (CAT[p[5]] || CAT.outro)[0]; } catch { return (CAT[p[5]] || CAT.outro)[0]; } };
    PL.forEach((p, i) => add({ t: "place", n: p[0], sub: [pk(p), p[1], p[2]].filter(Boolean).join(" · "), w: pw(p), x: p[3], y: p[4], z: 14, ref: i }));
    return it;
  }
  const TN = { reg: "Região", hood: "Bairro", case: "Mistério", place: "Lugar", pin: "Marcador", poi: "Serviço" }, TP = { reg: 0, pin: 1, case: 2, poi: 3, hood: 3, place: 4 };
  let results = [], ri = -1;
  function search(q) {
    q = norm(q).trim(); if (!q) { resEl.hidden = true; results = []; return; }
    IDX = IDX || buildIdx();
    const words = q.split(/\s+/);
    const pool = IDX.concat(PO.list.map((p) => ({ t: "poi", ref: p[0], n: p[1], sub: PO.cats[p[0]][0] + (p[2] ? " · " + p[2] : "") + (p[4] == null ? " · sem posição no mapa" : ""), x: p[4], y: p[5], z: 8, k: norm(p[1] + " " + p[2] + " " + PO.cats[p[0]][0]), kn: norm(p[1]) })), pins.map((p) => ({ t: "pin", n: p.n, sub: p.note || "Meu marcador", x: p.x, y: p.y, z: 12, ref: p.id, k: norm(p.n + " " + p.note), kn: norm(p.n) })));
    const sc = [];
    for (const o of pool) {
      if (!words.every((w) => o.k.includes(w))) continue;
      let v = TP[o.t]; if (o.kn === q) v -= 10; else if (o.kn.startsWith(q)) v -= 6; else if (o.kn.includes(" " + words[0])) v -= 3;
      sc.push([v, o]);
    }
    sc.sort((a, b) => a[0] - b[0] || a[1].n.length - b[1].n.length);
    results = sc.slice(0, 9).map((x) => x[1]); ri = results.length ? 0 : -1;
    resEl.innerHTML = results.length ? results.map((o, i) => `<button role="option" data-ri="${i}" class="${i === ri ? "on" : ""}" aria-selected="${i === ri}"><em class="lmx-t-${o.t}">${TN[o.t]}</em><b>${esc(o.n)}</b><small>${esc(o.sub || "")}</small></button>`).join("") + (sc.length > 9 ? `<p>${sc.length - 9} resultados a mais. Refine a busca.</p>` : "") : `<p>Nada encontrado para “${esc(q)}”.</p>`;
    resEl.hidden = false;
  }
  function pick(o) {
    if (!o) return; resEl.hidden = true; qIn.blur();
    if (measure) setMeasure(false);
    if (o.t === "reg") { showRegion(o.ref); return; }
    if (o.t === "case") { hit = null; showCase(o.ref); return; }
    if (o.t === "poi" && o.x == null) { showPoi(o.ref); return; }
    if (o.t === "pin") { flyG(o.x, o.y, Math.max(s, o.z)); myCard(o.ref); return; }
    if (o.t === "place") { if (!lay.places) { lay.places = true; syncLay(); } if (catOff.has(PL[o.ref][5])) { catOff.delete(PL[o.ref][5]); store.set("mapcat", [...catOff]); if (mode === "home") home(); } flyG(o.x, o.y, Math.max(s, o.z)); placeCard(o.ref); return; }
    closeCard(); hit = { x: o.x, y: o.y, label: o.n }; flyG(o.x, o.y, o.z);
  }
  qIn.addEventListener("input", () => search(qIn.value));
  qIn.addEventListener("focus", () => { if (qIn.value.trim()) search(qIn.value); });
  qIn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!results.length) return; ri = (ri + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length; resEl.querySelectorAll("[data-ri]").forEach((b, i) => { b.classList.toggle("on", i === ri); b.setAttribute("aria-selected", i === ri); if (i === ri) b.scrollIntoView({ block: "nearest" }); }); }
    else if (e.key === "Enter") { e.preventDefault(); if (!qIn.value.trim()) { window.LEO_NUDGE?.($(".lmx-search"), qIn, "Digite um lugar, loja ou região"); return; } if (!results.length) { search(qIn.value); return; } pick(results[ri] || results[0]); }
    else if (e.key === "Escape") { if (qIn.value) { qIn.value = ""; resEl.hidden = true; } else qIn.blur(); }
  });

  /* ---------- camadas ---------- */
  const LAYS = [["cases", "Mistérios"], ["places", "Lugares"], ["hoods", "Bairros"], ["mine", "Meus pinos"], ["user", "Meu mapa"]];
  function syncLay() {
    $(".lmx-lay").innerHTML = LAYS.map(([k, t]) => `<button data-lay="${k}" class="${lay[k] ? "on" : ""}" aria-pressed="${!!lay[k]}">${t}</button>`).join("");
    $(".lmx-ov").hidden = !lay.user;
    const { user, ...keep } = lay; store.set("maplay", keep);
    draw();
  }

  /* ---------- painel lateral ---------- */
  const casesIn = (rid) => C.cases.filter((c) => { const g = REG[rid]; if (!c.at || !g) return false; const near = Object.entries(REG).map(([id, q]) => [id, Math.hypot(q[0] - c.at[0], q[1] - c.at[1])]).sort((a, b) => a[1] - b[1])[0][0]; return near === rid; });
  const caseRow = (c) => { const k = caseSt(c.id); return `<button class="lm-crow" data-case="${c.id}"><i style="--c:${ST[k]}"></i><b>${esc(c.title)}<small>${esc(c.region)} · ~${c.min || 60} min · ${STN[k].toLowerCase()}</small></b></button>`; };
  const setGrip = (t) => { $(".lmx-grip span").textContent = t; };
  const openSide = (on) => { root.classList.toggle("lmx-open", on); $(".lmx-grip").setAttribute("aria-expanded", on); };
  function home() {
    mode = "home"; sel = null; poiCat = null; colKind = null; flt = null; undo = null; root.classList.remove("detail");
    const cnt = { novo: 0, andamento: 0, resolvido: 0 }; let onMap = 0;
    for (const c of C.cases) { cnt[caseSt(c.id)]++; if (c.at) onMap++; }
    const catN = {}; for (const p of PL) catN[p[5]] = (catN[p[5]] || 0) + 1;
    const catKeys = Object.keys(CAT).filter((k) => catN[k]);
    sbody.innerHTML = `<h2 class="apph">Leonida</h2><p class="sub">${cnt.resolvido} de ${C.cases.length} mistérios resolvidos · ${onMap} no mapa${PL.length ? ` · ${fmt(PL.length)} lugares catalogados por fãs` : ""}. Pinos tracejados estão em posição aproximada.</p>
      ${PO.list.length ? `<h3 class="lm-h">Explorar Leonida</h3><div class="lmx-poigrid">${Object.entries(PO.cats).map(([k, c]) => { const n = PO.list.filter((p) => p[0] === k).length; return n ? `<button data-poi="${k}">${pinImg(k, `<span class="lmx-ic" style="--c:${c[1]}">${c[2]}${TX}</span>`)}<b>${esc(c[0])}</b><small>${c[3] || n}</small></button>` : ""; }).join("")}</div>` : ""}
      ${CO.kinds.length ? ["Colecionáveis", "Atividades", "Grana"].map((g) => `<h3 class="lm-h">${g === "Grana" ? "Grana fácil" : g}</h3><div class="lmx-poigrid">${CO.kinds.filter((k) => k[2] === g).map(([k, nm, , ic, cl, n]) => { const v = [...vis].filter((x) => x.startsWith("c:" + k + ":")).length; return `<button data-colk="${k}">${pinImg(k, `<span class="lmx-ic" style="--c:${cl}">${ic}</span>`)}<b>${esc(nm)}</b><small>${v ? v + "/" : ""}${n}</small></button>`; }).join("")}</div>`).join("") + `<p class="lmx-src">Colecionáveis, atividades e ícones dos pinos: ${CO.src[1] ? `<a href="${esc(CO.src[1])}" target="_blank" rel="noopener noreferrer">${esc(CO.src[0])}</a>` : ""}, CC BY 4.0. Dicas da comunidade, em inglês.</p>` : ""}
      <h3 class="lm-h">Mistérios por status</h3><div class="lmx-chips" role="group" aria-label="Filtrar casos por status">${Object.keys(ST).map((k) => `<button data-st="${k}" class="${stOn.has(k) ? "on" : ""}" aria-pressed="${stOn.has(k)}"><i style="--c:${ST[k]}"></i>${STN[k]} <em>${cnt[k]}</em></button>`).join("")}</div>
      <h3 class="lm-h">Meus marcadores · ${pins.length}</h3>${pins.length ? `<div class="lmx-mylist">${pins.map((p) => `<div class="lmx-myrow"><button data-gomy="${esc(p.id)}"><span class="lmx-ic" style="--c:${esc(p.c)}">${esc(p.ic)}${TX}</span><b>${esc(p.n)}${p.note ? `<small>${esc(p.note)}</small>` : ""}</b></button><button class="lmx-mini" data-edit="${esc(p.id)}" aria-label="Editar ${esc(p.n)}">Editar</button><button class="lmx-mini lmx-del" data-del="${esc(p.id)}" aria-label="Excluir ${esc(p.n)}">×</button></div>`).join("")}</div>` : `<p class="lmx-empty">Toque e segure no mapa (ou clique com o botão direito) para marcar esconderijos, colecionáveis e rotas. Os marcadores ficam só neste aparelho.</p>`}
      <button class="btn lmx-add" data-tool="pin">+ Marcador no centro do mapa</button>
      ${PL.length ? `<details class="lmx-det"${store.get("mapcatopen", false) ? " open" : ""}><summary><h3 class="lm-h">Tipos de lugar</h3></summary><div class="lmx-chips lmx-cats">${catKeys.map((k) => `<button data-cat="${k}" class="${catOff.has(k) ? "" : "on"}" aria-pressed="${!catOff.has(k)}"><i style="--c:${CAT[k][1]}"></i>${CAT[k][0]} <em>${catN[k]}</em></button>`).join("")}</div><div class="lmx-row2"><button class="lmx-mini" data-catall="1">Mostrar todos</button><button class="lmx-mini" data-catall="0">Esconder todos</button></div><p class="lmx-src">Etiquetas resumidas de <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Landmarks Data (GTADB.ORG)</a>, CC BY 4.0. É uma reconstrução de fãs: confira no jogo.</p></details>` : ""}
      <h3 class="lm-h">Regiões</h3><div class="list">${L.regions.map((x) => `<button class="map-row" data-r="${x.id}"><span>${window.LEO_ART?.scene ? window.LEO_ART.scene(x.id, 120, 70) : ""}</span><b>${esc(x.name)}<small>${esc(x.tagPt || x.tag)} · ${casesIn(x.id).length} mistérios</small></b></button>`).join("")}</div>
      ${PO.nums.length ? `<h3 class="lm-h">Leonida em números</h3><ul class="lmx-nums">${PO.nums.map(([n, t]) => `<li><b>${fmt(n)}</b> ${esc(t)}</li>`).join("")}</ul><p class="lmx-src">Totais segundo ${poiSrc(PO.numsSrc)}</p>` : ""}
      <h3 class="lm-h lmx-kbd">Atalhos</h3><ul class="lmx-keys lmx-kbd"><li><kbd>/</kbd> buscar</li><li><kbd>R</kbd> régua</li><li><kbd>M</kbd> marcador</li><li><kbd>+</kbd> <kbd>−</kbd> zoom</li><li>toque e segure: novo marcador</li></ul>`;
    setGrip(`Leonida · ${cnt.resolvido}/${C.cases.length} mistérios · ${pins.length} marcador${pins.length === 1 ? "" : "es"}`);
    draw();
  }
  function showRegion(id) {
    const r = L.regions.find((x) => x.id === id); if (!r) { home(); return; }
    mode = "region"; sel = id; hit = null;
    const g = P(...REG[id]); fly(g[0], g[1], Math.max(s, 2.6));
    const cs = casesIn(id);
    sbody.innerHTML = `<button class="btn map-back" data-r="">← Leonida inteira</button><h2 class="apph">${esc(r.name)}</h2><p class="map-tag">“${esc(r.tag)}” <span class="chip off">Lema oficial</span></p><p>${esc(r.desc)}</p><p class="sub">Inspiração: ${esc(r.inspo)} · Condado: ${esc(r.county)}</p><h3 class="lm-h">Mistérios aqui · ${cs.length}</h3><div class="lm-clist">${cs.map(caseRow).join("") || `<p class="sub">Nenhuma investigação documentada nesta região.</p>`}</div><h3 class="lm-h">Lugares</h3><div class="map-places">${r.places.map(([n, d]) => `<div><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("")}</div><div class="map-acts"><button class="btn" data-go="leonidapedia.lnd/regioes/${r.id}">Leonidapedia</button><button class="btn hot" data-inv="${esc(r.name)}">Abrir casos da região</button></div>`;
    sbody.scrollTop = 0; root.classList.add("detail"); setGrip(r.name); openSide(true); draw();
  }
  const VK = "leo:poiv", vis = (() => { try { return new Set(JSON.parse(localStorage.getItem(VK) || "[]")); } catch { return new Set(); } })();
  const vkey = (p) => p[0] + ":" + p[1];
  const vtoggle = (p) => { const k = vkey(p); if (vis.has(k)) vis.delete(k); else vis.add(k); try { localStorage.setItem(VK, JSON.stringify([...vis])); } catch { /* */ } };
  const regName = (id) => (L.regions.find((r) => r.id === id) || {}).name || id;
  const fltHead = (kind, k, n) => `<p class="lmx-vis lmx-pend"><b>${n}</b> pendente${n === 1 ? "" : "s"} em ${esc(regName(flt.r))}</p>${undo ? `<p class="lmx-undo" role="status">Marcado: <b>${esc(undo.name)}</b> <button class="lmx-mini" data-undo>Desfazer</button></p>` : ""}<p class="sub">Toque no círculo quando pegar. <button class="lmx-mini" data-${kind}all="${k}">Ver toda Leonida</button></p>`;
  async function showCol(k, f = null) {
    const m = colMeta(k); if (!m) return;
    const rows = await colLoad(k);
    if (f !== flt || k !== colKind) undo = null;
    flt = f; mode = "col"; sel = null; poiCat = null; colKind = k; hit = null; closeCard();
    const key = (r) => "c:" + k + ":" + r[5], nv = rows.filter((r) => vis.has(key(r))).length;
    const here = window.LEO_HERE?.get(), hereName = (L.regions.find((r) => r.id === here) || {}).name;
    const near = (r) => { let best = "", d = Infinity; for (const g of L.regions) { const c = REG[g.id]; if (!c) continue; const dd = Math.hypot(c[0] - r[0], c[1] - r[1]); if (dd < d) { d = dd; best = g.name; } } return best; };
    const order = rows.map((r, i) => [r[4] || near(r), r, i]).filter(([, r]) => fok(key(r), r[0], r[1])).sort((a, b) => (a[0] === hereName ? -1 : 0) - (b[0] === hereName ? -1 : 0) || a[0].localeCompare(b[0]) || a[1][2].localeCompare(b[1][2]));
    let lastArea = null;
    sbody.innerHTML = `<button class="btn map-back" data-r="">← Leonida inteira</button><h2 class="apph lmx-hpin">${pinImg(k, m[3])} ${esc(m[1])}</h2>${flt ? fltHead("col", k, order.length) : `<p class="lmx-vis"><b>${nv}/${rows.length}</b> marcados<i style="--p:${rows.length ? (nv / rows.length) * 100 : 0}%"></i></p>
      <p class="sub">Toque no círculo para marcar o que já pegou. Fica salvo neste navegador.${hereName ? ` Você está em ${esc(hereName)}.` : ""}</p>`}${flt && !order.length ? `<p class="lmx-empty">Nada pendente aqui.</p>` : ""}
      <ol class="lmx-poilist">${order.map(([ar, r, i]) => { const head = ar !== lastArea ? `<li class="lmx-area">${esc(ar || "Leonida")}${ar === hereName ? " · você está aqui" : ""}</li>` : ""; lastArea = ar; return head + `<li class="${vis.has(key(r)) ? "v" : ""}"><button class="lmx-vb" data-colv="${i}" aria-pressed="${vis.has(key(r))}" aria-label="Marcar: ${esc(r[2])}">✓</button>${pinImg(k, `<span class="lmx-ic" style="--c:${m[4]}">${m[3]}</span>`)}<div><b>${esc(r[2])}</b>${r[3] ? `<p lang="en">${esc(r[3])}</p>` : ""}</div><button class="lmx-mini" data-colgo="${i}">Ver no mapa</button></li>`; }).join("")}</ol>
      <p class="lmx-src">Fonte: ${esc(CO.src[0])}, CC BY 4.0. Posições da comunidade: podem diferir um pouco do jogo.</p>`;
    sbody.scrollTop = 0; root.classList.add("detail"); setGrip(m[1]); openSide(true); draw();
  }
  function showPoi(k, f = null) { colKind = null;
    const c = PO.cats[k]; if (!c) return;
    if (f !== flt || k !== poiCat) undo = null;
    flt = f; mode = "poi"; sel = null; poiCat = k; hit = null; closeCard();
    const rows = PO.list.map((p, i) => [p, i]).filter(([p]) => p[0] === k && (!flt || fok(vkey(p), p[4], p[5]))).sort((a, b) => (a[0][4] == null) - (b[0][4] == null) || a[0][2].localeCompare(b[0][2]));
    const onMap = rows.filter(([p]) => p[4] != null).length, nv = rows.filter(([p]) => vis.has(vkey(p))).length;
    sbody.innerHTML = `<button class="btn map-back" data-r="">← Leonida inteira</button><h2 class="apph">${esc(c[0])}</h2>${flt ? fltHead("poi", k, rows.length) + (rows.length ? "" : `<p class="lmx-empty">Nada pendente aqui.</p>`) : ""}<p class="lmx-vis"${flt ? " hidden" : ""}><b>${nv}/${rows.length}</b> visitad${k === "clothes" || k === "barber" ? "as" : "os"}<i style="--p:${rows.length ? (nv / rows.length) * 100 : 0}%"></i></p>
      <p class="sub">${c[3] ? `${c[3]} em Leonida · ${rows.length} com nome aqui` : `${rows.length} com nome aqui`} · ${onMap} com posição no mapa${onMap < rows.length ? ". Os demais: use “Procurar a área”" : ""}.${c[4] ? " " + esc(c[4]) : ""}</p>
      <ol class="lmx-poilist">${rows.map(([p, i]) => `<li class="${vis.has(vkey(p)) ? "v" : ""}"><button class="lmx-vb" data-poiv="${i}" aria-pressed="${vis.has(vkey(p))}" title="Marcar como visitado" aria-label="${vis.has(vkey(p)) ? "Visitado" : "Marcar como visitado"}: ${esc(p[1])}">✓</button>${pinImg(k, `<span class="lmx-ic" style="--c:${c[1]}">${c[2]}${TX}</span>`)}<div><b>${esc(p[1])}</b><small>${esc(p[2] || "área não informada")}${p[7] ? " · posição aproximada (centro do bairro)" : ""}</small>${window.LEO_INTER ? window.LEO_INTER.chip(window.LEO_INTER.of({ cat: p[0] })) : ""}${p[3] ? `<p>${esc(p[3])}</p>` : ""}<p class="lmx-src">${poiSrc(p[6])}</p></div>${p[4] != null ? `<button class="lmx-mini" data-poigo="${i}">Ver no mapa</button>` : p[2] ? `<button class="lmx-mini" data-poiq="${esc(p[2].split(",")[0])}">Procurar a área</button>` : ""}</li>`).join("")}</ol>
      <p class="lmx-src">Posições: mapeamento de fãs (GTADB, CC BY 4.0), pode diferir do jogo final.</p>`;
    sbody.scrollTop = 0; root.classList.add("detail"); setGrip(c[0]); openSide(true); draw();
  }
  function showCase(id) {
    const c = C.cases.find((x) => x.id === id); if (!c) return;
    mode = "case";
    if (c.at) { const p = P(...c.at); fly(p[0], p[1], Math.max(s, 3.2)); if (!stOn.has(caseSt(c.id)) || !lay.cases) hit = { x: c.at[0], y: c.at[1], label: c.title }; }
    const k = caseSt(c.id);
    sbody.innerHTML = `<button class="btn map-back" data-r="">← Leonida inteira</button><p class="inv-kind">${esc(c.id)} · ${esc(c.region)}</p><h2 class="apph">${esc(c.title)}</h2><p class="lmx-st"><i style="--c:${ST[k]}"></i>${STN[k]}</p><p>${esc(c.summary)}</p><p class="sub">~${c.min || 60} min · ${esc(c.diff || "")}${c.req ? " · " + esc(c.req) : ""}</p><p class="sub">${c.at ? (c.exact ? "Posição verificada pelo nome do local no mapa." : "Posição aproximada: o pino marca a área, não o ponto exato.") : "Espalhado pelo estado inteiro."}</p><div class="map-acts"><button class="btn hot" data-open="${c.id}">${k === "resolvido" ? "Rever na LeoNet" : k === "andamento" ? "Continuar na LeoNet" : "Começar na LeoNet"}</button>${c.at ? `<button class="btn" data-mk="${c.at[0]},${c.at[1]}">Marcar aqui</button><button class="btn" data-share="${c.at[0]},${c.at[1]}">Link</button>` : ""}</div>`;
    sbody.scrollTop = 0; root.classList.add("detail"); setGrip(c.title); openSide(true); draw();
  }

  /* ---------- cliques ---------- */
  const xy = (v) => v.split(",").map(Number);
  body.addEventListener("click", (e) => {
    const t = e.target;
    if (moved > 6 && t.closest(".lm-view")) { moved = 0; return; }
    if (t.closest(".lm-view") && (!t.closest("button") || (measure && !t.closest(".lm-reg")))) { const [x, y] = rel(e); mapTap(x, y); return; }
    if (!t.closest(".lmx-search")) resEl.hidden = true;
    const rb = t.closest("[data-ri]"); if (rb) { pick(results[+rb.dataset.ri]); return; }
    const z = t.closest("[data-z]"); if (z) { flyId++; zoomAt(+z.dataset.z > 0 ? 1.8 : 1 / 1.8); return; }
    if (t.closest("[data-fit]")) { fly((LAND[0] + LAND[2]) / 2, (LAND[1] + LAND[3]) / 2, minS()); return; }
    const tool = t.closest("[data-tool]");
    if (tool) { const k = tool.dataset.tool;
      if (k === "ruler") setMeasure(!measure);
      else if (k === "pin") { lastNew = 0; newPinAt(W / 2, H / 2); }
      else if (k === "link") { const [gx, gy] = G(cx, cy); share(gx, gy, s); }
      else if (k === "panel") openSide(!root.classList.contains("lmx-open"));
      return; }
    if (t.closest("[data-cclose]")) { closeCard(); return; }
    const ic = t.closest("[data-ic]"); if (ic) { card.dataset.selIc = ic.dataset.ic; card.querySelectorAll("[data-ic]").forEach((b) => { b.classList.toggle("on", b === ic); b.setAttribute("aria-checked", b === ic); }); return; }
    const col = t.closest("[data-col]"); if (col) { card.dataset.selCol = col.dataset.col; card.querySelectorAll("[data-col]").forEach((b) => { b.classList.toggle("on", b === col); b.setAttribute("aria-checked", b === col); }); return; }
    const pl = t.closest("[data-pl]"); if (pl) { placeCard(+pl.dataset.pl); return; }
    const pg = t.closest("[data-plgo]"); if (pg) { const j = +pg.dataset.plgo, q = PL[j]; if (q) { if (!lay.places) { lay.places = true; syncLay(); } if (catOff.has(q[5])) { catOff.delete(q[5]); store.set("mapcat", [...catOff]); if (mode === "home") home(); } flyG(q[3], q[4], Math.max(s, 14)); placeCard(j); } return; }
    const cl = t.closest("[data-cl]"); if (cl) { const [x, y] = xy(cl.dataset.cl), [mx, my] = toMap(x, y); fly(mx, my, s * 2.4); return; }
    const my = t.closest("[data-my]"); if (my) { myCard(my.dataset.my); return; }
    const pc = t.closest("[data-poi]"); if (pc) { showPoi(pc.dataset.poi); return; }
    const cc = t.closest("[data-colk]"); if (cc) { showCol(cc.dataset.colk); return; }
    const cv = t.closest("[data-colv]"); if (cv && colKind) { const r = window.LEO_COL[colKind][+cv.dataset.colv]; const k = "c:" + colKind + ":" + r[5]; if (vis.has(k)) vis.delete(k); else vis.add(k); try { localStorage.setItem(VK, JSON.stringify([...vis])); } catch { /* */ } if (flt) undo = vis.has(k) ? { key: k, kind: "col", cat: colKind, name: r[2] } : null; const y = sbody.scrollTop; showCol(colKind, flt).then(() => { sbody.scrollTop = y; }); return; }
    const ud = t.closest("[data-undo]"); if (ud && undo) { const u = undo; undo = null; vis.delete(u.key); try { localStorage.setItem(VK, JSON.stringify([...vis])); } catch { /* */ } const y = sbody.scrollTop; if (u.kind === "col") showCol(u.cat, flt).then(() => { sbody.scrollTop = y; }); else { showPoi(u.cat, flt); sbody.scrollTop = y; } return; }
    const cal = t.closest("[data-colall]"); if (cal) { showCol(cal.dataset.colall); return; }
    const pa = t.closest("[data-poiall]"); if (pa) { showPoi(pa.dataset.poiall); return; }
    const cg = t.closest("[data-colgo]"); if (cg && colKind) { const r = window.LEO_COL[colKind][+cg.dataset.colgo]; closeCard(); hit = { x: r[0], y: r[1], label: r[2] }; flyG(r[0], r[1], Math.max(s, 7)); if (phone()) openSide(false); return; }
    const clu = t.closest("[data-clu]"); if (clu) { const [gx, gy] = clu.dataset.clu.split(",").map(Number); flyG(gx, gy, Math.max(s * 2.2, 3.4)); return; }
    const pv = t.closest("[data-poiv]"); if (pv) { const p = PO.list[+pv.dataset.poiv]; if (p) { const y = sbody.scrollTop; vtoggle(p); if (flt) undo = vis.has(vkey(p)) ? { key: vkey(p), kind: "poi", cat: p[0], name: p[1] } : null; showPoi(p[0], flt); sbody.scrollTop = y; } return; }
    const pgo = t.closest("[data-poigo]"); if (pgo) { const p = PO.list[+pgo.dataset.poigo]; if (p) { closeCard(); hit = { x: p[4], y: p[5], label: p[1] + (p[7] ? " (bairro aprox.)" : "") }; flyG(p[4], p[5], Math.max(s, p[7] ? 5 : 6)); if (phone()) openSide(false); } return; }
    const pq = t.closest("[data-poiq]"); if (pq) { qIn.value = pq.dataset.poiq; search(pq.dataset.poiq); qIn.focus(); if (phone()) openSide(false); return; }
    const gm = t.closest("[data-gomy]"); if (gm) { const p = pins.find((q) => q.id === gm.dataset.gomy); if (p) { if (!lay.mine) { lay.mine = true; syncLay(); } flyG(p.x, p.y, Math.max(s, 8)); myCard(p.id); if (phone()) openSide(false); } return; }
    const ed = t.closest("[data-edit]"); if (ed) { const p = pins.find((q) => q.id === ed.dataset.edit); if (p) { editPin(p); if (phone()) openSide(false); } return; }
    const dl = t.closest("[data-del]"); if (dl) { const p = pins.find((q) => q.id === dl.dataset.del); if (p && !dl.dataset.armed) { dl.dataset.armed = "1"; dl.dataset.old = dl.textContent; dl.textContent = "Confirmar exclusão"; dl.classList.add("lmx-armed"); setTimeout(() => { if (dl.isConnected) { delete dl.dataset.armed; dl.textContent = dl.dataset.old; dl.classList.remove("lmx-armed"); } }, 3500); return; } if (p) { pins = pins.filter((q) => q !== p); if (cardKind) closeCard(); savePins(); window.OS?.toast?.("Marcador excluído."); } return; }
    const mk = t.closest("[data-mk]"); if (mk) { const [gx, gy] = xy(mk.dataset.mk); lastNew = 0; const [x, y] = gScr(gx, gy); newPinAt(x, y); if (phone()) openSide(false); return; }
    const fr = t.closest("[data-from]"); if (fr) { const a = xy(fr.dataset.from); closeCard(); setMeasure(true); ruler.a = a; draw(); return; }
    const sh = t.closest("[data-share]"); if (sh) { const [gx, gy] = xy(sh.dataset.share); share(gx, gy, Math.max(s, 6)); return; }
    const stb = t.closest("[data-st]"); if (stb) { const k = stb.dataset.st; if (stOn.has(k)) stOn.delete(k); else stOn.add(k); store.set("mapst", [...stOn]); stb.classList.toggle("on", stOn.has(k)); stb.setAttribute("aria-pressed", stOn.has(k)); if (!lay.cases) { lay.cases = true; syncLay(); } draw(); return; }
    const ct = t.closest("[data-cat]"); if (ct) { const k = ct.dataset.cat; if (catOff.has(k)) catOff.delete(k); else catOff.add(k); store.set("mapcat", [...catOff]); ct.classList.toggle("on", !catOff.has(k)); ct.setAttribute("aria-pressed", !catOff.has(k)); draw(); return; }
    const ca = t.closest("[data-catall]"); if (ca) { catOff.clear(); if (ca.dataset.catall === "0") Object.keys(CAT).forEach((k) => catOff.add(k)); store.set("mapcat", [...catOff]); home(); return; }
    const l = t.closest("[data-lay]"); if (l) { const k = l.dataset.lay; lay[k] = !lay[k]; syncLay(); return; }
    if (t.closest("[data-ovreset]")) { ov = { ...OVD }; store.set("mapov", ov); syncOv(); draw(); return; }
    const pin = t.closest("[data-case]"); if (pin) { showCase(pin.dataset.case); return; }
    const op = t.closest("[data-open]"); if (op) { window.OS.open("cases", op.dataset.open); return; }
    const inv = t.closest("[data-inv]"); if (inv) { window.OS.open("cases", { region: inv.dataset.inv }); return; }
    const r = t.closest("[data-r]"); if (r) { if (r.dataset.r) showRegion(r.dataset.r); else home(); return; }
    const go = t.closest("[data-go]"); if (go) window.OS.browse(go.dataset.go);
  });
  body.addEventListener("toggle", (e) => { if (e.target.classList?.contains("lmx-det")) store.set("mapcatopen", e.target.open); }, true);
  const syncOv = () => body.querySelectorAll("[data-ov]").forEach((i) => (i.value = ov[i.dataset.ov]));
  body.addEventListener("input", (e) => { const i = e.target.closest("[data-ov]"); if (i) { ov[i.dataset.ov] = +i.value; store.set("mapov", ov); draw(); } });
  body.addEventListener("change", (e) => { if (e.target.type === "file" && e.target.files[0]) { if (uimg.src) URL.revokeObjectURL(uimg.src); uimg.src = URL.createObjectURL(e.target.files[0]); uimg.onload = draw; window.OS.toast("Imagem sobreposta. Ajuste com os controles."); } });
  syncOv();

  /* ---------- estado inicial: argumento, link (#map=x,y,zoom) ou última vista ---------- */
  let initial = null;
  const hm = /^#map=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)(?:,(\d+(?:\.\d+)?))?/.exec(location.hash || "");
  if (hm) { initial = { x: +hm[1], y: +hm[2], z: +(hm[3] || 6), mark: true }; try { history.replaceState(null, "", location.pathname + location.search); } catch { /* */ } }
  else { const v = store.get("mapview", null); if (v && Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z)) initial = v; }
  const ro = new ResizeObserver(() => {
    const first = !W; const ow = W, oh = H; W = view.clientWidth; H = view.clientHeight; if (!W || !H) { W = ow; H = oh; return; }
    if (first) { if (initial && !arg) { [cx, cy] = P(initial.x, initial.y); s = initial.z; clamp(); if (initial.mark) hit = { x: initial.x, y: initial.y, label: "Ponto do link" }; } else fit(); }
    draw();
  });
  ro.observe(view);
  syncLay(); home();
  const go = (x) => {
    if (!x) return;
    if (typeof x === "string" && x.startsWith("LCF")) showCase(x);
    else if (typeof x === "string") showRegion(x);
    else if (typeof x === "object") { if (x.col || x.poi) { const f = x.pend && REG[x.r] ? { r: x.r } : null; if (x.col) showCol(x.col, f); else showPoi(x.poi, f); if (f) flyG(REG[x.r][0], REG[x.r][1], 2.6); } else if (x.q) { qIn.value = x.q; search(x.q); qIn.focus(); } else if (Number.isFinite(x.x) && Number.isFinite(x.y)) { hit = { x: x.x, y: x.y, label: x.label || "" }; flyG(x.x, x.y, x.z || 8); } }
  };
  setTimeout(() => go(arg), 60);
  return {
    go,
    back: () => {
      if (!resEl.hidden) { resEl.hidden = true; return true; }
      if (cardKind) { closeCard(); return true; }
      if (measure) { setMeasure(false); return true; }
      if (mode !== "home") { home(); return true; }
      if (root.classList.contains("lmx-open") && phone()) { openSide(false); return true; }
      return false;
    },
    destroy: () => { ro.disconnect(); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); clearTimeout(lpT); clearTimeout(saveT); flyId++; if (raf) cancelAnimationFrame(raf); if (uimg.src) URL.revokeObjectURL(uimg.src); },
  };
};
}
