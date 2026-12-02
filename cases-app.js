/* Investigações: quadro de casos com pistas graduais, caso do dia, quadro de evidências, casos relacionados,
   ordenação, visão em lista, selos de troféu, progresso, conquistas e registro de rumores. */
{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const st = {
  get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } },
};
const C = () => window.LEO_CASES;
const SCENE = { "Vice City": "vice-city", "Leonida Keys": "leonida-keys", "Mariana County": "leonida-keys", "Little Hardin Island": "leonida-keys", Grassrivers: "grassrivers", "Pelican Valley": "grassrivers", Hamlet: "grassrivers", "Port Gellhorn": "port-gellhorn", Ambrosia: "ambrosia", "Kelly County": "ambrosia", "Leonard County": "ambrosia", "Mount Kalaga": "mount-kalaga", "Lake Tallaloko": "mount-kalaga", "Lummox County": "mount-kalaga" };
/* centróides das regiões (iguais aos do mapa) para escolher a ilustração pela posição do caso */
const REG = { "vice-city": [-900, 400], "leonida-keys": [-2900, -6150], grassrivers: [-4455, -3748], "port-gellhorn": [-6243, 3800], ambrosia: [-2884, 3400], "mount-kalaga": [-2789, 7600] };
const sceneOf = (region) => SCENE[region] || Object.entries(SCENE).find(([k]) => String(region).includes(k))?.[1] || "vice-city";
const sceneFor = (c) => (c && c.at ? Object.entries(REG).map(([id, q]) => [id, Math.hypot(q[0] - c.at[0], q[1] - c.at[1])]).sort((a, b) => a[1] - b[1])[0][0] : sceneOf(c?.region));
const KIND = { case: "Caso", phenomenon: "Fenômeno", historical_archive: "Arquivo histórico", expedition: "Expedição", contract: "Encomenda", questline: "Missão secundária", "easter egg": "Easter egg", "collectible hunt": "Caçada", encounter: "Encontro" };
const VER = { corroborated: "corroborado por 2+ fontes", verified: "verificado em guia", single: "fonte única: confira no jogo" };
const DIFF = { "Fácil": 1, Moderada: 2, Alta: 3 };
const RANKS = [[0, "Turista"], [1, "Curioso"], [3, "Investigador"], [6, "Detetive"], [10, "Lenda de Leonida"], [20, "Mito de Leonida"], [35, "Fantasma de Vice City"]];
const SRC = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "fonte"; } };
const TT = { platinum: "Platina", gold: "Ouro", silver: "Prata", bronze: "Bronze" };
const trophyInfo = (name) => (window.LEO_PLAT?.trophies || []).find((t) => t.name === name) || { name, type: "" };
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/* estado: migra o registro antigo de pistas lidas; mantém a mesma chave leo:inv */
function load() {
  const s = st.get("inv", null);
  if (s && typeof s === "object") { s.cases = s.cases || {}; s.leads = s.leads || {}; s.seen = s.seen || {}; return s; }
  const old = st.get("clues", {}), out = { cases: {}, leads: {}, seen: {} };
  for (const [id, n] of Object.entries(old)) out.cases[id] = { status: "andamento", clues: n, notes: "" };
  return out;
}
let S = load();
const save = () => { st.set("inv", S); window.LEO_REFRESH_INV?.(); };
const cs = (id) => (S.cases[id] = S.cases[id] || { status: "novo", clues: 0, notes: "" });
const touch = (id) => { cs(id).u = Date.now(); };
const solved = () => C().cases.filter((c) => S.cases[c.id]?.status === "resolvido");
const rank = () => { const n = solved().length; return RANKS.filter(([k]) => n >= k).pop()[1]; };
const nextRank = () => { const n = solved().length; return RANKS.find(([k]) => k > n); };
const stars = (c) => { const s = S.cases[c.id]; return s?.status === "resolvido" ? Math.max(1, 4 - (s.solvedWith ?? s.clues)) : 0; };
const prereqOk = (c) => !(c.prereq || []).some((p) => S.cases[p]?.status !== "resolvido");
const evOf = (id) => { const s = cs(id); s.ev = s.ev || {}; return s.ev; };
const evCount = (c) => Object.values(S.cases[c.id]?.ev || {}).filter((e) => e && e.ok).length;

