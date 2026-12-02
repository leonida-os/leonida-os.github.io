/* Investigações: quadro de casos com pistas graduais, progresso, conquistas e registro de rumores. */
{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const st = {
  get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } },
};
const C = () => window.LEO_CASES;
const SCENE = { "Vice City": "vice-city", "Leonida Keys": "leonida-keys", "Mariana County": "leonida-keys", "Little Hardin Island": "leonida-keys", Grassrivers: "grassrivers", "Pelican Valley": "grassrivers", "Port Gellhorn": "port-gellhorn", Ambrosia: "ambrosia", "Kelly County": "ambrosia", "Mount Kalaga": "mount-kalaga", "Lake Tallaloko": "mount-kalaga" };
const sceneFor = (region) => SCENE[region] || Object.entries(SCENE).find(([k]) => String(region).includes(k))?.[1] || "vice-city";
const KIND = { case: "Caso", phenomenon: "Fenômeno", historical_archive: "Arquivo histórico", expedition: "Expedição", contract: "Encomenda", questline: "Missão secundária", "easter egg": "Easter egg", "collectible hunt": "Caçada", encounter: "Encontro" };
const RANKS = [[0, "Turista"], [1, "Curioso"], [3, "Investigador"], [6, "Detetive"], [10, "Lenda de Leonida"]];
const SRC = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "fonte"; } };

/* estado: migra o registro antigo de pistas lidas */
function load() {
  const s = st.get("inv", null);
  if (s) return s;
  const old = st.get("clues", {}), out = { cases: {}, leads: {}, seen: {} };
  for (const [id, n] of Object.entries(old)) out.cases[id] = { status: "andamento", clues: n, notes: "" };
  return out;
}
let S = load();
const save = () => { st.set("inv", S); window.LEO_REFRESH_INV?.(); };
const cs = (id) => (S.cases[id] = S.cases[id] || { status: "novo", clues: 0, notes: "" });
const solved = () => C().cases.filter((c) => S.cases[c.id]?.status === "resolvido");
const rank = () => { const n = solved().length; return RANKS.filter(([k]) => n >= k).pop()[1]; };
const nextRank = () => { const n = solved().length; return RANKS.find(([k]) => k > n); };
const stars = (c) => { const s = S.cases[c.id]; return s?.status === "resolvido" ? Math.max(1, 4 - (s.solvedWith ?? s.clues)) : 0; };
const prereqOk = (c) => !(c.prereq || []).some((p) => S.cases[p]?.status !== "resolvido");
const ACH = [
  ["Primeiro caso", "Resolva qualquer investigação.", () => solved().length >= 1],
  ["Faro apurado", "Resolva um caso sem abrir nenhuma pista.", () => solved().some((c) => (S.cases[c.id].solvedWith ?? 9) === 0)],
  ["Estado inteiro", "Resolva casos em 4 regiões diferentes.", () => new Set(solved().map((c) => c.region)).size >= 4],
  ["Maratona", "Resolva um caso de 2 horas.", () => solved().some((c) => c.min >= 120)],
  ["Sem atalhos", "Resolva 3 casos usando no máximo 1 pista em cada.", () => solved().filter((c) => (S.cases[c.id].solvedWith ?? 9) <= 1).length >= 3],
  ["Detetive de Leonida", "Resolva todas as investigações verificadas.", () => solved().length === C().cases.length],
];

