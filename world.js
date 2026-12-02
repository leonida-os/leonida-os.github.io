{
const L = window.LEO, C = window.LEO_CASES || { cases: [], pending: [], targets: [] };
const esc = window.esc, site = window.LEO_SITE;
const { A, X, badge, srcs, paras, ad, st } = window.LEO_UTIL;

/* ---------- procedural scenes ---------- */
let seed = 1;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const palm = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M0 0 C2 -40 6 -80 4 -120 L8 -120 C10 -80 7 -40 6 0Z"/>${[-150, -120, -80, -40, -10, 20].map((a) => `<path transform="translate(6 -120) rotate(${a})" d="M0 0 C18 -10 40 -8 58 6 C40 0 20 0 0 4Z"/>`).join("")}</g>`;
const SCN = {
  "vice-city": (W, H) => { seed = 7; let b = ""; for (let x = 0; x < W; x += 14 + rnd() * 18) { const h = 30 + rnd() * 120, w = 12 + rnd() * 22; b += `<rect x="${x}" y="${H * 0.7 - h}" width="${w}" height="${h}" fill="#3a1450"/>`; for (let wy = H * 0.7 - h + 6; wy < H * 0.7 - 6; wy += 9) if (rnd() > 0.55) b += `<rect x="${x + 3 + rnd() * (w - 8)}" y="${wy}" width="3" height="3" fill="#ffc861" opacity=".8"/>`; }
    return `<defs><linearGradient id="vcS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0d4a"/><stop offset=".45" stop-color="#c2307a"/><stop offset=".7" stop-color="#ff8a4c"/></linearGradient><linearGradient id="vcW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a5a"/><stop offset="1" stop-color="#2a0d4a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#vcS)"/><circle cx="${W * 0.62}" cy="${H * 0.62}" r="${H * 0.2}" fill="#ffc861"/>${[0, 1, 2, 3].map((i) => `<rect x="0" y="${H * 0.6 + i * 7}" width="${W}" height="${2 + i}" fill="#e0457f"/>`).join("")}${b}<rect y="${H * 0.7}" width="${W}" height="${H * 0.3}" fill="url(#vcW)"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${W * 0.62 - 50 + i * 6}" y="${H * 0.74 + i * 9}" width="${100 - i * 12}" height="2" fill="#ffc861" opacity=".6"/>`).join("")}${palm(W * 0.08, H * 0.98, 1.1, "#14051f")}${palm(W * 0.9, H, 1.3, "#14051f")}`; },
  "leonida-keys": (W, H) => `<defs><linearGradient id="lkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset="1" stop-color="#b9f1ff"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#lkS)"/><circle cx="${W * 0.8}" cy="${H * 0.2}" r="26" fill="#fff6c9"/><rect y="${H * 0.55}" width="${W}" height="${H * 0.45}" fill="#19c9b6"/><rect y="${H * 0.72}" width="${W}" height="${H * 0.28}" fill="#0b8f9c"/><path d="M0 ${H * 0.5} L${W} ${H * 0.46}" stroke="#f6efe4" stroke-width="4"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * W / 11}" y="${H * 0.5 - i * 0.004 * H}" width="3" height="${H * 0.08}" fill="#f6efe4"/>`).join("")}<ellipse cx="${W * 0.25}" cy="${H * 0.62}" rx="${W * 0.16}" ry="10" fill="#f2dfb4"/><ellipse cx="${W * 0.7}" cy="${H * 0.66}" rx="${W * 0.12}" ry="8" fill="#f2dfb4"/>${palm(W * 0.2, H * 0.62, 0.55, "#0d4f3c")}${palm(W * 0.28, H * 0.62, 0.45, "#0d4f3c")}${palm(W * 0.72, H * 0.66, 0.5, "#0d4f3c")}`,
  grassrivers: (W, H) => { seed = 3; let r = ""; for (let i = 0; i < 70; i++) { const x = rnd() * W, h = 20 + rnd() * 60; r += `<path d="M${x} ${H * 0.72} q${rnd() * 8 - 4} ${-h / 2} ${rnd() * 10 - 5} ${-h}" stroke="#16331f" stroke-width="2" fill="none"/>`; }
    return `<defs><linearGradient id="grS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d4a3a"/><stop offset="1" stop-color="#c7b46a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#grS)"/><circle cx="${W * 0.3}" cy="${H * 0.5}" r="34" fill="#f1dd8a" opacity=".85"/><path d="M0 ${H * 0.62} q${W * 0.25} -30 ${W * 0.5} -6 t${W * 0.5} -10 V${H} H0Z" fill="#23402c"/>${r}<rect y="${H * 0.72}" width="${W}" height="${H * 0.28}" fill="#1b2e24"/><g fill="#0e1a14"><ellipse cx="${W * 0.58}" cy="${H * 0.82}" rx="26" ry="5"/><circle cx="${W * 0.565}" cy="${H * 0.81}" r="3" fill="#d8e36a"/><circle cx="${W * 0.6}" cy="${H * 0.81}" r="3" fill="#d8e36a"/></g>`; },
  "port-gellhorn": (W, H) => `<defs><linearGradient id="pgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160c2e"/><stop offset="1" stop-color="#4b2a5e"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#pgS)"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % W}" cy="${(i * 53) % (H * 0.5)}" r="1" fill="#fff" opacity=".6"/>`).join("")}<rect x="${W * 0.3}" y="${H * 0.55}" width="${W * 0.66}" height="${H * 0.2}" fill="#2a1c38"/><rect x="${W * 0.3}" y="${H * 0.52}" width="${W * 0.66}" height="8" fill="#3d2a52"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${W * 0.33 + i * W * 0.09}" y="${H * 0.6}" width="${W * 0.05}" height="${H * 0.08}" fill="${i % 3 ? "#ffc861" : "#19c9b6"}" opacity="${i === 4 ? 0.2 : 0.75}"/>`).join("")}<rect x="${W * 0.14}" y="${H * 0.25}" width="5" height="${H * 0.5}" fill="#1a1024"/><rect x="${W * 0.05}" y="${H * 0.22}" width="${W * 0.24}" height="${H * 0.12}" rx="6" fill="#1a1024" stroke="#ff4f6e" stroke-width="3"/><text x="${W * 0.17}" y="${H * 0.305}" text-anchor="middle" font-family="Anton,sans-serif" font-size="${H * 0.08}" fill="#ff4f6e">MOTEL</text><rect y="${H * 0.75}" width="${W}" height="${H * 0.25}" fill="#120a1c"/><rect x="0" y="${H * 0.84}" width="${W}" height="3" fill="#ffc861" opacity=".35"/>`,
  ambrosia: (W, H) => { seed = 11; let c = ""; for (let i = 0; i < 90; i++) { const x = rnd() * W; c += `<path d="M${x} ${H} l${rnd() * 6 - 3} ${-30 - rnd() * 30}" stroke="#6d7d2c" stroke-width="2"/>`; }
    return `<defs><linearGradient id="amS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7b267"/><stop offset="1" stop-color="#f4d58d"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#amS)"/><circle cx="${W * 0.2}" cy="${H * 0.35}" r="28" fill="#fff1c9"/>${[0.5, 0.58, 0.66].map((x, i) => `<rect x="${W * x}" y="${H * (0.2 + i * 0.05)}" width="${W * 0.035}" height="${H * 0.5}" fill="#6b4c3b"/><circle cx="${W * (x + 0.02)}" cy="${H * (0.17 + i * 0.05)}" r="${14 + i * 4}" fill="#fff" opacity=".55"/><circle cx="${W * (x + 0.05)}" cy="${H * (0.1 + i * 0.05)}" r="${18 + i * 3}" fill="#fff" opacity=".35"/>`).join("")}<rect x="${W * 0.42}" y="${H * 0.45}" width="${W * 0.4}" height="${H * 0.25}" fill="#8a5a44"/><rect x="${W * 0.45}" y="${H * 0.5}" width="${W * 0.34}" height="${H * 0.05}" fill="#5a3a2c"/><rect y="${H * 0.7}" width="${W}" height="${H * 0.3}" fill="#9aa84a"/>${c}`; },
  "mount-kalaga": (W, H) => { seed = 5; let p = ""; for (let i = 0; i < 26; i++) { const x = rnd() * W, s = 0.6 + rnd() * 0.8, y = H * (0.78 + rnd() * 0.2); p += `<path d="M${x} ${y - 46 * s} l${14 * s} ${46 * s} h${-28 * s}z" fill="#123826"/>`; }
    return `<defs><linearGradient id="mkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec5e8"/><stop offset="1" stop-color="#e7f3f1"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#mkS)"/><path d="M0 ${H * 0.55} L${W * 0.25} ${H * 0.25} L${W * 0.45} ${H * 0.45} L${W * 0.65} ${H * 0.18} L${W} ${H * 0.5} V${H} H0Z" fill="#7d9fb0"/><path d="M${W * 0.58} ${H * 0.27} L${W * 0.65} ${H * 0.18} L${W * 0.72} ${H * 0.28} L${W * 0.68} ${H * 0.26} L${W * 0.65} ${H * 0.3}Z" fill="#fff"/><path d="M0 ${H * 0.7} Q${W * 0.3} ${H * 0.45} ${W * 0.55} ${H * 0.62} T${W} ${H * 0.58} V${H} H0Z" fill="#3f6b55"/><path d="M0 ${H * 0.85} Q${W * 0.4} ${H * 0.7} ${W} ${H * 0.8} V${H} H0Z" fill="#24503a"/>${p}`; },
};
const svgScene = (id, W = 400, H = 260) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Ilustração de ${esc(id)}">${(SCN[id] || SCN["vice-city"])(W, H)}</svg>`;
const svgAvatar = (p, W = 150, H = 200) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="av${p.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${p.hue} 80% 62%)"/><stop offset="1" stop-color="hsl(${(p.hue + 40) % 360} 70% 30%)"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#av${p.id})"/><circle cx="${W / 2}" cy="${H * 0.42}" r="${W * 0.2}" fill="rgba(0,0,0,.55)"/><path d="M${W * 0.12} ${H} Q${W * 0.15} ${H * 0.62} ${W / 2} ${H * 0.62} Q${W * 0.85} ${H * 0.62} ${W * 0.88} ${H}Z" fill="rgba(0,0,0,.55)"/><text x="${W / 2}" y="${H * 0.93}" text-anchor="middle" font-family="Anton,sans-serif" font-size="${W * 0.16}" fill="#fff" opacity=".9">${esc(p.name.split(" ").map((w) => w[0]).join(""))}</text></svg>`;
/* Com imagem oficial disponível (media.js), devolve um <img>; senão, a ilustração SVG. */
const MD = () => window.LEO_MEDIA;
const scene = (id, W = 400, H = 260, opt = {}) => (!opt.svg && MD()?.regions?.[id] ? MD().img("regions", id, { w: W, h: H, alt: opt.alt }) : svgScene(id, W, H));
const avatar = (p, W = 150, H = 200, opt = {}) => (!opt.svg && p && MD()?.people?.[p.id] ? MD().img("people", p.id, { w: W, h: H, alt: opt.alt }) : svgAvatar(p, W, H));
window.LEO_ART = { scene, avatar, svgScene, svgAvatar };
const R = (id) => L.regions.find((r) => r.id === id);
const P = (id) => L.people.find((p) => p.id === id);
const fmtDate = (d) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
const flat = (s) => String(s).replace(/<[^>]+>/g, " ");

