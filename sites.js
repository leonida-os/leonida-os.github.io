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
const hostOf = (u, i = 0) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return "fonte " + (i + 1); } };
const srcs = (s) => (Array.isArray(s) ? s : s ? [s] : []).map((u, i) => X(u, hostOf(u, i))).join(" · ");
const paras = (arr) => (Array.isArray(arr) ? arr : [arr]).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(DIA, "");

/* ---------- ads ---------- */
const ad = () => "";

/* ---------- sites ---------- */
const SITES = {};
const site = (host, def) => (SITES[host] = def);

/* ---------- favicons e nomes (cada site pode definir def.fav / def.name) ---------- */
const FAVS = {
  "leoogle.lnd": { bg: "#fff", fg: "#4285f4", t: "L", font: "Archivo,sans-serif" },
  "leonidapedia.lnd": { bg: "#f8f9fa", fg: "#202122", t: "L", font: "'Source Serif 4',Georgia,serif" },
  "casos.lnd": { bg: "#1b1030", fg: "#ffc861", t: "?", font: "Anton,sans-serif" },
  "about.lnd": { bg: "#111", fg: "#fff", t: "i", font: "'DM Sans',Archivo,sans-serif" },
};
const NAMES = { "leonidapedia.lnd": "Leonidapedia", "casos.lnd": "Investigações", "leoogle.lnd": "Leoogle", "about.lnd": "Sobre o LEO OS" };
const favOf = (host) => (SITES[host] && SITES[host].fav) || FAVS[host] || { bg: "#5a4a6e", fg: "#fff", t: String(host || "?")[0].toUpperCase() };
const fav = (host, cls = "fv") => { const f = favOf(host); return `<span class="${cls}" style="--fb:${esc(f.bg)};--ff:${esc(f.fg)};font-family:${esc(f.font || "Archivo,sans-serif")}" aria-hidden="true">${esc(f.t)}</span>`; };
const siteName = (host) => (SITES[host] && SITES[host].name) || NAMES[host] || host;

/* ---------- minimapa com os tiles reais (GTADB, CC BY 4.0) ---------- */
const P0 = (gx, gy) => [(gx + 16384) / 32, (16384 - gy) / 32];
const GTADB = "https://map.gtadb.org";
/* pts: [{x, y, label, n}] em coordenadas do jogo. o: {box:[x0,y0,x1,y1] em px do nível 0, z, cls, pad, ratio} */
function tmap(pts, o = {}) {
  const T = window.LEO_TILES || { 0: ["0_0"] };
  let box = o.box;
  if (!box) {
    const xy = pts.map((p) => P0(p.x, p.y));
    let x0 = Math.min(...xy.map((p) => p[0])), x1 = Math.max(...xy.map((p) => p[0])), y0 = Math.min(...xy.map((p) => p[1])), y1 = Math.max(...xy.map((p) => p[1]));
    const pad = o.pad ?? 14; x0 -= pad; x1 += pad; y0 -= pad; y1 += pad;
    const mn = o.min ?? 36; if (x1 - x0 < mn) { const c = (x0 + x1) / 2; x0 = c - mn / 2; x1 = c + mn / 2; } if (y1 - y0 < mn * 0.75) { const c = (y0 + y1) / 2; y0 = c - mn * 0.375; y1 = c + mn * 0.375; }
    const ratio = o.ratio || 4 / 3; let w = x1 - x0, h = y1 - y0;
    if (w / h < ratio) { const nw = h * ratio; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / ratio; y0 -= (nh - h) / 2; h = nh; }
    box = [x0, y0, x0 + w, y0 + h];
  }
  const [x0, y0, x1, y1] = box, bw = x1 - x0, bh = y1 - y0;
  let z = o.z;
  if (z == null) { const want = 700; z = 0; while (z < 4 && (bw * 2 ** z) < want) z++; }
  const has = new Set(T[z] || []), span = 1024 / 2 ** z;
  let imgs = "";
  for (let ty = Math.max(0, Math.floor(y0 / span)); ty <= Math.floor((y1 - 0.01) / span); ty++) for (let tx = Math.max(0, Math.floor(x0 / span)); tx <= Math.floor((x1 - 0.01) / span); tx++) {
    const k = ty + "_" + tx; if (!has.has(k)) continue;
    imgs += `<img src="tiles/${z}/${k}.jpg" alt="" loading="lazy" decoding="async" draggable="false" style="left:${((tx * span - x0) / bw) * 100}%;top:${((ty * span - y0) / bh) * 100}%;width:${(span / bw) * 100}%;height:${(span / bh) * 100}%">`;
  }
  const pins = pts.map((p, i) => { const [px, py] = P0(p.x, p.y); return `<button type="button" class="tm-pin" style="left:${((px - x0) / bw) * 100}%;top:${((py - y0) / bh) * 100}%" data-map="${p.x},${p.y}" data-label="${esc(p.label || "")}" title="${esc(p.label || "")}" aria-label="${esc((p.label || "Ponto") + ": abrir no mapa")}"><span>${esc(p.n ?? i + 1)}</span></button>`; }).join("");
  return `<div class="tm ${esc(o.cls || "")}" style="aspect-ratio:${bw.toFixed(2)}/${bh.toFixed(2)}">${imgs}${pins}<small class="tm-attr">Mapa: ${X(GTADB, "GTADB.ORG")} · CC BY 4.0</small></div>`;
}
/* lugares do mapa (map-places.js carrega depois: sempre ler na hora) */
const places = () => window.LEO_PLACES || [];
const where = (p) => [p[1], p[2]].filter(Boolean).join(", ") || "Leonida";
const mapBtn = (p, cls, label = "Ver no mapa") => `<button type="button" class="${cls}" data-map="${p[3]},${p[4]}" data-label="${esc(p[0])}">${label}</button>`;

