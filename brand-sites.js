/* Sites com identidade visual própria. Cada site usa um prefixo de classe só seu (veja brand.css).
   Dados: só o que já existe no LEO OS (LEO, LEO_PLACES, LEO_PLAT, LEO_MEDIA) e fatos com fonte. */
{
const esc = window.esc;
const site = window.LEO_SITE;
const U = window.LEO_UTIL;
const { A, X, badge, srcs, tmap, places, where, mapBtn, norm, GTADB } = U;
const L = window.LEO || {};
const M = () => window.LEO_MEDIA || null;
const WIKI = { xero: "https://gta.wiki/w/Xero", bean: "https://gta.wiki/w/Bean_Machine", fleeca: "https://gta.wiki/w/Fleeca", ammu: "https://gta.wiki/w/Ammu-Nation" };
const LAND = [180, 170, 660, 810]; /* recorte de Leonida inteira, em px do nível 0 do mapa */
const VC = [470, 430, 590, 520]; /* recorte de Vice City + Vice Beach */
const pad2 = (n) => String(n).padStart(2, "0");
const placeLine = `Lugares e coordenadas: ${X(GTADB, "GTA VI Landmarks Data — GTADB.ORG")} (CC BY 4.0), reconstrução de fãs que pode diferir do jogo.`;
const fanNote = (brand) => `Site de fã não oficial. ${brand} é uma marca do universo de Grand Theft Auto, © Rockstar Games. Nada é vendido aqui.`;
/* pontos de uma marca no LEO_POIS ([cat,nome,área,nota,x,y,[fontes],aprox]) + visitas na mesma chave do Leoogle Maps */
const POIV = "leo:poiv";
const readV = () => { try { return new Set(JSON.parse(localStorage.getItem(POIV) || "[]")); } catch { return new Set(); } };
const poiKey = (p) => p[0] + ":" + p[1];
/* condado: o nome ou a área quando citam um; senão, o condado que as outras linhas do LEO_POIS dão para a mesma área */
let ctyIdx = null;
const areaToks = (s) => String(s || "").split(/[,()/]/).map((t) => t.trim()).filter((t) => t && !/County$/.test(t));
const CTY_RE = /([A-Z][a-z]+(?:-[A-Z][a-z]+)? County)/;
function countyOf(p) {
  const m = String(p[1] + " " + p[2]).match(CTY_RE); if (m) return m[1];
  if (!ctyIdx) {
    ctyIdx = {};
    for (const q of window.LEO_POIS?.list || []) { const c = String(q[2]).match(CTY_RE); if (c) for (const t of areaToks(q[2])) { const o = (ctyIdx[t] = ctyIdx[t] || {}); o[c[1]] = (o[c[1]] || 0) + 1; } }
  }
  for (const t of areaToks(p[2])) { const o = ctyIdx[t]; if (o) return Object.entries(o).sort((a, b) => b[1] - a[1])[0][0]; }
  return "Leonida";
}
/* agrupa [p, i] por condado, condado com mais pontos primeiro */
const byCounty = (st) => { const g = {}; st.forEach((p, i) => (g[countyOf(p)] = g[countyOf(p)] || []).push([p, i])); return Object.entries(g).sort((a, b) => b[1].length - a[1].length); };
const poiSrcs = (st) => { const P = window.LEO_POIS || { src: [] }; return [...new Set(st.flatMap((p) => p[6] || []))].map((i) => P.src[i]).filter(Boolean).map(([n, u]) => X(u, esc(n))).join(" · "); };
const poiMap = (st, title, cls) => { const on = st.map((p, i) => [p, i]).filter(([p]) => p[4] != null); return on.length ? tmap(on.map(([p, i]) => ({ x: p[4], y: p[5], label: title(p), n: i + 1 })), { cls, ratio: 3 / 4, pad: 12 }) : ""; };
const visBtn = (p, cls, attr, vis) => `<button type="button" class="${cls}" ${attr}="${esc(poiKey(p))}" aria-pressed="${vis.has(poiKey(p))}">${vis.has(poiKey(p)) ? "✓ Visitei" : "Marcar visita"}</button>`;
const goBtn = (p, cls, label) => (p[4] != null ? `<button type="button" class="${cls}" data-map="${p[4]},${p[5]}" data-label="${esc(label)}">Ver no mapa ›</button>` : "");
const progBar = (cls, n, t, what) => `<div class="${cls}"><b>${n}/${t}</b> ${what}<i style="--p:${t ? (n / t) * 100 : 0}%"></i></div>`;
function wireVisits(page, attr, st, card, prog) {
  page.querySelectorAll(`[${attr}]`).forEach((btn) => (btn.onclick = () => {
    const k = btn.getAttribute(attr), v = readV();
    if (v.has(k)) v.delete(k); else v.add(k);
    try { localStorage.setItem(POIV, JSON.stringify([...v])); } catch { /* sem storage */ }
    const on = v.has(k); btn.setAttribute("aria-pressed", on); btn.textContent = on ? "✓ Visitei" : "Marcar visita"; btn.closest(card)?.classList.toggle("v", on);
    const n = st.filter((p) => v.has(poiKey(p))).length, pr = page.querySelector(prog);
    if (pr) { pr.querySelector("b").textContent = n + "/" + st.length; pr.querySelector("i").style.setProperty("--p", (st.length ? (n / st.length) * 100 : 0) + "%"); }
  }));
}
/* filtro genérico por data-k em botões [data-f] */
function wireFilter(page, root, attr = "data-k") {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]"); if (!b) return;
    root.querySelectorAll("[data-f]").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    const v = b.dataset.f;
    page.querySelectorAll(`[${attr}]`).forEach((el) => { el.hidden = v !== "*" && el.getAttribute(attr) !== v; });
  });
}

