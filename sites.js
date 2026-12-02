{
const esc = window.esc;
const L = window.LEO || {};
const C = window.LEO_CASES || { cases: [], pending: [], targets: [] };
const ICON = new Proxy({}, { get: (_, k) => window.ICON[k] });
const st = {
  get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } },
};
const DIA = new RegExp("[̀-ͯ]", "g");
const slug = (s) => String(s).toLowerCase().normalize("NFD").replace(DIA, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const A = (url, text, cls = "") => `<a data-href="${esc(url)}" href="#" class="${cls}">${text}</a>`;
const X = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="xlink">${text}</a>`;
const CONF = { OFFICIAL: ["off", "Oficial"], REPORTED: ["rep", "Imprensa"], RUMOR: ["rum", "Rumor"], GUIDE: ["rep", "Guia"] };
const badge = (c) => { const k = CONF[c] || CONF.REPORTED; return `<span class="chip ${k[0]}">${k[1]}</span>`; };
const srcs = (s) => (Array.isArray(s) ? s : s ? [s] : []).map((u, i) => X(u, (() => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "fonte " + (i + 1); } })())).join(" · ");
const paras = (arr) => (Array.isArray(arr) ? arr : [arr]).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");

/* ---------- ads ---------- */
const ad = () => "";

/* ---------- sites ---------- */
const SITES = {};
const site = (host, def) => (SITES[host] = def);

/* GatorFind portal */
site("gator.lnd", {
  name: "GatorFind",
  render(path, q) {
    if (path[0] === "busca") return searchPage(q.get("q") || "");
    const dir = DIRECTORY.map((d) => `<li>${A(d.url, `<b>${esc(d.name)}</b><span>${esc(d.desc)}</span><small>${esc(d.url)}</small>`)}</li>`).join("");
    return { title: "Busca · LEO OS", html: `<div class="gf">
      <div class="gf-top"><span>${A("about.lnd", "Sobre o LEO OS")}</span></div>
      <div class="gf-hero"><div class="gf-logo">Leo<b>Busca</b></div><p class="gf-tag">Tudo o que se sabe sobre Leonida, com fonte.</p>
      <form class="gf-search" data-search><input name="q" aria-label="Buscar" placeholder="Pesquise: Vice City, Lucia, Port Gellhorn, meteorito…" autocomplete="off"><button>Buscar</button></form>
      <div class="gf-sug">Populares: ${["Vice City", "Lucia Caminos", "Port Gellhorn", "Mount Kalaga", "lançamento"].map((s) => A("gator.lnd/busca?q=" + encodeURIComponent(s), esc(s))).join(" · ")}</div></div>
      <div class="gf-cols"><section><h2>Diretório</h2><ul class="gf-dir">${dir}</ul></section>
      <section><h2>Comece por aqui</h2><ul class="gf-news">${[["leonidapedia.lnd/jogo", "O jogo: lançamento, plataformas e edições"], ["leonidapedia.lnd/regioes", "As seis regiões de Leonida"], ["leonidapedia.lnd/personagens", "Personagens apresentados pela Rockstar"], ["leonidapedia.lnd/colecionaveis", "Colecionáveis e 100%"], ["leonidapedia.lnd/linha-do-tempo", "Linha do tempo"], ["casos.lnd", "Investigações (app)"]].map(([u, t]) => `<li>${A(u, esc(t))}</li>`).join("")}</ul></section></div>
      <footer class="gf-foot">${A("about.lnd", "Projeto de fã não oficial")} · sem afiliação com a Rockstar Games</footer></div>` };
  },
});
const DIRECTORY = [
  { url: "leonidapedia.lnd", name: "Leonidapedia", desc: "A enciclopédia de Leonida. Tudo o que se sabe, com selo de confiança e fonte." },
  { url: "casos.lnd", name: "Investigações", desc: "Casos e segredos verificados em guias, com pistas graduais (abre o app)." },
  { url: "leonidapedia.lnd/fontes", name: "Fontes", desc: "Todas as referências usadas neste sistema." },
  { url: "about.lnd", name: "Sobre o LEO OS", desc: "O que é este projeto e de onde vêm os dados." },
];

/* about */
site("about.lnd", {
  render() {
    return { title: "Sobre o LEO OS", html: `<div class="pedia"><article class="pd-art"><h1>Sobre o LEO OS</h1>
    <p><b>Projeto de fã não oficial.</b> Sem afiliação, patrocínio ou aprovação da Rockstar Games ou da Take-Two Interactive. Grand Theft Auto, GTA VI, Leonida e marcas relacionadas pertencem aos seus donos. Imagens oficiais © Rockstar Games, usadas sem fins lucrativos conforme a política da Rockstar para material dos jogos, sempre com crédito e link para a origem.</p>
    <p>O LEO OS reúne o que se sabe de verdade sobre Leonida: a ${A("leonidapedia.lnd", "Leonidapedia")} traz os fatos, cada um com selo de confiança e link para a fonte. O app Investigações resume casos e segredos documentados em guias publicados, com pistas graduais.</p>
    <p>O mapa usa a reconstrução de fãs <a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Map Tiles — GTADB.ORG &amp; GTA VI Mapping Community</a>, licença <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>, recortada e reagrupada em blocos. Ela pode diferir do mapa do jogo.</p>
    <p>Selos: ${badge("OFFICIAL")} material da própria Rockstar. ${badge("REPORTED")} imprensa ou guias de referência. ${badge("RUMOR")} não confirmado.</p>
    <p>As fotos de papel de parede são ilustrações originais geradas por IA, não imagens do jogo.</p>
    <p>Notas, favoritos e progresso ficam salvos só no seu navegador.</p></article></div>` };
  },
});

/* ---------- search ---------- */
function allPages() {
  const out = [];
  for (const [host, s] of Object.entries(SITES)) if (s.pages) for (const p of s.pages()) out.push({ ...p, host });
  return out;
}
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(DIA, "");
function searchPage(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const res = terms.length ? allPages().map((p) => { const t = norm(p.title), b = norm(p.text); let s = 0; for (const w of terms) { if (t.includes(w)) s += 5; if (b.includes(w)) s += 1 + Math.min(3, b.split(w).length - 2); else if (!t.includes(w)) s -= 4; } return { p, s }; }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 30) : [];
  const snip = (text) => { const b = norm(text); const i = Math.max(0, b.indexOf(terms[0] || "") - 60); return esc(text.slice(i, i + 200)) + "…"; };
  return { title: `${q} · Busca`, html: `<div class="gf gf-res"><div class="gf-rbar">${A("gator.lnd", '<span class="gf-logo sm">Leo<b>Busca</b></span>')}<form class="gf-search" data-search><input name="q" value="${esc(q)}" aria-label="Buscar"><button>Buscar</button></form></div>
  <p class="gf-count">${res.length ? `${res.length} resultado${res.length > 1 ? "s" : ""}` : `Nenhum resultado para “${esc(q)}”. Tente “Vice City”, “Jason” ou “jacaré”.`}</p>
  <ol class="gf-list">${res.map(({ p }) => `<li><small>${esc(p.url)}</small>${A(p.url, esc(p.title))}<p>${snip(p.text)}</p></li>`).join("")}</ol>${ad("wide")}</div>` };
}

/* ---------- browser app ---------- */
window.LEO_SITES = SITES;
window.LEO_SITE = site;
window.LEO_UTIL = { A, X, badge, srcs, paras, ad, slug, st, allPages, dir: DIRECTORY };
const HOME = "gator.lnd";
const BOOKMARKS = [["gator.lnd", "Busca"], ["leonidapedia.lnd", "Leonidapedia"], ["leonidapedia.lnd/regioes", "Regiões"], ["leonidapedia.lnd/personagens", "Personagens"], ["leonidapedia.lnd/colecionaveis", "100%"], ["casos.lnd", "Investigações"]];
window.APP_RENDER = window.APP_RENDER || {};
window.APP_RENDER.browser = (body, win, start) => {
  const tabs = []; let cur = null;
  const favs = () => st.get("favs", []);
  body.innerHTML = `<div class="br"><div class="br-tabs" role="tablist"></div><div class="br-bar">
    <button data-b="back" aria-label="Voltar">${ICON.back}</button><button data-b="fwd" aria-label="Avançar">${ICON.fwd}</button><button data-b="reload" aria-label="Recarregar">${ICON.reload}</button><button data-b="home" aria-label="Página inicial">${ICON.home}</button>
    <form class="br-addr"><span class="br-lock">${ICON.lock}</span><input aria-label="Endereço" autocomplete="off" spellcheck="false"></form>
    <button data-b="fav" aria-label="Favoritar">${ICON.star}</button></div>
    <div class="br-bm">${BOOKMARKS.map(([u, n]) => `<button data-bm="${u}">${n}</button>`).join("")}<span class="br-favs"></span></div>
    <div class="br-load"><i></i></div><div class="br-page" tabindex="-1"></div></div>`;
  const page = body.querySelector(".br-page"), input = body.querySelector(".br-addr input"), load = body.querySelector(".br-load"), strip = body.querySelector(".br-tabs");
  const drawFavs = () => { body.querySelector(".br-favs").innerHTML = favs().map((f) => `<button data-bm="${esc(f.url)}">★ ${esc(f.title.split(" · ")[0].slice(0, 22))}</button>`).join(""); };
  const drawTabs = () => { strip.innerHTML = tabs.map((t, i) => `<div class="br-tab ${t === cur ? "on" : ""}" role="tab" aria-selected="${t === cur}" data-tab="${i}" title="${esc(t.title)}"><span>${esc(t.title)}</span><button data-tx="${i}" aria-label="Fechar aba">${ICON.close}</button></div>`).join("") + `<button class="br-newtab" data-b="newtab" aria-label="Nova aba">${ICON.tab}</button>`; };
  drawFavs();
  function resolve(raw) {
    const u = String(raw || HOME).trim().replace(/^https?:\/\//, "").replace(/^www\./, "");
    if (!u.includes(".") || /\s/.test(u)) return "gator.lnd/busca?q=" + encodeURIComponent(raw);
    return u;
  }
  function show(url, keepScroll) {
    const [hp, qs] = url.split("?");
    const parts = hp.split("/").filter(Boolean);
    const host = parts.shift();
    const s = SITES[host];
    let r;
    try { r = s ? s.render(parts, new URLSearchParams(qs || ""), nav) : null; } catch (e) { console.error(e); r = null; }
    if (!r) r = notFound(url, !!s);
    page.className = "br-page " + (r.cls || (s && s.cls) || "");
    page.innerHTML = r.html;
    page.scrollTop = keepScroll ? cur.scroll || 0 : 0;
    input.value = url;
    cur.title = (r.title || url).split(" · ")[0];
    win.title((r.title || url) + " — Wavelength");
    body.querySelector('[data-b="fav"]').classList.toggle("on", favs().some((f) => f.url === url));
    body.querySelector('[data-b="back"]').disabled = cur.idx <= 0;
    body.querySelector('[data-b="fwd"]').disabled = cur.idx >= cur.hist.length - 1;
    r.after?.(page, nav);
    drawTabs();
    try { history.replaceState(null, "", "#web-" + url.split("?")[0].replace(/\//g, "--").replace(/[^a-z0-9.-]/gi, "")); } catch { /* sandbox */ }
    load.classList.remove("go"); void load.offsetWidth; load.classList.add("go");
    window.OS.blip("tick");
  }
  function go(raw) { const u = resolve(raw); cur.hist = cur.hist.slice(0, cur.idx + 1); cur.hist.push(u); cur.idx = cur.hist.length - 1; show(u); }
  function newTab(raw, focus = true) {
    if (tabs.length >= 8) { window.OS.toast("Limite de 8 abas. A LeoNet tem limites."); if (focus) go(raw); return; }
    const t = { hist: [], idx: -1, title: "Nova aba", scroll: 0 };
    tabs.push(t);
    if (focus || !cur) { if (cur) cur.scroll = page.scrollTop; cur = t; go(raw); } else { t.hist = [resolve(raw)]; t.idx = 0; t.title = resolve(raw); drawTabs(); window.OS.toast("Aberto em nova aba"); }
  }
  function switchTab(i) { if (!tabs[i] || tabs[i] === cur) return; cur.scroll = page.scrollTop; cur = tabs[i]; show(cur.hist[cur.idx], true); }
  function closeTab(i) {
    if (tabs.length === 1) { cur.hist = []; cur.idx = -1; go(HOME); return; }
    const wasCur = tabs[i] === cur; tabs.splice(i, 1);
    if (wasCur) { cur = tabs[Math.min(i, tabs.length - 1)]; show(cur.hist[cur.idx], true); } else drawTabs();
  }
  const nav = { go, reload: () => show(cur.hist[cur.idx], true), current: () => cur.hist[cur.idx], newTab };
  body.addEventListener("click", (e) => {
    const tx = e.target.closest("[data-tx]"); if (tx) { closeTab(+tx.dataset.tx); return; }
    const tb = e.target.closest("[data-tab]"); if (tb) { switchTab(+tb.dataset.tab); return; }
    const b = e.target.closest("[data-b]");
    if (b) {
      const k = b.dataset.b;
      if (k === "newtab") newTab(HOME);
      if (k === "back" && cur.idx > 0) show(cur.hist[--cur.idx]);
      if (k === "fwd" && cur.idx < cur.hist.length - 1) show(cur.hist[++cur.idx]);
      if (k === "reload") show(cur.hist[cur.idx], true);
      if (k === "home") go(HOME);
      if (k === "fav") { const url = cur.hist[cur.idx]; let f = favs(); if (f.some((x) => x.url === url)) f = f.filter((x) => x.url !== url); else f.push({ url, title: cur.title }); st.set("favs", f); drawFavs(); b.classList.toggle("on"); window.OS.toast(f.some((x) => x.url === url) ? "Adicionado aos favoritos" : "Removido dos favoritos"); }
      return;
    }
    const bm = e.target.closest("[data-bm]");
    if (bm) { go(bm.dataset.bm); return; }
    const a = e.target.closest("a[data-href]");
    if (a) { e.preventDefault(); if (e.ctrlKey || e.metaKey || e.shiftKey) newTab(a.dataset.href, false); else go(a.dataset.href); }
  });
  body.addEventListener("auxclick", (e) => { const a = e.target.closest("a[data-href]"); if (a && e.button === 1) { e.preventDefault(); newTab(a.dataset.href, false); } });
  strip.addEventListener("auxclick", (e) => { const t = e.target.closest("[data-tab]"); if (t && e.button === 1) closeTab(+t.dataset.tab); });
  body.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.classList.contains("br-addr")) { go(input.value); input.blur(); return; }
    if (f.hasAttribute("data-search")) { const v = f.querySelector("input").value.trim(); if (v) go("gator.lnd/busca?q=" + encodeURIComponent(v)); return; }
    f.dispatchEvent(new CustomEvent("site-submit", { bubbles: true }));
  });
  body.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "t") { e.preventDefault(); newTab(HOME); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "w") { e.preventDefault(); closeTab(tabs.indexOf(cur)); }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") { e.preventDefault(); input.focus(); }
  });
  input.addEventListener("focus", () => input.select());
  newTab(start || HOME);
  return { go: (u) => newTab(u), back: () => { if (cur.idx > 0) { show(cur.hist[--cur.idx]); return true; } return false; } };
};
function notFound(url, hostOk) {
  return { title: "Página não encontrada", html: `<div class="nf"><div class="nf-code">404</div><h1>${hostOk ? "Esta página foi levada pela maré." : "Este endereço não existe na LeoNet."}</h1><p>${esc(url)}</p><p>${A("gator.lnd", "Voltar à busca")}</p></div>` };
}
}