/* ---------- Leoogle Maps: o mapa de Leonida vive dentro do Leoogle (sem app separado) ---------- */
const mapsUrl = (a) => {
  if (!a) return "leoogle.lnd/maps";
  if (typeof a === "string") return "leoogle.lnd/maps?" + (a.startsWith("LCF") ? "c=" : "r=") + encodeURIComponent(a);
  if (a.q) return "leoogle.lnd/maps?q=" + encodeURIComponent(a.q);
  if (Number.isFinite(a.x) && Number.isFinite(a.y)) return `leoogle.lnd/maps?x=${Math.round(a.x)}&y=${Math.round(a.y)}${a.z ? "&z=" + a.z : ""}${a.label ? "&l=" + encodeURIComponent(a.label) : ""}`;
  return "leoogle.lnd/maps";
};
window.LEO_HERE = {
  get: () => { try { return localStorage.getItem("leo:here") || ""; } catch { return ""; } },
  set: (id) => { try { if (id) localStorage.setItem("leo:here", id); else localStorage.removeItem("leo:here"); } catch { /* */ } },
};
function mapsPage(q) {
  const arg = (q.get("col") || q.get("poi") ? { col: q.get("col") || "", poi: q.get("poi") || "", r: q.get("r") || "", pend: q.get("pend") === "1" } : null) || q.get("c") || q.get("r") || (q.get("q") ? { q: q.get("q") } : q.get("x") ? { x: +q.get("x"), y: +q.get("y"), z: +q.get("z") || 14, label: q.get("l") || "" } : null) || (window.LEO_HERE.get() || null);
  const t = q.get("l") || q.get("q") || "";
  return { title: (t ? t + " · " : "") + "Leoogle Maps", cls: "lgm-page", html: '<div class="lgm"></div>',
    after(page) { const el = page.querySelector(".lgm"); const api = window.APP_RENDER.map(el, null, arg) || {}; page._mapApi = api; page._cleanup = () => { api.destroy?.(); page._mapApi = null; }; } };
}
/* ---------- Leoogle ---------- */
const LG = ["#4285f4", "#ea4335", "#fbbc05", "#4285f4", "#34a853", "#ea4335", "#fbbc05"];
const lbLogo = (sm) => `<span class="lb-logo${sm ? " sm" : ""}" aria-label="Leoogle">${[..."Leoogle"].map((c, i) => `<i style="color:${LG[i]}">${c}</i>`).join("")}</span>`;
const SRCH = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m15.5 15.5 5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const lbForm = (q = "", big) => `<form class="lb-q${big ? " big" : ""}" data-search role="search"><span class="lb-qi">${SRCH}</span><input name="q" value="${esc(q)}" aria-label="Buscar na LeoNet" placeholder="${big ? (matchMedia("(max-width:420px)").matches ? "Pesquise ou digite um .lnd" : "Pesquise no Leoogle ou digite um endereço .lnd") : ""}" autocomplete="off" spellcheck="false"><button aria-label="Buscar">${big ? "Buscar" : SRCH}</button></form>`;
const POP = ["Vice City", "hotel abandonado", "Fleeca", "farol", "troféus", "lançamento", "Port Gellhorn"];

site("leoogle.lnd", {
  name: "Leoogle",
  fav: { bg: "#fff", fg: "#4285f4", t: "L", font: "Archivo,sans-serif" },
  pages: () => window.LEO_LOCAL_PAGES?.() || [],
  render(path, q) {
    if (path[0] === "busca") return searchPage(q.get("q") || "", q.get("t") || "");
    if (path[0] === "maps") return mapsPage(q);
    if (path[0] === "novidades" && window.LEO_UPD) return window.LEO_UPD.page(lbLogo, lbForm);
    if (path[0] === "local" && window.LEO_LOCAL_PAGE) return window.LEO_LOCAL_PAGE(path[1] || "", lbLogo, lbForm);
    return { title: "Leoogle", cls: "lb-page", html: `<div class="lb lb-home">
      <nav class="lb-top">${A("leoogle.lnd/novidades", "Novidades")}${A("leoogle.lnd/busca?q=Vice%20City&t=img", "Imagens")}${A("leoogle.lnd/maps", "Maps")}${A("leolinks.lnd", "Todos os sites")}${A("about.lnd", "Sobre")}</nav>
      <div class="lb-hero">${lbLogo()}${lbForm("", true)}
      <div class="lb-btns"><button type="button" class="lb-b" data-lb-go>Pesquisa Leoogle</button><button type="button" class="lb-b" data-lb-lucky>Estou com sorte</button></div>
      ${(() => { const h = window.LEO_HERE.get(), r = (LEO.regions || []).find((x) => x.id === h); return r ? `<p class="lb-here"><span class="lb-pin" aria-hidden="true"></span>Você está em <b>${esc(r.name)}</b> · ${A("leoogle.lnd/local/" + r.id, "o que corre por aqui")} · ${A("leoogle.lnd/maps?r=" + r.id, "mapa da região")}</p>` : ""; })()}<p class="lb-pop">${window.LEO_HERE.get() ? "Mudou de lugar?" : "Onde você está no jogo?"} ${(LEO.regions || []).map((r) => A("leoogle.lnd/local/" + r.id, esc(r.name), r.id === window.LEO_HERE.get() ? "on" : "")).join("")}</p>${window.LEO_UPD ? `<p class="lb-upd">Novidades da semana: ${A("leoogle.lnd/novidades", esc(window.LEO_UPD.latest().t) + " →")}</p>` : ""}</div>
      ${(() => { const t = window.LEO_TODAY?.(); if (!t) return ""; const c = (k, x, lbl) => x ? A(x.arg, `<small>${lbl}</small><b>${esc(x.head)}</b><span>${esc(x.text)}</span>`, "lb-td lb-td-" + k) : ""; return `<section class="lb-today" aria-label="Hoje em Leonida"><h2>Hoje em Leonida</h2><div>${c("r", t.rumor, "Boato do dia" + (t.rumor?.where ? " · " + esc(t.rumor.where) : ""))}${c("p", t.person, "Quem é")}${c("n", t.num, "Em números")}</div></section>`; })()}
      <section class="lb-tiles" aria-label="Sites da LeoNet"><ul>${(window.LEO_PUBLIC || []).map(([u, n]) => `<li>${A(u, `${fav(u.split("/")[0], "fv lb-fv")}<span>${esc(n)}</span>`)}</li>`).join("")}</ul></section>
      <footer class="lb-foot"><span>Leonida</span><span>${A("about.lnd", "Projeto de fã não oficial")} · sem afiliação com a Rockstar Games · ${A("leonidapedia.lnd/fontes", "Fontes")}</span></footer></div>`,
      after(page, nav) {
        const f = page.querySelector(".lb-q");
        page.querySelector("[data-lb-go]").onclick = () => f.requestSubmit();
        page.querySelector("[data-lb-lucky]").onclick = () => { const v = f.q.value.trim() || POP[Math.floor(Math.random() * POP.length)]; const r = rank(v); nav.go(r.length ? r[0].p.url : "leoogle.lnd/busca?q=" + encodeURIComponent(v)); };
      } };
  },
});
const DIRECTORY = [
  { url: "leoogle.lnd", name: "Leoogle", desc: "O buscador da LeoNet. Diga onde você está e veja o que corre por lá." },
  { url: "leoogle.lnd/maps", name: "Leoogle Maps", desc: "Lojas, serviços, colecionáveis e os lugares dos mistérios." },
  { url: "agora.lnd", name: "Agora", desc: "O que fazer onde você está, com o que ainda falta." },
  { url: "wavelength.lnd/historico", name: "Histórico", desc: "Os sites por onde você já passou." },
  { url: "leonidapedia.lnd", name: "Leonidapedia", desc: "A enciclopédia de Leonida. Tudo o que se sabe, com selo de confiança e fonte." },
  { url: "leonidapedia.lnd/fontes", name: "Fontes", desc: "Todas as referências usadas neste sistema." },
  { url: "about.lnd", name: "Sobre o LEO OS", desc: "O que é este projeto e de onde vêm os dados." },
];

