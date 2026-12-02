/* Guia da Platina: roteiro, lista de troféus com checklist, perdíveis, colecionáveis e metas de 100%. Dados em plat.js (window.LEO_PLAT). */
{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const st = { get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } } };
const TYPE = { platinum: ["Platina", "#9fd8ff"], gold: ["Ouro", "#ffc861"], silver: ["Prata", "#d6dbe4"], bronze: ["Bronze", "#d68a4a"] };
const CAT = { story: "História", side: "Missões secundárias", collectible: "Colecionáveis", activity: "Atividades", combat: "Combate", misc: "Diversos", online: "Online" };
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "fonte"; } };
const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(new RegExp("[\\u0300-\\u036f]", "g"), "").replace(/[^a-z0-9]+/g, "-");

R.progress = (body, win, arg) => {
  const P = window.LEO_PLAT || { overview: {}, roadmap: [], trophies: [], collectibles: [] };
  const C = window.LEO_CASES || { targets: [] };
  const got = st.get("trophies", {}), road = st.get("roadmap", {}), prog = st.get("progress", {});
  const F = { tab: typeof arg === "string" ? arg : "roteiro", type: "todos", cat: "todas", miss: false, hide: false, q: "", open: null };
  const T = P.trophies.map((t) => ({ ...t, id: slug(t.name) }));
  const plat = T.find((t) => t.type === "platinum");
  const base = T.filter((t) => t.type !== "platinum");
  const pct = () => (base.length ? Math.round((base.filter((t) => got[t.id]).length / base.length) * 100) : 0);
  const save = () => { st.set("trophies", got); st.set("roadmap", road); st.set("progress", prog); };

  function head() {
    const n = base.filter((t) => got[t.id]).length, p = pct();
    const by = (k) => base.filter((t) => t.type === k);
    const miss = base.filter((t) => t.missable && !got[t.id]).length;
    return `<div class="pt-top"><div class="pg-ring pt-ring" style="--p:${p}"><b>${p}%</b></div><div class="pt-ti"><small>Guia da Platina</small><h2 class="apph">Grand Theft Auto VI</h2><p>${n} de ${base.length} troféus${plat ? ` · platina ${got[plat.id] || n === base.length ? "conquistada" : "pendente"}` : ""}</p>
      <div class="pt-cnt">${["gold", "silver", "bronze"].map((k) => `<span style="--c:${TYPE[k][1]}"><i></i>${by(k).filter((t) => got[t.id]).length}/${by(k).length}</span>`).join("")}${miss ? `<span class="pt-warn">⚠ ${miss} perdíve${miss > 1 ? "is" : "l"} pendente${miss > 1 ? "s" : ""}</span>` : ""}</div></div></div>
      <nav class="pt-tabs" role="tablist">${[["roteiro", "Roteiro"], ["trofeus", "Troféus"], ["colecao", "Colecionáveis"], ["metas", "Metas de 100%"]].map(([k, t]) => `<button role="tab" aria-selected="${F.tab === k}" class="${F.tab === k ? "on" : ""}" data-tab="${k}">${t}</button>`).join("")}</nav>`;
  }
  function overview() {
    const o = P.overview || {};
    const rows = [["Dificuldade", o.difficulty], ["Tempo estimado", o.hours], ["Jogadas necessárias", o.playthroughs], ["Perdíveis", o.missables], ["Troféus online", o.online_trophies], ["Troféus de dificuldade", o.difficulty_trophies], ["Bugados", o.glitched]].filter((r) => r[1]);
    return `<div class="pt-ov">${rows.map(([k, v]) => `<div><b>${k}</b><span>${esc(v)}</span></div>`).join("")}</div>${(o.sources || []).length ? `<p class="pt-src">Fontes: ${o.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(host(u))} ↗</a>`).join(" · ")}</p>` : ""}`;
  }
  function roteiro() {
    const done = P.roadmap.filter((_, i) => road[i]).length;
    return `${overview()}<h3 class="pt-h">Roteiro em etapas · ${done}/${P.roadmap.length}</h3><ol class="pt-road">${P.roadmap.map((r, i) => `<li class="${road[i] ? "ok" : ""}"><label><input type="checkbox" data-road="${i}" ${road[i] ? "checked" : ""}><span><b>Etapa ${i + 1}: ${esc(r.step)}</b><p>${esc(r.pt)}</p></span></label></li>`).join("")}</ol>
      ${base.some((t) => t.missable) ? `<h3 class="pt-h">Perdíveis: atenção antes de avançar</h3><div class="pt-list">${base.filter((t) => t.missable).map(row).join("")}</div>` : ""}`;
  }
  function row(t) {
    const ok = !!got[t.id], o = F.open === t.id;
    return `<div class="pt-tr ${ok ? "ok" : ""} ${o ? "open" : ""}"><button class="pt-chk" data-got="${t.id}" aria-pressed="${ok}" aria-label="${ok ? "Desmarcar" : "Marcar"} ${esc(t.name)}" style="--c:${TYPE[t.type]?.[1] || "#ccc"}">${ok ? "✓" : ""}</button>
      <button class="pt-tb" data-open="${t.id}" aria-expanded="${o}"><b>${esc(t.name)}${t.missable ? ` <em class="pt-m">perdível</em>` : ""}</b><small>${esc(TYPE[t.type]?.[0] || "")} · ${esc(CAT[t.category] || "")}${t.desc_en ? " · " + esc(t.desc_en) : ""}</small></button>
      ${o ? `<div class="pt-tip"><p>${esc(t.pt || "Sem dica publicada ainda.")}</p>${t.src ? `<p class="pt-src">Fonte: <a href="${esc(t.src)}" target="_blank" rel="noopener noreferrer">${esc(host(t.src))} ↗</a></p>` : ""}</div>` : ""}</div>`;
  }
  function trofeus() {
    const L = base.filter((t) => (F.type === "todos" || t.type === F.type) && (F.cat === "todas" || t.category === F.cat) && (!F.miss || t.missable) && (!F.hide || !got[t.id]) && (!F.q || (t.name + " " + t.desc_en + " " + t.pt).toLowerCase().includes(F.q.toLowerCase())));
    const cats = [...new Set(base.map((t) => t.category))].filter(Boolean);
    return `<div class="pt-fil"><input type="search" class="pt-q" placeholder="Buscar troféu" value="${esc(F.q)}" aria-label="Buscar troféu">
      <select data-f="type" aria-label="Tipo"><option value="todos">Todos os tipos</option>${["gold", "silver", "bronze"].map((k) => `<option value="${k}" ${F.type === k ? "selected" : ""}>${TYPE[k][0]}</option>`).join("")}</select>
      <select data-f="cat" aria-label="Categoria"><option value="todas">Todas as categorias</option>${cats.map((k) => `<option value="${k}" ${F.cat === k ? "selected" : ""}>${esc(CAT[k] || k)}</option>`).join("")}</select>
      <label class="pt-tg"><input type="checkbox" data-f="miss" ${F.miss ? "checked" : ""}> Só perdíveis</label><label class="pt-tg"><input type="checkbox" data-f="hide" ${F.hide ? "checked" : ""}> Ocultar obtidos</label></div>
      <p class="pt-hint">Toque no nome para ver como conseguir. Toque no círculo para marcar como obtido.</p>
      <div class="pt-list">${L.map(row).join("") || `<p class="sub">Nenhum troféu com esses filtros.</p>`}</div>${plat ? `<div class="pt-plat ${got[plat.id] ? "ok" : ""}"><b>${esc(plat.name)}</b><span>${esc(plat.desc_en || "Obtenha todos os troféus.")}</span></div>` : ""}`;
  }
  function colecao() {
    return `<p class="pt-hint">Tipos de colecionáveis e atividades que contam para troféus ou para os 100%. Contagens dos guias citados.</p><div class="pt-col">${P.collectibles.map((c) => `<div><b>${esc(c.name)}${c.count ? ` <i>${c.count}</i>` : ""}</b><p>${esc(c.pt || "")}</p>${c.src ? `<a href="${esc(c.src)}" target="_blank" rel="noopener noreferrer">${esc(host(c.src))} ↗</a>` : ""}</div>`).join("")}</div>`;
  }
  function metas() {
    const groups = [...new Set(C.targets.map((t) => t.group))];
    return `<p class="pt-hint">Metas do guia de 100% da PowerPyx. Use + e − para registrar o seu avanço.</p>${groups.map((g) => `<h3 class="pt-h">${esc(g)}</h3><div class="pg-list">${C.targets.filter((t) => t.group === g).map((t) => { const v = prog[t.id] || 0, big = t.target > 1000, ok = v >= t.target; return `<div class="pg-row ${ok ? "ok" : ""}"><div class="pg-l"><b>${esc(t.title)}</b><small>${big ? "US$ " : ""}${v.toLocaleString("pt-BR")} / ${t.target.toLocaleString("pt-BR")}</small><div class="pg-bar"><i style="width:${Math.min(100, (v / t.target) * 100)}%"></i></div></div><div class="pg-b">${big ? "" : `<button class="btn" data-d="${t.id}" data-s="-1" aria-label="Menos">−</button><button class="btn" data-d="${t.id}" data-s="1" aria-label="Mais">+</button>`}<button class="btn ${ok ? "hot" : ""}" data-d="${t.id}" data-s="max">${ok ? "✓" : "Feito"}</button></div></div>`; }).join("")}</div>`).join("")}`;
  }
  function render(keep) {
    const y = keep ? body.querySelector(".pt")?.scrollTop || 0 : 0;
    body.innerHTML = `<div class="pt">${head()}<div class="pt-body">${{ roteiro, trofeus, colecao, metas }[F.tab]()}</div></div>`;
    const el = body.querySelector(".pt"); el.scrollTop = y;
    if (F.q && F.tab === "trofeus") { const q = body.querySelector(".pt-q"); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  }
  body.addEventListener("click", (e) => {
    const t = e.target;
    const tb = t.closest("[data-tab]"); if (tb) { F.tab = tb.dataset.tab; render(); return; }
    const g = t.closest("[data-got]"); if (g) { const id = g.dataset.got; got[id] = !got[id]; if (!got[id]) delete got[id]; if (plat && base.every((x) => got[x.id])) { got[plat.id] = true; window.OS.notify?.({ app: "progress", from: "Guia da Platina", text: "Todos os troféus marcados. Platina!" }); } save(); window.OS.blip("tick"); render(true); return; }
    const o = t.closest("[data-open]"); if (o && o.closest(".pt")) { F.open = F.open === o.dataset.open ? null : o.dataset.open; render(true); return; }
    const d = t.closest("[data-d]"); if (d) { const x = C.targets.find((y) => y.id === d.dataset.d); const v = prog[x.id] || 0; prog[x.id] = d.dataset.s === "max" ? (v >= x.target ? 0 : x.target) : Math.max(0, Math.min(x.total || x.target * 10, v + +d.dataset.s)); save(); window.OS.blip("tick"); render(true); }
  });
  body.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.road != null) { road[t.dataset.road] = t.checked; if (!t.checked) delete road[t.dataset.road]; save(); render(true); return; }
    if (t.dataset.f === "type") F.type = t.value; if (t.dataset.f === "cat") F.cat = t.value; if (t.dataset.f === "miss") F.miss = t.checked; if (t.dataset.f === "hide") F.hide = t.checked;
    if (t.dataset.f) render(true);
  });
  body.addEventListener("input", (e) => { if (e.target.matches(".pt-q")) { F.q = e.target.value; render(true); } });
  render();
  return { go: (x) => { if (typeof x === "string") { F.tab = x; render(); } } };
};
}