/* ---------- Leonidapedia ---------- */
const LOGO = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#f8f9fa" stroke="#202122" stroke-width="1.5"/><path d="M8 24c4-3 8 3 12 0s8 3 12 0" stroke="#3366cc" stroke-width="2" fill="none"/><path d="M14 22c0-8 3-12 6-14 3 2 6 6 6 14" stroke="#202122" stroke-width="1.5" fill="none"/><circle cx="20" cy="14" r="2.5" fill="#ff6b5b"/></svg>`;
const W = (u) => "leonidapedia.lnd" + (u ? "/" + u : "");
/* Registro de artigos: chave = caminho depois de leonidapedia.lnd/. fn = construtor (motor de artigos); sem fn = página antiga em pages. */
const ART = {}; window.LEO_ART = ART;
const reg = (key, meta, fn) => { ART[key] = { key, ...meta, fn: fn || ART[key]?.fn || null }; };
const randomKey = () => { const k = Object.values(ART).filter((a) => !a.noRandom); return k.length ? k[Math.floor(Math.random() * k.length)].key : ""; };
const NAV = [
  ["Navegação", [["", "Página principal"], ["@rand", "Artigo aleatório"], ["todas", "Todas as páginas"], ["categorias", "Categorias"]]],
  ["O jogo", [["jogo", "Grand Theft Auto VI"], ["desenvolvimento", "Desenvolvimento"], ["marketing", "Marketing e lançamento"], ["critica", "Recepção"], ["vendas", "Vendas e recordes"], ["controversias", "Controvérsias"], ["linha-do-tempo", "Linha do tempo"]]],
  ["Leonida", [["leonida", "Estado de Leonida"], ["regioes", "Regiões"], ["condados", "Condados"], ["lugares", "Lugares (mapa)"], ["inspiracoes", "Inspirações reais"], ["galeria", "Galeria oficial"]]],
  ["Gente e cultura", [["personagens", "Personagens"], ["elenco", "Elenco"], ["radio", "Rádio"], ["trilha-sonora", "Trilha sonora"], ["marcas", "Marcas e apps"], ["goodtime-state", "The Goodtime State"]]],
  ["Sistemas", [["jogabilidade", "Jogabilidade"], ["procurado", "Procurado e Heat"], ["assaltos", "Roubos e assaltos"], ["celular", "Celular"], ["veiculos", "Veículos"], ["armas", "Armas"], ["mundo-vivo", "Mundo vivo"], ["fauna", "Fauna"]]],
  ["Jogando", [["guia", "Guia do jogador"], ["extended-look", "An Extended Look"], ["colecionaveis", "Colecionáveis"], ["@casos", "Mistérios (fórum)"]]],
  ["Projeto", [["fontes", "Fontes"], ["ajuda", "Ajuda"], ["@about", "Aviso legal"]]],
];
const navUrl = (k) => (k === "@rand" ? W(randomKey()) : k === "@casos" ? "leonidaoculta.lnd" : k === "@about" ? "about.lnd" : W(k));
const pdNav = () => `<nav class="pd-nav" aria-label="Navegação da Leonidapedia"><button type="button" class="pd-navbtn" data-pdnav aria-expanded="false">☰ Menu</button><div class="pd-navbody">${NAV.map(([h, l]) => `<h4>${h}</h4>${l.map(([k, t]) => A(navUrl(k), t, k === "@rand" ? "pd-rand" : "")).join("")}`).join("")}</div></nav>`;
const pd = (title, body) => ({ title: title + " · Leonidapedia", html: `<div class="pedia"><header class="pd-head">${A("leonidapedia.lnd", `${LOGO}<span><b>Leonidapedia</b><small>A enciclopédia livre de Leonida</small></span>`, "pd-logo")}<form class="pd-qf" role="search" autocomplete="off"><input name="q" type="search" placeholder="Pesquisar na Leonidapedia" aria-label="Pesquisar na Leonidapedia"><button>Pesquisar</button><ul class="pd-sug" hidden></ul></form></header><div class="pd-wrap">${pdNav()}<article class="pd-art">${body}</article></div></div>` });