/* ---------- about ---------- */
site("about.lnd", {
  name: "Sobre o LEO OS",
  pages: () => [{ url: "about.lnd", title: "Sobre o LEO OS · aviso legal", text: "projeto de fã não oficial Rockstar Games Take-Two direitos imagens oficiais política mapa GTADB CC BY 4.0 selos privacidade" }],
  render() {
    const sec = [
      ["projeto", "O projeto", `<p>O <b>LEO OS</b> é um projeto de fã, não comercial, que reúne o que se sabe de verdade sobre Leonida, o estado de <i>Grand Theft Auto VI</i>. A ${A("leonidapedia.lnd", "Leonidapedia")} traz os fatos, cada um com selo de confiança e link para a fonte. Os mistérios do jogo ficam espalhados pelos sites da LeoNet, como fóruns, blogs e classificados. Os autores desses sites são personagens fictícios, mas cada pista vem de guias publicados, citados no rodapé.</p><p>Os sites da LeoNet (o “.lnd” do endereço) são vitrines feitas por fãs. Eles só mostram dados reais: lugares do mapa de fãs, material oficial e fatos de imprensa e guias, sempre com a origem.</p>`],
      ["marcas", "Marcas e direitos", `<p><b>Sem afiliação, patrocínio ou aprovação da Rockstar Games ou da Take-Two Interactive.</b> Grand Theft Auto, GTA VI, Leonida e as marcas do jogo (Xero, Fleeca, Bean Machine, Ammu-Nation e outras) pertencem aos seus donos. Os sites de marca da LeoNet não são oficiais e usam apenas tipografia e cor, nunca os logotipos do jogo.</p>`],
      ["imagens", "Imagens oficiais", `<p>Imagens oficiais © Rockstar Games, usadas sem fins lucrativos conforme a ${window.LEO_MEDIA ? X(window.LEO_MEDIA.policy, "política da Rockstar para material dos jogos") : "política da Rockstar para material dos jogos"}, sempre com crédito e link para a página de origem.</p><p>As fotos de papel de parede não oficiais são ilustrações originais geradas por IA, não imagens do jogo.</p>`],
      ["mapa", "Mapa e lugares", `<p>O mapa e a lista de lugares usam a reconstrução de fãs ${X(GTADB, "GTA VI Map Tiles &amp; Landmarks Data — GTADB.ORG &amp; GTA VI Mapping Community")}, licença ${X("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}, recortada e reagrupada. Nomes e posições podem diferir do jogo.</p>`],
      ["selos", "Selos de confiança", `<dl class="ab-dl"><dt>${badge("OFFICIAL")}</dt><dd>Material publicado pela própria Rockstar.</dd><dt>${badge("REPORTED")}</dt><dd>Imprensa, wikis e guias de referência.</dd><dt>${badge("RUMOR")}</dt><dd>Não confirmado. Aparece marcado como tal.</dd></dl>`],
      ["privacidade", "Privacidade", `<p>Notas, favoritos e progresso ficam salvos só no seu navegador. Nenhum dado é enviado a servidor algum.</p>`],
      ["sites", "Sites da LeoNet", `<p>A lista de todos os sites fica no ${A("leolinks.lnd", "LeoLinks")}.</p>`],
    ];
    return { title: "Sobre o LEO OS", cls: "ab-page", html: `<div class="ab">
      <header class="ab-head"><span class="ab-mark">LEO<i>/</i>OS</span><nav>${A("leoogle.lnd", "Leoogle")}${A("leonidapedia.lnd", "Leonidapedia")}${A("leonidapedia.lnd/fontes", "Fontes")}</nav></header>
      <div class="ab-wrap"><aside class="ab-toc"><p>Nesta página</p>${sec.map(([id, t]) => `<a href="#" data-ab="${id}">${t}</a>`).join("")}</aside>
      <main class="ab-main"><p class="ab-kick">Projeto e aviso legal</p><h1>Um sistema de fã sobre Leonida, feito com fontes.</h1><p class="ab-lede">Projeto não oficial e sem fins lucrativos. Última revisão do texto: dezembro de 2026.</p>
      ${sec.map(([id, t, h]) => `<section id="ab-${id}" class="ab-sec"><h2>${t}</h2>${h}</section>`).join("")}</main></div>
      <footer class="ab-foot">LEO OS · projeto de fã · Grand Theft Auto © Rockstar Games / Take-Two Interactive</footer></div>`,
      after(page) { page.querySelector(".ab-toc").onclick = (e) => { const a = e.target.closest("[data-ab]"); if (!a) return; e.preventDefault(); page.querySelector("#ab-" + a.dataset.ab)?.scrollIntoView({ behavior: "smooth", block: "start" }); }; } };
  },
});