/* caso do dia: determinístico pela data local; pula casos já resolvidos ou bloqueados */
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hash = (s) => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
function dayCase() {
  const all = C().cases.slice().sort((a, b) => a.id.localeCompare(b.id)); if (!all.length) return null;
  const k = dayKey(), start = hash("leo-dia-" + k) % all.length;
  if (S.daily?.[k]) { const fixed = all.find((c) => c.id === S.daily[k]); if (fixed) return fixed; }
  for (let i = 0; i < all.length; i++) { const c = all[(start + i) % all.length]; if (S.cases[c.id]?.status !== "resolvido" && prereqOk(c)) return c; }
  return all[start];
}

const ACH = [
  ["Primeiro caso", "Resolva qualquer investigação.", () => solved().length >= 1],
  ["Faro apurado", "Resolva um caso sem abrir nenhuma pista.", () => solved().some((c) => (S.cases[c.id].solvedWith ?? 9) === 0)],
  ["Estado inteiro", "Resolva casos em 4 regiões diferentes.", () => new Set(solved().map((c) => c.region)).size >= 4],
  ["Maratona", "Resolva um caso de 2 horas.", () => solved().some((c) => c.min >= 120)],
  ["Sem atalhos", "Resolva 3 casos usando no máximo 1 pista em cada.", () => solved().filter((c) => (S.cases[c.id].solvedWith ?? 9) <= 1).length >= 3],
  ["Plantão diário", "Resolva o caso do dia.", () => Object.keys(S.dailyDone || {}).length >= 1],
  ["Caçador de troféus", "Resolva 5 casos ligados a troféus.", () => solved().filter((c) => (c.trophy || []).length).length >= 5],
  ["Perito", "Marque como conferidas todas as pistas de um caso.", () => C().cases.some((c) => evCount(c) >= c.clues.length)],
  ["Detetive de Leonida", "Resolva todas as investigações verificadas.", () => solved().length === C().cases.length],
];
const SORTS = [["id", "Número"], ["recent", "Mais novos"], ["touched", "Mexidos por último"], ["region", "Região"], ["min", "Duração"], ["diff", "Dificuldade"]];