R.cases = (body, win, arg) => {
  const F = { status: "todos", region: "todas", time: 0, q: "" };
  let open = null;
  if (arg && typeof arg === "object" && arg.region) F.region = arg.region;
  body.innerHTML = `<div class="inv"><aside class="inv-side"></aside><main class="inv-main"><div class="inv-tools"><input class="inv-q" type="search" placeholder="Buscar caso, lugar ou palavra" aria-label="Buscar investigação"><div class="inv-chips" data-f="status"></div></div><div class="inv-board"></div><section class="inv-leads"></section></main><article class="inv-file" hidden></article></div>`;
  const $ = (s) => body.querySelector(s), root = $(".inv");
  const regions = () => [...new Set(C().cases.map((c) => c.region))].sort();
  const list = () => C().cases.filter((c) => {
    const s = S.cases[c.id]?.status || "novo";
    if (F.status !== "todos" && s !== F.status) return false;
    if (F.region !== "todas" && c.region !== F.region) return false;
    if (F.time && (c.min || 999) > F.time) return false;
    if (F.q) { const t = (c.title + " " + c.region + " " + (c.tags || []).join(" ") + " " + c.summary).toLowerCase(); if (!t.includes(F.q.toLowerCase())) return false; }
    return true;
  });
  const suggest = (mins) => {
    const pool = C().cases.filter((c) => S.cases[c.id]?.status !== "resolvido" && prereqOk(c) && (c.min || 60) <= mins);
    return pool.find((c) => S.cases[c.id]?.status === "andamento") || pool.sort((a, b) => (a.min || 60) - (b.min || 60))[0];
  };
  function side() {
    const n = solved().length, tot = C().cases.length, nr = nextRank(), pct = Math.round((n / tot) * 100);
    const ach = ACH.map(([t, d, f]) => [t, d, f()]);
    $(".inv-side").innerHTML = `<div class="inv-rank"><div class="inv-ring" style="--p:${pct}"><b>${n}<small>/${tot}</small></b></div><div><small>Sua patente</small><h2>${rank()}</h2><p>${nr ? `Faltam ${nr[0] - n} caso${nr[0] - n > 1 ? "s" : ""} para ${nr[1]}` : "Patente máxima"}</p></div></div>
      <div class="inv-card"><h3>Quanto tempo você tem hoje?</h3><div class="inv-time">${[[30, "30 min"], [60, "1 hora"], [120, "2 horas"]].map(([m, t]) => `<button data-sug="${m}">${t}</button>`).join("")}</div><div class="inv-sug" aria-live="polite"></div></div>
      <div class="inv-card"><h3>Região</h3><select class="inv-reg" aria-label="Filtrar por região"><option value="todas">Todas as regiões</option>${regions().map((r) => `<option ${F.region === r ? "selected" : ""}>${esc(r)}</option>`).join("")}</select><h3 style="margin-top:12px">Duração máxima</h3><div class="inv-time">${[[0, "Qualquer"], [30, "30 min"], [60, "1 h"]].map(([m, t]) => `<button data-time="${m}" class="${F.time === m ? "on" : ""}">${t}</button>`).join("")}</div></div>
      <details class="inv-card inv-achd" ${matchMedia("(max-width:820px)").matches ? "" : "open"}><summary><h3>Conquistas · ${ach.filter((a) => a[2]).length}/${ach.length}</h3></summary><ul class="inv-ach">${ach.map(([t, d, ok]) => `<li class="${ok ? "ok" : ""}"><b>${ok ? "★" : "☆"} ${t}</b><span>${d}</span></li>`).join("")}</ul></details>`;
  }
  function chips() {
    const counts = { todos: C().cases.length, novo: 0, andamento: 0, resolvido: 0 };
    C().cases.forEach((c) => counts[S.cases[c.id]?.status || "novo"]++);
    $('[data-f="status"]').innerHTML = [["todos", "Todos"], ["novo", "Não iniciados"], ["andamento", "Em andamento"], ["resolvido", "Resolvidos"]].map(([k, t]) => `<button data-st="${k}" class="${F.status === k ? "on" : ""}">${t} <i>${counts[k]}</i></button>`).join("");
  }
  function board() {
    const L = list(), art = window.LEO_ART;
    $(".inv-board").innerHTML = L.map((c, i) => { const s = S.cases[c.id] || {}, st2 = s.status || "novo";
      return `<button class="inv-pin st-${st2}" data-case="${c.id}" style="--r:${((i * 37) % 7) - 3}deg"><span class="inv-tack"></span><span class="inv-photo">${art.scene(sceneFor(c.region), 320, 180)}${st2 === "resolvido" ? `<em class="inv-stamp">Resolvido</em>` : st2 === "andamento" ? `<em class="inv-stamp go">Em andamento</em>` : ""}</span><span class="inv-pt"><small>${esc(c.id)} · ${esc(KIND[c.kind] || "Caso")}</small><b>${esc(c.title)}</b><span>${esc(c.region)}${c.min ? ` · ~${c.min} min` : ""}${c.diff ? ` · ${esc(c.diff)}` : ""}</span>${st2 === "resolvido" ? `<span class="inv-stars">${"★".repeat(stars(c))}${"☆".repeat(3 - Math.min(3, stars(c)))}</span>` : s.clues ? `<span class="inv-cl">${s.clues}/${c.clues.length} pistas abertas</span>` : ""}</span></button>`; }).join("") || `<p class="inv-empty">Nenhum caso com esses filtros.</p>`;
  }
  function leads() {
    const P = C().pending || [];
    if (!P.length) { $(".inv-leads").innerHTML = ""; return; }
    $(".inv-leads").innerHTML = `<h2>Rumores sem confirmação</h2><p>Relatos que circulam entre jogadores, mas que nenhuma fonte confiável documentou até agora. Viu algo? Registre aqui: fica salvo só no seu aparelho.</p><div class="inv-lgrid">${P.map((p) => { const l = S.leads[p.id] || []; return `<div class="inv-lead"><b>${esc(p.title)}</b>${p.note ? `<small>${esc(p.note)}</small>` : ""}<span>${l.length ? `${l.length} avistamento${l.length > 1 ? "s" : ""} registrado${l.length > 1 ? "s" : ""}` : "Nenhum avistamento seu"}</span><form data-lead="${p.id}"><input name="t" maxlength="200" placeholder="Onde, quando, o que viu" aria-label="Registrar avistamento de ${esc(p.title)}"><button>Registrar</button></form>${l.slice(0, 3).map((x) => `<p class="inv-log"><time>${esc(x.d)}</time> ${esc(x.t)}</p>`).join("")}</div>`; }).join("")}</div>`;
  }
  function file(id) {
    const c = C().cases.find((x) => x.id === id); if (!c) return;
    open = id; const s = cs(id); S.seen[id] = 1; save();
    const pre = (c.prereq || []).map((p) => C().cases.find((x) => x.id === p)).filter(Boolean);
    const f = $(".inv-file");
    f.innerHTML = `<div class="inv-folder"><div class="inv-ftab">${esc(c.id)}</div><button class="inv-close" aria-label="Fechar dossiê">✕</button>
      <p class="inv-kind">${esc(KIND[c.kind] || "Caso")} · ${c.ver === "corroborated" ? "corroborado por 2+ fontes" : "verificado em guia"}</p><h2>${esc(c.title)}</h2>
      <div class="inv-meta"><span><b>Região</b>${esc(c.region)}</span>${c.min ? `<span><b>Tempo</b>~${c.min} min</span>` : ""}${c.diff ? `<span><b>Dificuldade</b>${esc(c.diff)}</span>` : ""}${c.req ? `<span><b>Requisito</b>${esc(c.req)}</span>` : ""}<span><b>Status</b>${{ novo: "Não iniciado", andamento: "Em andamento", resolvido: "Resolvido" }[s.status]}</span></div>
      ${pre.length ? `<p class="inv-warn">Abra depois de resolver: ${pre.map((p) => `<button class="lnk" data-case="${p.id}">${esc(p.title)}</button>`).join(", ")}.</p>` : ""}
      <p class="inv-prem">${esc(c.summary)}</p>
      <h3>Pistas</h3><p class="inv-hint">Abra uma de cada vez. Quanto menos pistas, mais estrelas no fim.</p>
      <ol class="inv-clues">${c.clues.map((cl, i) => i < s.clues ? `<li class="open"><b>${i === c.clues.length - 1 ? "Solução" : "Pista " + (i + 1)}</b><p>${esc(cl)}</p></li>` : i === s.clues ? `<li><button class="inv-reveal" data-rev="${i}">${i === c.clues.length - 1 ? "Revelar a solução completa" : `Abrir pista ${i + 1}`}</button>${i === c.clues.length - 1 ? `<small>Contém códigos e o desfecho.</small>` : ""}</li>` : `<li class="lk"><b>${i === c.clues.length - 1 ? "Solução" : "Pista " + (i + 1)}</b><p>Bloqueada</p></li>`).join("")}</ol>
      <h3>Suas anotações</h3><textarea class="inv-notes" aria-label="Anotações do caso" placeholder="Hipóteses, horários do jogo, o que já conferiu…">${esc(s.notes)}</textarea>
      <div class="inv-acts">${s.status === "resolvido" ? `<span class="inv-done">Resolvido com ${s.solvedWith} pista${s.solvedWith === 1 ? "" : "s"} · ${"★".repeat(stars(c))}</span><button class="btn" data-act2="reopen">Reabrir</button>` : `<button class="btn hot" data-act2="solve">Resolvi no jogo</button>${s.status === "novo" ? `<button class="btn" data-act2="start">Começar investigação</button>` : ""}`}<button class="btn" data-map="${sceneFor(c.region)}">Ver no mapa</button></div>
      <p class="inv-src">Fonte: ${(Array.isArray(c.src) ? c.src : [c.src]).filter(Boolean).map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(SRC(u))} ↗</a>`).join(" · ")}</p>${(c.tags || []).length ? `<p class="inv-tags">${c.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : ""}</div>`;
    f.hidden = false; root.classList.add("detail"); f.scrollTop = 0;
    win.title(c.title + " — Investigações");
  }
  const closeFile = () => { $(".inv-file").hidden = true; root.classList.remove("detail"); open = null; win.title("Investigações"); };
  const refresh = () => { side(); chips(); board(); leads(); if (open) { const y = $(".inv-file").scrollTop; file(open); $(".inv-file").scrollTop = y; } };
  body.addEventListener("click", (e) => {
    const t = e.target;
    const c = t.closest("[data-case]"); if (c) { file(c.dataset.case); return; }
    if (t.closest(".inv-close")) { closeFile(); return; }
    const sb = t.closest("[data-st]"); if (sb) { F.status = sb.dataset.st; chips(); board(); return; }
    const tm = t.closest("[data-time]"); if (tm) { F.time = +tm.dataset.time; side(); board(); return; }
    const sg = t.closest("[data-sug]"); if (sg) { const x = suggest(+sg.dataset.sug); body.querySelectorAll("[data-sug]").forEach((b) => b.classList.toggle("on", b === sg)); $(".inv-sug").innerHTML = x ? `<button class="inv-sugc" data-case="${x.id}"><b>${esc(x.title)}</b><span>${esc(x.region)} · ~${x.min || 60} min · ${esc(x.diff || "")}</span></button>` : `<p>Nada que caiba nesse tempo. Tente mais tempo ou reabra um caso.</p>`; return; }
    const rv = t.closest("[data-rev]"); if (rv) { const i = +rv.dataset.rev, s = cs(open), c2 = C().cases.find((x) => x.id === open); if (i === c2.clues.length - 1 && !rv.dataset.sure) { rv.dataset.sure = 1; rv.textContent = "Tem certeza? Toque de novo para ver tudo"; return; } s.clues = i + 1; if (s.status === "novo") s.status = "andamento"; save(); window.OS.blip("tick"); refresh(); return; }
    const a = t.closest("[data-act2]");
    if (a) { const s = cs(open); const k = a.dataset.act2;
      if (k === "start") s.status = "andamento";
      if (k === "solve") { const before = ACH.map((x) => x[2]()); s.status = "resolvido"; s.solvedWith = s.clues; s.t = Date.now(); save(); window.OS.notify?.({ app: "cases", from: "Investigações", text: `Caso resolvido: ${C().cases.find((x) => x.id === open).title}. Patente: ${rank()}.`, open: "cases" }); ACH.forEach((x, i) => { if (!before[i] && x[2]()) setTimeout(() => window.OS.notify?.({ app: "cases", from: "Conquista desbloqueada", text: x[0] + " · " + x[1], open: "cases" }), 900); }); }
      if (k === "reopen") { s.status = "andamento"; delete s.solvedWith; }
      save(); refresh(); return; }
    const m = t.closest("[data-map]"); if (m) { window.OS.open("map", m.dataset.map); return; }
  });
  body.addEventListener("change", (e) => { if (e.target.matches(".inv-reg")) { F.region = e.target.value; board(); } });
  body.addEventListener("input", (e) => {
    if (e.target.matches(".inv-q")) { F.q = e.target.value.trim(); board(); }
    if (e.target.matches(".inv-notes")) { cs(open).notes = e.target.value; save(); }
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
window.LEO_INV = { state: () => S, solved, rank };
}