/* ---------- motor de artigos (infobox, sumário, notas numeradas, categorias) ---------- */
const DIA2 = new RegExp("[̀-ͯ]", "g");
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(DIA2, "");
const slugify = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
const REFT = {}; /* títulos conhecidos de fontes: url -> título */
const refTitle = (u) => { if (REFT[u]) return REFT[u]; try { const p = new URL(u).pathname.split("/").filter(Boolean); let s = decodeURIComponent(p[p.length - 1] || host(u)).replace(/\.(html?|php)$/, "").replace(/[-_]+/g, " ").replace(/\s+[0-9a-f]{4,}$/i, "").replace(/\s+\d{6,}$/, "").trim(); if (!s || /^\d+$/.test(s)) s = host(u); return s.charAt(0).toUpperCase() + s.slice(1); } catch { return u; } };
const catUrl = (c) => W("categoria/" + slugify(c));
const spoil = (t, html) => `<details class="pd-spoil"><summary><b>Contém spoilers</b> <span>${t}</span></summary><div class="pd-spoilb">${html}</div></details>`;
const lk = (k, t) => A(W(k), t || (ART[k] ? ART[k].title : k));
function renderArt(key) {
  const e = ART[key]; if (!e || !e.fn) return null;
  const refs = [], rmap = new Map(), seen = new Set();
  const r = (src) => (Array.isArray(src) ? src : [src]).filter(Boolean).map((u) => { let n = rmap.get(u); if (!n) { refs.push(u); n = refs.length; rmap.set(u, n); } const first = !seen.has(n); seen.add(n); return `<sup class="pd-fn"${first ? ` id="pdc-${n}"` : ""}><a href="#pdr-${n}" data-pdfn="${n}" title="${esc(host(u))}">[${n}]</a></sup>`; }).join("");
  const a = e.fn({ r, lk, spoil, A, X, esc, badge, W });
  if (!a) return null;
  const secs = (a.secs || []).filter(Boolean);
  const toc = secs.length >= 3 ? `<div class="pd-toc" role="navigation" aria-label="Conteúdo"><details open><summary>Conteúdo</summary><ol>${secs.map((s, i) => `<li><a href="#pds-${i + 1}" data-pdtoc="pds-${i + 1}"><span>${i + 1}</span> ${s.h}</a>${s.sub && s.sub.length ? `<ol>${s.sub.map((x, j) => `<li><a href="#pds-${i + 1}-${j + 1}" data-pdtoc="pds-${i + 1}-${j + 1}"><span>${i + 1}.${j + 1}</span> ${x.h}</a></li>`).join("")}</ol>` : ""}</li>`).join("")}<li><a href="#pds-ref" data-pdtoc="pds-ref"><span>${secs.length + 1}</span> Referências</a></li></ol></details></div>` : "";
  const ib = a.ib ? `<aside class="pd-ib"><div class="pd-ib-h" style="background:${a.ib.color || "#3a1450"}">${a.ib.title || a.title}</div>${a.ib.img ? `<div class="pd-ib-img">${a.ib.img}${a.ib.cap ? `<p>${a.ib.cap}</p>` : ""}</div>` : ""}<table>${(a.ib.rows || []).filter(Boolean).map((row) => (row.length === 1 ? `<tr><th colspan="2" class="pd-ib-sec">${row[0]}</th></tr>` : `<tr><th>${row[0]}</th><td>${row[1]}</td></tr>`)).join("")}</table></aside>` : "";
  const body = secs.map((s, i) => `<h2 id="pds-${i + 1}">${s.h}</h2>${s.html || ""}${(s.sub || []).map((x, j) => `<h3 id="pds-${i + 1}-${j + 1}">${x.h}</h3>${x.html || ""}`).join("")}`).join("");
  const see = a.see && a.see.length ? `<h2>Ver também</h2><ul class="pd-see">${a.see.map((k) => (Array.isArray(k) ? `<li>${A(k[0], k[1])}</li>` : `<li>${lk(k)}</li>`)).join("")}</ul>` : "";
  const ext = a.ext && a.ext.length ? `<h2>Ligações externas</h2><ul class="pd-see">${a.ext.map(([u, t]) => `<li>${X(u, t)}</li>`).join("")}</ul>` : "";
  const refHtml = `<h2 id="pds-ref">Referências</h2>${refs.length ? `<ol class="pd-refs">${refs.map((u, i) => `<li id="pdr-${i + 1}"><a href="#pdc-${i + 1}" data-pdtoc="pdc-${i + 1}" class="pd-up" aria-label="Voltar ao texto">↑</a> ${X(u, "“" + esc(refTitle(u)) + "”")}. <i>${esc(host(u))}</i>. Consultado em 2 de dezembro de 2026.</li>`).join("")}</ol>` : `<p>Este artigo é uma lista gerada a partir dos dados citados no texto.</p>`}${a.refNote ? `<p class="pd-src">${a.refNote}</p>` : ""}`;
  const cats = (e.cats || []).length ? `<div class="pd-cats"><b>${A(W("categorias"), "Categorias")}:</b> ${e.cats.map((c) => A(catUrl(c), esc(c))).join("<span> · </span>")}</div>` : "";
  const foot = `<footer class="pd-foot">Esta página foi editada pela última vez em ${a.edited || "2 de dezembro de 2026"}. Conteúdo de fã sem fins lucrativos; cada afirmação traz nota com fonte. Imagens oficiais © Rockstar Games. ${A("about.lnd", "Aviso legal")}</footer>`;
  const tabs = `<div class="pd-tabs"><span class="on">Artigo</span>${refs.length ? `<a href="#pds-ref" data-pdtoc="pds-ref">Referências (${refs.length})</a>` : ""}<span class="pd-tabs-sp"></span>${A(W(randomKey()), "Artigo aleatório", "pd-tab-r")}</div>`;
  const pg = pd(a.title, `${tabs}<h1>${a.h1 || a.title}</h1><p class="from">Origem: Leonidapedia, a enciclopédia livre de Leonida${a.sub ? ` · ${a.sub}` : ""}</p>${a.hat ? `<div class="pd-hat">${a.hat}</div>` : ""}${ib}${a.lead || ""}${toc}${body}${see}${refHtml}${ext}<div class="pd-clear"></div>${cats}${foot}`);
  if (a.after) pg.after = a.after;
  pg.refs = refs; pg.plain = a;
  return pg;
}
/* Comportamento comum a todas as páginas da Leonidapedia: busca interna, notas, sumário, menu no celular, links para o mapa. */
function wire(page, nav) {
  const root = page.querySelector(".pedia"); if (!root) return;
  const go = (u) => (nav && nav.go ? nav.go(u) : window.OS.browse(u));
  const jump = (id) => { const t = root.querySelector("#" + CSS.escape(id)); if (!t) return; const d = t.closest("details"); if (d && !d.open) d.open = true; t.scrollIntoView({ block: "center", behavior: "smooth" }); t.classList.remove("pd-flash"); void t.offsetWidth; t.classList.add("pd-flash"); };
  root.addEventListener("click", (ev) => {
    const fn = ev.target.closest("[data-pdfn]"); if (fn) { ev.preventDefault(); jump("pdr-" + fn.dataset.pdfn); return; }
    const tc = ev.target.closest("[data-pdtoc]"); if (tc) { ev.preventDefault(); jump(tc.dataset.pdtoc); return; }
    const mp = ev.target.closest("[data-pdmap]"); if (mp) { ev.preventDefault(); const v = mp.dataset.pdmap, [x, y] = v ? v.split(",").map(Number) : [NaN, NaN]; window.OS.open("map", Number.isFinite(x) ? { x, y, label: mp.dataset.l || "", z: 9 } : { q: mp.dataset.l }); return; }
    const nb = ev.target.closest("[data-pdnav]"); if (nb) { const n = root.querySelector(".pd-nav"); const o = n.classList.toggle("pd-open"); nb.setAttribute("aria-expanded", o); }
  });
  const f = root.querySelector(".pd-qf"); if (!f) return;
  const q = f.querySelector("input"), sug = f.querySelector(".pd-sug");
  const all = () => index().filter((x) => x.title);
  const draw = () => { const v = norm(q.value.trim()); if (!v) { sug.hidden = true; sug.innerHTML = ""; return; } const hits = all().filter((x) => norm(x.title).includes(v)).sort((a, b) => norm(a.title).indexOf(v) - norm(b.title).indexOf(v)).slice(0, 8); sug.innerHTML = hits.map((x) => `<li>${A(x.url, esc(x.title))}</li>`).join("") + `<li class="pd-sug-all">${A(W("busca?q=" + encodeURIComponent(q.value.trim())), `Pesquisar páginas com “${esc(q.value.trim())}”`)}</li>`; sug.hidden = false; };
  q.addEventListener("input", draw);
  q.addEventListener("keydown", (ev) => { if (ev.key === "Escape") { sug.hidden = true; } if (ev.key === "ArrowDown") { const a = sug.querySelector("a"); if (a) { ev.preventDefault(); a.focus(); } } });
  sug.addEventListener("keydown", (ev) => { const items = [...sug.querySelectorAll("a")]; const i = items.indexOf(document.activeElement); if (ev.key === "ArrowDown" && i < items.length - 1) { ev.preventDefault(); items[i + 1].focus(); } if (ev.key === "ArrowUp") { ev.preventDefault(); (i > 0 ? items[i - 1] : q).focus(); } if (ev.key === "Escape") { sug.hidden = true; q.focus(); } });
  f.addEventListener("focusout", () => setTimeout(() => { if (!f.contains(document.activeElement)) sug.hidden = true; }, 120));
  root.addEventListener("site-submit", (ev) => { if (ev.target !== f) return; const v = q.value.trim(); if (v) go(W("busca?q=" + encodeURIComponent(v))); });
}
/* Índice interno: páginas do site (com o texto completo dos artigos do registro). */
const TXT = {};
const artText = (key) => { if (TXT[key] == null) { try { const pg = renderArt(key); TXT[key] = pg ? flat((pg.html.split('<article class="pd-art">')[1] || "").replace(/<div class="pd-tabs">[\s\S]*?<\/h1>/, "").replace(/<p class="from">[\s\S]*?<\/p>/, "").replace(/<footer[\s\S]*$/, "")).replace(/\s+/g, " ") : ""; } catch (e) { console.error(e); TXT[key] = ""; } } return TXT[key]; };
const index = () => SITE_PAGES().map((p) => ({ url: p.url, title: p.title.replace(/ · Leonidapedia$/, ""), text: p.text || "" }));
let SITE_PAGES = () => [];
/* Figura grande com imagem oficial e crédito (media.js). */
const fig = (kind, id) => { const M = MD(), m = M?.[kind]?.[id]; return m ? `<figure class="md-fig">${M.img(kind, id, { w: 1280, h: 720 })}<figcaption>${esc(m.alt)}. ${M.creditLine(m)}</figcaption></figure>` : ""; };
const srcLine = (s) => `<p class="pd-src">Fonte: ${srcs(s)}</p>`;
const pages = {
  "": () => pd("Página principal", `<h1>Bem-vindo à Leonidapedia</h1><p class="from">Tudo o que se sabe sobre Leonida até ${fmtDate("2026-12-01")}, cada fato com selo e fonte.</p>
    <div class="pd-note"><b>Leonida</b> é o estado fictício de <i>Grand Theft Auto VI</i>, inspirado na Flórida. O jogo saiu em 19 de novembro de 2026 para PS5 e Xbox Series X|S. ${badge("OFFICIAL")}</div>
    <div class="pd-stats">${[["6", "regiões oficiais"], ["5", "condados"], ["8", "personagens oficiais"], ["22+", "estações de rádio"], ["~3.000", "itens no banco de progresso"], [String(C.cases.length), "investigações documentadas"]].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join("")}</div>
    <h2>Em destaque</h2><div class="pd-grid">${[["leonidapedia.lnd/mundo-vivo","Mundo vivo","170+ espécies, clima por bairro, furacões e a polícia que lembra da sua roupa"],["leonidapedia.lnd/critica","Crítica","Metacritic 99, empatado com Ocarina of Time"],["leonidapedia.lnd/extended-look","An Extended Look","O que a apresentação de 27 minutos mostrou"],["leonidapedia.lnd/goodtime-state","The Goodtime State","Macca, o jacaré rosa, e a caixa de colecionador"]].map(([u,t,d]) => A(u, `<div><b>${t}</b><span>${d}</span></div>`, "pd-card")).join("")}</div>
    <h2>Regiões</h2><div class="pd-grid">${L.regions.map((r) => A("leonidapedia.lnd/regioes/" + r.id, `<span class="art">${scene(r.id, 300, 120)}</span><div><b>${r.name}</b><span>${esc(r.tag)} · inspirada em ${esc(r.inspo)}</span></div>`, "pd-card")).join("")}</div>
    <h2>Personagens</h2><div class="pd-grid">${L.people.map((p) => A("leonidapedia.lnd/personagens/" + p.id, `<span class="art">${avatar(p, 300, 120)}</span><div><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div>`, "pd-card")).join("")}</div>
    <h2>Últimos acontecimentos</h2>${timelineHtml(L.timeline.slice(-4).reverse())}<p>${A("leonidapedia.lnd/linha-do-tempo", "Linha do tempo completa →")}</p>`),
  jogo: () => pd("Grand Theft Auto VI", `<h1>Grand Theft Auto VI</h1><p class="from">Ficha técnica conferida em 1 de dezembro de 2026.</p><div class="scroll"><table class="pd-table"><thead><tr><th>Item</th><th>Informação</th><th>Selo</th><th>Fonte</th></tr></thead><tbody>${L.release.map(([k, v, c, s]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td><td>${badge(c)}</td><td class="pd-src">${srcs(s)}</td></tr>`).join("")}</tbody></table></div>
    <h2>Premissa</h2><p>Jason Duval e Lucia Caminos sabem que o jogo está armado contra eles. Quando um golpe fácil dá errado, os dois vão parar no lado mais sombrio do lugar mais ensolarado dos Estados Unidos, no meio de uma conspiração criminosa que atravessa Leonida. ${badge("OFFICIAL")}</p>${srcLine(L.sources.R)}
    <h2>Edições</h2><p>A edição Standard custa US$ 79,99 e a Ultimate, US$ 99,99. O pacote Vintage Vice City (bônus de compra antecipada até 20/11/2026) traz um Vapid Stanier 1955, uma garagem em Shore Court perto de Ocean Beach e roupas clássicas de Vice City. ${badge("REPORTED")}</p>${srcLine(["https://dotesports.com/gta/guides/gta-6-editions-pre-order-bonuses"])}
    <h2>Por que não há sites no celular do jogo?</h2><p>${esc(L.noBrowser.text)} ${badge(L.noBrowser.conf)}</p>${srcLine(L.noBrowser.src)}`),
  "linha-do-tempo": () => pd("Linha do tempo", `<h1>Linha do tempo</h1><p class="from">Do primeiro trailer ao lançamento.</p>${timelineHtml(L.timeline)}`),
  regioes: (id) => {
    if (id) { const r = R(id); if (!r) return null;
      const hero = fig("regions", r.id);
      return pd(r.name, `<h1>${r.name}</h1><p class="from">Região de Leonida</p>${hero}<aside class="infobox"><div class="ib-h" style="background:#3a1450">${r.name}</div>${hero ? "" : `<div class="ib-art">${scene(r.id, 290, 150)}</div>`}<table><tr><th>Lema oficial</th><td><i>${esc(r.tag)}</i></td></tr><tr><th>Tradução</th><td>${esc(r.tagPt)}</td></tr><tr><th>Condado</th><td>${esc(r.county)}</td></tr><tr><th>Inspiração</th><td>${esc(r.inspo)}</td></tr><tr><th>Selo</th><td>${badge(r.conf)}</td></tr></table></aside>
      <p>${esc(r.desc)}</p>${srcLine(r.src)}
      <h2>Lugares conhecidos</h2><div class="scroll"><table class="pd-table"><thead><tr><th>Lugar</th><th>Nota</th><th>Selo</th></tr></thead><tbody>${r.places.map(([n, d, c]) => `<tr><td><b>${esc(n)}</b></td><td>${esc(d)}</td><td>${badge(c)}</td></tr>`).join("")}</tbody></table></div>
      ${r.districts ? `<h2>Bairros citados por wikis de fãs</h2><p>${esc(r.districts)}. ${badge("REPORTED")}</p>${srcLine("https://gta.wiki/w/Vice_City_(HD_Universe)")}` : ""}
      <h2>Ver também</h2><ul><li>${A("leoogle.lnd/local/" + r.id, "Boatos e mistérios nesta região")}</li><li>${A("leonidapedia.lnd/regioes", "Todas as regiões")}</li><li>${A("leonidapedia.lnd/galeria", "Galeria de imagens oficiais")}</li></ul>`); }
    return pd("Regiões", `<h1>Regiões de Leonida</h1><p>A Rockstar apresentou seis regiões na seção “Only in Leonida”. ${badge("OFFICIAL")}</p>${srcLine(L.sources.OIL)}<div class="pd-grid">${L.regions.map((r) => A("leonidapedia.lnd/regioes/" + r.id, `<span class="art">${scene(r.id, 300, 120)}</span><div><b>${r.name}</b><span><i>${esc(r.tag)}</i>. ${esc(r.desc.slice(0, 110))}…</span></div>`, "pd-card")).join("")}</div>`);
  },
  personagens: (id) => {
    if (id) { const p = P(id); if (!p) return null;
      const hero = fig("people", p.id);
      return pd(p.name, `<h1>${esc(p.name)}</h1><p class="from">${esc(p.role)}</p>${hero}<aside class="infobox"><div class="ib-h" style="background:hsl(${p.hue} 55% 35%)">${esc(p.name)}</div>${hero ? "" : `<div class="ib-art" style="height:200px">${avatar(p, 290, 200)}</div>`}<table><tr><th>Papel</th><td>${esc(p.role)}</td></tr>${p.voice ? `<tr><th>Voz</th><td>${esc(p.voice)} ${badge("REPORTED")}</td></tr>` : ""}<tr><th>Selo</th><td>${badge(p.conf)}</td></tr></table></aside>
      ${p.quote ? `<blockquote class="pd-quote">“${esc(p.quote)}”</blockquote>` : ""}<p>${esc(p.bio)}</p>${srcLine(p.src)}${hero ? "" : "<p>A imagem é uma silhueta ilustrativa.</p>"}<h2>Ver também</h2><ul><li>${A("leonidapedia.lnd/personagens", "Todos os personagens")}</li><li>${A("leonidapedia.lnd/galeria", "Galeria de imagens oficiais")}</li></ul>`); }
    return pd("Personagens", `<h1>Personagens</h1><p>Apresentados pela Rockstar em “Only in Leonida”. Citações no original em inglês. ${badge("OFFICIAL")}</p><div class="pd-grid">${L.people.map((p) => A("leonidapedia.lnd/personagens/" + p.id, `<span class="art">${avatar(p, 300, 120)}</span><div><b>${esc(p.name)}</b><span>${esc(p.role)}${p.quote ? ` · “${esc(p.quote)}”` : ""}</span></div>`, "pd-card")).join("")}</div>
      <h2>Outros nomes</h2><div class="scroll"><table class="pd-table"><tbody>${L.minorPeople.map(([n, d, c]) => `<tr><td><b>${esc(n)}</b></td><td>${esc(d)}</td><td>${badge(c)}</td></tr>`).join("")}</tbody></table></div>`);
  },
  condados: () => pd("Condados", `<h1>Condados de Leonida</h1><p>Leonida tem cinco condados, segundo wikis que documentam o jogo lançado. ${badge("REPORTED")}</p><div class="scroll"><table class="pd-table"><thead><tr><th>Condado</th><th>Localidades</th></tr></thead><tbody>${L.counties.map(([c, t]) => `<tr><td><b>${c}</b></td><td>${esc(t)}</td></tr>`).join("")}</tbody></table></div>${srcLine(["https://gta.wiki/w/Leonida", L.sources.WIKI])}<p>Também citados: Penitenciária de Leonida, Lake Leonida, Catalan Bay, Gambit Bay e as ilhas Dalton, Hyde, Frampton, Zephyr e Featherstone. ${badge("REPORTED")}</p>`),
  inspiracoes: () => pd("Inspirações reais", `<h1>Inspirações no mundo real</h1><p>Leonida é a versão da Rockstar para a Flórida, com toques da Geórgia e da Carolina do Norte no norte. ${badge("REPORTED")}</p><div class="scroll"><table class="pd-table"><thead><tr><th>Em Leonida</th><th>No mundo real</th></tr></thead><tbody>${L.inspirations.map(([a, b]) => `<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div>${srcLine(["https://www.gtabase.com/articles/gta-6/how-gta-6-s-leonida-compares-to-real-life-florida-locations", L.sources.WIKI])}<p>Segundo a imprensa, Orlando, os parques temáticos e a costa espacial ficaram de fora. ${badge("REPORTED")}</p>`),
  radio: () => pd("Rádio", `<h1>Rádio em Leonida</h1><p>Seis estações foram anunciadas pela Rockstar antes do lançamento. Wikis de fãs contam entre 21 e 24 estações no jogo, incluindo duas de entrevistas. A trilha é de Justice, com música adicional de Overmono. Podcasts podem ser ouvidos fora do carro pela primeira vez na série.</p><div class="scroll"><table class="pd-table"><thead><tr><th>Estação</th><th>Gênero</th><th>Apresentação</th><th>Selo</th></tr></thead><tbody>${L.stations.map(([n, g, h, c]) => `<tr><td><b>${esc(n)}</b></td><td>${esc(g)}</td><td>${esc(h)}</td><td>${badge(c)}</td></tr>`).join("")}</tbody></table></div>${srcLine(["https://gta.wiki/w/Radio_Stations_in_GTA_VI", L.sources.WIKI])}<p>Estações secretas citadas: The Vault, The Sniper of La Perle e Thrillbilly Mud Club. ${badge("REPORTED")}</p>`),
  marcas: () => pd("Marcas e apps", `<h1>Marcas, empresas e apps</h1><h2>Apps do celular</h2><div class="scroll"><table class="pd-table"><tbody>${L.apps.map(([n, d, c, s]) => `<tr><td><b>${esc(n)}</b></td><td>${esc(d)}</td><td>${badge(c)}</td><td class="pd-src">${srcs(s)}</td></tr>`).join("")}</tbody></table></div><div class="pd-note">${esc(L.noBrowser.text)} ${badge(L.noBrowser.conf)} ${srcs(L.noBrowser.src)}</div><p>Domínios registrados antes do lançamento sugeriam paródias de apps de mensagem, transporte e governo. ${badge("RUMOR")} ${srcs("https://www.techradar.com/gaming/grand-theft-auto-6-leak-seemingly-reveals-parodies-of-real-life-websites-and-apps-with-names-like-rydeme-and-what-up")}</p>
    <h2>Marcas vistas no jogo</h2><div class="scroll"><table class="pd-table"><tbody>${L.brands.map(([n, d, c, s]) => `<tr><th>${esc(n)}</th><td>${esc(d)}</td><td>${badge(c)}</td><td class="pd-src">${srcs(s)}</td></tr>`).join("")}</tbody></table></div>`),
  jogabilidade: () => pd("Jogabilidade", `<h1>Jogabilidade</h1><p>Resumo dos sistemas descritos pela imprensa e por guias depois do lançamento.</p><div class="scroll"><table class="pd-table"><tbody>${L.gameplay.map(([n, d, c, s]) => `<tr><th>${esc(n)}</th><td>${esc(d)}</td><td>${badge(c)}</td><td class="pd-src">${srcs(s)}</td></tr>`).join("")}</tbody></table></div><p>Acompanhe seu progresso na página ${A("leonidapedia.lnd/colecionaveis", "Rumo aos 100%")} do LEO OS.</p>`),
  colecionaveis: () => pd("Colecionáveis", `<h1>Colecionáveis e banco de progresso</h1><p>O guia de 100% da PowerPyx lista cerca de 3.000 entradas no banco de progresso. ${badge("REPORTED")}</p>${srcLine([L.sources.PYX, L.sources.PYX100])}<div class="pd-stats">${L.collect.map(([n, v]) => `<div><b>${v.toLocaleString("pt-BR")}</b><span>${esc(n)}</span></div>`).join("")}</div><h2>Metas de 100%</h2><div class="scroll"><table class="pd-table"><thead><tr><th>ID</th><th>Meta</th><th>Exigido</th><th>Total</th></tr></thead><tbody>${C.targets.map((t) => `<tr><td>${t.id}</td><td>${esc(t.title)}</td><td>${t.target.toLocaleString("pt-BR")}</td><td>${t.total ? t.total.toLocaleString("pt-BR") : "—"}</td></tr>`).join("")}</tbody></table></div><p>Marque seu avanço nas ${A("clubeplatina.lnd/metas", "metas de 100% do Clube Platina")}.</p>`),
  fontes: () => { const all = new Set(); const add = (s) => (Array.isArray(s) ? s : [s]).forEach((u) => u && all.add(u)); L.release.forEach((r) => add(r[3])); L.timeline.forEach((t) => add(t.src)); L.regions.forEach((r) => add(r.src)); L.people.forEach((p) => add(p.src)); L.apps.forEach((a) => add(a[3])); L.brands.forEach((b) => add(b[3])); L.gameplay.forEach((g) => add(g[3])); C.cases.forEach((c) => add(c.src)); L.news.forEach((n) => add(n.src));
    return pd("Fontes", `<h1>Fontes</h1><p>${all.size} endereços consultados. Os links abrem fora do LEO OS.</p><ol>${[...all].sort().map((u) => `<li style="overflow-wrap:anywhere">${X(u, esc(u.replace(/^https?:\/\/(www\.)?/, "")))}</li>`).join("")}</ol>`); },
  galeria: () => { const M = MD(); if (!M) return null; const G = M.gallery;
    const pg = pd("Galeria oficial", `<h1>Galeria oficial</h1><p class="from">${G.length} capturas e artes de divulgação publicadas pela Rockstar Games.</p><p>Imagens das páginas ${X("https://www.rockstargames.com/VI/only-in-leonida", "Only in Leonida")} e ${X("https://www.rockstargames.com/VI/launch-gallery", "Launch Gallery")} do site oficial, usadas sem fins lucrativos conforme a ${X(M.policy, "política da Rockstar para material dos jogos")}. Toque numa imagem para ampliar; use as setas do teclado para navegar.</p>
      <div class="md-gal">${G.map((x, i) => `<button class="md-th" data-md-i="${i}" aria-label="Ampliar: ${esc(x.caption_pt)}"><img src="${esc(x.src)}" alt="${esc(x.caption_pt)}" loading="lazy" decoding="async" width="320" height="180"><span>${esc(x.caption_pt)}</span></button>`).join("")}</div>
      <h2>Personagens</h2><div class="md-gal md-gal-sm">${L.people.map((p) => A("leonidapedia.lnd/personagens/" + p.id, `${avatar(p, 320, 180)}<span>${esc(p.name)}</span>`, "md-th")).join("")}</div>
      <h2>Regiões</h2><div class="md-gal md-gal-sm">${L.regions.map((r) => A("leonidapedia.lnd/regioes/" + r.id, `${scene(r.id, 320, 180)}<span>${esc(r.name)}</span>`, "md-th")).join("")}</div>
      <p class="pd-src">${esc(M.credit)}. Grand Theft Auto VI e todo o material relacionado pertencem à Rockstar Games e à Take-Two Interactive. LEO OS é um projeto de fã não oficial.</p>`);
    pg.after = (page) => {
      let i = 0;
      const dlg = document.createElement("dialog");
      dlg.className = "md-lb"; dlg.setAttribute("aria-label", "Imagem ampliada");
      dlg.innerHTML = `<figure><img alt=""><figcaption><b></b><span class="md-lb-n"></span> · <span class="md-lb-c"></span></figcaption></figure><button class="md-lb-x" data-lb="x" aria-label="Fechar">×</button><button class="md-lb-p" data-lb="-1" aria-label="Anterior">‹</button><button class="md-lb-q" data-lb="1" aria-label="Próxima">›</button>`;
      page.appendChild(dlg);
      const img = dlg.querySelector("img");
      const show = (n) => { i = (n + G.length) % G.length; const x = G[i]; img.src = x.src; img.alt = x.caption_pt; dlg.querySelector("b").textContent = x.caption_pt; dlg.querySelector(".md-lb-n").textContent = `${i + 1}/${G.length}`; dlg.querySelector(".md-lb-c").innerHTML = M.creditLine(x); };
      page.querySelector(".md-gal").addEventListener("click", (e) => { const b = e.target.closest("[data-md-i]"); if (!b) return; show(+b.dataset.mdI); try { dlg.showModal(); } catch { dlg.setAttribute("open", ""); } });
      dlg.addEventListener("click", (e) => { const b = e.target.closest("[data-lb]"); if (b) { if (b.dataset.lb === "x") dlg.close(); else show(i + +b.dataset.lb); return; } if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { show(i + 1); e.preventDefault(); } if (e.key === "ArrowLeft") { show(i - 1); e.preventDefault(); } });
      let x0 = null;
      dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      dlg.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
    };
    return pg; },
  ajuda: () => pd("Ajuda", `<h1>Como usar o LEO OS</h1>
<p>O LEO OS é o laptop que você abre quando dá uma pausa em Leonida, sentado numa lanchonete de beira de estrada ou com o celular ao lado da TV. Ninguém aqui vai te dizer o que fazer. Você procura, lê e desconfia. Depois vai ver com os próprios olhos.</p>
<h2>O jeito de investigar</h2>
<ol>
<li><b>Abra o Leoogle e diga onde você está.</b> Em “Perto de você”, escolha a região em que seu personagem anda agora. Aparecem os boatos, as notícias estranhas e os anúncios daquela área.</li>
<li><b>Puxe um fio.</b> Um boato leva a um fórum, o fórum leva a um blog, o blog cita um classificado. Os sites se conhecem e citam uns aos outros, como na internet de verdade.</li>
<li><b>Quando um site pedir algo que só se vê no jogo, anote e volte a jogar.</b> Pode ser um número numa parede, um nome numa placa ou um objeto num quarto. O botão “Anotar” manda a pergunta para o app Notas.</li>
<li><b>Passou pelo lugar? Responda quando quiser.</b> Não precisa largar o controle na hora. Na página da sua região no Leoogle, a lista “Para conferir no jogo” guarda todas as perguntas que você já viu por ali, com o link de volta para cada uma.</li>
<li><b>A resposta certa abre a próxima página</b>, às vezes em outro site. A última fecha o mistério.</li>
</ol>
<h2>Para não estragar a surpresa</h2>
<ul>
<li>As páginas nunca dão a resposta de cara. Finais e escolhas ficam em blocos fechados que avisam “Contém spoilers” antes de abrir.</li>
<li>Não está jogando agora? Em cada pergunta, “Não estou jogando: me mostre” revela a resposta. Use só se quiser.</li>
<li>Para ver em que pé está cada mistério, abra “Minhas descobertas” no fórum Leonida Oculta. Ali, “Continuar de onde parei” leva direto à pergunta pendente.</li>
</ul>
<h2>Atalhos que ajudam no meio do jogo</h2>
<ul>
<li><b>Tela cheia</b>: o LEO OS abre em tela cheia para você mergulhar em Leonida. Esc sai; para voltar, use a central de controle (ou F11). Na tela de bloqueio, em “Ao entrar”, você liga ou desliga a tela cheia e escolhe o que abrir: área de trabalho, Leoogle, Maps ou Platina.</li>
<li><b>Ctrl+K</b> (ou a lupa da barra superior): procura apps, sites, mistérios e qualquer lugar do mapa pelo nome.</li>
<li><b>Ctrl+F</b> (ou a lupa do navegador): procura uma palavra na página aberta.</li>
<li><b>Alt+T</b> abre aba, <b>Alt+X</b> fecha, <b>Alt+Shift+T</b> reabre a última. Os atalhos com Ctrl (Ctrl+T, Ctrl+W) são do seu navegador de verdade: Ctrl+W fecha o LEO OS inteiro.</li>
<li>O ícone de relógio do navegador mostra o histórico. As abas reabrem onde você parou.</li>
<li>No <b>${A("leoogle.lnd/maps", "Leoogle Maps")}</b>, os pinos marcam onde cada mistério começa. Uma borda tracejada indica posição aproximada.</li>
<li>No site <b>${A("clubeplatina.lnd", "Clube Platina")}</b>, você marca troféus e coleções conforme avança.</li>
<li>Usando o celular como segunda tela? Ligue “Manter tela ligada” na central de controle.</li>
</ul>
<h2>Toda semana tem novidade</h2>
<p>Leonida ainda está sendo desvendada. Toda semana a LeoNet recebe o que a comunidade descobriu: mistérios novos, correções e pistas mais precisas. Quando houver atualização, um aviso aparece ao abrir o sistema. A lista completa fica em ${A("leoogle.lnd/novidades", "Novidades")}, no Leoogle, e os mistérios recém-chegados aparecem com a etiqueta “Novo esta semana” na página da região.</p>
<h2>Janelas</h2>
<ul>
<li>No computador, clique duas vezes num ícone ou use o dock. Arraste a janela pela barra de título. Um duplo clique maximiza.</li>
<li>No celular, toque num app. A barrinha no rodapé volta para o início.</li>
</ul>
<h2>De onde vem tudo isso</h2>
<p>Os autores dos sites (fóruns, blogueiros, anunciantes) são personagens de fã. O conteúdo que eles contam vem de guias publicados e aparece no rodapé de cada página, com o link da fonte. Links com ↗ saem de Leonida.</p>
<h2>Seus dados</h2>
<p>Notas, favoritos, histórico e progresso ficam salvos só neste navegador.</p>`),
};
window.LEO_PEDIA = { pages, pd, srcLine, timelineHtml, extra: [], ART, reg, renderArt, spoil, lk, W, norm, slugify, REFT, catUrl, index, fig, scene, avatar, fmtDate, flat };
function timelineHtml(list) { return `<ol class="pd-tl">${list.map((t) => `<li><time>${fmtDate(t.date)}</time><b>${esc(t.title)}</b> ${badge(t.conf)}<p>${esc(t.text)}</p><span class="pd-src">${srcs(t.src)}</span></li>`).join("")}</ol>`; }
SITE_PAGES = () => window.LEO_SITES["leonidapedia.lnd"].pages();
site("leonidapedia.lnd", {
  render(path, qs, nav) {
    const key = path.join("/");
    let r = ART[key] && ART[key].fn ? renderArt(key) : null;
    if (!r) { const f = pages[path[0] || ""]; r = f ? f(path[1], qs, path) : null; }
    if (r) { const a = r.after; r.after = (page, n) => { wire(page, n); if (a) a(page, n); try { window.LEO_LINKIFY?.(page.querySelector(".pd-art") || page, key); } catch (e) { console.error(e); } }; }
    return r;
  },
  pages() {
    const out = [{ url: "leonidapedia.lnd", title: "Leonidapedia: página principal", text: "Leonida estado fictício GTA VI Flórida lançamento 19 de novembro 2026" },
      { url: "leonidapedia.lnd/jogo", title: "Grand Theft Auto VI: ficha técnica", text: L.release.map((r) => r.join(" ")).join(" ") + " " + L.noBrowser.text },
      { url: "leonidapedia.lnd/linha-do-tempo", title: "Linha do tempo de GTA VI", text: L.timeline.map((t) => t.title + " " + t.text).join(" ") },
      { url: "leonidapedia.lnd/radio", title: "Rádio em Leonida", text: L.stations.map((s) => s.join(" ")).join(" ") + " Justice Overmono trilha" },
      { url: "leonidapedia.lnd/marcas", title: "Marcas, empresas e apps", text: L.apps.map((a) => a[0] + " " + a[1]).join(" ") + L.brands.map((b) => b[0] + " " + b[1]).join(" ") },
      { url: "leonidapedia.lnd/jogabilidade", title: "Jogabilidade de GTA VI", text: L.gameplay.map((g) => g[0] + " " + g[1]).join(" ") },
      { url: "leonidapedia.lnd/colecionaveis", title: "Colecionáveis e 100%", text: L.collect.map((c) => c[0]).join(" ") + C.targets.map((t) => t.title).join(" ") },
      { url: "leonidapedia.lnd/condados", title: "Condados de Leonida", text: L.counties.map((c) => c.join(" ")).join(" ") },
      { url: "leonidapedia.lnd/inspiracoes", title: "Inspirações reais de Leonida", text: L.inspirations.map((c) => c.join(" ")).join(" ") }];
    if (window.LEO_MEDIA) out.push({ url: "leonidapedia.lnd/galeria", title: "Galeria oficial · Leonidapedia", text: "galeria imagens fotos capturas screenshots oficiais Rockstar " + window.LEO_MEDIA.gallery.map((g) => g.caption_pt).join(" ") });
    L.regions.forEach((r) => out.push({ url: "leonidapedia.lnd/regioes/" + r.id, title: r.name + " · Leonidapedia", text: [r.tag, r.tagPt, r.desc, r.inspo, r.districts || "", ...r.places.map((p) => p[0] + " " + p[1])].join(" ") }));
    L.people.forEach((p) => out.push({ url: "leonidapedia.lnd/personagens/" + p.id, title: p.name + " · Leonidapedia", text: [p.role, p.quote, p.bio, p.voice].join(" ") }));
    const list = out.concat(window.LEO_PEDIA.extra).map((p) => ({ ...p })), m = new Map(); list.forEach((p) => { if (!m.has(p.url)) m.set(p.url, p); });
    Object.values(ART).forEach((a) => { const url = W(a.key), t = [a.text || "", (a.cats || []).join(" "), a.fn ? artText(a.key) : ""].join(" "); const o = m.get(url); if (o) { o.title = a.title; o.text += " " + t; } else list.push({ url, title: a.title, text: t }); });
    return list;
  },
});

/* ---------- endereço antigo das Investigações: os casos agora vivem espalhados pela LeoNet ---------- */
site("casos.lnd", {
  render(path) { const id = path[0] || ""; const r = L.regions.find((x) => x.id === id); const T = window.LEO_TRAIL; const url = T ? T.url(id.startsWith("LCF") ? id : r ? { region: r.name } : null) : "leonidaoculta.lnd"; const c = (window.LEO_CASES?.cases || []).find((x) => x.id === id);
    return { title: "Mistérios da LeoNet", html: `<div class="pedia"><article class="pd-art"><h1>${c ? esc(c.title) : r ? "Mistérios em " + esc(r.name) : "Mistérios da LeoNet"}</h1><p>As investigações não ficam mais num app. Elas estão espalhadas pelos sites da LeoNet: fóruns, blogs, classificados e sites de lugares do jogo. Cada site leva a outro, e algumas respostas só se encontram dentro do jogo.</p><p>${A(url, "<b>Começar por aqui →</b>")}</p></article></div>` }; },
});

}