R.cases = (body, win, arg) => {
  const UI = Object.assign({ sort: "id", view: "board" }, st.get("invui", {}));
  const F = { status: "todos", region: "todas", time: 0, q: "", trophy: false };
  let open = null;
  if (arg && typeof arg === "object" && arg.region) F.region = arg.region;
  body.innerHTML = `<div class="inv"><aside class="inv-side"></aside><main class="inv-main"><div class="inv-tools"><input class="inv-q" type="search" placeholder="Buscar caso, lugar ou palavra" aria-label="Buscar investigação"><div class="inv-chips" data-f="status"></div><div class="cx-bar"></div></div><section class="cx-day"></section><div class="inv-board"></div><section class="inv-leads"></section></main><article class="inv-file" hidden></article></div>`;
  const $ = (s) => body.querySelector(s), root = $(".inv");
  const regions = () => [...new Set(C().cases.map((c) => c.region))].sort();
  const saveUI = () => st.set("invui", UI);
  const list = () => {
    const L = C().cases.filter((c) => {
      const s = S.cases[c.id]?.status || "novo";
      if (F.status !== "todos" && s !== F.status) return false;
      if (F.region !== "todas" && c.region !== F.region) return false;
      if (F.time && (c.min || 999) > F.time) return false;
      if (F.trophy && !(c.trophy || []).length) return false;
      if (F.q) { const t = (c.id + " " + c.title + " " + c.region + " " + (c.tags || []).join(" ") + " " + (c.trophy || []).join(" ") + " " + c.summary).toLowerCase(); if (!t.includes(F.q.toLowerCase())) return false; }
      return true;
    });
    const by = {
      id: (a, b) => a.id.localeCompare(b.id),
      recent: (a, b) => b.id.localeCompare(a.id),
      touched: (a, b) => (S.cases[b.id]?.u || 0) - (S.cases[a.id]?.u || 0) || a.id.localeCompare(b.id),
      region: (a, b) => a.region.localeCompare(b.region, "pt") || a.id.localeCompare(b.id),
      min: (a, b) => (a.min || 60) - (b.min || 60) || a.id.localeCompare(b.id),
      diff: (a, b) => (DIFF[a.diff] || 2) - (DIFF[b.diff] || 2) || (a.min || 60) - (b.min || 60),
    }[UI.sort] || ((a, b) => a.id.localeCompare(b.id));
    return L.sort(by);
  };
  const suggest = (mins) => {
    const pool = C().cases.filter((c) => S.cases[c.id]?.status !== "resolvido" && prereqOk(c) && (c.min || 60) <= mins);
    return pool.find((c) => S.cases[c.id]?.status === "andamento") || pool.sort((a, b) => (a.min || 60) - (b.min || 60))[0];
  };
  const related = (c) => C().cases.filter((x) => x.id !== c.id).map((x) => {
    const tags = new Set((c.tags || []).map((t) => t.toLowerCase()));
    let sc = (x.region === c.region ? 3 : 0) + (x.tags || []).filter((t) => tags.has(t.toLowerCase())).length * 2 + (x.kind === c.kind ? 1 : 0);
    if ((x.trophy || []).some((t) => (c.trophy || []).includes(t))) sc += 2;
    if (c.at && x.at && Math.hypot(c.at[0] - x.at[0], c.at[1] - x.at[1]) < 1500) sc += 2;
    if ((c.prereq || []).includes(x.id) || (x.prereq || []).includes(c.id)) sc += 5;
    return [x, sc];
  }).filter(([, sc]) => sc >= 3).sort((a, b) => b[1] - a[1] || a[0].id.localeCompare(b[0].id)).slice(0, 4).map(([x]) => x);
  const trophyChips = (c, small) => (c.trophy || []).map((n) => { const t = trophyInfo(n); return `<span class="cx-tr t-${esc(t.type || "bronze")}${small ? " sm" : ""}" title="Ligado ao troféu ${esc(n)}"><i aria-hidden="true"></i>${esc(n)}</span>`; }).join("");

  function side() {
    const n = solved().length, tot = C().cases.length, nr = nextRank(), pct = Math.round((n / tot) * 100);
    const ach = ACH.map(([t, d, f]) => [t, d, f()]);
    const trN = C().cases.filter((c) => (c.trophy || []).length), trD = trN.filter((c) => S.cases[c.id]?.status === "resolvido").length;
    $(".inv-side").innerHTML = `<div class="inv-rank"><div class="inv-ring" style="--p:${pct}"><b>${n}<small>/${tot}</small></b></div><div><small>Sua patente</small><h2>${rank()}</h2><p>${nr ? `Faltam ${nr[0] - n} caso${nr[0] - n > 1 ? "s" : ""} para ${nr[1]}` : "Patente máxima"}</p></div></div>
      <div class="inv-card cx-plat"><h3>Rumo à platina</h3><p><b>${trD}/${trN.length}</b> casos ligados a troféus resolvidos.</p><div class="cx-pbar"><i style="width:${trN.length ? Math.round((trD / trN.length) * 100) : 0}%"></i></div><button class="cx-lnk" data-plat="1">Abrir Guia da Platina →</button></div>
      <div class="inv-card"><h3>Quanto tempo você tem hoje?</h3><div class="inv-time">${[[30, "30 min"], [60, "1 hora"], [120, "2 horas"]].map(([m, t]) => `<button data-sug="${m}">${t}</button>`).join("")}</div><div class="inv-sug" aria-live="polite"></div></div>
      <div class="inv-card"><h3>Região</h3><select class="inv-reg" aria-label="Filtrar por região"><option value="todas">Todas as regiões</option>${regions().map((r) => `<option ${F.region === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select><h3 style="margin-top:12px">Duração máxima</h3><div class="inv-time">${[[0, "Qualquer"], [30, "30 min"], [60, "1 h"]].map(([m, t]) => `<button data-time="${m}" class="${F.time === m ? "on" : ""}">${t}</button>`).join("")}</div></div>
      <details class="inv-card inv-achd" ${matchMedia("(max-width:820px)").matches ? "" : "open"}><summary><h3>Conquistas · ${ach.filter((a) => a[2]).length}/${ach.length}</h3></summary><ul class="inv-ach">${ach.map(([t, d, ok]) => `<li class="${ok ? "ok" : ""}"><b>${ok ? "★" : "☆"} ${t}</b><span>${d}</span></li>`).join("")}</ul></details>`;
  }
  function chips() {
    const counts = { todos: C().cases.length, novo: 0, andamento: 0, resolvido: 0 };
    C().cases.forEach((c) => counts[S.cases[c.id]?.status || "novo"]++);
    $('[data-f="status"]').innerHTML = [["todos", "Todos"], ["novo", "Não iniciados"], ["andamento", "Em andamento"], ["resolvido", "Resolvidos"]].map(([k, t]) => `<button data-st="${k}" class="${F.status === k ? "on" : ""}">${t} <i>${counts[k]}</i></button>`).join("");
    $(".cx-bar").innerHTML = `<button class="cx-tgl ${F.trophy ? "on" : ""}" data-trf="1" aria-pressed="${F.trophy}"><i class="cx-cup" aria-hidden="true"></i>Valem troféu</button><label class="cx-sort"><span>Ordenar</span><select class="cx-sortsel" aria-label="Ordenar casos">${SORTS.map(([k, t]) => `<option value="${k}" ${UI.sort === k ? "selected" : ""}>${t}</option>`).join("")}</select></label><div class="cx-view" role="group" aria-label="Visualização"><button data-view="board" class="${UI.view === "board" ? "on" : ""}" aria-pressed="${UI.view === "board"}">Quadro</button><button data-view="list" class="${UI.view === "list" ? "on" : ""}" aria-pressed="${UI.view === "list"}">Lista</button></div>`;
  }
  function day() {
    const c = dayCase(), el = $(".cx-day"); if (!c) { el.innerHTML = ""; return; }
    const d = new Date(), s = S.cases[c.id] || {}, done = s.status === "resolvido";
    el.innerHTML = `<button class="cx-dcard ${done ? "done" : ""}" data-case="${c.id}" aria-label="Caso do dia: ${esc(c.title)}"><span class="cx-dart">${window.LEO_ART.scene(sceneFor(c), 420, 200)}</span><span class="cx-dtx"><small><b>Caso do dia</b> · ${d.getDate()} de ${MONTHS[d.getMonth()]}</small><b class="cx-dti">${esc(c.title)}</b><span class="cx-dsum">${esc(c.summary)}</span><span class="cx-dmeta">${esc(c.region)} · ~${c.min || 60} min${c.diff ? ` · ${esc(c.diff)}` : ""}${s.clues && !done ? ` · ${s.clues}/${c.clues.length} pistas` : ""}</span>${(c.trophy || []).length ? `<span class="cx-dtr">${trophyChips(c, true)}</span>` : ""}<span class="cx-dgo">${done ? "Resolvido hoje. Volte amanhã para outro caso." : s.status === "andamento" ? "Continuar investigação →" : "Abrir dossiê →"}</span></span></button>`;
  }
  function board() {
    const L = list(), art = window.LEO_ART, b = $(".inv-board");
    b.classList.toggle("cx-list", UI.view === "list");
    if (!L.length) { b.innerHTML = `<p class="inv-empty">Nenhum caso com esses filtros.</p>`; return; }
    if (UI.view === "list") {
      b.innerHTML = `<div class="cx-lhead" aria-hidden="true"><span></span><span>Caso</span><span>Região</span><span>Tempo</span><span>Progresso</span></div>` + L.map((c) => { const s = S.cases[c.id] || {}, k = s.status || "novo";
        return `<button class="cx-row st-${k}" data-case="${c.id}"><i class="cx-dot" aria-hidden="true"></i><span class="cx-rt"><small>${esc(c.id)} · ${esc(KIND[c.kind] || "Caso")}</small><b>${esc(c.title)}</b>${(c.trophy || []).length ? `<span class="cx-rtr">${trophyChips(c, true)}</span>` : ""}</span><span class="cx-rr">${esc(c.region)}</span><span class="cx-rm">~${c.min || 60} min<small>${esc(c.diff || "")}</small></span><span class="cx-rp">${k === "resolvido" ? `<em class="cx-ok">${"★".repeat(stars(c))}${"☆".repeat(3 - Math.min(3, stars(c)))}</em>` : k === "andamento" ? `${s.clues || 0}/${c.clues.length} pistas` : "Não iniciado"}</span></button>`; }).join("");
      return;
    }
    b.innerHTML = L.map((c, i) => { const s = S.cases[c.id] || {}, st2 = s.status || "novo";
      return `<button class="inv-pin st-${st2}" data-case="${c.id}" style="--r:${((i * 37) % 7) - 3}deg"><span class="inv-tack"></span><span class="inv-photo">${art.scene(sceneFor(c), 320, 180)}${st2 === "resolvido" ? `<em class="inv-stamp">Resolvido</em>` : st2 === "andamento" ? `<em class="inv-stamp go">Em andamento</em>` : ""}${(c.trophy || []).length ? `<span class="cx-pcup" title="Ligado a troféu"><i class="cx-cup" aria-hidden="true"></i></span>` : ""}</span><span class="inv-pt"><small>${esc(c.id)} · ${esc(KIND[c.kind] || "Caso")}</small><b>${esc(c.title)}</b><span>${esc(c.region)}${c.min ? ` · ~${c.min} min` : ""}${c.diff ? ` · ${esc(c.diff)}` : ""}</span>${st2 === "resolvido" ? `<span class="inv-stars">${"★".repeat(stars(c))}${"☆".repeat(3 - Math.min(3, stars(c)))}</span>` : s.clues ? `<span class="inv-cl">${s.clues}/${c.clues.length} pistas abertas</span>` : ""}</span></button>`; }).join("");
  }
  function leads() {
    const P = C().pending || [];
    if (!P.length) { $(".inv-leads").innerHTML = ""; return; }
    $(".inv-leads").innerHTML = `<h2>Rumores sem confirmação</h2><p>Relatos que circulam entre jogadores, mas que nenhuma fonte confiável documentou até agora. Viu algo? Registre aqui: fica salvo só no seu aparelho.</p><div class="inv-lgrid">${P.map((p) => { const l = S.leads[p.id] || []; return `<div class="inv-lead"><b>${esc(p.title)}</b>${p.note ? `<small>${esc(p.note)}</small>` : ""}<span>${l.length ? `${l.length} avistamento${l.length > 1 ? "s" : ""} registrado${l.length > 1 ? "s" : ""}` : "Nenhum avistamento seu"}</span><form data-lead="${p.id}"><input name="t" maxlength="200" placeholder="Onde, quando, o que viu" aria-label="Registrar avistamento de ${esc(p.title)}"><button>Registrar</button></form>${l.slice(0, 3).map((x) => `<p class="inv-log"><time>${esc(x.d)}</time> ${esc(x.t)}</p>`).join("")}</div>`; }).join("")}</div>`;
  }
  function clueItem(c, cl, i, s) {
    const last = i === c.clues.length - 1, label = last ? "Solução" : "Pista " + (i + 1);
    if (i < s.clues) {
      const e = (s.ev || {})[i] || {};
      return `<li class="open ${e.ok ? "cx-chk" : ""}"><b>${label}</b><p>${esc(cl)}</p><div class="cx-ev"><label class="cx-evok"><input type="checkbox" data-evok="${i}" ${e.ok ? "checked" : ""}><span>${last ? "Conferi a solução no jogo" : "Conferi no jogo"}</span></label>${c.at ? `<button class="cx-evmap" data-mapc="${esc(c.id)}">Ver no mapa</button>` : ""}<input class="cx-evn" data-evn="${i}" maxlength="140" value="${esc(e.n || "")}" placeholder="Nota rápida: horário, local exato, o que achou" aria-label="Nota sobre ${label.toLowerCase()}"></div></li>`;
    }
    if (i === s.clues) return `<li><button class="inv-reveal" data-rev="${i}">${last ? "Revelar a solução completa" : `Abrir pista ${i + 1}`}</button>${last ? `<small>Contém códigos e o desfecho.</small>` : ""}</li>`;
    return `<li class="lk"><b>${label}</b><p>Bloqueada</p></li>`;
  }
  function file(id) {
    const c = C().cases.find((x) => x.id === id); if (!c) return;
    open = id; const s = cs(id); S.seen[id] = 1; save();
    const pre = (c.prereq || []).map((p) => C().cases.find((x) => x.id === p)).filter(Boolean);
    const rel = related(c), evn = evCount(c), isDay = dayCase()?.id === c.id;
    const f = $(".inv-file");
    f.innerHTML = `<div class="inv-folder"><div class="inv-ftab">${esc(c.id)}</div><button class="inv-close" aria-label="Fechar dossiê">✕</button>
      <p class="inv-kind">${isDay ? `<span class="cx-today">Caso do dia</span> ` : ""}${esc(KIND[c.kind] || "Caso")} · ${VER[c.ver] || VER.verified}</p><h2>${esc(c.title)}</h2>
      <div class="inv-meta"><span><b>Região</b>${esc(c.region)}</span>${c.min ? `<span><b>Tempo</b>~${c.min} min</span>` : ""}${c.diff ? `<span><b>Dificuldade</b>${esc(c.diff)}</span>` : ""}${c.req ? `<span><b>Requisito</b>${esc(c.req)}</span>` : ""}<span><b>Status</b>${{ novo: "Não iniciado", andamento: "Em andamento", resolvido: "Resolvido" }[s.status]}</span></div>
      ${(c.trophy || []).length ? `<div class="cx-trbox"><div><small>Ligado ao troféu</small>${(c.trophy || []).map((n) => { const t = trophyInfo(n); return `<p><span class="cx-tr t-${esc(t.type || "bronze")}"><i aria-hidden="true"></i>${esc(n)}</span>${t.type ? ` <em>${TT[t.type] || ""}</em>` : ""}${t.desc_en ? `<small class="cx-trd">${esc(t.desc_en)}</small>` : ""}</p>`; }).join("")}</div><button class="btn" data-plat="1">Ver no Guia da Platina</button></div>` : ""}
      ${pre.length ? `<p class="inv-warn">Abra depois de resolver: ${pre.map((p) => `<button class="lnk" data-case="${p.id}">${esc(p.title)}</button>`).join(", ")}.</p>` : ""}
      <p class="inv-prem">${esc(c.summary)}</p>
      <h3>Pistas</h3><p class="inv-hint">Abra uma de cada vez. Quanto menos pistas, mais estrelas no fim. Marque o que já conferiu no jogo para montar o seu quadro de evidências.</p>
      ${s.clues ? `<div class="cx-evbar" aria-label="Evidências conferidas"><span>Quadro de evidências</span><span class="cx-evdots">${c.clues.map((_, i) => `<i class="${(s.ev || {})[i]?.ok ? "on" : i < s.clues ? "op" : ""}"></i>`).join("")}</span><b>${evn}/${c.clues.length}</b></div>` : ""}
      <ol class="inv-clues">${c.clues.map((cl, i) => clueItem(c, cl, i, s)).join("")}</ol>
      <h3>Suas anotações</h3><textarea class="inv-notes" aria-label="Anotações do caso" placeholder="Hipóteses, horários do jogo, o que já conferiu…">${esc(s.notes || "")}</textarea>
      <div class="inv-acts">${s.status === "resolvido" ? `<span class="inv-done">Resolvido com ${s.solvedWith} pista${s.solvedWith === 1 ? "" : "s"} · ${"★".repeat(stars(c))}</span><button class="btn" data-act2="reopen">Reabrir</button>` : `<button class="btn hot" data-act2="solve">Resolvi no jogo</button>${s.status === "novo" ? `<button class="btn" data-act2="start">Começar investigação</button>` : ""}`}<button class="btn" data-mapc="${esc(c.id)}">${c.at ? (c.exact ? "Ver no mapa" : "Ver área no mapa") : "Ver região no mapa"}</button></div>
      <p class="inv-src">Fonte: ${(Array.isArray(c.src) ? c.src : [c.src]).filter(Boolean).map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(SRC(u))} ↗</a>`).join(" · ")}</p>${(c.tags || []).length ? `<p class="inv-tags">${c.tags.map((t) => `<button class="cx-tag" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}</p>` : ""}
      ${rel.length ? `<h3>Casos relacionados</h3><div class="cx-rel">${rel.map((x) => { const k = S.cases[x.id]?.status || "novo"; return `<button class="cx-relc st-${k}" data-case="${x.id}"><span class="cx-relart">${window.LEO_ART.scene(sceneFor(x), 200, 110)}</span><span class="cx-relt"><small>${esc(x.id)} · ${esc(x.region)}</small><b>${esc(x.title)}</b><span>~${x.min || 60} min${k === "resolvido" ? " · resolvido" : k === "andamento" ? " · em andamento" : ""}</span></span></button>`; }).join("")}</div>` : ""}</div>`;
    f.hidden = false; root.classList.add("detail"); f.scrollTop = 0;
    win.title(c.title + " — Investigações");
  }
  const closeFile = () => { $(".inv-file").hidden = true; root.classList.remove("detail"); open = null; win.title("Investigações"); };
  const refresh = () => { side(); chips(); day(); board(); leads(); if (open) { const y = $(".inv-file").scrollTop; file(open); $(".inv-file").scrollTop = y; } };
  const openMap = (id) => { const c = C().cases.find((x) => x.id === id); if (!c) return; window.OS.open("map", c.at ? c.id : sceneFor(c)); };
  body.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest(".cx-ev label, .cx-evn")) return;
    const mc = t.closest("[data-mapc]"); if (mc) { openMap(mc.dataset.mapc); return; }
    if (t.closest("[data-plat]")) { window.OS.open("progress", "trofeus"); return; }
    const c = t.closest("[data-case]"); if (c) { file(c.dataset.case); return; }
    if (t.closest(".inv-close")) { closeFile(); return; }
    const tg = t.closest("[data-tag]"); if (tg) { F.q = tg.dataset.tag; $(".inv-q").value = F.q; closeFile(); board(); return; }
    const sb = t.closest("[data-st]"); if (sb) { F.status = sb.dataset.st; chips(); board(); return; }
    if (t.closest("[data-trf]")) { F.trophy = !F.trophy; chips(); board(); return; }
    const vw = t.closest("[data-view]"); if (vw) { UI.view = vw.dataset.view; saveUI(); chips(); board(); return; }
    const tm = t.closest("[data-time]"); if (tm) { F.time = +tm.dataset.time; side(); board(); return; }
    const sg = t.closest("[data-sug]"); if (sg) { const x = suggest(+sg.dataset.sug); body.querySelectorAll("[data-sug]").forEach((b) => b.classList.toggle("on", b === sg)); $(".inv-sug").innerHTML = x ? `<button class="inv-sugc" data-case="${x.id}"><b>${esc(x.title)}</b><span>${esc(x.region)} · ~${x.min || 60} min · ${esc(x.diff || "")}</span></button>` : `<p>Nada que caiba nesse tempo. Tente mais tempo ou reabra um caso.</p>`; return; }
    const rv = t.closest("[data-rev]"); if (rv) { const i = +rv.dataset.rev, s = cs(open), c2 = C().cases.find((x) => x.id === open); if (i === c2.clues.length - 1 && !rv.dataset.sure) { rv.dataset.sure = 1; rv.textContent = "Tem certeza? Toque de novo para ver tudo"; return; } s.clues = i + 1; if (s.status === "novo") s.status = "andamento"; touch(open); save(); window.OS.blip("tick"); refresh(); return; }
    const a = t.closest("[data-act2]");
    if (a) { const s = cs(open); const k = a.dataset.act2;
      if (k === "start") s.status = "andamento";
      if (k === "solve") { const before = ACH.map((x) => x[2]()); const dc = dayCase(); s.status = "resolvido"; s.solvedWith = s.clues; s.t = Date.now();
        if (dc && dc.id === open) { const dk = dayKey(); S.daily = { [dk]: open }; S.dailyDone = S.dailyDone || {}; S.dailyDone[dk] = open; }
        touch(open); save(); window.OS.notify?.({ app: "cases", from: "Investigações", text: `Caso resolvido: ${C().cases.find((x) => x.id === open).title}. Patente: ${rank()}.`, open: "cases" }); ACH.forEach((x, i) => { if (!before[i] && x[2]()) setTimeout(() => window.OS.notify?.({ app: "cases", from: "Conquista desbloqueada", text: x[0] + " · " + x[1], open: "cases" }), 900); }); }
      if (k === "reopen") { s.status = "andamento"; delete s.solvedWith; }
      touch(open); save(); refresh(); return; }
  });
  body.addEventListener("change", (e) => {
    if (e.target.matches(".inv-reg")) { F.region = e.target.value; board(); }
    if (e.target.matches(".cx-sortsel")) { UI.sort = e.target.value; saveUI(); board(); }
    const ok = e.target.closest("[data-evok]");
    if (ok && open) { const before = ACH.map((x) => x[2]()); const ev = evOf(open), i = ok.dataset.evok; ev[i] = Object.assign({}, ev[i], { ok: ok.checked }); touch(open); save(); window.OS.blip("tick");
      ACH.forEach((x, j) => { if (!before[j] && x[2]()) window.OS.notify?.({ app: "cases", from: "Conquista desbloqueada", text: x[0] + " · " + x[1], open: "cases" }); });
      const y = $(".inv-file").scrollTop; file(open); $(".inv-file").scrollTop = y; side(); }
  });
  body.addEventListener("input", (e) => {
    if (e.target.matches(".inv-q")) { F.q = e.target.value.trim(); board(); }
    if (e.target.matches(".inv-notes")) { cs(open).notes = e.target.value; touch(open); save(); }
    const n = e.target.closest("[data-evn]");
    if (n && open) { const ev = evOf(open), i = n.dataset.evn; ev[i] = Object.assign({}, ev[i], { n: n.value.slice(0, 140) }); touch(open); save(); }
  });
  body.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-lead]"); if (!f) return; e.preventDefault();
    const v = f.t.value.trim(); if (!v) return;
    const before = ACH.map((x) => x[2]());
    (S.leads[f.dataset.lead] = S.leads[f.dataset.lead] || []).unshift({ t: v, d: new Date().toLocaleDateString("pt-BR") }); save();
    ACH.forEach((x, i) => { if (!before[i] && x[2]()) window.OS.notify?.({ app: "cases", from: "Conquista desbloqueada", text: x[0] + " · " + x[1], open: "cases" }); });
    window.OS.toast("Avistamento registrado"); refresh();
  });
  refresh();
  if (typeof arg === "string") file(arg);
  return {
    go: (x) => { if (typeof x === "string") file(x); else if (x?.region) { F.region = x.region; closeFile(); refresh(); } },
    back: () => { if (open) { closeFile(); return true; } return false; },
  };
};
window.LEO_INV = { state: () => S, solved, rank, dayCase };
}