/* ---------- busca ---------- */
function allPages() {
  const out = [];
  for (const [host, s] of Object.entries(SITES)) if (s.pages) { try { for (const p of s.pages()) out.push({ ...p, host }); } catch (e) { console.error(e); } }
  return out;
}
function rank(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return allPages().map((p) => { const t = norm(p.title), b = norm(p.text); let s = 0; for (const w of terms) { if (t.includes(w)) s += 5; if (b.includes(w)) s += 1 + Math.min(3, b.split(w).length - 2); else if (!t.includes(w)) s -= 4; } return { p, s }; }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 30);
}
let VOCAB = null;
const lev = (a, b) => { const m = a.length, n = b.length; if (Math.abs(m - n) > 2) return 9; let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; };
function didYouMean(q) {
  if (!VOCAB) { VOCAB = new Map(); const add = (s) => String(s).split(/[^\p{L}\p{N}'-]+/u).forEach((w) => { if (w.length > 3) { const k = norm(w); if (!VOCAB.has(k)) VOCAB.set(k, w.toLowerCase()); } }); allPages().forEach((p) => add(p.title)); places().forEach((p) => add(p[0] + " " + p[1] + " " + p[2])); (L.people || []).forEach((p) => add(p.name)); }
  const all = allPages().map((p) => norm(p.title + " " + p.text)).join(" ");
  let changed = false;
  const out = norm(q).split(/\s+/).filter(Boolean).map((w) => {
    if (w.length < 4 || all.includes(w)) return w;
    let best = null, bd = 3; for (const [k, v] of VOCAB) { const d = lev(w, k); if (d < bd) { bd = d; best = v; } }
    if (best && bd <= (w.length > 6 ? 2 : 1)) { changed = true; return best; } return w;
  });
  return changed ? out.join(" ") : "";
}
function images() {
  const M = window.LEO_MEDIA; if (!M) return [];
  const R = (L.regions || []), P = (L.people || []);
  return [
    ...Object.entries(M.regions).map(([id, m]) => ({ src: m.src, alt: m.alt, page: m.page, url: "leonidapedia.lnd/regioes/" + id, k: (R.find((r) => r.id === id)?.name || id) + " " + m.alt })),
    ...Object.entries(M.people).map(([id, m]) => ({ src: m.src, alt: m.alt, page: m.page, url: "leonidapedia.lnd/personagens/" + id, k: (P.find((p) => p.id === id)?.name || id) + " " + m.alt })),
    ...M.gallery.map((g) => ({ src: g.src, alt: g.caption_pt, page: g.page, url: "leonidapedia.lnd/galeria", k: g.caption_pt })),
  ];
}
const matchAll = (terms, s) => { const n = norm(s); return terms.every((w) => n.includes(w)); };
const crumbs = (url) => { const [h, ...rest] = url.split("?")[0].split("/"); return `<span class="lb-cr"><b>${esc(siteName(h))}</b><span>${esc(h)}${rest.filter(Boolean).map((r) => " › " + esc(r)).join("")}</span></span>`; };
function hilite(text, terms) {
  let h = esc(text);
  for (const w of terms) { if (w.length < 3 || ["amp", "quot", "039"].includes(w)) continue; const re = new RegExp("(" + w.replace(/[.*+?^{}()|[\]\\]/g, "\\$&").split("").map((c) => { const m = { a: "[aáàâã]", e: "[eéê]", i: "[ií]", o: "[oóôõ]", u: "[uúü]", c: "[cç]" }; return m[c] || c; }).join("") + ")", "gi"); h = h.replace(re, "<b>$1</b>"); }
  return h;
}
function panel(terms) {
  if (!terms.length) return "";
  const M = window.LEO_MEDIA || { regions: {}, people: {}, img: () => "", creditLine: () => "" };
  const r = (L.regions || []).find((x) => terms.some((w) => w.length > 3 && norm(x.name).includes(w)));
  if (r) return `<aside class="lb-kp">${M.img("regions", r.id, { cls: "lb-kp-img" })}<div class="lb-kp-b"><h2>${esc(r.name)}</h2><p class="lb-kp-s">Região de Leonida · inspirada em ${esc(r.inspo)}</p><p class="lb-kp-t">“${esc(r.tag)}” <span>(${esc(r.tagPt)})</span> ${badge("OFFICIAL")}</p><p>${esc(r.desc)}</p><p class="lb-kp-src">${srcs(r.src)}</p>${M.creditLine(M.regions[r.id])}<p class="lb-kp-acts">${A("leonidapedia.lnd/regioes/" + r.id, "Leonidapedia")} <button type="button" data-mapq="${esc(r.id)}">Abrir no mapa</button></p></div></aside>`;
  const p = (L.people || []).find((x) => terms.some((w) => w.length > 3 && norm(x.name).split(" ").includes(w)));
  if (p) return `<aside class="lb-kp">${M.img("people", p.id, { cls: "lb-kp-img" })}<div class="lb-kp-b"><h2>${esc(p.name)}</h2><p class="lb-kp-s">${esc(p.role)}${p.voice ? " · voz: " + esc(p.voice) : ""}</p><p>${esc(p.bio)}</p><p class="lb-kp-src">${srcs(p.src)}</p>${M.creditLine(M.people[p.id])}<p class="lb-kp-acts">${A("leonidapedia.lnd/personagens/" + p.id, "Leonidapedia")}</p></div></aside>`;
  return "";
}
function searchPage(q, tab) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  const res = rank(q);
  const pl = [];
  const poiPl = () => { const P = window.LEO_POIS; return P ? P.list.filter((p) => p[4] != null).map((p) => [p[1], p[2] || "", P.cats[p[0]][0] + (p[7] ? " · bairro aprox." : ""), p[4], p[5], p[0]]) : []; };
  if (terms.length) for (const p of poiPl().concat(places())) { if (!matchAll(terms, p[0] + " " + p[1] + " " + p[2])) continue; if (pl.some((o) => o[0] === p[0] && Math.hypot(o[3] - p[3], o[4] - p[4]) < 400)) continue; pl.push(p); }
  pl.sort((a, b) => (matchAll(terms, b[0]) ? 1 : 0) - (matchAll(terms, a[0]) ? 1 : 0));
  const imAll = images(), im = terms.length ? imAll.filter((i) => matchAll(terms, i.k)) : [];
  const dym = res.length < 3 ? didYouMean(q) : "";
  const T = (id, label, n) => A("leoogle.lnd/busca?q=" + encodeURIComponent(q) + (id ? "&t=" + id : ""), `${label}${n != null ? ` <small>${n}</small>` : ""}`, "lb-tab" + ((tab || "") === id ? " on" : ""));
  const head = `<header class="lb-rh">${A("leoogle.lnd", lbLogo(true), "lb-home-l")}${lbForm(q)}</header><nav class="lb-tabs">${T("", "Tudo")}${T("img", "Imagens", im.length)}${T("mapa", "Mapa", pl.length)}</nav>`;
  const dymHtml = dym ? `<p class="lb-dym">Você quis dizer: ${A("leoogle.lnd/busca?q=" + encodeURIComponent(dym) + (tab ? "&t=" + tab : ""), `<b><i>${esc(dym)}</i></b>`)}</p>` : "";
  const snip = (text) => { const b = norm(text); const i = Math.max(0, b.indexOf(terms[0] || "") - 60); return hilite((i ? "… " : "") + text.slice(i, i + 190), terms) + "…"; };
  const imgTile = (i) => `<figure class="lb-im">${A(i.url, `<img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" decoding="async">`)}<figcaption>${esc(i.alt)}<small>© Rockstar Games · ${X(i.page, "origem")}</small></figcaption></figure>`;
  const plRow = (p) => `<li><span class="lb-pl-n">${esc(p[0])}</span><span class="lb-pl-w">${esc(where(p))}</span>${mapBtn(p, "lb-pl-b", "Abrir no mapa")}</li>`;
  let body;
  if (!terms.length) {
    return { title: "Leoogle", cls: "lb-page", html: `<div class="lb lb-res"><header class="lb-rh">${A("leoogle.lnd", lbLogo(true), "lb-home-l")}${lbForm("")}</header><div class="lb-body"><div class="lb-empty lb-noq"><p><b>O que você quer encontrar em Leonida?</b></p><p>Digite na barra acima um lugar, personagem, rádio, veículo ou boato. Ou comece por aqui:</p><p class="lb-chips">${POP.slice(0, 6).map((s) => A("leoogle.lnd/busca?q=" + encodeURIComponent(s), esc(s), "lb-chip")).join("")}</p></div></div><footer class="lb-foot"><span>Leonida</span><span>${A("about.lnd", "Sobre")} · ${A("leonidapedia.lnd/fontes", "Fontes")}</span></footer></div>`,
      after(page) { page.querySelector(".lb-rh input")?.focus(); } };
  }
  if (tab === "img") {
    const list = im.length ? im : imAll;
    body = `${dymHtml}<p class="lb-count">${im.length ? `${im.length} imagem${im.length > 1 ? "ns" : ""} oficiais` : `Nenhuma imagem para “${esc(q)}”. Mostrando a galeria oficial completa.`}</p><div class="lb-img-grid">${list.map(imgTile).join("")}</div><p class="lb-note">Imagens © Rockstar Games, de ${X("https://www.rockstargames.com/VI", "rockstargames.com/VI")}, usadas conforme a política da Rockstar.</p>`;
  } else if (tab === "mapa") {
    const top = pl.slice(0, 40);
    body = `${dymHtml}<p class="lb-count">${pl.length ? `${pl.length} lugar${pl.length > 1 ? "es" : ""} no mapa de fãs${pl.length > top.length ? ` (mostrando ${top.length})` : ""}` : `Nenhum lugar com “${esc(q)}” no mapa.`}</p>${top.length ? `<div class="lb-map-wrap">${tmap(top.map((p, i) => ({ x: p[3], y: p[4], label: p[0], n: i + 1 })), { cls: "lb-tm" })}<ol class="lb-pl">${top.map(plRow).join("")}</ol></div>` : ""}<p class="lb-note">Lugares: ${X(GTADB, "GTA VI Landmarks Data — GTADB.ORG")}, CC BY 4.0. Reconstrução de fãs: pode diferir do jogo.</p>`;
  } else {
    body = `${dymHtml}<p class="lb-count">${res.length ? `Cerca de ${res.length} resultado${res.length > 1 ? "s" : ""}` : terms.length ? `Nenhuma página encontrada para “${esc(q)}”.` : "Digite algo para buscar."}</p>
    <div class="lb-cols"><div class="lb-main">
    ${pl.length ? `<section class="lb-box"><h3>Lugares no mapa</h3><ol class="lb-pl">${pl.slice(0, 4).map(plRow).join("")}</ol>${pl.length > 4 ? A("leoogle.lnd/busca?q=" + encodeURIComponent(q) + "&t=mapa", `Ver os ${pl.length} lugares →`, "lb-more") : ""}</section>` : ""}
    <ol class="lb-list">${res.map(({ p }, i) => `${i === 2 && im.length ? `<li class="lb-box"><h3>Imagens</h3><div class="lb-strip">${im.slice(0, 5).map((x) => A(x.url, `<img src="${esc(x.src)}" alt="${esc(x.alt)}" loading="lazy" decoding="async">`)).join("")}</div>${A("leoogle.lnd/busca?q=" + encodeURIComponent(q) + "&t=img", "Ver todas as imagens →", "lb-more")}</li>` : ""}<li class="lb-r">${A(p.url, `<span class="lb-src">${fav(p.host, "fv lb-fv")}${crumbs(p.url)}</span><h3>${esc(p.title)}</h3>`)}<p>${snip(p.text)}</p></li>`).join("")}</ol>
    ${!res.length && terms.length ? `<div class="lb-empty"><p>Sugestões:</p><ul><li>Confira a ortografia.</li><li>Tente termos mais gerais, como ${POP.slice(0, 3).map((s) => A("leoogle.lnd/busca?q=" + encodeURIComponent(s), esc(s))).join(", ")}.</li></ul></div>` : ""}
    </div>${panel(terms)}</div>`;
  }
  return { title: `${q} · Leoogle`, cls: "lb-page", html: `<div class="lb lb-res">${head}<div class="lb-body">${body}</div><footer class="lb-foot"><span>Leonida</span><span>${A("about.lnd", "Sobre")} · ${A("leonidapedia.lnd/fontes", "Fontes")}</span></footer></div>`,
    after(page) { page.querySelectorAll("[data-mapq]").forEach((b) => (b.onclick = () => window.OS.open("map", b.dataset.mapq))); } };
}

/* ---------- browser app ---------- */
/* busca vazia: em vez de não fazer nada, avisa no próprio campo */
window.LEO_NUDGE = (box, input, msg = "Digite algo para pesquisar") => {
  if (!input) return;
  if (!input.dataset.ph) input.dataset.ph = input.placeholder;
  input.placeholder = msg; input.value = ""; input.focus();
  box.classList.remove("need"); void box.offsetWidth; box.classList.add("need");
  clearTimeout(box._nt); box._nt = setTimeout(() => { box.classList.remove("need"); input.placeholder = input.dataset.ph; }, 2200);
};
window.LEO_SITES = SITES;
window.LEO_SITE = site;
window.LEO_UTIL = { mapsUrl, A, X, badge, srcs, paras, ad, slug, st, allPages, dir: DIRECTORY, fav, favOf, siteName, tmap, places, where, mapBtn, norm, GTADB };
const HOME = "leoogle.lnd";
const BOOKMARKS = [["leoogle.lnd", "Leoogle"], ["agora.lnd", "Agora"], ["leoogle.lnd/maps", "Leoogle Maps"], ["leolinks.lnd", "LeoLinks"], ["leonidapedia.lnd", "Leonidapedia"], ["visitevicecity.lnd", "Visite Vice City"], ["diariodeleonida.lnd", "Diário de Leonida"], ["clubeplatina.lnd", "Clube Platina"], ["estadia.lnd", "Estadia"], ["leonidaoculta.lnd", "Leonida Oculta"]];
window.APP_RENDER = window.APP_RENDER || {};
window.APP_RENDER.browser = (body, win, start) => {
  const tabs = []; let cur = null;
  const favs = () => st.get("favs", []);
  body.innerHTML = `<div class="br"><div class="br-tabs" role="tablist"></div><div class="br-bar">
    <button data-b="back" aria-label="Voltar">${ICON.back}</button><button data-b="fwd" aria-label="Avançar">${ICON.fwd}</button><button data-b="reload" aria-label="Recarregar">${ICON.reload}</button><button data-b="home" aria-label="Página inicial">${ICON.home}</button>
    <form class="br-addr"><span class="br-lock">${ICON.lock}</span><input aria-label="Endereço" autocomplete="off" spellcheck="false"></form>
    <button data-b="find" aria-label="Procurar na página (Ctrl+F)" title="Procurar na página (Ctrl+F)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg></button><button data-b="hist" aria-label="Histórico" title="Histórico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/></svg></button><button data-b="fav" aria-label="Favoritar">${ICON.star}</button></div>
    <form class="br-find" hidden><input aria-label="Procurar na página" placeholder="Procurar na página" autocomplete="off" spellcheck="false"><span class="br-fn"></span><button type="button" data-fd="-1" aria-label="Anterior">↑</button><button type="button" data-fd="1" aria-label="Próximo">↓</button><button type="button" data-fd="x" aria-label="Fechar">✕</button></form>
    <div class="br-bm"><div class="br-bms"></div><button type="button" class="br-more" aria-label="Mais favoritos" aria-haspopup="true" title="Mais favoritos" hidden>»</button><div class="br-bmenu" role="menu" hidden></div></div>
    <div class="br-load"><i></i></div><div class="br-page" tabindex="-1"></div>
    <nav class="br-tb" aria-label="Navegação"><button data-b="back" aria-label="Voltar">${ICON.back}</button><button data-b="fwd" aria-label="Avançar">${ICON.fwd}</button><button data-b="fav" aria-label="Favoritar">${ICON.star}</button><button data-b="bms" aria-label="Favoritos e histórico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z"/><path d="M12 6v13.5"/></svg></button><button data-b="tabs" aria-label="Abas"><span class="br-tbn">1</span></button></nav>
    <div class="br-sheet" hidden><div class="br-sh"><div class="br-shh"><b></b><button type="button" data-b="shx">OK</button></div><div class="br-shb"></div></div></div></div>`;
  const page = body.querySelector(".br-page"), input = body.querySelector(".br-addr input"), load = body.querySelector(".br-load"), strip = body.querySelector(".br-tabs");
  const bmBar = body.querySelector(".br-bms"), bmMore = body.querySelector(".br-more"), bmMenu = body.querySelector(".br-bmenu");
  /* todos os sites públicos (lista do LeoLinks) + os favoritos do usuário; o que não cabe vai para o menu » */
  const bmFit = () => {
    const btns = [...bmBar.children]; btns.forEach((b) => (b.hidden = false)); bmMore.hidden = true;
    const W = bmBar.clientWidth; if (!W) return;
    const over = btns.filter((b) => b.offsetLeft + b.offsetWidth > W + 1);
    if (!over.length) { bmMenu.innerHTML = ""; return; }
    bmMore.hidden = false; const W2 = bmBar.clientWidth;
    const out = btns.filter((b) => b.offsetLeft + b.offsetWidth > W2 + 1);
    out.forEach((b) => (b.hidden = true));
    bmMenu.innerHTML = out.map((b) => b.outerHTML.replace(" hidden=\"\"", "").replace("<button ", '<button role="menuitem" ')).join("");
  };
  const drawFavs = () => {
    const seen = new Set(), list = [];
    for (const [u, n] of [...BOOKMARKS, ...(window.LEO_PUBLIC || []), ["leolinks.lnd", "LeoLinks"]]) if (!seen.has(u)) { seen.add(u); list.push([u, n, ""]); }
    for (const f of favs()) if (!seen.has(f.url) && window.LEO_SITES?.[String(f.url).split(/[/?#]/)[0]]) { seen.add(f.url); list.push([f.url, f.title.split(" · ")[0].slice(0, 22), "★ "]); }
    bmBar.innerHTML = list.map(([u, n, s]) => `<button type="button" data-bm="${esc(u)}" title="${esc(u)}">${s ? s : fav(u.split("/")[0], "fv br-fv")}${esc(n)}</button>`).join("");
    bmMenu.hidden = true; requestAnimationFrame(bmFit);
  };
  if (window.ResizeObserver) new ResizeObserver(() => bmFit()).observe(bmBar);
  bmMore.onclick = (e) => { e.stopPropagation(); bmMenu.hidden = !bmMenu.hidden; bmMore.setAttribute("aria-expanded", !bmMenu.hidden); };
  document.addEventListener("pointerdown", (e) => { if (!bmMenu.hidden && !e.target.closest(".br-bmenu,.br-more")) bmMenu.hidden = true; });
  const sheet = body.querySelector(".br-sheet");
  const sheetOpen = (kind) => {
    const h = sheet.querySelector(".br-shh b"), bd = sheet.querySelector(".br-shb");
    if (kind === "tabs") {
      h.textContent = tabs.length + (tabs.length === 1 ? " aba" : " abas");
      bd.innerHTML = `<div class="br-tgrid">${tabs.map((t, i) => `<div class="br-tcard${t === cur ? " on" : ""}" data-tab="${i}" role="button" tabindex="0"><span class="br-tct">${t.host ? fav(t.host, "fv br-fv") : ""}<b>${esc(t.title)}</b></span><small>${esc(t.hist[t.idx] || "")}</small><button type="button" data-tx="${i}" aria-label="Fechar aba">✕</button></div>`).join("")}</div><button type="button" class="br-shnew" data-b="newtab">+ Nova aba</button>`;
    } else {
      h.textContent = "Favoritos";
      bd.innerHTML = `<div class="br-shl">${[...bmBar.children].map((b) => b.outerHTML.replace(' hidden=""', "")).join("")}</div><div class="br-sha"><button type="button" data-b="hist">Histórico</button><button type="button" data-b="find">Procurar na página</button></div>`;
    }
    sheet.dataset.k = kind; sheet.hidden = false;
  };
  const sheetClose = () => { sheet.hidden = true; };
  const drawTabs = () => { const tn = body.querySelector(".br-tbn"); if (tn) tn.textContent = tabs.length; if (!sheet.hidden && sheet.dataset.k === "tabs") sheetOpen("tabs"); strip.innerHTML = tabs.map((t, i) => `<div class="br-tab ${t === cur ? "on" : ""}" role="tab" aria-selected="${t === cur}" data-tab="${i}" title="${esc(t.title)}">${t.host ? fav(t.host, "fv br-fv") : ""}<span>${esc(t.title)}</span><button data-tx="${i}" aria-label="Fechar aba">${ICON.close}</button></div>`).join("") + `<button class="br-newtab" data-b="newtab" aria-label="Nova aba">${ICON.tab}</button>`; };
  drawFavs();
  function resolve(raw) {
    const u = String(raw || HOME).trim().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/^gator\.lnd/, "leoogle.lnd");
    if (!u.includes(".") || /\s/.test(u)) return "leoogle.lnd/busca?q=" + encodeURIComponent(raw);
    return u;
  }
  function show(url, keepScroll) {
    const [hp, qs] = url.split("?");
    const parts = hp.split("/").filter(Boolean);
    const host = parts.shift();
    const s = SITES[host];
    try { page._cleanup?.(); } catch (e) { console.error(e); } page._cleanup = null;
    let r;
    try { r = s ? s.render(parts, new URLSearchParams(qs || ""), nav) : null; } catch (e) { console.error(e); r = null; }
    if (!r) r = notFound(url, !!s);
    page.className = "br-page " + (r.cls || (s && s.cls) || "");
    page.innerHTML = r.html;
    page.scrollTop = keepScroll ? cur.scroll || 0 : 0;
    input.value = url;
    cur.title = (r.title || url).split(" · ")[0]; cur.host = s ? host : "";
    win.title((r.title || url) + " — Wavelength");
    body.querySelectorAll('[data-b="fav"]').forEach((x) => x.classList.toggle("on", favs().some((f) => f.url === url)));
    body.querySelectorAll('[data-b="back"]').forEach((x) => (x.disabled = cur.idx <= 0));
    body.querySelectorAll('[data-b="fwd"]').forEach((x) => (x.disabled = cur.idx >= cur.hist.length - 1));
    r.after?.(page, nav);
    drawTabs();
    findClose();
    saveSession(); if (!keepScroll) { const h = st.get("hist", []); if (!h.length || h[0].u !== url) { h.unshift({ u: url, t: cur.title, d: Date.now() }); st.set("hist", h.slice(0, 300)); } }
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
  const closed = [];
  function askClose() {
    if (body.querySelector(".br-dlg")) return;
    const d = document.createElement("div"); d.className = "br-dlg";
    d.innerHTML = `<div class="br-dlg-box" role="alertdialog" aria-modal="true" aria-labelledby="brdlgt"><b id="brdlgt">Fechar o navegador?</b><p>Esta é a última aba aberta. Fechar a aba fecha o navegador.</p><div><button type="button" class="br-dlg-no">Cancelar</button><button type="button" class="br-dlg-yes">Fechar</button></div></div>`;
    body.appendChild(d); const yes = d.querySelector(".br-dlg-yes"); yes.focus();
    const end = (ok) => { d.remove(); if (ok) { cur.hist = []; cur.idx = -1; saveSession(); window.OS.close?.("browser"); } };
    d.querySelector(".br-dlg-no").onclick = () => end(false); yes.onclick = () => end(true);
    d.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); end(false); } });
    d.addEventListener("click", (e) => { if (e.target === d) end(false); });
  }
  function closeTab(i) {
    if (tabs.length === 1) { askClose(); return; }
    setTimeout(saveSession, 0);
    if (tabs[i]?.hist.length) { closed.push(tabs[i]); if (closed.length > 10) closed.shift(); }
    const wasCur = tabs[i] === cur; tabs.splice(i, 1);
    if (wasCur) { cur = tabs[Math.min(i, tabs.length - 1)]; show(cur.hist[cur.idx], true); } else drawTabs();
  }
  const nav = { go, reload: () => show(cur.hist[cur.idx], true), current: () => cur.hist[cur.idx], newTab };
  function saveSession() { st.set("tabs", { cur: tabs.indexOf(cur), list: tabs.filter((t) => t.hist.length).map((t) => { const off = Math.max(0, t.hist.length - 30); return { hist: t.hist.slice(off), idx: Math.max(0, t.idx - off), title: t.title }; }) }); }
  /* procurar na página */
  const findBar = body.querySelector(".br-find"), findIn = findBar.querySelector("input"), findN = findBar.querySelector(".br-fn");
  let hits = [], hi = -1;
  function findClear() { page.querySelectorAll("mark.br-hit").forEach((m) => m.replaceWith(document.createTextNode(m.textContent))); page.normalize(); hits = []; hi = -1; }
  function findRun(q) {
    findClear(); const w = norm(q.trim());
    if (w.length < 2) { findN.textContent = ""; return; }
    const tw = document.createTreeWalker(page, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement.closest("script,style,textarea,input") || !n.nodeValue.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    for (const n of nodes) {
      const txt = n.nodeValue, low = norm(txt); if (low.length !== txt.length) continue;
      let i = low.indexOf(w), node = n, base = 0;
      while (i >= 0 && hits.length < 400) { const mid = node.splitText(i - base); const rest = mid.splitText(w.length); const m = document.createElement("mark"); m.className = "br-hit"; m.textContent = mid.nodeValue; mid.replaceWith(m); hits.push(m); node = rest; base = i + w.length; i = low.indexOf(w, base); }
    }
    hi = hits.length ? 0 : -1; findShow();
  }
  function findShow() { hits.forEach((m, i) => m.classList.toggle("on", i === hi)); findN.textContent = hits.length ? hi + 1 + " de " + hits.length : findIn.value.trim().length > 1 ? "Nada" : ""; if (hits[hi]) { hits[hi].closest("details")?.setAttribute("open", ""); hits[hi].scrollIntoView({ block: "center" }); } }
  function findStep(d) { if (!hits.length) return; hi = (hi + d + hits.length) % hits.length; findShow(); }
  function findOpen() { findBar.hidden = false; findIn.focus(); findIn.select(); if (findIn.value) findRun(findIn.value); }
  function findClose() { if (findBar.hidden) return; findBar.hidden = true; findClear(); findN.textContent = ""; }
  let findT; findIn.addEventListener("input", () => { clearTimeout(findT); findT = setTimeout(() => findRun(findIn.value), 120); });
  findIn.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); findStep(e.shiftKey ? -1 : 1); } });
  findBar.addEventListener("click", (e) => { const b = e.target.closest("[data-fd]"); if (!b) return; if (b.dataset.fd === "x") findClose(); else findStep(+b.dataset.fd); });
  body.addEventListener("click", (e) => {
    const tx = e.target.closest("[data-tx]"); if (tx) { closeTab(+tx.dataset.tx); return; }
    const tb = e.target.closest("[data-tab]"); if (tb) { sheetClose(); switchTab(+tb.dataset.tab); return; }
    if (e.target === sheet) { sheetClose(); return; }
    const b = e.target.closest("[data-b]");
    if (b) {
      const k = b.dataset.b;
      if (k === "tabs") { sheetOpen("tabs"); return; }
      if (k === "bms") { sheetOpen("bms"); return; }
      if (k === "shx") { sheetClose(); return; }
      if (b.closest(".br-sheet")) sheetClose();
      if (k === "newtab") newTab(HOME);
      if (k === "back" && cur.idx > 0) show(cur.hist[--cur.idx]);
      if (k === "fwd" && cur.idx < cur.hist.length - 1) show(cur.hist[++cur.idx]);
      if (k === "reload") show(cur.hist[cur.idx], true);
      if (k === "home") go(HOME);
      if (k === "hist") go("wavelength.lnd/historico");
      if (k === "find") { if (findBar.hidden) findOpen(); else findClose(); }
      if (k === "fav") { const url = cur.hist[cur.idx]; let f = favs(); if (f.some((x) => x.url === url)) f = f.filter((x) => x.url !== url); else f.push({ url, title: cur.title }); st.set("favs", f); drawFavs(); b.classList.toggle("on"); window.OS.toast(f.some((x) => x.url === url) ? "Adicionado aos favoritos" : "Removido dos favoritos"); }
      return;
    }
    const mp = e.target.closest(".br-page [data-map]");
    if (mp) { const [x, y] = mp.dataset.map.split(",").map(Number); window.OS.open("map", { x, y, z: 14, label: mp.dataset.label || "" }); return; }
    const bm = e.target.closest("[data-bm]");
    if (bm) { bmMenu.hidden = true; sheetClose(); go(bm.dataset.bm); return; }
    const a = e.target.closest("a[data-href]");
    if (a) { e.preventDefault(); if (e.ctrlKey || e.metaKey || e.shiftKey) newTab(a.dataset.href, false); else go(a.dataset.href); }
  });
  body.addEventListener("auxclick", (e) => { const a = e.target.closest("a[data-href]"); if (a && e.button === 1) { e.preventDefault(); newTab(a.dataset.href, false); } });
  strip.addEventListener("auxclick", (e) => { const t = e.target.closest("[data-tab]"); if (t && e.button === 1) closeTab(+t.dataset.tab); });
  body.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.classList.contains("br-addr")) { if (!input.value.trim()) { window.LEO_NUDGE(f, input, "Digite um endereço ou o que procura"); return; } go(input.value); input.blur(); return; }
    if (f.classList.contains("br-find")) return;
    if (f.hasAttribute("data-search")) { const inp = f.querySelector("input"), v = inp.value.trim(); if (v) go("leoogle.lnd/busca?q=" + encodeURIComponent(v)); else window.LEO_NUDGE(f, inp); return; }
    f.dispatchEvent(new CustomEvent("site-submit", { bubbles: true }));
  });
  body.addEventListener("keydown", (e) => {
    const alt = e.altKey && !e.ctrlKey && !e.metaKey, key = e.key.toLowerCase();
    if (alt && e.shiftKey && (key === "t" || e.code === "KeyT")) { e.preventDefault(); const t = closed.pop(); if (t) { tabs.push(t); cur = t; show(t.hist[t.idx], true); saveSession(); } return; }
    if (alt && !e.shiftKey && (key === "t" || e.code === "KeyT")) { e.preventDefault(); newTab(HOME); }
    if (alt && (key === "x" || e.code === "KeyX")) { e.preventDefault(); closeTab(tabs.indexOf(cur)); }
    if (alt && (key === "l" || e.code === "KeyL")) { e.preventDefault(); input.focus(); }
    if (e.key === "Escape" && !findBar.hidden) { e.preventDefault(); findClose(); }
  });
  input.addEventListener("focus", () => input.select());
  /* Ctrl+F vale sempre que este navegador é a janela ativa */
  const onKey = (e) => { if (!body.isConnected) { document.removeEventListener("keydown", onKey, true); return; } const we = body.closest(".win"); if (we && (!we.classList.contains("focus") || we.classList.contains("min"))) return; if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") { e.preventDefault(); e.stopPropagation(); findOpen(); } };
  document.addEventListener("keydown", onKey, true);
  /* reabre as abas da última vez; um endereço pedido abre por cima */
  const saved = st.get("tabs", null);
  if (saved && saved.list && saved.list.length) {
    for (const s of saved.list.slice(0, 8)) if (s.hist && s.hist.length) tabs.push({ hist: s.hist.map((u) => u.replace(/^gator.lnd/, "leoogle.lnd")), idx: Math.min(s.idx, s.hist.length - 1), title: s.title || s.hist[s.idx], host: "", scroll: 0 });
  }
  if (tabs.length) {
    cur = tabs[Math.min(saved.cur || 0, tabs.length - 1)];
    if (start) { const hit = tabs.find((t) => t.hist[t.idx] === resolve(start)); if (hit) { cur = hit; show(cur.hist[cur.idx]); } else newTab(start); }
    else show(cur.hist[cur.idx]);
  } else newTab(start || HOME);
  return { go: (u) => newTab(u), current: () => cur.hist[cur.idx], back: () => { if (page._mapApi?.back?.()) return true; if (cur.idx > 0) { show(cur.hist[--cur.idx]); return true; } return false; }, destroy: () => { try { page._cleanup?.(); } catch { /* */ } } };
};
/* histórico do navegador */
site("wavelength.lnd", {
  name: "Histórico",
  fav: { bg: "#ff3d7f", fg: "#fff", t: "W" },
  render(path) {
    if (path[0] !== "historico") return null;
    const h = st.get("hist", []), days = {};
    for (const x of h) { const k = new Date(x.d).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }); (days[k] = days[k] || []).push(x); }
    const body = Object.entries(days).map(([d, xs]) => `<section class="wh-day"><h2>${esc(d)}</h2><ul>${xs.map((x) => `<li><time>${new Date(x.d).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</time>${A(x.u, `${fav(x.u.split("/")[0], "fv wh-fv")}<b>${esc(x.t || x.u)}</b><small>${esc(x.u)}</small>`)}</li>`).join("")}</ul></section>`).join("");
    return { title: "Histórico", cls: "wh-page", html: `<div class="wh"><header><h1>Histórico</h1><input class="wh-q" placeholder="Filtrar histórico" aria-label="Filtrar histórico"><button type="button" class="wh-clr">Limpar histórico</button></header>${body || `<p class="wh-empty">Nada por aqui ainda.</p>`}</div>`,
      after(page, nav) {
        page.querySelector(".wh-clr").onclick = (e) => { const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Apagar tudo mesmo?"; return; } st.set("hist", []); nav.reload(); };
        page.querySelector(".wh-q").oninput = (e) => { const q = norm(e.target.value); page.querySelectorAll(".wh-day li").forEach((li) => (li.hidden = !!q && !norm(li.textContent).includes(q))); };
      } };
  },
});
function notFound(url, hostOk) {
  return { title: "Página não encontrada", html: `<div class="nf"><div class="nf-code">404</div><h1>${hostOk ? "Esta página foi levada pela maré." : "Este endereço não existe na LeoNet."}</h1><p>${esc(url)}</p><p>${A("leoogle.lnd", "Voltar à busca")}</p></div>` };
}
}
