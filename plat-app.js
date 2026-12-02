/* Guia da Platina: próximo passo, plano por capítulo, troféus, contadores (com as metas de 100%), Strangers & Freaks e backup.
   Dados em plat.js (window.LEO_PLAT). Chaves: leo:trophies, leo:roadmap, leo:progress (compatíveis com a versão anterior) e leo:plat (capítulo e linhas de estranhos). */
{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const st = { get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } } };
const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const TYPE = { platinum: ["Platina", "#9fd8ff"], gold: ["Ouro", "#ffc861"], silver: ["Prata", "#d6dbe4"], bronze: ["Bronze", "#d68a4a"] };
const PTS = { gold: 3, silver: 2, bronze: 1 };
const CAT = { story: "História", side: "Missões secundárias", collectible: "Colecionáveis", activity: "Atividades", combat: "Combate", misc: "Diversos", online: "Online" };
const WHO = { J: "Só Jason", L: "Só Lucia", 2: "Jason e Lucia juntos" };
const EFF = ["", "Rápido", "Médio", "Longo"];
const CHN = (n) => (n >= 6 ? "Pós-história" : `Capítulo ${n}`);
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "fonte"; } };
const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(new RegExp("[\\u0300-\\u036f]", "g"), "").replace(/[^a-z0-9]+/g, "-");
const fmt = (v, money) => (money ? "US$ " : "") + Number(v || 0).toLocaleString("pt-BR");
const ext = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t || host(u))} ↗</a>`;
const ALIAS = { roteiro: "agora", colecao: "contadores", metas: "contadores" };
const TABS = [["agora", "Próximo passo"], ["capitulos", "Capítulos"], ["trofeus", "Troféus"], ["contadores", "Contadores e 100%"], ["estranhos", "Estranhos"], ["backup", "Backup"]];

/* Confete leve em canvas, sem biblioteca. Respeita "reduzir movimento". */
function confetti(host, big) {
  try { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch { /* */ }
  const c = document.createElement("canvas"); c.className = "pl-fx"; const b = host.getBoundingClientRect();
  Object.assign(c.style, { left: b.left + "px", top: b.top + "px", width: b.width + "px", height: b.height + "px" }); document.body.appendChild(c);
  const W = (c.width = Math.round(b.width)), H = (c.height = Math.round(b.height)), x = c.getContext("2d");
  if (!x || !W || !H) { c.remove(); return; }
  const cols = ["#9fd8ff", "#ffc861", "#ff3d7f", "#d6dbe4", "#7dffb2", "#b48cff"];
  const N = big ? 160 : 60;
  const P = Array.from({ length: N }, () => ({ x: W / 2 + (Math.random() - 0.5) * W * (big ? 0.8 : 0.3), y: H * 0.3, vx: (Math.random() - 0.5) * (big ? 9 : 6), vy: -Math.random() * (big ? 11 : 8) - 2, s: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: cols[(Math.random() * cols.length) | 0] }));
  let f = 0;
  const tick = () => {
    x.clearRect(0, 0, W, H); f++;
    for (const p of P) { p.vy += 0.25; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.globalAlpha = Math.max(0, 1 - f / (big ? 170 : 110)); x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }
    if (f < (big ? 170 : 110) && c.isConnected) requestAnimationFrame(tick); else c.remove();
  };
  requestAnimationFrame(tick);
}

R.progress = (body, win, arg) => {
  const P = window.LEO_PLAT || { overview: {}, roadmap: [], trophies: [], collectibles: [], chapters: [], strands: [], counters: [], phases: [] };
  const C = window.LEO_CASES || { targets: [], cases: [] };
  const caseIds = new Set((C.cases || []).map((c) => c.id));
  const caseTitle = (id) => (C.cases || []).find((c) => c.id === id)?.title || id;
  const regName = (id) => (window.LEO?.regions || []).find((r) => r.id === id)?.name || id;
  let got = obj(st.get("trophies", {})), road = obj(st.get("roadmap", {})), prog = obj(st.get("progress", {}));
  let me = {};
  const load = () => { got = obj(st.get("trophies", {})); road = obj(st.get("roadmap", {})); prog = obj(st.get("progress", {})); me = obj(st.get("plat", {})); me.strands = obj(me.strands); if (!(me.ch >= 1 && me.ch <= 6)) me.ch = 1; };
  load();
  const tab0 = typeof arg === "string" ? ALIAS[arg] || arg : "agora";
  const F = { tab: TABS.some((t) => t[0] === tab0) ? tab0 : "agora", type: "todos", cat: "todas", miss: false, hide: false, now: false, q: "", open: null, msg: "" };
  const T = (P.trophies || []).map((t) => ({ ...t, id: slug(t.name) }));
  const byName = Object.fromEntries(T.map((t) => [t.name, t]));
  const plat = T.find((t) => t.type === "platinum");
  const base = T.filter((t) => t.type !== "platinum");
  /* Contadores: o total e a meta de 100% vêm de LEO_CASES.targets pela key (fonte única); listas (garagens, drones) de LEO_GUIDE (data3.js).
     Cada meta do checklist aparece uma vez: com o contador do Guia da Platina quando existe, senão com um contador simples. */
  const GUIDE = window.LEO_GUIDE || {};
  const LIST = { garagesForSale: () => (GUIDE.garages || []).filter((g) => g[1] === "Compra"), droneSites: () => GUIDE.droneSites || [], garages: () => GUIDE.garages || [] };
  const listN = (k) => (LIST[k] ? LIST[k]().length : 0) || null;
  const TGT = Object.fromEntries((C.targets || []).map((t) => [t.id, t]));
  const resolve = (c) => {
    const t = TGT[c.key], total = t ? t.total ?? null : c.all ? listN(c.all) : null;
    const val = (x) => (x === "all" ? total : x === "100%" ? t?.target : x);
    const goals = (c.goals || []).map((g) => [val(g[0]), g[1]]).filter((g) => g[0] > 0);
    if (t) goals.push([t.target, "100%"]);
    return { ...c, t, max: total ?? c.max ?? null, goals: goals.sort((a, b) => a[0] - b[0]) };
  };
  const byKey = Object.fromEntries((P.counters || []).map((c) => [c.key, c]));
  const ALLC = [...(C.targets || []).map((t) => resolve(byKey[t.id] || { id: t.id, key: t.id, name: t.title, money: t.target > 1000, goals: [] })), ...(P.counters || []).filter((c) => !TGT[c.key]).map(resolve)];
  const CN = Object.fromEntries(ALLC.map((c) => [c.id, c]));
  const nS = (P.strands || []).filter((s) => s.counts).length;
  const save = () => { st.set("trophies", got); st.set("roadmap", road); st.set("progress", prog); st.set("plat", me); };
  const nGot = () => base.filter((t) => got[t.id]).length;
  const pct = () => (base.length ? Math.round((nGot() / base.length) * 100) : 0);
  const strandsDone = () => (P.strands || []).filter((s) => s.counts && me.strands[s.id]).length;
  const mapMarks = (ks) => { let v = []; try { v = JSON.parse(localStorage.getItem("leo:poiv") || "[]"); } catch { /* */ } return v.filter((x) => ks.some((k) => x.startsWith("c:" + k + ":"))).length; };
  const cval = (c) => (c.id === "strands" ? strandsDone() : +prog[c.key] || 0);
  /* ratio de progresso de um troféu pelos contadores ligados (primeiro objetivo que cita o troféu) */
  function tRatio(t) {
    if (t.name === "Strangers & Freaks") return nS ? strandsDone() / nS : null;
    let best = null;
    for (const id of t.cnt || []) { const c = CN[id]; if (!c) continue; const g = c.goals.find((x) => x[1] === t.name); if (g) best = Math.min(1, cval(c) / g[0]); }
    return best;
  }
  function hoursLeft() {
    const ph = Object.fromEntries((P.phases || []).map((p) => [p.id, p.h]));
    const st0 = ph.story || [60, 80], ck = ph.checklist || [100, 100], sf = ph.sf || [10, 10];
    const storyLeft = Math.max(0, (6 - me.ch) / 5);
    const tg = (C.targets || []).filter((t) => t.target > 0);
    const ckLeft = tg.length ? 1 - tg.reduce((a, t) => a + Math.min(1, (+prog[t.id] || 0) / t.target), 0) / tg.length : 1;
    const sfLeft = nS ? 1 - strandsDone() / nS : 0;
    const lo = st0[0] * storyLeft + ck[0] * ckLeft + sf[0] * sfLeft, hi = st0[1] * storyLeft + ck[1] * ckLeft + sf[1] * sfLeft;
    return [Math.round(lo), Math.round(hi)];
  }
  /* Próximo passo: pontua troféus disponíveis no capítulo atual. */
  function suggest() {
    const out = [];
    for (const t of base) {
      if (got[t.id] || t.category === "story" || t.ch > me.ch) continue;
      const r = tRatio(t);
      let s = 10 + (PTS[t.type] || 1) * 2 - (t.e || 1) * 4;
      const why = [];
      if (t.missable && me.ch <= 1) { s += 40; why.push("Perdível: faça antes de avançar"); }
      if (r != null && r > 0) { s += r * 20; why.push(`${Math.round(r * 100)}% do caminho`); }
      if (t.ch === me.ch && me.ch < 6) { s += 6; why.push(`Acabou de liberar no ${CHN(me.ch).toLowerCase()}`); }
      if ((t.e || 1) === 1) why.push("Rápido");
      if (t.who) why.push(WHO[t.who]);
      out.push({ t, s, why });
    }
    return out.sort((a, b) => b.s - a.s).slice(0, 3);
  }
  function nextStrand() { return (P.strands || []).find((s) => s.counts && !me.strands[s.id] && s.ch <= me.ch); }

  function head() {
    const n = nGot(), p = pct();
    const by = (k) => base.filter((t) => t.type === k);
    const miss = base.filter((t) => t.missable && !got[t.id]).length;
    const h = P.hero;
    return `${h && h.src ? `<figure class="pl-hero"><img src="${esc(h.src)}" alt="${esc(h.alt || "")}" loading="lazy"><figcaption>${h.href ? ext(h.href, h.credit || "© Rockstar Games") : esc(h.credit || "© Rockstar Games")}</figcaption></figure>` : ""}
      <div class="pt-top pl-top"><div class="pg-ring pt-ring pl-ring" style="--p:${p}"><b>${p}%</b></div><div class="pt-ti"><small>Guia da Platina · fã, não oficial</small><h2 class="apph">Grand Theft Auto VI</h2><p>${n} de ${base.length} troféus${plat ? ` · platina ${got[plat.id] ? "conquistada" : "pendente"}` : ""}</p>
      <div class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="--w:${p}%"></i></div>
      <div class="pt-cnt">${["gold", "silver", "bronze"].map((k) => `<span style="--c:${TYPE[k][1]}" title="${TYPE[k][0]}"><i></i>${by(k).filter((t) => got[t.id]).length}/${by(k).length}</span>`).join("")}${miss ? `<span class="pt-warn">⚠ ${miss} perdíve${miss > 1 ? "is" : "l"} pendente${miss > 1 ? "s" : ""}</span>` : ""}</div></div></div>
      <nav class="pt-tabs pl-tabs" role="tablist">${TABS.map(([k, t]) => `<button role="tab" aria-selected="${F.tab === k}" class="${F.tab === k ? "on" : ""}" data-tab="${k}">${t}</button>`).join("")}</nav>`;
  }
  function chSel() {
    return `<div class="pl-chsel" role="group" aria-label="Capítulo atual"><span>Onde você está</span>${[1, 2, 3, 4, 5, 6].map((n) => `<button data-ch="${n}" class="${me.ch === n ? "on" : ""}" aria-pressed="${me.ch === n}">${n >= 6 ? "Pós-história" : n}</button>`).join("")}</div>`;
  }
  function links(t) {
    const cs = (t.cases || []).filter((id) => caseIds.has(id));
    return `${cs.map((id) => `<button class="pl-lk" data-case="${id}">🔎 ${esc(caseTitle(id))}</button>`).join("")}${t.map ? `<button class="pl-lk" data-map="${esc(t.map)}">🗺 ${esc(regName(t.map))}</button>` : ""}`;
  }
  function meta(t) {
    return [CHN(t.ch) + (t.ch < 6 && t.category !== "story" ? " em diante" : ""), t.who ? WHO[t.who] : "", t.category !== "story" && t.e ? `Esforço: ${EFF[t.e]}` : ""].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join("");
  }
  function agora() {
    const sg = suggest(), [lo, hi] = hoursLeft(), ns = nextStrand();
    const tg = (C.targets || []).filter((t) => t.target > 0), tgDone = tg.filter((t) => (+prog[t.id] || 0) >= t.target).length;
    const chap = (P.chapters || []).find((c) => c.n === me.ch);
    return `${chSel()}
      <div class="pl-stats">
        <div><b>${nGot()}/${base.length}</b><span>troféus</span></div>
        <div><b>${tgDone}/${tg.length}</b><span>metas de 100%</span></div>
        <div><b>${strandsDone()}/${nS}</b><span>linhas de estranhos</span></div>
        <div><b>${lo === hi ? `~${lo}` : `${lo}–${hi}`} h</b><span>restantes (estimativa)</span></div>
      </div>
      <p class="pl-fine">Horas: soma das fases da PowerPyx (história 60–80 h, checklist ~100 h, estranhos ~10 h), descontando o que você já registrou.</p>
      ${chap && chap.warn.length ? `<div class="pl-alert">${chap.warn.map((w) => `<p>⚠ ${esc(w)}</p>`).join("")}</div>` : ""}
      <h3 class="pt-h">Próximo passo</h3>
      ${sg.length ? `<div class="pl-next">${sg.map(({ t, why }, i) => { const r = tRatio(t); return `<article class="pl-card" style="--c:${TYPE[t.type][1]}"><span class="pl-n">${i + 1}</span><div class="pl-cb"><b>${esc(t.name)}</b><small>${esc(TYPE[t.type][0])} · ${why.map(esc).join(" · ")}</small><p>${esc(t.pt)}</p>${r != null ? `<div class="pl-bar sm"><i style="--w:${Math.round(r * 100)}%"></i></div>` : ""}<div class="pl-act"><button class="btn" data-got="${t.id}">Marcar como obtido</button>${t.cnt.length ? `<button class="pl-lk" data-tab="contadores">± Contadores</button>` : ""}${links(t)}</div></div></article>`; }).join("")}</div>` : `<p class="pt-hint">Nada pendente para este capítulo. Avance na história ou mude o capítulo acima.</p>`}
      ${ns ? `<p class="pl-tipline">Linha de estranhos disponível: <b>${esc(ns.name)}</b> (${esc(CHN(ns.ch))}). <button class="pl-lk" data-tab="estranhos">Ver linhas</button></p>` : ""}
      ${roteiro()}`;
  }
  function overview() {
    const o = P.overview || {};
    const rows = [["Dificuldade", o.difficulty], ["Tempo estimado", o.hours], ["Jogadas", o.playthroughs], ["Perdíveis", o.missables], ["Troféus online", o.online_trophies], ["Dificuldade do jogo", o.difficulty_trophies], ["Bugados", o.glitched], ["Cheats", o.cheats]].filter((r) => r[1]);
    return `<div class="pt-ov">${rows.map(([k, v]) => `<div><b>${k}</b><span>${esc(v)}</span></div>`).join("")}</div>${(o.sources || []).length ? `<p class="pt-src">Fontes: ${o.sources.map((u) => ext(u)).join(" · ")}</p>` : ""}`;
  }
  function roteiro() {
    const done = P.roadmap.filter((_, i) => road[i]).length;
    return `<h3 class="pt-h">Roteiro em etapas · ${done}/${P.roadmap.length}</h3><ol class="pt-road">${P.roadmap.map((r, i) => `<li class="${road[i] ? "ok" : ""}"><label><input type="checkbox" data-road="${i}" ${road[i] ? "checked" : ""}><span><b>Etapa ${i + 1}: ${esc(r.step)}</b><p>${esc(r.pt)}</p></span></label></li>`).join("")}</ol>
      <h3 class="pt-h">Visão geral</h3>${overview()}`;
  }
  function capitulos() {
    return `${chSel()}<p class="pt-hint">O que já fica disponível em cada capítulo, para não ter retrabalho. Os troféus de história saem sozinhos.</p>
      <div class="pl-chs">${(P.chapters || []).map((c) => { const ts = base.filter((t) => t.ch === c.n); const dn = ts.filter((t) => got[t.id]).length; return `<section class="pl-ch ${c.n === me.ch ? "pl-cur" : ""} ${c.n < me.ch ? "pl-past" : ""}"><header><b>${esc(c.name)}</b>${c.n === me.ch ? `<em>você está aqui</em>` : ""}<span>${dn}/${ts.length} troféus que liberam aqui</span></header>
        ${c.warn.length ? `<div class="pl-alert">${c.warn.map((w) => `<p>⚠ ${esc(w)}</p>`).join("")}</div>` : ""}
        <ul>${c.todo.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${ts.length ? `<div class="pl-chips">${ts.map((t) => `<button class="pl-chip ${got[t.id] ? "ok" : ""}" data-got="${t.id}" style="--c:${TYPE[t.type][1]}" aria-pressed="${!!got[t.id]}">${got[t.id] ? "✓ " : ""}${esc(t.name)}</button>`).join("")}</div>` : ""}</section>`; }).join("")}</div>
      <p class="pt-src">Fontes: ${ext("https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/")} · ${ext("https://www.gtabase.com/gta-6/achievements")} · ${ext("https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/")}</p>`;
  }
  function cMini(c, t) {
    const v = cval(c);
    const g = c.goals.find((x) => x[1] === t.name) || c.goals[0];
    if (!g) return "";
    return `<div class="pl-mc"><span>${esc(c.name)}</span><b>${fmt(v, c.money)} / ${fmt(g[0], c.money)}</b>${c.id === "strands" ? "" : c.money ? `<input type="number" inputmode="numeric" min="0" step="1000" value="${v}" data-set="${c.id}" aria-label="${esc(c.name)}">` : `<button class="btn" data-inc="${c.id}" data-s="-1" aria-label="Menos">−</button><button class="btn" data-inc="${c.id}" data-s="1" aria-label="Mais">+</button>`}</div>`;
  }
  function row(t) {
    const ok = !!got[t.id], o = F.open === t.id, r = tRatio(t);
    return `<div class="pt-tr pl-tr ${ok ? "ok" : ""} ${o ? "open" : ""}"><button class="pt-chk" data-got="${t.id}" aria-pressed="${ok}" aria-label="${ok ? "Desmarcar" : "Marcar"} ${esc(t.name)}" style="--c:${TYPE[t.type]?.[1] || "#ccc"}">${ok ? "✓" : ""}</button>
      <button class="pt-tb" data-open="${t.id}" aria-expanded="${o}"><b>${esc(t.name)}${t.missable ? ` <em class="pt-m">perdível</em>` : ""}${t.who ? ` <em class="pl-who">${esc(WHO[t.who])}</em>` : ""}</b><small>${esc(TYPE[t.type]?.[0] || "")} · ${esc(CAT[t.category] || "")} · ${esc(CHN(t.ch))}${t.desc_en ? " · " + esc(t.desc_en) : ""}</small>${r != null && !ok ? `<span class="pl-bar sm"><i style="--w:${Math.round(r * 100)}%"></i></span>` : ""}</button>
      ${o ? `<div class="pt-tip"><div class="pl-meta">${meta(t)}</div><p>${esc(t.pt || "Sem dica publicada ainda.")}</p>${t.steps.length ? `<ol class="pl-steps">${t.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}${t.cnt.length ? `<div class="pl-mcs">${t.cnt.map((id) => (id === "strands" ? { id: "strands", name: "Linhas que contam", goals: [[nS, t.name]] } : CN[id])).filter(Boolean).map((c) => cMini(c, t)).join("")}</div>` : ""}<div class="pl-act">${links(t)}${t.name === "Strangers & Freaks" ? `<button class="pl-lk" data-tab="estranhos">Ver as ${nS} linhas</button>` : ""}</div>${t.src ? `<p class="pt-src">Fonte: ${ext(t.src)}</p>` : ""}</div>` : ""}</div>`;
  }
  function trofeus() {
    const L = base.filter((t) => (F.type === "todos" || t.type === F.type) && (F.cat === "todas" || t.category === F.cat) && (!F.miss || t.missable) && (!F.hide || !got[t.id]) && (!F.now || t.ch <= me.ch) && (!F.q || (t.name + " " + t.desc_en + " " + t.pt).toLowerCase().includes(F.q.toLowerCase())));
    const cats = [...new Set(base.map((t) => t.category))].filter(Boolean);
    return `<div class="pt-fil"><input type="search" class="pt-q" placeholder="Buscar troféu" value="${esc(F.q)}" aria-label="Buscar troféu">
      <select data-f="type" aria-label="Tipo"><option value="todos">Todos os tipos</option>${["gold", "silver", "bronze"].map((k) => `<option value="${k}" ${F.type === k ? "selected" : ""}>${TYPE[k][0]}</option>`).join("")}</select>
      <select data-f="cat" aria-label="Categoria"><option value="todas">Todas as categorias</option>${cats.map((k) => `<option value="${k}" ${F.cat === k ? "selected" : ""}>${esc(CAT[k] || k)}</option>`).join("")}</select>
      <label class="pt-tg"><input type="checkbox" data-f="now" ${F.now ? "checked" : ""}> Disponíveis agora</label><label class="pt-tg"><input type="checkbox" data-f="miss" ${F.miss ? "checked" : ""}> Só perdíveis</label><label class="pt-tg"><input type="checkbox" data-f="hide" ${F.hide ? "checked" : ""}> Ocultar obtidos</label></div>
      <p class="pt-hint">Toque no nome para ver o passo a passo. Toque no círculo para marcar como obtido.</p>
      <div class="pt-list">${L.map(row).join("") || `<p class="sub">Nenhum troféu com esses filtros.</p>`}</div>${plat ? `<div class="pt-plat ${got[plat.id] ? "ok" : ""}"><b>${esc(plat.name)}</b><span>${esc(plat.desc_en || "Obtenha todos os troféus.")}</span></div>` : ""}`;
  }
  function card(c) {
    const v = cval(c), top = Math.max(1, ...c.goals.map((g) => g[0])), w = Math.min(100, (v / top) * 100);
    return `<div class="pl-cn ${v >= top ? "ok" : ""}" id="pl-c-${esc(c.id)}"><div class="pl-cnh"><b>${c.col && window.LEO_PIN?.(c.col[0]) ? `<img class="pl-pin" src="${window.LEO_PIN(c.col[0])}" alt="" width="22" height="25">` : ""}${esc(c.name)}</b><span>${fmt(v, c.money)}${c.max && !c.money ? ` de ${fmt(c.max)}` : ""}</span></div>
        <div class="pl-track"><i style="--w:${w}%"></i>${c.goals.map((g) => `<em class="pl-tick ${v >= g[0] ? "ok" : ""}" style="left:${Math.min(100, (g[0] / top) * 100)}%"></em>`).join("")}</div>
        <div class="pl-goals">${c.goals.map((g) => { const tr = byName[g[1]]; return `<span class="${v >= g[0] ? "ok" : ""}">${v >= g[0] ? "✓" : "○"} ${fmt(g[0], c.money)} · ${tr ? `<button class="pl-gl" data-jump="${tr.id}">${esc(g[1])}</button>` : esc(g[1])}${tr && v >= g[0] && !got[tr.id] ? ` <button class="pl-ready" data-got="${tr.id}">marcar troféu</button>` : ""}</span>`; }).join("")}</div>
        <div class="pl-ctl">${c.money ? `<input type="number" inputmode="numeric" min="0" step="1000" value="${v}" data-set="${c.id}" aria-label="${esc(c.name)} em dólares">` : `<button class="btn" data-inc="${c.id}" data-s="-10" aria-label="Menos 10">−10</button><button class="btn" data-inc="${c.id}" data-s="-1" aria-label="Menos">−</button><input type="number" inputmode="numeric" min="0"${c.max ? ` max="${c.max}"` : ""} value="${v}" data-set="${c.id}" aria-label="${esc(c.name)}"><button class="btn" data-inc="${c.id}" data-s="1" aria-label="Mais">+</button><button class="btn" data-inc="${c.id}" data-s="10" aria-label="Mais 10">+10</button>`}${c.col ? `<a href="#" class="pl-onmap" data-href="leoogle.lnd/maps?col=${c.col[0]}">⌖ onde ficam (${mapMarks(c.col)} marcados no mapa)</a>` : ""}</div></div>`;
  }
  function colTotal(c) {
    if (c.key) { const t = TGT[c.key]; return t ? [t.total, t.target] : [null, null]; }
    return [c.all ? listN(c.all) : null, null];
  }
  function colExtra(c) {
    if (c.all !== "garages") return "";
    const f = LIST.garagesForSale(); if (!f.length) return "";
    const sum = f.reduce((a, g) => a + (+String(g[2]).replace(/\D/g, "") || 0), 0);
    return ` ${f.length} estão à venda, ${fmt(sum, true)} no total.`;
  }
  function contadores() {
    const tg = (C.targets || []).filter((t) => t.target > 0), done = tg.filter((t) => (+prog[t.id] || 0) >= t.target).length;
    const groups = [...new Set(ALLC.map((c) => (c.t ? c.t.group : "Metas só de troféus")))];
    return `<p class="pt-hint">Cada meta aparece uma vez: o contador mostra o objetivo do troféu e o do 100%. Metas do checklist de 100% (${ext("https://www.powerpyx.com/gta-6-100-completion-checklist/", "powerpyx.com")}): ${done} de ${tg.length} completas.</p>
      ${groups.map((g) => `<h3 class="pt-h">${esc(g)}</h3><div class="pl-cnts">${ALLC.filter((c) => (c.t ? c.t.group : "Metas só de troféus") === g).map(card).join("")}</div>`).join("")}
      <h3 class="pt-h">Totais de referência</h3><div class="pt-col">${(P.collectibles || []).map((c) => { const [n, goal] = colTotal(c); return `<div><b>${esc(c.name)}${n ? ` <i>${fmt(n)}</i>` : ""}</b><p>${esc(c.pt || "")}${esc(colExtra(c))}${goal ? ` O 100% pede ${esc(fmt(goal))}.` : ""}</p>${c.src ? ext(c.src) : ""}${c.href ? `<a href="#" data-href="${esc(c.href)}">Ver a lista</a>` : ""}</div>`; }).join("")}</div>`;
  }
  function estranhos() {
    const n = strandsDone(), sf = byName["Strangers & Freaks"];
    return `<div class="pl-sfh"><div><b>${n}/${nS}</b><span>linhas que contam para Strangers & Freaks</span></div><div class="pl-bar"><i style="--w:${nS ? (n / nS) * 100 : 0}%"></i></div>${sf && nS && n >= nS && !got[sf.id] ? `<button class="btn hot" data-got="${sf.id}">Marcar Strangers & Freaks</button>` : ""}</div>
      <p class="pt-hint">Marque a linha quando concluir todas as missões dela. O jogo não mostra quais linhas contam; esta lista é a das fontes abaixo.</p>
      <div class="pl-sfs">${(P.strands || []).filter((s) => s.counts).map((s) => { const ok = !!me.strands[s.id], lock = s.ch > me.ch; return `<div class="pl-sf ${ok ? "ok" : ""} ${lock ? "pl-locked" : ""}"><button class="pt-chk" data-strand="${s.id}" aria-pressed="${ok}" aria-label="${ok ? "Desmarcar" : "Marcar"} ${esc(s.name)}" style="--c:#9fd8ff">${ok ? "✓" : ""}</button><div><b>${esc(s.name)}</b><div class="pl-meta"><span>${esc(CHN(s.ch))} em diante</span>${s.who ? `<span>${esc(WHO[s.who])}</span>` : ""}${lock ? `<span class="pl-lockt">ainda não liberada</span>` : ""}</div>
        <ol class="pl-steps">${s.missions.map((m) => `<li>${esc(m)}</li>`).join("")}</ol>${s.note ? `<p class="pl-note">${esc(s.note)}</p>` : ""}<div class="pl-act">${links(s)}</div></div></div>`; }).join("")}</div>
      <div class="pl-alert soft"><p><b>Não contam:</b> ${esc((P.strands || []).filter((s) => s.counts === false).map((s) => s.name).join(", "))}.</p><p><b>Sem confirmação nas fontes:</b> ${esc((P.strands || []).filter((s) => s.counts == null).map((s) => s.name).join(", "))}. Não conte com elas.</p><p>Missões de cada contato: ${`<a href="#" data-href="leonidapedia.lnd/guia/contatos">Guia do jogador, Contatos</a>`}.</p></div>
      <p class="pt-src">Fontes: ${(P.strandSrc || []).map((u) => ext(u)).join(" · ")}</p>`;
  }
  function backup() {
    return `<p class="pt-hint">Tudo fica salvo só neste aparelho. Copie o código para guardar ou levar para outro aparelho, e cole aqui para restaurar.</p>
      <div class="pl-bk"><h3 class="pt-h">Exportar</h3><textarea class="pl-code" readonly rows="5" aria-label="Código do progresso">${esc(JSON.stringify(dump()))}</textarea><div class="pl-act"><button class="btn hot" data-copy>Copiar código</button></div>
      <h3 class="pt-h">Importar</h3><textarea class="pl-imp" rows="5" placeholder="Cole aqui o código exportado" aria-label="Colar código"></textarea><div class="pl-act"><button class="btn" data-import>Restaurar progresso</button></div>${F.msg ? `<p class="pl-msg">${esc(F.msg)}</p>` : ""}
      <h3 class="pt-h">Zerar</h3><div class="pl-act"><button class="btn" data-reset>Apagar todo o progresso da platina</button></div></div>`;
  }
  function dump() { return { app: "leo-os-platina", v: 2, at: new Date().toISOString().slice(0, 10), trophies: got, roadmap: road, progress: prog, plat: me }; }

  function render(keep) {
    const y = keep ? body.querySelector(".pt")?.scrollTop || 0 : 0;
    body.innerHTML = `<div class="pt pl">${head()}<div class="pt-body">${{ agora, capitulos, trofeus, contadores, estranhos, backup }[F.tab]()}</div></div>`;
    const el = body.querySelector(".pt"); el.scrollTop = y; const nav = body.querySelector(".pl-tabs"), on = nav?.querySelector(".on"); if (on && on.offsetLeft + on.offsetWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - 14;
    if (F.q && F.tab === "trofeus") { const q = body.querySelector(".pt-q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }
  const fx = (big) => confetti(body, big);
  function checkPlat() {
    if (plat && base.every((x) => got[x.id]) && !got[plat.id]) { got[plat.id] = true; save(); window.OS.notify?.({ app: "progress", from: "Guia da Platina", text: "Todos os troféus marcados. Platina!" }); return true; }
    if (plat && !base.every((x) => got[x.id]) && got[plat.id]) delete got[plat.id];
    return false;
  }
  function toggle(id) {
    const t = T.find((x) => x.id === id); if (!t) return;
    got[id] = !got[id]; if (!got[id]) delete got[id];
    const pl = checkPlat(); save(); window.OS.blip?.(got[id] ? "ping" : "tick"); render(true);
    if (pl) fx(true); else if (got[id] && (t.type === "gold" || t.type === "silver")) fx(false);
    if (got[id] && !pl) window.OS.toast?.(`${TYPE[t.type][0]}: ${t.name}`);
  }
  function setCounter(c, v) {
    const before = cval(c);
    v = Math.max(0, Math.min(c.max || Infinity, Math.round(+v || 0)));
    prog[c.key] = v; if (!v) delete prog[c.key]; save();
    const crossed = c.goals.filter((g) => before < g[0] && v >= g[0]);
    window.OS.blip?.("tick"); render(true);
    if (crossed.length) { fx(false); window.OS.toast?.(`Meta atingida: ${crossed.map((g) => g[1]).join(" e ")}`); }
  }
  function doImport(txt) {
    let d; try { d = JSON.parse(String(txt).trim()); } catch { F.msg = "Código inválido: não é um JSON."; render(true); return; }
    if (!d || typeof d !== "object" || (!d.trophies && !d.progress)) { F.msg = "Código inválido: faltam os dados de troféus ou de progresso."; render(true); return; }
    const clean = (o, f) => Object.fromEntries(Object.entries(obj(o)).filter(([k, v]) => k.length < 60 && f(v)));
    got = clean(d.trophies, (v) => v === true); road = clean(d.roadmap, (v) => v === true); prog = clean(d.progress, (v) => typeof v === "number" && isFinite(v) && v >= 0);
    me = obj(d.plat); me.strands = clean(me.strands, (v) => v === true); if (!(me.ch >= 1 && me.ch <= 6)) me.ch = 1; me = { ch: me.ch, strands: me.strands };
    save(); F.msg = `Progresso restaurado: ${nGot()} troféus.`; window.OS.toast?.("Progresso restaurado"); render(true);
  }

  body.addEventListener("click", (e) => {
    const t = e.target;
    const tb = t.closest("[data-tab]"); if (tb) { F.tab = tb.dataset.tab; F.msg = ""; render(); return; }
    const ch = t.closest("[data-ch]"); if (ch) { me.ch = +ch.dataset.ch; save(); window.OS.blip?.("tick"); render(true); return; }
    const g = t.closest("[data-got]"); if (g) { toggle(g.dataset.got); return; }
    const sd = t.closest("[data-strand]"); if (sd) { const id = sd.dataset.strand; me.strands[id] = !me.strands[id]; if (!me.strands[id]) delete me.strands[id]; save(); window.OS.blip?.("tick"); render(true); if (me.strands[id] && strandsDone() === nS) { fx(false); window.OS.toast?.(`${nS} linhas: marque Strangers & Freaks`); } return; }
    const cs = t.closest("[data-case]"); if (cs) { window.OS.open("cases", cs.dataset.case); return; }
    const mp = t.closest("[data-map]"); if (mp) { window.OS.open("map", mp.dataset.map); return; }
    const jp = t.closest("[data-jump]"); if (jp) { F.tab = "trofeus"; F.open = jp.dataset.jump; F.q = ""; F.type = "todos"; F.cat = "todas"; F.hide = false; F.miss = false; F.now = false; render(); body.querySelector(".pl-tr.open")?.scrollIntoView({ block: "center" }); return; }
    const inc = t.closest("[data-inc]"); if (inc) { const c = CN[inc.dataset.inc]; if (c) setCounter(c, cval(c) + +inc.dataset.s); return; }
    const o = t.closest("[data-open]"); if (o && o.closest(".pt")) { F.open = F.open === o.dataset.open ? null : o.dataset.open; render(true); return; }
    if (t.closest("[data-copy]")) { const ta = body.querySelector(".pl-code"); const txt = ta.value; const ok = () => window.OS.toast?.("Código copiado"); if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(ok, () => { ta.select(); try { document.execCommand("copy"); ok(); } catch { /* */ } }); else { ta.select(); try { document.execCommand("copy"); ok(); } catch { /* */ } } return; }
    if (t.closest("[data-import]")) { doImport(body.querySelector(".pl-imp").value); return; }
    if (t.closest("[data-reset]")) { if (confirm("Apagar troféus, contadores, metas e linhas marcadas neste aparelho?")) { got = {}; road = {}; prog = {}; me = { ch: 1, strands: {} }; save(); F.msg = "Progresso apagado."; render(true); } }
  });
  body.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.road != null) { road[t.dataset.road] = t.checked; if (!t.checked) delete road[t.dataset.road]; save(); render(true); return; }
    if (t.dataset.set) { const c = CN[t.dataset.set]; if (c) setCounter(c, t.value); return; }
    if (t.dataset.f === "type") F.type = t.value; if (t.dataset.f === "cat") F.cat = t.value; if (t.dataset.f === "miss") F.miss = t.checked; if (t.dataset.f === "hide") F.hide = t.checked; if (t.dataset.f === "now") F.now = t.checked;
    if (t.dataset.f) render(true);
  });
  body.addEventListener("input", (e) => { if (e.target.matches(".pt-q")) { F.q = e.target.value; render(true); } });
  render();
  return { go: (x) => { load(); const k = typeof x === "string" ? ALIAS[x] || x : ""; if (TABS.some((t) => t[0] === k)) { F.tab = k; render(); } else render(true); } };
};
}