/* ======================================================================
   XERO GAS · xero.lnd — posto de estrada anos 90: azul-marinho, vermelho, amarelo
   ====================================================================== */
const xeroList = () => (window.LEO_POIS?.list || []).filter((p) => (p[0] === "gas" && /^Xero Gas/.test(p[1])) || (p[0] === "other" && /^Xero Car Wash/.test(p[1])));
const xeroWash = (p) => /Car Wash/.test(p[1]);
const xeroTitle = (p) => p[1].replace(/^Xero (Gas( Station)?|Car Wash)\s*(-\s*)?/, "").replace(/^\((.*)\)$/, "$1") || String(p[2]).split(/[,(]/)[0].trim() || "Leonida";
site("xero.lnd", {
  name: "Xero Gas",
  fav: { bg: "#0b1f4d", fg: "#ffcc00", t: "X", font: "'Barlow Condensed',Archivo,sans-serif" },
  pages: () => [{ url: "xero.lnd", title: "Xero Gas: postos em Leonida", text: "Xero posto gasolina combustível postos lava-rápido car wash condado " + xeroList().map((p) => p[2]).join(" ") }],
  render() {
    const st = xeroList(), vis = readV();
    const gas = st.filter((p) => !xeroWash(p)).length, wash = st.length - gas;
    const nv = st.filter((p) => vis.has(poiKey(p))).length;
    const card = ([p, i]) => `<article class="xr-c${vis.has(poiKey(p)) ? " v" : ""}"><span class="xr-no">${pad2(i + 1)}</span><div class="xr-ct"><b>${esc(xeroTitle(p))}</b><span>${esc(p[2] || "Leonida")}${p[7] ? " · local aproximado" : ""}</span>${xeroWash(p) ? `<em class="xr-tag">Lava-rápido</em>` : `<em class="xr-tag gas">Posto</em>`}</div><div class="xr-acts">${visBtn(p, "xr-v", "data-xrv", vis)}${goBtn(p, "xr-go2", "Xero · " + xeroTitle(p))}</div></article>`;
    return { title: "Xero Gas · postos em Leonida", cls: "xr-page", html: `<div class="xr xr2">
      <header class="xr-head"><span class="xr-logo">XERO<i></i><i></i><i></i></span><nav><a href="#" data-xr="postos">Postos</a><a href="#" data-xr="mapa">Mapa</a><a href="#" data-xr="sobre">Sobre</a></nav></header>
      <section class="xr-hero"><div class="xr-hero-t"><p class="xr-kick">Localizador de postos</p><h1>Tem Xero no caminho.</h1><p>${gas} postos Xero${wash ? ` e ${wash} lava-rápidos` : ""} de Leonida, de Vice City a Millport. Marque os que você já parou e abra qualquer um direto no mapa.</p>
        ${progBar("xr-prog", nv, st.length, "pontos Xero visitados")}<a href="#" class="xr-cta" data-xr="postos">Encontrar um posto</a></div>
      <div class="xr-pylon" aria-hidden="true"><div class="xr-sign"><b>XERO</b><span>GAS</span></div><div class="xr-board"><em>${gas}</em><span>postos</span></div><i class="xr-pole"></i></div></section>
      <div class="xr-stripes" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="xr-grid"><section class="xr-mapc" id="xr-mapa"><h2>No mapa</h2>${poiMap(st, (p) => "Xero · " + xeroTitle(p), "xr-tm2")}<p class="xr-fine">Toque num número para abrir no Leoogle Maps.</p></section>
      <section class="xr-cols" id="xr-postos"><h2>Postos <small>${st.length}</small></h2>${byCounty(st).map(([c, rows]) => `<h3 class="xr-county">${esc(c)} <small>${rows.length}</small></h3>${rows.map(card).join("")}`).join("")}</section></div>
      <section class="xr-about" id="xr-sobre"><h2>Sobre a Xero</h2><p>A Xero é uma rede de combustíveis com postos espalhados por Leonida, das avenidas de Vice City às estradas do interior. Algumas unidades da marca também lavam o carro. ${badge("REPORTED")}</p></section>
      <footer class="xr-foot"><span class="xr-logo sm">XERO<i></i><i></i><i></i></span><p>Endereços: ${poiSrcs(st)}</p><p>Marca: ${srcs(WIKI.xero)}</p><p>${fanNote("Xero")}</p><p>${A("leoogle.lnd/maps", "Leoogle Maps")} · ${A("leoogle.lnd", "Leoogle")} · ${A("about.lnd", "Sobre o LEO OS")}</p></footer></div>`,
      after(page) {
        wireVisits(page, "data-xrv", st, ".xr-c", ".xr-prog");
        page.querySelector(".xr").addEventListener("click", (e) => { const a = e.target.closest("[data-xr]"); if (!a) return; e.preventDefault(); page.querySelector("#xr-" + a.dataset.xr)?.scrollIntoView({ behavior: "smooth" }); });
      } };
  },
});

/* ======================================================================
   FLEECA · fleeca.lnd — banco digital: branco, verde-esmeralda, cartão 3D
   ====================================================================== */
const fleecaList = () => (window.LEO_POIS?.list || []).filter((p) => p[0] === "bank" && /^Fleeca/.test(p[1]));
const fleecaTitle = (p) => p[1].replace(/^Fleeca\s*(-\s*)?/, "") || String(p[2]).split(/[,(]/)[0].trim() || "Leonida";
site("fleeca.lnd", {
  name: "Fleeca",
  fav: { bg: "#00a86b", fg: "#fff", t: "f", font: "'DM Sans',Archivo,sans-serif" },
  pages: () => [{ url: "fleeca.lnd", title: "Fleeca: agências em Leonida", text: "Fleeca banco agência agências cartão assalto roubo Fleeca Field estádio Vice City Mambas Raul Bautista " + fleecaList().map((p) => p[2]).join(" ") }],
  render() {
    const ag = fleecaList(), vis = readV();
    const nv = ag.filter((p) => vis.has(poiKey(p))).length;
    const field = places().find((p) => p[0] === "Fleeca Field");
    const mm = M(), raul = mm && mm.people.raul;
    const card = ([p, i]) => `<article class="fl-c${vis.has(poiKey(p)) ? " v" : ""}"><span class="fl-i">${i + 1}</span><div class="fl-ct"><b>${esc(fleecaTitle(p))}</b><span>${esc(p[2] || "Leonida")}${p[7] ? " · local aproximado" : ""}</span>${/roubo/i.test(p[3]) ? `<em>Dá para assaltar</em>` : ""}</div><div class="fl-acts">${visBtn(p, "fl-v", "data-flv", vis)}${goBtn(p, "fl-go2", "Fleeca · " + fleecaTitle(p))}</div></article>`;
    return { title: "Fleeca · agências", cls: "fl-page", html: `<div class="fl fl2">
      <header class="fl-head"><span class="fl-logo">fleeca<i></i></span><nav><a href="#" data-fl="ag">Agências</a>${field ? `<a href="#" data-fl="campo">Fleeca Field</a>` : ""}<a href="#" data-fl="midia">Na mídia</a></nav></header>
      <section class="fl-hero"><div><p class="fl-pill">Banco · Leonida</p><h1>Seu banco está mais perto do que parece.</h1><p>${ag.length} agências Fleeca em Leonida, de Vice Beach às Keys. Marque as que você já conhece e abra qualquer uma no mapa.</p>
        ${progBar("fl-prog", nv, ag.length, "agências visitadas")}<a href="#" class="fl-cta" data-fl="ag">Ver agências</a></div>
      <div class="fl-card-wrap"><div class="fl-card" aria-hidden="true"><span class="fl-logo">fleeca<i></i></span><i class="fl-chip"></i><span class="fl-num">•••• •••• •••• LNDA</span><span class="fl-name">LEONIDA</span></div></div></section>
      <section class="fl-ag" id="fl-ag"><div class="fl-sh"><h2>Agências</h2><span>${ag.length} em Leonida</span></div>
      <div class="fl-grid"><div class="fl-mapc">${poiMap(ag, (p) => "Fleeca · " + fleecaTitle(p), "fl-tm2")}<p class="fl-fine">Toque num número para abrir no Leoogle Maps.</p></div>
      <div class="fl-cols">${byCounty(ag).map(([c, rows]) => `<h3 class="fl-county">${esc(c)} <small>${rows.length}</small></h3><div class="fl-box">${rows.map(card).join("")}</div>`).join("")}</div></div></section>
      ${field ? `<section class="fl-field" id="fl-campo"><div><p class="fl-pill dk">Naming rights</p><h2>Fleeca Field</h2><p>O estádio de Rockridge, em Vice City, leva o nome do banco e é a casa do Vice City Mambas. ${badge("REPORTED")}</p>${mapBtn(field, "fl-go lt", "Ver o estádio no mapa")}</div><span class="fl-big" aria-hidden="true">FIELD</span></section>` : ""}
      <section class="fl-midia" id="fl-midia"><h2>Na mídia</h2><div class="fl-news">
      <article>${raul ? `<figure>${mm.img("people", "raul", { cls: "fl-img" })}<figcaption>${mm.creditLine(raul)}</figcaption></figure>` : ""}<div><h3>Agência de Ocean Beach é assaltada</h3><p>Em <i>An Extended Look</i>, Raul Bautista aparece assaltando uma agência Fleeca em Ocean Beach. ${badge("REPORTED")}</p></div></article>
      <article><div><h3>Cartões Fleeca no Trailer 1</h3><p>Anúncios de cartões de crédito Fleeca aparecem no primeiro trailer. ${badge("REPORTED")}</p></div></article></div></section>
      <footer class="fl-foot"><span class="fl-logo">fleeca<i></i></span><p>Endereços: ${poiSrcs(ag)}</p><p>Marca, estádio e mídia: ${srcs([WIKI.fleeca, "https://wikily.gg/gta-6/vice-city"])}</p>${field ? `<p>${placeLine}</p>` : ""}<p>${fanNote("Fleeca")} Este site não pede nem guarda dados bancários.</p><p>${A("leoogle.lnd/maps", "Leoogle Maps")} · ${A("leoogle.lnd", "Leoogle")} · ${A("about.lnd", "Sobre o LEO OS")}</p></footer></div>`,
      after(page) {
        wireVisits(page, "data-flv", ag, ".fl-c", ".fl-prog");
        page.querySelector(".fl").addEventListener("click", (e) => { const a = e.target.closest("[data-fl]"); if (!a) return; e.preventDefault(); page.querySelector("#fl-" + a.dataset.fl)?.scrollIntoView({ behavior: "smooth" }); });
        const w = page.querySelector(".fl-card-wrap"), c = page.querySelector(".fl-card");
        if (w && matchMedia("(hover:hover)").matches) { w.addEventListener("pointermove", (e) => { const r = w.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; c.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 18}deg)`; c.style.setProperty("--gx", (x + 0.5) * 100 + "%"); }); w.addEventListener("pointerleave", () => { c.style.transform = ""; }); }
      } };
  },
});

/* ======================================================================
   AMMU-NATION · ammunation.lnd — preto, vermelho, estêncil e faixa de alerta
   ====================================================================== */
site("ammunation.lnd", {
  name: "Ammu-Nation",
  fav: { bg: "#111", fg: "#e0262b", t: "A", font: "'Black Ops One',Impact,sans-serif" },
  pages: () => [{ url: "ammunation.lnd", title: "Ammu-Nation: todas as lojas de Leonida", text: "Ammu-Nation Ammu Nation loja de armas lojas endereços condado arma exclusiva" }],
  render() {
    const P = window.LEO_POIS || { list: [], src: [] };
    const st = P.list.filter((p) => p[0] === "ammunation");
    const VK = "leo:poiv", vis = (() => { try { return new Set(JSON.parse(localStorage.getItem(VK) || "[]")); } catch { return new Set(); } })();
    const key = (p) => "ammunation:" + p[1];
    const county = (p) => (String(p[2]).match(/([A-Za-z-]+ County)/) || [])[1] || "Leonida";
    const groups = {}; st.forEach((p, i) => (groups[county(p)] = groups[county(p)] || []).push([p, i]));
    const nv = st.filter((p) => vis.has(key(p))).length;
    const onMap = st.filter((p) => p[4] != null);
    const map = onMap.length ? tmap(onMap.map((p) => ({ x: p[4], y: p[5], label: p[1], n: st.indexOf(p) + 1 })), { cls: "an-tm2", ratio: 3 / 4, pad: 10 }) : "";
    const srcs2 = [...new Set(st.flatMap((p) => p[6] || []))].map((i) => P.src[i]).filter(Boolean);
    return { title: "Ammu-Nation · Leonida", cls: "an-page", html: `<div class="an an2">
      <div class="an-tape" aria-hidden="true"></div>
      <header class="an-head"><span class="an-logo">AMMU<i>-</i>NATION</span><span class="an-est">LEONIDA · DESDE SEMPRE</span></header>
      <section class="an-hero"><h1><span>${st.length}</span> balcões em Leonida.</h1><p>Cada loja tem uma peça que só ela vende. Quem quer o arsenal completo precisa rodar o estado inteiro.</p>
        <div class="an-prog"><b>${nv}/${st.length}</b> lojas visitadas<i style="--p:${st.length ? (nv / st.length) * 100 : 0}%"></i></div></section>
      <div class="an-grid"><section class="an-map2">${map}<p class="an-s">Toque num número para abrir no Leoogle Maps.</p></section>
      <section class="an-list">${Object.entries(groups).sort((x, y) => y[1].length - x[1].length).map(([c, rows]) => `<h2 class="an-county">${esc(c)} <small>${rows.length}</small></h2>${rows.map(([p, i]) => `<article class="an-card${vis.has(key(p)) ? " v" : ""}"><span class="an-n">${pad2(i + 1)}</span><div><h3>${esc(p[1])}</h3><p class="an-where">${esc(p[2] || "Leonida")}${p[7] ? " · endereço aproximado" : ""}</p>${window.LEO_INTER ? window.LEO_INTER.chip("in") : ""}${p[3] ? `<p>${esc(p[3])}</p>` : ""}</div><div class="an-acts"><button type="button" class="an-v" data-anv="${esc(key(p))}" aria-pressed="${vis.has(key(p))}">${vis.has(key(p)) ? "✓ Visitei" : "Marcar visita"}</button>${p[4] != null ? `<button type="button" class="an-go" data-map="${p[4]},${p[5]}" data-label="${esc(p[1])}">Ver no mapa ›</button>` : ""}</div></article>`).join("")}`).join("")}</section></div>
      <footer class="an-foot"><p>Endereços: ${srcs2.map(([n, u]) => X(u, esc(n))).join(" · ")}</p><p>${fanNote("Ammu-Nation")}</p><p>${A("leoogle.lnd/maps", "Leoogle Maps")} · ${A("leoogle.lnd", "Leoogle")} · ${A("about.lnd", "Sobre o LEO OS")}</p></footer></div>`,
      after(page) { page.querySelectorAll("[data-anv]").forEach((btn) => (btn.onclick = () => { const k = btn.dataset.anv; let v; try { v = new Set(JSON.parse(localStorage.getItem(VK) || "[]")); } catch { v = new Set(); } if (v.has(k)) v.delete(k); else v.add(k); try { localStorage.setItem(VK, JSON.stringify([...v])); } catch { /* */ } const on = v.has(k); btn.setAttribute("aria-pressed", on); btn.textContent = on ? "✓ Visitei" : "Marcar visita"; btn.closest(".an-card").classList.toggle("v", on); const n = st.filter((p) => v.has(key(p))).length, pr = page.querySelector(".an-prog"); pr.querySelector("b").textContent = n + "/" + st.length; pr.querySelector("i").style.setProperty("--p", (n / st.length) * 100 + "%"); })); } };
  },
});

/* ======================================================================
   VISITE VICE CITY · visitevicecity.lnd — portal de turismo art déco em tons pastel
   ====================================================================== */
const VV_TABS = [["hotel", "Onde ficar"], ["comida", "Onde comer"], ["bar", "Bares e baladas"], ["lazer", "Para se divertir"]];
const inVC = (p) => p[2] === "Vice City" || p[2] === "Vice Beach";
site("visitevicecity.lnd", {
  name: "Visite Vice City",
  fav: { bg: "#ff8fb3", fg: "#22163a", t: "V", font: "'Poiret One',Archivo,sans-serif" },
  pages: () => {
    const r = (L.regions || []).find((x) => x.id === "vice-city");
    return [{ url: "visitevicecity.lnd", title: "Visite Vice City: guia de turismo", text: "turismo viagem Vice City Vice Beach hotel hotéis comer bares baladas lazer Ocean Beach Little Cuba " + (r ? r.desc + " " + r.places.map((p) => p[0]).join(" ") : "") }];
  },
  render() {
    const R = L.regions || [], vc = R.find((x) => x.id === "vice-city"), mm = M();
    const by = Object.fromEntries(VV_TABS.map(([k]) => [k, places().filter((p) => inVC(p) && p[5] === k)]));
    const gal = mm ? [3, 12, 14, 5, 16, 1].map((n) => mm.gallery[n - 1]).filter(Boolean) : [];
    const card = (p) => `<li><b>${esc(p[0])}</b><span>${esc(p[1] || p[2])}</span>${mapBtn(p, "vv-go", "Mapa")}</li>`;
    return { title: "Visite Vice City", cls: "vv-page", html: `<div class="vv">
      <header class="vv-head"><span class="vv-logo"><small>Visite</small>Vice City</span><nav><a href="#" data-vv="bairros">Bairros</a><a href="#" data-vv="fazer">O que fazer</a><a href="#" data-vv="alem">Além da cidade</a></nav></header>
      <section class="vv-hero">${mm ? mm.img("regions", "vice-city", { cls: "vv-hero-img" }) : ""}<div class="vv-hero-t"><p class="vv-motto">“${esc(vc ? vc.tag : "")}”</p><h1>Tudo em excesso.</h1><p>${vc ? esc(vc.desc) : ""}</p><p class="vv-off">Lema oficial da Rockstar para Vice City ${badge("OFFICIAL")}</p></div>${mm ? `<span class="vv-cred">${mm.creditLine(mm.regions["vice-city"])}</span>` : ""}</section>
      <div class="vv-sun" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      ${vc ? `<section class="vv-sec" id="vv-bairros"><h2><span>Bairros e atrações</span></h2><div class="vv-hoods">${vc.places.map(([n, d, c]) => `<article><h3>${esc(n)}</h3><p>${esc(d)}</p>${badge(c)}</article>`).join("")}</div><p class="vv-src">Fontes: ${srcs(vc.src)}</p></section>` : ""}
      <section class="vv-sec vv-do" id="vv-fazer"><h2><span>O que fazer</span></h2>
      <div class="vv-tabs" role="tablist">${VV_TABS.map(([k, t], i) => `<button role="tab" data-f="${k}" class="${i ? "" : "on"}" aria-pressed="${!i}">${t} <small>${by[k].length}</small></button>`).join("")}</div>
      ${VV_TABS.map(([k], i) => `<ul class="vv-list" data-k="${k}"${i ? " hidden" : ""}>${by[k].map(card).join("")}</ul>`).join("")}
      <p class="vv-src">Lugares de Vice City e Vice Beach com a etiqueta correspondente. ${placeLine}</p></section>
      ${gal.length ? `<section class="vv-sec vv-gal"><h2><span>Cartões-postais</span></h2><div class="vv-strip">${gal.map((g) => `<figure><img src="${esc(g.src)}" alt="${esc(g.caption_pt)}" loading="lazy" decoding="async"><figcaption>${esc(g.caption_pt)}</figcaption></figure>`).join("")}</div><p class="vv-src">Imagens © Rockstar Games · ${X("https://www.rockstargames.com/VI/only-in-leonida", "Only in Leonida")} · ${X("https://www.rockstargames.com/VI/launch-gallery", "galeria de lançamento")}</p></section>` : ""}
      <section class="vv-sec" id="vv-alem"><h2><span>Além da cidade</span></h2><div class="vv-regs">${R.filter((r) => r.id !== "vice-city").map((r) => A("leonidapedia.lnd/regioes/" + r.id, `${mm ? mm.img("regions", r.id) : ""}<div><b>${esc(r.name)}</b><span>${esc(r.tagPt)}</span><small>“${esc(r.tag)}”</small></div>`, "vv-reg")).join("")}</div><p class="vv-src">Lemas oficiais da Rockstar · imagens © Rockstar Games.</p></section>
      <footer class="vv-foot"><span class="vv-logo sm"><small>Visite</small>Vice City</span><p>Guia de fã não oficial, sem afiliação com a Rockstar Games. ${A("about.lnd", "Sobre o LEO OS")} · ${A("leoogle.lnd", "Leoogle")}</p></footer></div>`,
      after(page) {
        wireFilter(page, page.querySelector(".vv-tabs"));
        page.querySelector(".vv").addEventListener("click", (e) => { const a = e.target.closest("[data-vv]"); if (!a) return; e.preventDefault(); page.querySelector("#vv-" + a.dataset.vv)?.scrollIntoView({ behavior: "smooth" }); });
      } };
  },
});

/* ======================================================================
   ESTADIA · estadia.lnd — guia de hotéis de Vice Beach, estilo site de reservas
   ====================================================================== */
const isStay = (p) => inVC(p) && (p[5] === "hotel" || p[5] === "res" || /Hotel|Motel|\bInn\b|Resort|Suites/.test(p[0]));
const stayKind = (p) => (p[5] === "res" && !/Hotel|Motel|\bInn\b/.test(p[0]) ? "Residencial" : "Hospedagem");
const hue = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const initials = (s) => s.replace(/^The /, "").split(/\s+/).filter((w) => /^[A-Z0-9]/.test(w)).slice(0, 2).map((w) => w[0]).join("") || s[0];
site("estadia.lnd", {
  name: "Estadia",
  fav: { bg: "#ff6b5b", fg: "#fff", t: "e", font: "'Space Grotesk',Archivo,sans-serif" },
  pages: () => [{ url: "estadia.lnd", title: "Estadia: hotéis de Vice Beach e Vice City", text: "hotel hotéis hospedagem motel pousada residencial Vice Beach Ocean Beach Washington Beach " + places().filter(isStay).map((p) => p[0]).join(" ") }],
  render() {
    const H = places().filter(isStay).sort((a, b) => (a[2] === b[2] ? 0 : a[2] === "Vice Beach" ? -1 : 1) || String(a[1]).localeCompare(b[1]) || a[0].localeCompare(b[0]));
    const hoods = [...new Set(H.map((p) => p[1] || p[2]))];
    const nIn = H.filter((p) => p[6]).length;
    const cardH = (p, i) => `<li class="es-card" data-n="${esc(norm(p[0] + " " + p[1] + " " + p[2]))}" data-h="${esc(p[1] || p[2])}" data-in="${p[6] ? 1 : 0}" data-t="${stayKind(p)}"><div class="es-cover" style="--h:${hue(p[0])}"><span>${esc(initials(p[0]))}</span><em>${esc(p[1] || p[2])}</em></div><div class="es-info"><h3>${esc(p[0])}</h3><p>${esc(where(p))}</p><div class="es-tags"><span>${stayKind(p)}</span>${p[6] ? "<span class=\"in\">Interior acessível</span>" : ""}</div></div>${mapBtn(p, "es-go", "Ver no mapa")}<span class="es-pinno" aria-hidden="true">${i + 1}</span></li>`;
    return { title: "Estadia · Vice Beach", cls: "es-page", html: `<div class="es">
      <header class="es-head"><span class="es-logo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z" fill="currentColor"/></svg>estadia</span><span class="es-where">Vice Beach · Vice City</span></header>
      <section class="es-hero"><h1>Onde ficar em Vice Beach</h1><p>${H.length} hotéis, motéis e prédios residenciais no mapa de fãs. ${nIn} com interior acessível.</p>
      <form class="es-search"><label><span>Destino ou nome</span><input type="search" name="q" placeholder="Ex.: Ocean Beach, Atlantis" autocomplete="off"></label><label><span>Bairro</span><select name="h"><option value="">Todos os bairros</option>${hoods.map((h) => `<option>${esc(h)}</option>`).join("")}</select></label><label><span>Tipo</span><select name="t"><option value="">Todos</option><option>Hospedagem</option><option>Residencial</option></select></label><label class="es-ck"><input type="checkbox" name="in"> <span>Só interior acessível</span></label></form></section>
      <div class="es-body"><div><p class="es-count" aria-live="polite"><b>${H.length}</b> lugares</p><ol class="es-grid">${H.map(cardH).join("")}</ol><p class="es-none" hidden>Nada encontrado com esses filtros.</p></div>
      <aside class="es-side">${tmap(H.map((p, i) => ({ x: p[3], y: p[4], label: p[0], n: i + 1 })), { cls: "es-tm", ratio: 1, pad: 6 })}<p class="es-fine">Sem preços, notas ou fotos: o jogo não publica esses dados e o LEO OS não inventa. ${placeLine}</p></aside></div>
      <footer class="es-foot"><span class="es-logo sm">estadia</span><p>Guia de fã não oficial. Os nomes são de lugares do jogo, © Rockstar Games. ${A("about.lnd", "Sobre o LEO OS")}</p></footer></div>`,
      after(page) {
        const f = page.querySelector(".es-search"), cards = [...page.querySelectorAll(".es-card")], pins = [...page.querySelectorAll(".es-tm .tm-pin")];
        const run = () => {
          const q = norm(f.q.value.trim()), h = f.h.value, t = f.t.value, inn = f.in.checked; let n = 0;
          cards.forEach((c, i) => { const ok = (!q || c.dataset.n.includes(q)) && (!h || c.dataset.h === h) && (!t || c.dataset.t === t) && (!inn || c.dataset.in === "1"); c.hidden = !ok; if (pins[i]) pins[i].hidden = !ok; if (ok) n++; });
          page.querySelector(".es-count").innerHTML = `<b>${n}</b> ${n === 1 ? "lugar" : "lugares"}`; page.querySelector(".es-none").hidden = n > 0;
        };
        f.addEventListener("input", run); f.addEventListener("change", run);
        cards.forEach((c, i) => { c.addEventListener("pointerenter", () => pins[i]?.classList.add("hot")); c.addEventListener("pointerleave", () => pins[i]?.classList.remove("hot")); });
      } };
  },
});

/* ======================================================================
   DIÁRIO DE LEONIDA · diariodeleonida.lnd — jornal impresso; só a linha do tempo com fonte
   ====================================================================== */
const MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const dLong = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} de ${MES[m - 1]} de ${y}`; };
const DL_CONF = { OFFICIAL: "Confirmado pela Rockstar", REPORTED: "Segundo a imprensa", RUMOR: "Não confirmado" };
const dlStory = (t, cls = "") => `<article class="dl-st ${cls}"><p class="dl-k"><time>${dLong(t.date)}</time> · <span class="dl-c dl-${(t.conf || "REPORTED").toLowerCase()}">${DL_CONF[t.conf] || DL_CONF.REPORTED}</span></p><h2>${A("diariodeleonida.lnd/materia/" + U.slug(t.date + "-" + t.title), esc(t.title))}</h2><p>${esc(t.text)}</p><p class="dl-src">Fontes: ${srcs(t.src)}</p></article>`;
site("diariodeleonida.lnd", {
  name: "Diário de Leonida",
  fav: { bg: "#f4f1ea", fg: "#111", t: "D", font: "'UnifrakturMaguntia',Georgia,serif" },
  pages: () => [{ url: "diariodeleonida.lnd", title: "Diário de Leonida: notícias com fonte", text: "notícias jornal linha do tempo " + (L.timeline || []).map((t) => t.title + " " + t.text).join(" ") }, ...(L.timeline || []).map((t) => ({ url: "diariodeleonida.lnd/materia/" + U.slug(t.date + "-" + t.title), title: t.title + " · Diário de Leonida", text: t.text }))],
  render(path) {
    const TL = [...(L.timeline || [])].sort((a, b) => b.date.localeCompare(a.date));
    if (!TL.length) return null;
    const now = new Date(), today = `${["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"][now.getDay()]}, ${now.getDate()} de ${MES[now.getMonth()]} de ${now.getFullYear()}`;
    const mast = `<header class="dl-mast"><div class="dl-ear"><span>Só fatos com fonte</span><span>${esc(today)}</span></div>${A("diariodeleonida.lnd", "Diário de Leonida", "dl-name")}<div class="dl-rule"><span>Edição digital · Leonida</span><span>Arquivo de ${TL.length} notícias</span><span>Grátis</span></div></header>`;
    const foot = `<footer class="dl-foot"><p>O <i>Diário de Leonida</i> é um jornal de fã do LEO OS. Ele publica apenas a linha do tempo verificada da ${A("leonidapedia.lnd/linha-do-tempo", "Leonidapedia")}, cada nota com selo e fonte. Não tem afiliação com a Rockstar Games.</p></footer>`;
    const mm = M(), photo = mm && mm.gallery[15];
    if (path[0] === "materia") {
      const t = TL.find((x) => U.slug(x.date + "-" + x.title) === path[1]); if (!t) return null;
      return { title: t.title + " · Diário de Leonida", cls: "dl-page", html: `<div class="dl">${mast}<main class="dl-one">${dlStory(t, "dl-full")}<p>${A("diariodeleonida.lnd", "← Voltar à capa")}</p></main>${foot}</div>` };
    }
    const lead = TL.find((t) => t.title === "Lançamento") || TL[0], rest = TL.filter((t) => t !== lead);
    return { title: "Diário de Leonida", cls: "dl-page", html: `<div class="dl">${mast}
      <main class="dl-front"><div class="dl-lead"><p class="dl-k"><time>${dLong(lead.date)}</time> · <span class="dl-c dl-${lead.conf.toLowerCase()}">${DL_CONF[lead.conf]}</span></p><h1>${A("diariodeleonida.lnd/materia/" + U.slug(lead.date + "-" + lead.title), esc(lead.title))}</h1>
      ${photo ? `<figure class="dl-photo"><img src="${esc(photo.src)}" alt="${esc(photo.caption_pt)}" loading="lazy" decoding="async"><figcaption>Imagem ilustrativa: ${esc(photo.caption_pt)}. © Rockstar Games · ${X(photo.page, "fonte oficial")}</figcaption></figure>` : ""}
      <p class="dl-deck">${esc(lead.text)}</p><p class="dl-src">Fontes: ${srcs(lead.src)}</p></div>
      <aside class="dl-box"><h3>Ficha técnica</h3><dl>${(L.release || []).slice(0, 8).map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])} <span class="dl-c dl-${r[2].toLowerCase()}">${DL_CONF[r[2]] ? r[2] === "OFFICIAL" ? "Oficial" : r[2] === "RUMOR" ? "Rumor" : "Imprensa" : ""}</span></dd>`).join("")}</dl><p class="dl-src">Fontes na ${A("leonidapedia.lnd/jogo", "Leonidapedia")}</p>
      <div class="dl-rule2"></div><h3>Nossa regra</h3><p>Nenhuma notícia sem fonte. Rumores aparecem marcados como “não confirmado”.</p></aside>
      <div class="dl-cols">${rest.map((t) => dlStory(t)).join("")}</div></main>${foot}</div>` };
  },
});

/* ======================================================================
   CLUBE PLATINA · clubeplatina.lnd — portal de troféus em estilo gamer
   ====================================================================== */
const CP_CAT = { misc: "Geral", story: "História", side: "Paralelas", collectible: "Colecionáveis", activity: "Atividades", combat: "Combate" };
const CP_TYPE = { platinum: "Platina", gold: "Ouro", silver: "Prata", bronze: "Bronze" };
const cpSlug = (s) => String(s).toLowerCase().normalize("NFD").replace(new RegExp("[\\u0300-\\u036f]", "g"), "").replace(/[^a-z0-9]+/g, "-");
const CUP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M11 13h2v4h-2zM8 19h8v2H8z" fill="currentColor"/></svg>`;
site("clubeplatina.lnd", {
  name: "Clube Platina",
  fav: { bg: "#0a0b14", fg: "#3df5ff", t: "◆", font: "Orbitron,Archivo,sans-serif" },
  pages: () => { const P = window.LEO_PLAT; return [{ url: "clubeplatina.lnd", title: "Clube Platina: troféus de GTA VI", text: "troféus troféu conquistas platina achievements 100% guia " + (P ? P.trophies.map((t) => t.name + " " + t.desc_en).join(" ") : "") }]; },
  render(path) {
    const P = window.LEO_PLAT; if (!P) return null;
    const T = P.trophies, O = P.overview || {};
    const plat = T.find((t) => t.type === "platinum"), base = T.filter((t) => t.type !== "platinum");
    const got = U.st.get("trophies", {}) || {}, nGot = base.filter((t) => got[cpSlug(t.name)]).length;
    const cnt = (k) => T.filter((t) => t.type === k).length;
    const pct = base.length ? Math.round((nGot / base.length) * 100) : 0;
    const cats = [...new Set(T.map((t) => t.category))];
    const row = (t) => `<li class="cp-t cp-${t.type}${got[cpSlug(t.name)] ? " got" : ""}" data-ty="${t.type}" data-cat="${t.category}" data-n="${esc(norm(t.name + " " + t.desc_en + " " + t.pt))}"><span class="cp-cup" title="${CP_TYPE[t.type]}">${CUP}</span><div><h3>${esc(t.name)}${t.missable ? ` <em class="cp-miss">Perdível</em>` : ""}${got[cpSlug(t.name)] ? ` <em class="cp-ok">Seu</em>` : ""}</h3><p class="cp-en">${esc(t.desc_en)}</p><p>${esc(t.pt)}</p></div><span class="cp-meta"><b>${CP_TYPE[t.type]}</b><small>${CP_CAT[t.category] || esc(t.category)}</small>${t.src ? X(t.src, "guia") : ""}</span></li>`;
    return { title: "Clube Platina · GTA VI", cls: "cp-page", html: `<div class="cp">
      <header class="cp-head"><span class="cp-logo"><i aria-hidden="true"></i>CLUBE<b>PLATINA</b></span><nav>${[["agora", "Agora"], ["trofeus", "Troféus"], ["contadores", "Colecionáveis"], ["metas", "100%"]].map(([k, t]) => A("clubeplatina.lnd/" + k, t)).join("")}</nav></header>
      <section class="cp-hero"><div class="cp-plat"><span class="cp-glow" aria-hidden="true">${CUP}</span><div><p class="cp-k">Platina de Grand Theft Auto VI</p><h1>${esc(plat ? plat.name : "Platina")}</h1><p>${esc(plat ? plat.pt : "")}</p></div></div>
      </section>
      <section class="cp-ov"><dl>${[["Dificuldade", O.difficulty], ["Tempo", O.hours], ["Jogadas", O.playthroughs], ["Perdíveis", O.missables], ["Online", O.online_trophies], ["Cheats", O.cheats]].filter((x) => x[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl><p class="cp-src">Fontes: ${srcs(O.sources)}</p></section>
      <section class="cp-guide-wrap" id="cp-guia"><div class="cp-guide"></div></section>
      <footer class="cp-foot"><p>Comunidade de fã não oficial. Nomes dos troféus em inglês, como no jogo; resumos em português a partir dos guias citados.</p><p>${A("leoogle.lnd", "Leoogle")} · ${A("about.lnd", "Sobre o LEO OS")}</p></footer></div>`,
      after(page) {
        const el = page.querySelector(".cp-guide"); const api = window.APP_RENDER.progress(el, null, path[0] || "") || {};
        page._cleanup = () => api.destroy?.();
      } };
  },
});

/* ---------- diretório da LeoNet ---------- */
U.dir.push(
  { url: "visitevicecity.lnd", name: "Visite Vice City", desc: "Guia de turismo: bairros, onde ficar, comer e beber, com imagens oficiais." },
  { url: "estadia.lnd", name: "Estadia", desc: "Hotéis e prédios residenciais de Vice Beach e Vice City, com filtros e mapa." },
  { url: "diariodeleonida.lnd", name: "Diário de Leonida", desc: "Jornal com a linha do tempo de GTA VI. Só notícia com fonte." },
  { url: "clubeplatina.lnd", name: "Clube Platina", desc: "Os 55 troféus de GTA VI, colecionáveis e o seu progresso." },
  { url: "xero.lnd", name: "Xero Gas", desc: "Localizador dos postos Xero de Leonida." },
  { url: "fleeca.lnd", name: "Fleeca", desc: "Agências do banco Fleeca e o estádio Fleeca Field." },
  { url: "ammunation.lnd", name: "Ammu-Nation", desc: "As lojas Ammu-Nation no mapa de Leonida." },
);
}
