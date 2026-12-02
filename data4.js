/* Leonidapedia: artigos detalhados no formato enciclopédia (infobox, sumário, notas numeradas, categorias).
   Pesquisa de 2 de dezembro de 2026. Cada afirmação tem nota [n] com link para a fonte.
   Spoilers de história ficam em blocos recolhidos "Contém spoilers". Carregar depois de data3.js. */
{
const P = window.LEO_PEDIA, U = window.LEO_UTIL, L = window.LEO;
if (P && U && P.reg && L) {
const { A, X, badge } = U, esc = window.esc;
const { reg, W, lk, spoil, norm, slugify, REFT, catUrl } = P;
const C = window.LEO_CASES || { cases: [] };
const MD = () => window.LEO_MEDIA;
const PL = () => window.LEO_PLACES || [];

/* ---------- fontes ---------- */
const WIKI = "https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI";
const R = "https://www.rockstargames.com/VI";
const OIL = "https://www.rockstargames.com/VI/only-in-leonida";
const GAL = "https://www.rockstargames.com/VI/launch-gallery";
const GW = (s) => "https://gta.wiki/w/" + s;
const CAST = "https://www.keengamer.com/articles/news/rockstar-reveals-grand-theft-auto-vis-full-cast-with-dylan-rourke-as-jason/";
const WANT = "https://www.gtabase.com/articles/gta-6/gta-6-wanted-level-explained-police-system-guide";
const VICE = "https://www.vice.com/en/article/gta-6-wanted-system-explained/";
const RB = "https://www.redbull.com/us-en/gta-6-extended-look-everything-revealed";
const KG = "https://www.keengamer.com/articles/news/gta-6-extended-look-recap-all-gameplay-details/";
const GIC = "https://www.gtaboom.com/everything-new-we-learned-about-gta-6-from-the-game-informer-cover-story-4d76";
const KOT = "https://kotaku.com/grand-theft-auto-6-will-include-over-170-species-of-animals-as-well-as-hurricanes-wind-will-blow-ripples-over-the-water-surface-2000738371";
const EDGE = "https://pcgamer.com/games/grand-theft-auto/gta-6s-map-is-almost-as-big-as-rockstars-last-3-games-combined-contains-an-order-of-magnitude-more-interiors";
const APPS = "https://beebom.com/all-gta-6-phone-apps/";
const HEIST = "https://gtaintel.com/news/gta-6-heists-robberies-explained";
const PYX = "https://www.powerpyx.com/gta-6-collectible-guide/";
const PYX100 = "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/";
const PX_MONEY = "https://www.powerpyx.com/gta-6-money-guide-how-to-get-money-fast/";
const PX_SF = "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/";
const PX_PROF = "https://www.powerpyx.com/gta-6-criminal-profile-explained/";
const PX_GAR = "https://www.powerpyx.com/gta-6-all-garage-locations/";
const PX_FENCE = "https://www.powerpyx.com/gta-6-all-fence-locations-how-to-fence-stolen-goods/";
const GB_MIS = "https://www.gtabase.com/missions/gta-6/";
const GBV = "https://www.gtabase.com/gta-6/vehicles/";
const GBW = "https://www.gtabase.com/weapons/gta-6/";
const GBASE = "https://www.gtabase.com/articles/gta-6/how-gta-6-s-leonida-compares-to-real-life-florida-locations";
const GI6 = "https://gameinformer.com/2025/05/06/rockstar-shows-off-six-major-areas-of-vice-city-in-grand-theft-auto-vi";
const GIR = "https://gameinformer.com/review/grand-theft-auto-vi/outrageous-fortune";
const AJ = "https://www.aljazeera.com/news/2026/11/19/grand-theft-auto-vi-launches-to-rave-reviews-after-13-year-wait";
const BREV = "https://beebom.com/gta-6-review-roundup/";
const T2REC = "https://www.videogameschronicle.com/news/at-nearly-half-a-billion-views-rockstar-says-gta-6s-new-trailer-is-the-biggest-video-launch-of-all-time";
const T2THR = "https://www.hollywoodreporter.com/business/business-news/gta-6-trailer-2-views-record-1236210396/";
const T1REC = "https://www.tweaktown.com/news/105101/grand-theft-auto-6-trailer-2-fails-to-beat-the-world-record-set-by-trailer-1/index.html";
const NME1 = "https://www.nme.com/guides/gta-6-trailer-song-tom-petty-love-is-a-long-road-3553811";
const NME2 = "https://www.nme.com/news/gaming-news/what-song-grand-theft-auto-6-trailer-2-3860654";
const DELAY2 = "https://www.gamesradar.com/games/grand-theft-auto/gta-6-delayed-6-more-months-as-rockstar-commits-to-november-2026-and-says-sorry";
const PRICE = "https://gameinformer.com/2026/06/24/grand-theft-auto-vi-price-and-ultimate-edition-revealed-physical-version-will-not";
const EDIT = "https://dotesports.com/gta/guides/gta-6-editions-pre-order-bonuses";
const ST17 = "https://www.ggrecon.com/articles/gta-6-17-million-sales-sensor-tower/";
const NZ = "https://videogameschronicle.com/news/analytics-firm-says-gta-6-has-the-strongest-pre-order-campaign-on-record-is-on-track-to-sell-37-51-million-in-its-first-week/";
const MACCA = "https://www.gtaboom.com/macca-the-gator-is-getting-his-own-animated-show-inside-gta-6-97f1";
const GOODBOX = "https://www.shacknews.com/article/150812/rockstar-games-grand-theft-auto-6-goodtime-state-vice-city-collection";
const LEAKGI = "https://gameinformer.com/2026/08/26/rockstar-games-responds-to-heartbreaking-grand-theft-auto-vi-leaks";
const NOWEB = "https://www.autoevolution.com/news/here-s-why-you-won-t-get-any-websites-in-gta-6-278648.html";
const BRANDS = "https://www.gtaboom.com/GTA_6_Brands";
const GTADB = "https://map.gtadb.org";
const DEX_MAP = "https://www.dexerto.com/gta/rockstar-says-gtas-6s-map-is-so-big-you-wont-see-it-all-just-by-playing-story-missions-3414118/";
const LAUNCHTR = "https://godisageek.com/2026/10/gta-6-launch-trailer-justice-ps5/";
Object.assign(REFT, {
  [WIKI]: "Grand Theft Auto VI (Wikipedia em inglês)", [R]: "Grand Theft Auto VI · site oficial", [OIL]: "Only in Leonida · Rockstar Games", [GAL]: "Launch Gallery · Rockstar Games",
  [CAST]: "Rockstar reveals Grand Theft Auto VI's full cast", [WANT]: "GTA 6 Wanted Level explained: police system guide", [VICE]: "GTA 6 wanted system explained",
  [RB]: "GTA 6 Extended Look: everything revealed", [KG]: "GTA 6 Extended Look recap: all gameplay details", [GIC]: "Everything new we learned from the Game Informer cover story",
  [KOT]: "GTA 6 will include over 170 species of animals, as well as hurricanes", [EDGE]: "GTA 6's map is almost as big as Rockstar's last 3 games combined", [APPS]: "All GTA 6 phone apps",
  [HEIST]: "GTA 6 heists and robberies: every type of score shown so far", [PYX]: "GTA 6 collectible guide", [PYX100]: "GTA 6 100% completion checklist", [GB_MIS]: "GTA 6 missions list",
  [T2REC]: "Rockstar says GTA 6's new trailer is 'the biggest video launch of all time'", [T1REC]: "GTA 6 Trailer 2 fails to beat the world record set by Trailer 1", [ST17]: "GTA 6 has reportedly sold 17 million copies already",
  [GTADB]: "GTA VI Landmarks Data · GTADB.ORG (CC BY 4.0)", [GIR]: "Grand Theft Auto VI review: Outrageous Fortune", [AJ]: "Grand Theft Auto VI launches to rave reviews after 13-year wait",
  [GW("Leonida")]: "State of Leonida · GTA Wiki", [GW("Jason_Duval")]: "Jason Duval · GTA Wiki", [GW("Lucia_Caminos")]: "Lucia Caminos · GTA Wiki", [GW("Cal_Hampton")]: "Cal Hampton · GTA Wiki",
  [GW("Boobie_Ike")]: "Boobie Ike · GTA Wiki", [GW("Raul_Bautista")]: "Raul Bautista · GTA Wiki", [GW("Brian_Heder")]: "Brian Heder · GTA Wiki", [GW("Dre%27Quan_Priest")]: "Dre'Quan Priest · GTA Wiki",
  [GW("Real_Dimez")]: "Real Dimez · GTA Wiki", [GW("Radio_Stations_in_GTA_VI")]: "Radio Stations in GTA VI · GTA Wiki", [NOWEB]: "Here's why you won't get any websites in GTA 6",
});

/* ---------- utilidades de texto ---------- */
const p = (...xs) => `<p>${xs.join(" ")}</p>`;
const ul = (xs) => `<ul>${xs.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const tbl = (head, rows, cls = "") => `<div class="scroll"><table class="pd-table pd-wt ${cls}">${head ? `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
const ibImg = (kind, id) => { const M = MD(), m = M && M[kind] && M[kind][id]; return m ? M.img(kind, id, { w: 640, h: 360 }) : ""; };
const ibCap = (kind, id) => { const M = MD(), m = M && M[kind] && M[kind][id]; return m ? `${esc(m.alt)}. ${M.creditLine(m)}` : ""; };
const gal = (n) => { const M = MD(), g = M && M.gallery[n - 1]; return g ? `<figure class="pd-thumb"><img class="md-img" src="${esc(g.src)}" alt="${esc(g.caption_pt)}" loading="lazy" decoding="async" width="640" height="360"><figcaption>${esc(g.caption_pt)}. ${M.creditLine(g)}</figcaption></figure>` : ""; };
const quote = (q, who) => `<blockquote class="pd-quote">“${esc(q)}”${who ? `<cite>— ${who}</cite>` : ""}</blockquote>`;
const mapBtn = (label) => `<a href="#" class="pd-maplink" data-pdmap="" data-l="${esc(label)}">ver no mapa</a>`;

/* ---------- lugares do mapa (GTADB, CC BY 4.0) ---------- */
const COUNTY = {
  "Vice-Dale": ["Vice City", "Vice Beach", "Hamlet", "Port Vice City", "Vice City International Airport", "Catalan Key", "Gloriana Key", "Tequesta", "Peregrine Bay", "Rialto Islands", "Starfish Island", "Vice-Dale County"],
  Kelly: ["Ambrosia", "Port Gellhorn", "Buckskin", "Emerald Springs", "Gellhorn International Raceway", "Wild Hog Point", "Kelly County"],
  Leonard: ["Belville", "Waning Sands", "Little Hardin Island", "Leonard County"],
  Lummox: ["Grayson", "Millport", "Moreau", "Lummox County"],
  Mariana: ["Capri", "Key Lento", "Watson Bay", "Southwind", "Maroon Key", "Goose Key", "Mariana County"],
};
const DISTRICTS = Object.values(COUNTY).flat();
const countyOf = (d) => Object.keys(COUNTY).find((c) => COUNTY[c].includes(d));
const TAG = { transp: "Transporte", marco: "Marco", natural: "Natureza", lazer: "Lazer", outro: "Outro", armas: "Armas", policia: "Polícia", industria: "Indústria", posto: "Posto", loja: "Loja", res: "Residencial", bar: "Bar", comida: "Comida", publico: "Público", casa: "Casa", oficina: "Oficina", hotel: "Hotel", saude: "Saúde", escritorio: "Escritório" };
const pin = (x) => `<a href="#" class="pd-maplink" data-pdmap="${x[3]},${x[4]}" data-l="${esc(x[0])}" aria-label="Ver ${esc(x[0])} no mapa">mapa</a>`;
const placeItem = (x) => `<li><b>${esc(x[0])}</b> <small>${TAG[x[5]] || "Outro"}${x[6] ? " · entrável" : ""}</small> ${pin(x)}</li>`;
const byHood = (list) => { const g = new Map(); list.forEach((x) => { const k = x[1] || "Sem bairro definido"; if (!g.has(k)) g.set(k, []); g.get(k).push(x); }); return [...g.entries()].sort((a, b) => (a[0] === "Sem bairro definido") - (b[0] === "Sem bairro definido") || b[1].length - a[1].length); };
const placesBlock = (list, limit = 0) => { const show = limit ? list.slice(0, limit) : list; return `<ul class="pd-places">${show.sort((a, b) => a[0].localeCompare(b[0])).map(placeItem).join("")}</ul>`; };
const tagStats = (list) => { const t = {}; list.forEach((x) => { t[x[5]] = (t[x[5]] || 0) + 1; }); return Object.entries(t).sort((a, b) => b[1] - a[1]); };
const GTADB_NOTE = `Lista gerada a partir de “GTA VI Landmarks Data”, de ${X(GTADB, "GTADB.ORG")} e da GTA VI Mapping Community, licença ${X("https://creativecommons.org/licenses/by/4.0/", "CC BY 4.0")}. É uma reconstrução de fãs e pode diferir do jogo.`;
DISTRICTS.forEach((d) => reg("lugares/" + slugify(d), { title: "Lista de lugares de " + d, cats: ["Listas de lugares", "Condado de " + countyOf(d)], noRandom: true, text: d + " lugares mapa lista" }, ({ r }) => {
  const list = PL().filter((x) => x[2] === d);
  const groups = byHood(list), c = countyOf(d);
  return {
    title: "Lista de lugares de " + d, sub: "lista gerada", hat: `Para o artigo sobre o condado, veja ${lk("condados/" + slugify(c), "Condado de " + c)}.`,
    ib: { title: d, color: "#1b6fb5", rows: [["Condado", lk("condados/" + slugify(c), c)], ["Pontos listados", String(list.length)], ["Bairros", String(groups.filter((g) => g[0] !== "Sem bairro definido").length)], ["Entráveis", String(list.filter((x) => x[6]).length)], ["Mapa", mapBtn(d)]] },
    lead: p(`Esta é a lista dos ${list.length} pontos nomeados de <b>${esc(d)}</b>, no ${lk("condados/" + slugify(c), "condado de " + c)}, segundo o mapeamento colaborativo de fãs GTADB.${r(GTADB)} Toque em “mapa” para abrir o ponto no app Mapa do LEO OS.`),
    secs: [
      { h: "Resumo por tipo", html: tbl(["Tipo", "Pontos"], tagStats(list).map(([t, n]) => [TAG[t] || t, String(n)])) },
      ...groups.map(([h, xs]) => ({ h: `${esc(h)} (${xs.length})`, html: placesBlock(xs) })),
    ],
    see: ["lugares", "condados/" + slugify(c), "leonida"], refNote: GTADB_NOTE,
  };
}));
reg("lugares", { title: "Lugares de Leonida (índice do mapa)", cats: ["Listas de lugares", "Geografia de Leonida"], noRandom: true, text: "lugares mapa índice bairros pontos" }, ({ r }) => {
  const all = PL();
  return {
    title: "Lugares de Leonida (índice do mapa)", sub: "índice de listas",
    lead: p(`O mapeamento de fãs GTADB catalogou ${all.length.toLocaleString("pt-BR")} pontos nomeados em Leonida, de lojas e bares a marcos naturais.${r(GTADB)} As listas abaixo agrupam os pontos por localidade e condado; cada item abre direto no app Mapa do LEO OS.`),
    secs: Object.entries(COUNTY).map(([c, ds]) => ({ h: "Condado de " + c, html: tbl(["Localidade", "Pontos", "Bairros com mais pontos"], ds.map((d) => { const xs = all.filter((x) => x[2] === d); const hs = byHood(xs).filter((g) => g[0] !== "Sem bairro definido").slice(0, 4).map((g) => esc(g[0])).join(", "); return [lk("lugares/" + slugify(d), esc(d)), String(xs.length), hs || "—"]; })) + p(`Artigo principal: ${lk("condados/" + slugify(c), "Condado de " + c)}.`) })).concat([{ h: "Sem localidade", html: p(`${all.filter((x) => !x[2] || !countyOf(x[2])).length} pontos do levantamento não têm localidade atribuída e ficam de fora das listas.`) }]),
    see: ["leonida", "condados", "regioes"], refNote: GTADB_NOTE,
  };
});

/* ---------- busca interna, todas as páginas, categorias ---------- */
const TOPCATS = () => { const m = new Map(); Object.values(P.ART).forEach((a) => (a.cats || []).forEach((c) => { if (!m.has(c)) m.set(c, []); m.get(c).push(a); })); return m; };
Object.assign(P.pages, {
  busca: (_s, qs) => {
    const q = (qs && qs.get("q") || "").trim();
    const terms = norm(q).split(/\s+/).filter(Boolean);
    const idx = P.index();
    const res = terms.length ? idx.map((x) => { const t = norm(x.title), b = norm(x.text); let s = 0; for (const w of terms) { if (t.includes(w)) s += 6; if (b.includes(w)) s += 1 + Math.min(4, b.split(w).length - 2); else if (!t.includes(w)) s -= 5; } if (t === norm(q)) s += 20; return { x, s }; }).filter((y) => y.s > 0).sort((a, b) => b.s - a.s) : [];
    const seen = new Set(), uniq = res.filter(({ x }) => (seen.has(x.url + x.title) ? false : seen.add(x.url + x.title)));
    const snip = (text) => { const b = norm(text); const i = b.indexOf(terms[0] || ""); const st = Math.max(0, i - 70); let s = esc(text.slice(st, st + 220)); terms.forEach((w) => { if (w.length > 2) s = s.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"); }); return (st ? "…" : "") + s + "…"; };
    const exact = uniq.find(({ x }) => norm(x.title) === norm(q));
    return P.pd(q ? `Resultados para “${q}”` : "Pesquisa", `<h1>Resultados da pesquisa</h1><form class="pd-qbig" role="search"><input name="q" type="search" value="${esc(q)}" aria-label="Pesquisar na Leonidapedia"><button>Pesquisar</button></form>
      ${exact ? `<div class="pd-hat">Existe uma página com esse nome: ${A(exact.x.url, esc(exact.x.title))}</div>` : ""}
      <p class="from">${q ? (uniq.length ? `${uniq.length} resultado${uniq.length > 1 ? "s" : ""} para “${esc(q)}”.` : `Nenhum resultado para “${esc(q)}”.`) : "Digite um termo para pesquisar."} Também é possível ${A("gator.lnd/busca?q=" + encodeURIComponent(q), "pesquisar em toda a LeoNet")}.</p>
      <ol class="pd-res">${uniq.slice(0, 40).map(({ x }) => `<li>${A(x.url, esc(x.title))}<p>${snip(x.text)}</p><small>${esc(x.url)}</small></li>`).join("")}</ol>
      ${!uniq.length && q ? `<p>Sugestões: ${["Vice City", "Lucia", "Heat", "rádio", "jacaré", "Metacritic"].map((s) => A(W("busca?q=" + encodeURIComponent(s)), s)).join(" · ")}</p>` : ""}`);
  },
  todas: () => { const idx = P.index(); const seen = new Set(); const list = idx.filter((x) => x.url.startsWith("leonidapedia.lnd") && !x.url.includes("#") && !seen.has(x.url) && seen.add(x.url)).sort((a, b) => a.title.localeCompare(b.title, "pt")); const groups = new Map(); list.forEach((x) => { const k = norm(x.title.replace(/^[^a-z0-9]+/i, "")).charAt(0).toUpperCase() || "#"; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); });
    return P.pd("Todas as páginas", `<h1>Todas as páginas</h1><p class="from">${list.length} páginas na Leonidapedia, em ordem alfabética.</p><p class="pd-az">${[...groups.keys()].map((k) => `<a href="#pdaz-${k}" data-pdtoc="pdaz-${k}">${k}</a>`).join(" ")}</p>${[...groups.entries()].map(([k, xs]) => `<h2 id="pdaz-${k}">${k}</h2><ul class="pd-cols">${xs.map((x) => `<li>${A(x.url, esc(x.title.replace(/ · (Leonidapedia|Guia do jogador)$/, "")))}</li>`).join("")}</ul>`).join("")}`); },
  categorias: () => { const m = TOPCATS(); return P.pd("Categorias", `<h1>Categorias</h1><p class="from">${m.size} categorias. Cada artigo lista as suas no rodapé.</p><ul class="pd-cols">${[...m.entries()].sort((a, b) => a[0].localeCompare(b[0], "pt")).map(([c, xs]) => `<li>${A(catUrl(c), esc(c))} <small>(${xs.length})</small></li>`).join("")}</ul>`); },
  categoria: (s) => { const m = TOPCATS(); const e = [...m.entries()].find(([c]) => slugify(c) === s); if (!e) return null; const [c, xs] = e; xs.sort((a, b) => a.title.localeCompare(b.title, "pt"));
    return P.pd("Categoria: " + c, `<h1>Categoria: ${esc(c)}</h1><p class="from">${xs.length} página${xs.length > 1 ? "s" : ""} nesta categoria. ${A(W("categorias"), "Todas as categorias")}</p><ul class="pd-cols">${xs.map((a) => `<li>${A(W(a.key), esc(a.title))}</li>`).join("")}</ul>`); },
});
/* páginas antigas (sem motor) entram nas categorias e no artigo aleatório */
[["mundo-vivo", "Mundo vivo", ["Mundo de Leonida", "Sistemas de jogo"]], ["extended-look", "An Extended Look", ["Marketing de GTA VI"]], ["goodtime-state", "The Goodtime State", ["Marketing de GTA VI", "Cultura de Leonida"]], ["linha-do-tempo", "Linha do tempo", ["Grand Theft Auto VI"]], ["colecionaveis", "Colecionáveis e banco de progresso", ["Guia do jogador", "Sistemas de jogo"]], ["jogabilidade", "Jogabilidade", ["Sistemas de jogo"]], ["inspiracoes", "Inspirações reais", ["Geografia de Leonida"]], ["galeria", "Galeria oficial", ["Mídia oficial"]], ["marcas", "Marcas, empresas e apps", ["Cultura de Leonida"]], ["guia", "Guia do jogador", ["Guia do jogador"]], ["guia/missoes", "Missões da história", ["Guia do jogador"]], ["guia/contatos", "Contatos e Strangers & Freaks", ["Guia do jogador"]], ["guia/dinheiro", "Dinheiro", ["Guia do jogador"]], ["guia/atributos", "Habilidades e atributos", ["Guia do jogador", "Sistemas de jogo"]], ["guia/atividades", "Atividades", ["Guia do jogador", "Atividades"]], ["guia/lojas", "Lojas e garagens", ["Guia do jogador"]], ["guia/dicas", "Dicas para iniciantes", ["Guia do jogador"]]]
  .forEach(([k, t, c]) => reg(k, { title: t, cats: c }));

/* ---------- casos relacionados ---------- */
const casesIn = (names) => C.cases.filter((c) => names.includes(c.region));
const casesBlock = (names, r) => { const cs = casesIn(names); return cs.length ? `<ul class="pd-cases">${cs.map((c) => `<li>${A("casos.lnd/" + c.id, `<b>${esc(c.id)}</b> · ${esc(c.title)}`)} <small>${esc(c.region)}</small>${c.src ? r(c.src) : ""}</li>`).join("")}</ul>` : p("Nenhuma investigação do LEO OS começa aqui por enquanto."); };
const PXR = { range: "https://www.powerpyx.com/gta-6-all-shooting-range-gold-medal-challenges/", pool: "https://www.powerpyx.com/gta-6-all-pool-opponent-locations/", drone: "https://www.powerpyx.com/gta-6-all-top-fun-drone-race-time-trial-locations/", arc: "https://www.powerpyx.com/gta-6-all-video-game-locations/", med: "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/", golf: "https://www.powerpyx.com/gta-6-all-golf-course-locations/" };

/* ---------- Estado de Leonida ---------- */
reg("leonida", { title: "Leonida (estado)", cats: ["Geografia de Leonida", "Grand Theft Auto VI"], text: "estado Leonida Goodtime State Palus Dei governador Mike Jimenez condados Gloriana Flórida" }, ({ r }) => ({
  title: "Leonida (estado)", h1: "Leonida", sub: "estado fictício",
  hat: `Este artigo é sobre o estado. Para o jogo, veja ${lk("jogo", "Grand Theft Auto VI")}.`,
  ib: { title: "Estado de Leonida", color: "#c2307a", img: ibImg("regions", "vice-city"), cap: ibCap("regions", "vice-city"), rows: [["Apelido", "“The Goodtime State”" + r(GW("Leonida"))], ["Lema em latim", "<i>Palus Dei</i>" + r(GW("Leonida"))], ["Governador (2026)", "Mike Jimenez" + r(GW("Leonida"))], ["Condados", "5: " + ["Vice-Dale", "Kelly", "Leonard", "Lummox", "Mariana"].map((c) => lk("condados/" + slugify(c), c)).join(", ") + r(WIKI)], ["Maior cidade", lk("regioes/vice-city", "Vice City")], ["Divisa norte", "Estado de Gloriana" + r(GIC)], ["Inspiração", "Flórida, com toques da Geórgia e da Carolina do Norte" + r([GW("Leonida"), GBASE])], ["Tamanho", "cerca de 2× o mapa de GTA V" + r(EDGE)]] },
  lead: p(`<b>Leonida</b> é o estado fictício dos Estados Unidos onde se passa ${lk("jogo", "<i>Grand Theft Auto VI</i>")} (2026). É a versão da Rockstar Games para a Flórida e tem cinco condados: Vice-Dale, Kelly, Mariana, Leonard e Lummox.${r(WIKI)} A maior cidade é ${lk("regioes/vice-city", "Vice City")}, paródia de Miami.${r(WIKI)}`) + p(`No marketing, o estado se vende como “The Goodtime State”, slogan estrelado por Macca, um jacaré cor-de-rosa (veja ${lk("goodtime-state", "The Goodtime State")}).${r(MACCA)} O site oficial apresentou seis regiões em <i>Only in Leonida</i>: ${["vice-city", "leonida-keys", "grassrivers", "port-gellhorn", "ambrosia", "mount-kalaga"].map((k) => lk("regioes/" + k, L.regions.find((x) => x.id === k).name)).join(", ")}.${r(OIL)}`),
  secs: [
    { h: "Geografia", html: p(`A Rockstar disse à revista <i>Edge</i> que a massa de terra de Leonida é quase igual à soma dos mapas jogáveis de GTA IV, GTA V e Red Dead Redemption 2, e que há “uma ordem de grandeza” a mais de interiores.${r(EDGE)} Rob Nelson, da Rockstar North, afirmou que só Vice City tem o dobro do tamanho de Los Santos.${r(WIKI)}`) + p(`O sul é tropical, com o arquipélago das ${lk("regioes/leonida-keys", "Leonida Keys")} e os alagados de ${lk("regioes/grassrivers", "Grassrivers")}. O oeste tem a costa esquecida do Golfo, em ${lk("regioes/port-gellhorn", "Port Gellhorn")}. O interior agrícola gira em torno de ${lk("regioes/ambrosia", "Ambrosia")}, e o norte sobe até as matas do ${lk("regioes/mount-kalaga", "Mount Kalaga")}, na divisa com Gloriana.${r([OIL, GIC])}`),
      sub: [{ h: "Corpos d'água", html: p(`Oceano Atlântico, Golfo de Leonida e Estreito de Leonida; baías Catalan Bay e Gambit Bay; Lake Leonida e os rios de Grassrivers. Praias citadas: Ocean Beach, Washington Beach, Vinewood Beach e North Beaches.${r(GW("Leonida"))}`) },
        { h: "Ilhas", html: p(`Além das Keys (Abismo, Corsair, Maroon, Goose, Big Pine, Shoeless, Riquezas e Permit), há as ilhas de Vice Beach (Starfish, Rialto, Waxman e outras), Crude Islands e Sandbars no Golfo, Featherstone e Zephyr, Frampton, Hyde e Saint Attaway, Dalton e Little Hardin.${r(GW("Leonida"))}`) },
        { h: "Estradas", html: p(`A malha inclui a Interstate 297, as U.S. Routes 1 e 50, a Historic U.S. Route 628 e a Forest Route 88.${r(GW("Leonida"))}`) }] },
    { h: "Condados", html: tbl(["Condado", "Localidades principais", "Inspiração"], [["Vice-Dale", "Vice City, Vice Beach, Hamlet", "Miami-Dade"], ["Kelly", "Ambrosia, Port Gellhorn, Buckskin", "não divulgada"], ["Leonard", "Belville, Waning Sands", "não divulgada"], ["Lummox", "Bonanza, Grayson, Millport, Moreau", "não divulgada"], ["Mariana", "Capri, Key Lento, Watson Bay, Southwind", "não divulgada"]].map(([c, t, i]) => [lk("condados/" + slugify(c), c), esc(t), esc(i)])) + p(`Fontes: ${r([GW("Leonida"), WIKI])}`) },
    { h: "Instituições e infraestrutura", html: ul([`Prisões: Leonida State Prison, na região de Buckskin, e Hamlet Correctional Facility.${r(GW("Leonida"))}`, `Aeroportos: Vice City International Airport, Henry J Edwards Airport (Keys), Sundown Private Airfield, Wild Hog Airfield e Mile Zero Air Station.${r(GW("Leonida"))}`, `Indústria: refinaria Allied Crystal, Goliath Global Plant, Sahara Network Data Center, Tortoise Head Power Station e o porto PortViceCity, o mais movimentado do mundo no jogo.${r(GW("Leonida"))}`, `Esporte: Vice City Narcos (Sahara Arena) e Vice City Mambas (Fleeca Field); autódromos Gellhorn International Raceway, Ambrosia Raceway Park e Boone Speedway.${r([GW("Vice_City_(HD_Universe)"), GW("Leonida")])}`]) },
    { h: "Natureza e clima", html: p(`O jogo tem mais de 170 espécies animais e clima localizado, com furacões e tempestades tropicais.${r(KOT)} Veja ${lk("fauna", "Fauna de Leonida")} e ${lk("mundo-vivo", "Mundo vivo")}.`) },
    { h: "Cultura", html: p(`A paisagem cultural mistura a Miami latina, a rádio caribenha e a música sulista, em mais de 20 ${lk("radio", "estações de rádio")}.${r(GW("Radio_Stations_in_GTA_VI"))} Wikis apontam referências ao fenômeno “Florida Man” (aqui, “Leonida Man”) e a teorias da conspiração sobre o pouso na Lua.${r(GW("Leonida"))} Para marcas paródicas, veja ${lk("marcas", "Marcas, empresas e apps")}.`) },
    { h: "Nomes que ficaram pelo caminho", html: p(`Nomes vistos no vazamento de 2022 ou em material antigo, como Ambrosia County, Bohemia, East Key, Fairyland Forest e Redhill, são tratados por wikis como locais de versões beta.${r(GW("Leonida"))}`) },
  ],
  see: ["regioes", "condados", "lugares", "inspiracoes", "fauna"],
}));

/* ---------- regiões ---------- */
const RX = {
  "vice-city": { cases: ["Vice City"], filter: (x) => ["Vice City", "Port Vice City", "Vice City International Airport", "Tequesta", "Catalan Key", "Gloriana Key"].includes(x[2]), lists: ["Vice City", "Port Vice City", "Vice City International Airport", "Tequesta", "Catalan Key", "Gloriana Key"], gal: [3, 12, 14, 16],
    geo: (r) => p(`Vice City ocupa o sudeste de Leonida, no condado de ${lk("condados/vice-dale", "Vice-Dale")}. Segundo Rob Nelson, só a cidade tem o dobro do tamanho de Los Santos.${r(WIKI)} Do outro lado da baía fica ${lk("vice-beach", "Vice Beach")}, com Ocean Beach e as ilhas.${r(GW("Leonida"))}`) + p(`Bairros: Balsero (mercado de pulgas Tisha-Wocka), Bayside, Crosstown, Downtown (Future Leonida Art Museum e Sahara Arena), La Perle, Little Cuba, Peacock Bay (Peacock Estates), Rockridge (Fleeca Field), Salton, Southside, Stockyard, Tequesta e Vice Decor District. Na baía ficam Catalan Key (Vice City Oceanarium e Courtland Park Tennis Complex), Gloriana Key e PortViceCity.${r(GW("Leonida"))}`),
    act: (r) => ul([`Estande de tiro Griffin Shooting Range, a noroeste da cidade.${r(PXR.range)}`, `Sinuca no Zotico's, em Balsero.${r(PXR.pool)}`, `Corridas de drone Top Fun em Balsero e Downtown.${r(PXR.drone)}`, `Jogos dos Vice City Narcos (Sahara Arena) e dos Vice City Mambas (Fleeca Field).${r(GW("Vice_City_(HD_Universe)"))}`, `Rádios locais: V-Rock, Vice City FM, Vice City Rap Radio e a estação secreta The Sniper of La Perle. Veja ${lk("radio", "Rádio")}.${r(GW("Radio_Stations_in_GTA_VI"))}`]),
    story: (r) => p(`O Capítulo 3, “T**s Ass Drug Money”, começa com a missão “Welcome to Vice City”.${r(GB_MIS)} Dre'Quan Priest arruma para Jason e Lucia um apartamento em Bayside, de Boobie Ike, e Jason passa a trabalhar para ele.${r([GW("Jason_Duval"), GW("Dre%27Quan_Priest")])} Na cidade acontecem o roubo ao Sinfrontera National Bank e o “Cartel Heist”, comandados por Raul Bautista.${r(GW("Raul_Bautista"))}`) },
  "leonida-keys": { cases: ["Leonida Keys"], filter: (x) => ["Key Lento", "Maroon Key", "Goose Key", "Watson Bay"].includes(x[2]), lists: ["Key Lento", "Maroon Key", "Goose Key", "Watson Bay", "Southwind", "Capri"], gal: [6, 13],
    geo: (r) => p(`Arquipélago no extremo sul do estado, no condado de ${lk("condados/mariana", "Mariana")}. A ilha principal, Key Lento, é inspirada em Key Largo.${r([GBASE, GW("Leonida")])} Outras ilhas: Abismo Key, Corsair Key, Maroon Key, Goose Key, Big Pine, Shoeless Keys, Riquezas Keys e Permit Keys. Há o Henry J Edwards Airport, em Bobcat Key, e a Mile Zero Air Station.${r(GW("Leonida"))}`),
    act: (r) => ul([`Mergulho: o banco de progresso lista 33 descobertas subaquáticas.${r(PYX)}`, `Sinuca no The Rusty Anchor, em Key Lento.${r(PXR.pool)}`, `Missões de Kenton, que procura tesouros em pontos de mergulho.${r(PX_SF)}`, `Lanchas, jet ski e pesca, mostrados em ${lk("extended-look", "An Extended Look")}.${r(KG)}`]),
    story: (r) => p(`O Capítulo 1, “Just Like Paradise”, se passa nas Keys.${r(GB_MIS)} Jason mora de graça numa casa de Brian Heder em Key Lento, em troca de serviços ilegais, e trabalha no estaleiro Brian's Boat Works & Marina com Cal e Donnie.${r([GW("Jason_Duval"), GW("Cal_Hampton")])} O capítulo termina com a casa incendiada e a fuga do casal.${r(GW("Jason_Duval"))}`) },
  grassrivers: { cases: [], filter: (x) => /grassrivers/i.test(x[0] + " " + x[1]), lists: ["Mariana County"], gal: [7],
    geo: (r) => p(`Grassrivers é a versão de Leonida para os Everglades: pântano, mangue e canais estreitos no sul do estado.${r([OIL, GBASE])} A GTA Wiki situa a região no condado de ${lk("condados/mariana", "Mariana")}, junto de Pelican Valley, Gullet Marsh e o Paradise RV Park.${r(GW("Leonida"))} Guias também citam Tola Bay e o Paradise Garage, perto de Watson Bay.${r("https://beebom.com/gta-6-locations/")}`),
    act: (r) => ul([`Passeios de aerobarco e caça a jacaré.${r(KG)}`, `Missões de Kirk, caçador do lendário Skunk Ape, que contam para Strangers & Freaks.${r(PX_SF)}`, `Observação de animais: jacarés, peixes-boi, flamingos e espécies invasoras como iguanas e sapos-cururus.${r(GIC)}`]),
    story: (r) => p(`No Capítulo 1, um serviço leva Jason e Lucia ao centro de visitantes de Grassrivers, onde os dois caem numa armação policial.${r(GW("Jason_Duval"))} Um dos finais possíveis também se passa na região.${r(GW("Jason_Duval"))}`) },
  "port-gellhorn": { cases: ["Port Gellhorn"], filter: (x) => ["Port Gellhorn", "Gellhorn International Raceway", "Wild Hog Point"].includes(x[2]), lists: ["Port Gellhorn", "Gellhorn International Raceway", "Wild Hog Point"], gal: [10, 8],
    geo: (r) => p(`Cidade do litoral do Golfo, no condado de ${lk("condados/kelly", "Kelly")}, inspirada na “Forgotten Coast” da Flórida.${r([OIL, GI6])} Ao redor ficam Draper Island, Wild Hog Point (com o Wild Hog Airfield), o Gellhorn International Raceway e as Crude Islands.${r(GW("Leonida"))}`),
    act: (r) => ul([`Estande de tiro Rodgers Ranch, na borda nordeste da cidade.${r(PXR.range)}`, `Sinuca no Delights Cabaret.${r(PXR.pool)}`, `Fliperama “Bang For Your Buck” na Bargain World.${r(PXR.arc)}`, `Missões de Alvan sobre turistas desaparecidos (“Gellhorn's Missing Tourists”).${r(PX_SF)}`]),
    story: (r) => p(`No Capítulo 2, “Paradise Lost”, Lucia esconde Jason no Starlet Motel enquanto ele se recupera. Os dois roubam lojas no interior e assaltam o Delights a pedido de Vicki.${r(GW("Jason_Duval"))}`) },
  ambrosia: { cases: [], filter: (x) => x[2] === "Ambrosia" || /ambrosia/i.test(x[0]), lists: ["Ambrosia", "Buckskin", "Emerald Springs", "Kelly County"], gal: [9],
    geo: (r) => p(`Cidade industrial do interior, no condado de ${lk("condados/kelly", "Kelly")}, inspirada em Clewiston e na indústria do açúcar.${r([OIL, GW("Allied_Crystal_Sugar_Refinery")])} Além da refinaria Allied Crystal, tem o Ambrosia Raceway Park, a Ambrosia Rodeo Association e o Thrillbilly Mud Club.${r(GW("Leonida"))}`),
    act: (r) => ul([`Corrida de drone Top Fun em Ambrosia.${r(PXR.drone)}`, `Lama e caminhonetes no Thrillbilly Mud Club, que tem uma estação de rádio ouvida só nos arredores do clube.${r(GW("Radio_Stations_in_GTA_VI"))}`, `Missões de Billy, incluindo “Thrillbillies”.${r(PX_SF)}`]),
    story: (r) => p(`Segundo a GTA Wiki, Jason nasceu em Ambrosia e jogou futebol americano no time da escola, os Ambrosia Copperheads, ao lado de Dre'Quan Priest.${r([GW("Jason_Duval"), GW("Dre%27Quan_Priest")])}`) },
  "mount-kalaga": { cases: ["Mount Kalaga", "Lake Tallaloko"], filter: (x) => /kalaga/i.test(x[0] + " " + x[1]) || ["Moreau", "Millport", "Grayson"].includes(x[2]), lists: ["Lummox County", "Millport", "Moreau", "Grayson"], gal: [11],
    geo: (r) => p(`Parque nacional no norte de Leonida, no condado de ${lk("condados/lummox", "Lummox")}, com relevo inspirado nas montanhas da Geórgia e da Carolina do Norte.${r([GW("Leonida"), GI6])} A região inclui Bonanza (com a MacAlister Gold Mine), Grayson, Millport, Moreau, o Tallaloko Lakeside Resort e os Domed Hills.${r(GW("Leonida"))} A divisa com o estado de Gloriana fica ao norte.${r(GIC)}`),
    act: (r) => ul([`Caça, pesca e trilhas off-road, segundo o texto oficial.${r(OIL)}`, `Cinco dos dez pontos de meditação ficam no condado, incluindo Ascent Mountain, no topo do Mount Kalaga, liberado só depois dos outros.${r(PXR.med)}`, `Sinuca no Jacob's Tavern, em Millport, e corrida de drone na serraria de Moreau.${r([PXR.pool, PXR.drone])}`]),
    story: null },
};
const pick = (pl, n) => { const named = pl.filter((y) => y[5] !== "outro"); return named.concat(pl.filter((y) => y[5] === "outro")).slice(0, n); };
const regionArt = (id) => ({ r }) => {
  const g = L.regions.find((x) => x.id === id), x = RX[id];
  const pl = PL().filter(x.filter);
  const ncases = casesIn(x.cases).length;
  return {
    title: g.name, sub: "região de Leonida",
    ib: { title: g.name, color: "#3a1450", img: ibImg("regions", id), cap: ibCap("regions", id), rows: [["Lema oficial", `<i>${esc(g.tag)}</i>` + r(OIL)], ["Tradução", esc(g.tagPt)], ["Condado", g.county && g.county !== "—" ? lk("condados/" + slugify(g.county), esc(g.county)) : id === "grassrivers" ? lk("condados/mariana", "Mariana") + r(GW("Leonida")) : "—"], ["Inspiração", esc(g.inspo) + r(g.src.slice(1))], ["Pontos no mapa", `${pl.length || "—"} · ${mapBtn(g.name)}`], ["Investigações", ncases ? String(ncases) : "—"], ["Selo", badge(g.conf)]] },
    lead: p(`<b>${g.name}</b> é uma das seis regiões de ${lk("leonida", "Leonida")} apresentadas pela Rockstar Games na seção <i>Only in Leonida</i> do site oficial de ${lk("jogo", "<i>Grand Theft Auto VI</i>")}, sob o lema “${esc(g.tag)}” (“${esc(g.tagPt)}”).${r(OIL)}`) + p(esc(g.desc) + r(g.src)),
    secs: [
      { h: "Geografia", html: x.geo(r) },
      { h: "Lugares notáveis", html: tbl(["Lugar", "Nota", "Selo"], g.places.map(([n, d, c]) => [esc(n), esc(d), badge(c)])) + p(`Fontes: ${r(g.src)}`) },
      { h: "Atividades", html: x.act(r) },
      x.story ? { h: "Na história", html: spoil(`o papel de ${g.name} na campanha`, x.story(r)) } : null,
      { h: "Investigações do LEO OS", html: casesBlock(x.cases, r) + p(A("casos.lnd/" + id, "Abrir as investigações desta região no app →")) },
      { h: "Lugares no mapa", html: (pl.length ? p(`${pl.length} pontos nomeados pelo mapeamento GTADB.${r(GTADB)} Uma amostra:`) + placesBlock(pick(pl, 24)) : "") + p("Listas completas: " + x.lists.map((d) => lk("lugares/" + slugify(d), esc(d))).join(" · ")) },
      { h: "Galeria", html: `<div class="pd-gal">${x.gal.map(gal).join("")}</div>` },
    ],
    see: ["regioes", "leonida", "lugares", ...(id === "vice-city" ? ["vice-beach"] : []), "inspiracoes"],
    ext: [[OIL, "Only in Leonida (site oficial)"]],
  };
};
L.regions.forEach((g) => reg("regioes/" + g.id, { title: g.name, cats: ["Regiões de Leonida", "Geografia de Leonida"], text: [g.tag, g.tagPt, g.desc, g.inspo, g.districts || "", ...g.places.map((x) => x[0])].join(" ") }, regionArt(g.id)));
reg("regioes", { title: "Regiões de Leonida", cats: ["Regiões de Leonida", "Geografia de Leonida"], text: "regiões Only in Leonida seis" }, ({ r }) => ({
  title: "Regiões de Leonida", sub: "artigo de lista",
  lead: p(`A Rockstar Games apresentou ${lk("leonida", "Leonida")} em seis regiões na seção <i>Only in Leonida</i>, aberta junto com o segundo trailer, em 6 de maio de 2025.${r([OIL, GI6])} O estado tem cinco ${lk("condados", "condados")}; as regiões são recortes de divulgação e não coincidem exatamente com eles.${r(WIKI)}`) + `<div class="pd-grid">${L.regions.map((g) => A(W("regioes/" + g.id), `<span class="art">${P.scene(g.id, 300, 120)}</span><div><b>${g.name}</b><span><i>${esc(g.tag)}</i> · ${esc(g.inspo)}</span></div>`, "pd-card")).join("")}</div>`,
  secs: [{ h: "Comparação", html: tbl(["Região", "Lema", "Condado", "Inspiração"], L.regions.map((g) => [lk("regioes/" + g.id, g.name), `<i>${esc(g.tag)}</i>`, g.county && g.county !== "—" ? lk("condados/" + slugify(g.county), esc(g.county)) : "—", esc(g.inspo)])) + p(`Fontes: ${r([OIL, GBASE])}`) },
    { h: "Fora das seis regiões", html: p(`Vice Beach, Hamlet, Belville e Waning Sands aparecem no jogo, mas não ganharam página própria no site oficial. Veja ${lk("vice-beach", "Vice Beach")} e ${lk("condados/leonard", "Condado de Leonard")}.${r(GW("Leonida"))}`) }],
  see: ["leonida", "condados", "lugares"],
}));

/* ---------- Vice Beach ---------- */
reg("vice-beach", { title: "Vice Beach", cats: ["Geografia de Leonida", "Condado de Vice-Dale"], text: "Vice Beach Ocean Beach Washington Beach ilhas Starfish art déco Leaf Links" }, ({ r }) => { const pl = PL().filter((x) => ["Vice Beach", "Rialto Islands", "Starfish Island"].includes(x[2])); const M = MD(), g5 = M && M.gallery[4]; return {
  title: "Vice Beach", sub: "cidade do condado de Vice-Dale",
  ib: { title: "Vice Beach", color: "#e0457f", img: g5 ? `<img class="md-img" src="${esc(g5.src)}" alt="${esc(g5.caption_pt)}" loading="lazy" width="640" height="360">` : "", cap: g5 ? `${esc(g5.caption_pt)}. ${M.creditLine(g5)}` : "", rows: [["Condado", lk("condados/vice-dale", "Vice-Dale")], ["Inspiração", "Miami Beach / Ocean Drive" + r(GBASE)], ["Bairros", "Ocean Beach, Washington Beach"], ["Pontos no mapa", `${pl.length} · ${mapBtn("Vice Beach")}`]] },
  lead: p(`<b>Vice Beach</b> é a cidade insular do condado de ${lk("condados/vice-dale", "Vice-Dale")}, do outro lado da baía de ${lk("regioes/vice-city", "Vice City")}. Abriga Ocean Beach, Washington Beach e uma série de ilhas.${r(GW("Leonida"))} Ocean Beach, com hotéis art déco em tons pastel, é a área mais citada pela Rockstar.${r(OIL)}`),
  secs: [
    { h: "Geografia", html: p(`Ilhas e praias citadas: Ocean Beach, Washington Beach (Washington Island), Waxman Island, Starfish Island, Salton Memorial Island, Penmarch Isle, Vespucci Island, Catalan Island, Casanova Island, Rialto Islands, Oldby Island, Leaf Links e Dalton Island.${r(GW("Leonida"))}`) },
    { h: "Ocean Beach", html: p(`Ocean Beach corresponde a Miami Beach e Ocean Drive.${r(GBASE)} É, de longe, o bairro com mais pontos nomeados no mapeamento de fãs: ${PL().filter((x) => x[1] === "Ocean Beach").length}.${r(GTADB)} O pacote de pré-venda Vintage Vice City trazia uma garagem em Shore Court, perto de Ocean Beach.${r(EDIT)}`) },
    { h: "Atividades", html: ul([`Golfe no campo Leaf Links.${r(PXR.golf)}`, `Corrida de drone Top Fun em Vice Beach.${r(PXR.drone)}`]) },
    { h: "Na história", html: spoil("Capítulo 4", p(`O Capítulo 4, “Vice City, Baby”, abre com a missão “Ocean Beach”.${r(GB_MIS)} Jason e Lucia se instalam no quarto 701 do Y Hotel como “Mr. e Mrs. Walker”.${r(GW("Jason_Duval"))}`)) },
    { h: "Lugares no mapa", html: placesBlock(pick(pl, 24)) + p(`Listas completas: ${["Vice Beach", "Rialto Islands", "Starfish Island"].map((d) => lk("lugares/" + slugify(d), d)).join(" · ")}`) },
  ],
  see: ["regioes/vice-city", "condados/vice-dale", "lugares/vice-beach"],
}; });

/* ---------- condados ---------- */
const CX = {
  "Vice-Dale": { inspo: "Miami-Dade", cases: ["Vice City", "Hamlet"], color: "#c2307a", regions: ["vice-city"], text: (r) => p(`Reúne ${lk("regioes/vice-city", "Vice City")}, ${lk("vice-beach", "Vice Beach")} e Hamlet.${r(WIKI)} Em Hamlet ficam o Boone Speedway e a Hamlet Correctional Facility; Bluegrass e Peregrine Bay, com a Tortoise Head Power Station, completam o condado.${r(GW("Leonida"))}`) },
  Kelly: { inspo: "não divulgada", cases: ["Kelly County", "Port Gellhorn"], color: "#8a5a44", regions: ["port-gellhorn", "ambrosia"], text: (r) => p(`Condado do oeste e do interior, com ${lk("regioes/ambrosia", "Ambrosia")}, ${lk("regioes/port-gellhorn", "Port Gellhorn")} e Buckskin.${r(WIKI)} A área de Buckskin inclui Buckskin Swamp, Burial Creek, Emerald Springs, o pomar Father Scrumpy's, Frogswater, Howe Dairy, a Leonida State Prison, Manifest Canyon e Tucker's Citrus Farms.${r(GW("Leonida"))}`) },
  Leonard: { inspo: "não divulgada", cases: ["Leonard County", "Little Hardin Island"], color: "#1b6fb5", regions: [], text: (r) => p(`Condado da costa atlântica. Belville tem o Cellerica Campus e o Chateau Cellerica; Waning Sands tem o Evergreen Mall of Waning Sands, Sabal Palms, Sundown e o Sundown Private Airfield. Há ainda o Mount Hailes Country Club, o Richard Barebone State Park, as North Beaches (Vinewood Beach) e Little Hardin Island.${r(GW("Leonida"))}`) + p(`O condado não ganhou região própria em <i>Only in Leonida</i>.${r(OIL)}`) },
  Lummox: { inspo: "não divulgada", cases: ["Lummox County", "Mount Kalaga", "Lake Tallaloko"], color: "#24503a", regions: ["mount-kalaga"], text: (r) => p(`O condado do norte, na divisa com Gloriana, onde fica o ${lk("regioes/mount-kalaga", "Mount Kalaga National Park")}.${r([WIKI, GIC])} Localidades: Bonanza (MacAlister Gold Mine), Grayson, Millport, Moreau e o Tallaloko Lakeside Resort; ilhas Featherstone e Zephyr no Golfo; Frampton, Hyde e Saint Attaway no Atlântico.${r(GW("Leonida"))}`) },
  Mariana: { inspo: "não divulgada", cases: ["Mariana County", "Leonida Keys", "Pelican Valley"], color: "#19a3b6", regions: ["leonida-keys", "grassrivers"], text: (r) => p(`O condado do extremo sul reúne as ${lk("regioes/leonida-keys", "Leonida Keys")}, ${lk("regioes/grassrivers", "Grassrivers")}, Capri, Key Lento, Watson Bay e Southwind.${r([WIKI, GW("Leonida")])} Também ficam aqui Belpoint, Breakwater Quarry, a Goliath Global Plant, o Sahara Network Data Center, Pelican Valley, o Paradise RV Park, Gullet Marsh, o Henry J Edwards Airport e a Mile Zero Air Station.${r(GW("Leonida"))}`) },
};
Object.entries(CX).forEach(([c, x]) => reg("condados/" + slugify(c), { title: "Condado de " + c, cats: ["Condados de Leonida", "Geografia de Leonida", "Condado de " + c], text: c + " condado " + COUNTY[c].join(" ") }, ({ r }) => {
  const pl = PL().filter((y) => COUNTY[c].includes(y[2]));
  return {
    title: "Condado de " + c, sub: "condado de Leonida",
    ib: { title: "Condado de " + c, color: x.color, img: x.regions[0] ? ibImg("regions", x.regions[0]) : "", cap: x.regions[0] ? ibCap("regions", x.regions[0]) : "", rows: [["Estado", lk("leonida", "Leonida")], ["Inspiração", esc(x.inspo) + (x.inspo === "Miami-Dade" ? r(WIKI) : "")], ["Regiões oficiais", x.regions.length ? x.regions.map((k) => lk("regioes/" + k, L.regions.find((g) => g.id === k).name)).join(", ") : "nenhuma"], ["Localidades", String(COUNTY[c].length)], ["Pontos no mapa", String(pl.length)], ["Investigações", String(casesIn(x.cases).length)]] },
    lead: p(`O <b>condado de ${c}</b> é um dos cinco condados do estado fictício de ${lk("leonida", "Leonida")}, em ${lk("jogo", "<i>Grand Theft Auto VI</i>")}.${r(WIKI)}`) + x.text(r),
    secs: [
      { h: "Localidades", html: tbl(["Localidade", "Pontos no mapa", "Bairros com mais pontos"], COUNTY[c].map((d) => { const xs = pl.filter((y) => y[2] === d); return [lk("lugares/" + slugify(d), esc(d)), String(xs.length), byHood(xs).filter((g) => g[0] !== "Sem bairro definido").slice(0, 3).map((g) => esc(g[0])).join(", ") || "—"]; })) + p(`Contagens do mapeamento GTADB.${r(GTADB)}`) },
      { h: "Tipos de lugar", html: tbl(["Tipo", "Pontos"], tagStats(pl).slice(0, 10).map(([t, n]) => [TAG[t] || t, String(n)])) },
      { h: "Investigações do LEO OS", html: casesBlock(x.cases, r) },
    ],
    see: ["condados", "leonida", "lugares", ...x.regions.map((k) => "regioes/" + k)],
  };
}));
reg("condados", { title: "Condados de Leonida", cats: ["Condados de Leonida", "Geografia de Leonida"], text: L.counties.map((c) => c.join(" ")).join(" ") }, ({ r }) => ({
  title: "Condados de Leonida", sub: "artigo de lista",
  lead: p(`${lk("leonida", "Leonida")} se divide em cinco condados: Vice-Dale, Kelly, Mariana, Leonard e Lummox. Vice-Dale é inspirado em Miami-Dade.${r(WIKI)}`),
  secs: [{ h: "Lista", html: tbl(["Condado", "Localidades", "Regiões oficiais", "Pontos no mapa"], Object.keys(CX).map((c) => [lk("condados/" + slugify(c), c), esc((L.counties.find((x) => x[0] === c) || ["", ""])[1]), CX[c].regions.map((k) => lk("regioes/" + k, L.regions.find((g) => g.id === k).name)).join(", ") || "—", String(PL().filter((y) => COUNTY[c].includes(y[2])).length)])) + p(`Fontes: ${r([GW("Leonida"), WIKI, GTADB])}`) },
    { h: "Outros lugares citados", html: p(`Leonida State Prison, Lake Leonida, Catalan Bay, Gambit Bay e as ilhas Dalton, Hyde, Frampton, Zephyr e Featherstone.${r(GW("Leonida"))}`) }],
  see: ["leonida", "regioes", "lugares"],
}));

/* ---------- personagens ---------- */
const PX = {
  jason: { wiki: GW("Jason_Duval"), born: "1º de maio de 1996, Ambrosia", from: "Leonida", aff: "Brian Heder; depois Boobie Ike e Raul Bautista", res: "Key Lento (Cap. 1)", first: "Trailer 1 (dezembro de 2023)",
    bg: (r) => p(`Jason é veterano do Exército e trabalha para traficantes nas Leonida Keys.${r(OIL)} A Rockstar o descreve como alguém que quer uma vida fácil, mas para quem as coisas só ficam mais difíceis.${r(OIL)}`) + p(`Segundo a GTA Wiki, ele nasceu em Ambrosia em 1996, jogou futebol americano pelo colégio ao lado de ${lk("personagens/drequan", "Dre'Quan Priest")} e serviu na unidade fictícia Marauders, chegando a sargento antes de ser expulso. Nas Keys, trabalha no estaleiro de ${lk("personagens/brian", "Brian Heder")} e mora de graça numa casa dele em Key Lento.${r(GW("Jason_Duval"))}`),
    pers: (r) => p(`Reservado e estoico, sobretudo em comparação com Lucia; a cautela vem do passado militar e de uma infância instável.${r(GW("Jason_Duval"))} Tem uma tatuagem de caveira de boina com a palavra “MARAUDER” no braço esquerdo.${r(GW("Jason_Duval"))}`),
    story: (r) => p(`Capítulo 1: Jason espera a saída de Lucia da prisão; depois da morte do amigo Donnie, um serviço termina numa armação policial em Grassrivers e ele é baleado.${r(GW("Jason_Duval"))} Capítulo 2: Lucia o esconde no Starlet Motel, em Port Gellhorn.${r(GW("Jason_Duval"))} Capítulos 3 e 4: em Vice City, ele trabalha para Boobie Ike e para Raul Bautista em assaltos como o do Sinfrontera National Bank e o do aeroporto.${r(GW("Jason_Duval"))} Capítulo 5: o casal enfrenta o capitão corrupto Aldo Méndez e o magnata Giorgio Gallo pela posse de um disco rígido com material de chantagem.${r([WIKI, GW("Jason_Duval")])} O final depende do perfil criminal, da poupança Family Savings, do relacionamento e das escolhas do jogador.${r(WIKI)}`),
    trivia: (r) => ul([`O sobrenome pode vir de William Pope Duval, primeiro governador civil do Território da Flórida.${r(GW("Jason_Duval"))}`, `A dupla Jason e Lucia é inspirada em Bonnie e Clyde, segundo wikis de fãs.${r(GW("Jason_Duval"))}`, `A altura difere entre a carteira de motorista (6'3") e o menu do jogo (6'1").${r(GW("Jason_Duval"))}`]) },
  lucia: { wiki: GW("Lucia_Caminos"), born: "20 de novembro de 2000, Liberty City", from: "Liberty City", aff: "Jason Duval", res: "Key Lento (Cap. 1)", first: "Trailer 1 (dezembro de 2023)",
    bg: (r) => p(`O pai de Lucia a ensinou a lutar assim que ela aprendeu a andar. Ela sai da Penitenciária de Leonida decidida a fazer as coisas direito desta vez; a mãe sonhava com uma vida melhor desde os tempos de Liberty City.${r(OIL)}`) + p(`Segundo a GTA Wiki, Lucia é porto-riquenha-americana, nascida no bairro de Bohan, e foi presa depois de um roubo frustrado em Little Cuba. Sai antes do prazo por um programa de condicional com tornozeleira.${r(GW("Lucia_Caminos"))} A mãe, ${lk("personagens-secundarios", "Mia Caminos")}, é corretora de imóveis.${r(GW("Lucia_Caminos"))}`),
    pers: (r) => p(`Ambiciosa, impulsiva e determinada, costuma empurrar Jason para trabalhos mais arriscados e mais bem pagos.${r(GW("Lucia_Caminos"))} A roteirista Alexa D'Agostino disse que Lucia foi inspirada em parte em mulheres que ela conhece.${r(GW("Lucia_Caminos"))}`),
    story: (r) => p(`Lucia e Jason se conheceram em 2024, quando ela roubou um carro que ele tentava recuperar. Depois que se separam, ela é presa e conta a Jason que os dois têm um filho, Tomás, que está com o serviço social.${r([WIKI, GW("Lucia_Caminos")])} Ao longo da história, o casal trabalha para Raul Bautista e Boobie Ike, foge de Aldo Méndez e é traído por Giorgio Gallo.${r(GW("Lucia_Caminos"))} Em alguns finais, Tomás cresce em Liberty City.${r(WIKI)}`),
    trivia: (r) => ul([`Costuma ser chamada de primeira protagonista mulher da série, mas a GTA Wiki lembra que há outras desde o GTA de 1997.${r(GW("Lucia_Caminos"))}`, `A atuação de Manni L. Perez foi indicada a Melhor Atuação no The Game Awards 2026.${r(WIKI)}`, `Lucia virou alvo de reações misóginas na internet, criticadas pela imprensa.${r(WIKI)}`]) },
  cal: { wiki: GW("Cal_Hampton"), born: "—", from: "Leonida", aff: "Brian Heder; Jason Duval", res: "Key Lento, com a irmã e o cunhado", first: "Only in Leonida (maio de 2025)",
    bg: (r) => p(`Amigo e parceiro de Jason, associado de Brian. Passa o tempo em casa ouvindo as comunicações da Guarda Costeira, entre cervejas e navegação privada; a “paranoia casual” é sua marca.${r([OIL, GW("Cal_Hampton")])}`),
    pers: (r) => p(`Tranquilo, paranoico e fã de teorias da conspiração; leal aos amigos.${r(GW("Cal_Hampton"))} A frase oficial dele é “What if everything on the internet was true?”.${r(OIL)}`),
    story: (r) => p(`Cal ajuda Jason nos primeiros serviços e na preparação da casa para a volta de Lucia. Depois da morte de Donnie, fica deprimido e larga a cocaína em homenagem ao amigo; ajuda o casal quando Jason é baleado e fica em Mariana quando os dois partem.${r(GW("Cal_Hampton"))} Na maioria dos finais, uma cena pós-créditos mostra Cal decifrando o disco rígido.${r(WIKI)}`),
    trivia: (r) => ul([`Dirige um Bison 900 marrom.${r(GW("Cal_Hampton"))}`, `Bobby Moynihan é ex-integrante do <i>Saturday Night Live</i>.${r(CAST)}`]) },
  boobie: { wiki: GW("Boobie_Ike"), born: "—", from: "Vice City (La Perle)", aff: "Only Raw Records; Jack of Hearts", res: "Vice City", first: "Only in Leonida (maio de 2025)",
    bg: (r) => p(`Lenda local de Vice City, transformou o dinheiro das ruas num império de imóveis, um clube de strip e um estúdio de gravação.${r(OIL)} Segundo a GTA Wiki, é haitiano-americano, cresceu em La Perle e aprendeu o ofício com o traficante William “Ducky” Brown.${r(GW("Boobie_Ike"))}`),
    pers: (r) => p(`Carismático e seguro de si, alegre na superfície e sério nos negócios. Sua frase oficial: “It's all about heart”.${r([OIL, GW("Boobie_Ike")])}`),
    story: (r) => p(`Boobie cede a Jason e Lucia um apartamento em Bayside e põe Jason para recolher e vender drogas e como seu motorista. A parceria acaba depois de um negócio malsucedido e de uma batida policial.${r(GW("Boobie_Ike"))}`),
    trivia: (r) => ul([`O clube Jack of Hearts fica em Crosstown.${r(GW("Boobie_Ike"))}`, `Associado ao sedã Emperor e à pistola K17.${r(GW("Boobie_Ike"))}`]) },
  drequan: { wiki: GW("Dre%27Quan_Priest"), born: "—", from: "Ambrosia", aff: "Only Raw Records; Boobie Ike", res: "Vice City", first: "Only in Leonida (maio de 2025)",
    bg: (r) => p(`Ex-traficante que quer entrar no mundo da música; comanda a Only Raw Records ao lado de Boobie.${r(OIL)} A gravadora funciona no Jack of Hearts e agencia a dupla ${lk("personagens/dimez", "Real Dimez")}.${r(GW("Dre%27Quan_Priest"))}`),
    pers: (r) => p(`Mais “hustler” que gângster, segundo a GTA Wiki. É amigo de infância de Jason, de Ambrosia.${r(GW("Dre%27Quan_Priest"))}`),
    story: (r) => p(`Oferece a Jason e Lucia um lugar para ficar em Vice City, desde que paguem Boobie com trabalho. Depois ajuda Jason a roubar o carro do rapper DWNPLY, que afastou Roxy da dupla.${r(GW("Dre%27Quan_Priest"))}`),
    trivia: (r) => ul([`DWNPLY é interpretado pelo rapper Denzel Curry.${r(CAST)}`]) },
  dimez: { wiki: GW("Real_Dimez"), born: "—", from: "Vice City", aff: "Only Raw Records", res: "Vice City", first: "Only in Leonida (maio de 2025)",
    bg: (r) => p(`Bae-Luxe e Roxy são amigas desde o colégio e ganham dinheiro com rap e redes sociais. Um hit com o rapper local DWNPLY chamou atenção e elas assinaram com a Only Raw Records.${r([OIL, GW("Real_Dimez")])}`),
    pers: (r) => p(`A ascensão delas acontece por vídeos virais no ${lk("celular", "Snapmatic")}. Frase oficial: “Viral videos. Viral hooks.”${r([OIL, WIKI])}`),
    story: null,
    trivia: (r) => ul([`Nos créditos, Bae-Luxe é interpretada por Hood Brat e Roxy Rashad por Krissy Celess.${r(CAST)}`, `Uma arte digital das Real Dimez apareceu do lado de fora do Clevelander Hotel, em Miami Beach.${r(GW("Real_Dimez"))}`]) },
  raul: { wiki: GW("Raul_Bautista"), born: "—", from: "República Dominicana", aff: "Equipe de assaltos própria", res: "Casa-barco na Ocean Beach Marina", first: "Only in Leonida (maio de 2025)",
    bg: (r) => p(`Assaltante de bancos experiente, confiante, charmoso e astuto, que recruta talentos para golpes cada vez mais arriscados.${r(OIL)} Segundo a GTA Wiki, é dominicano, ex-colega de cela de Brian Heder e teria sido agente de inteligência.${r(GW("Raul_Bautista"))}`),
    pers: (r) => p(`Pragmático e franco sobre os próprios erros; tem um filho adulto de quem se mantém afastado. Frase oficial: “Experience counts.”${r([OIL, GW("Raul_Bautista")])}`),
    story: (r) => p(`Raul recruta Jason e Lucia como pilotos de fuga e comanda o roubo ao Sinfrontera National Bank (“The Cartel Heist”) e o plano no aeroporto de Vice City. Traído por Valentina, é torturado por Aldo Méndez e encontrado à beira da morte em sua casa-barco.${r(GW("Raul_Bautista"))}`),
    trivia: (r) => ul([`Aparece na arte de capa segurando um fuzil diante do Sinfrontera National Bank.${r(GW("Raul_Bautista"))}`, `Fala espanhol dominicano com sotaque do Cibao.${r(GW("Raul_Bautista"))}`]) },
  brian: { wiki: GW("Brian_Heder"), born: "—", from: "Leonida Keys", aff: "Brian's Boat Works & Marina", res: "Key Lento", first: "Only in Leonida (maio de 2025)",
    bg: (r) => p(`Traficante veterano dos tempos áureos do contrabando nas Keys. Mantém um estaleiro com a terceira esposa, Lori, e deixa os jovens fazerem o trabalho sujo.${r(OIL)} É o dono da casa onde Jason mora e ex-colega de cela de Raul Bautista.${r(GW("Brian_Heder"))}`),
    pers: (r) => p(`Tranquilo, falante e prático; gosta de charutos e sangria. Frase oficial: “Nothing better than a Mudslide at sunset.”${r([OIL, GW("Brian_Heder")])}`),
    story: (r) => p(`Depois da morte de Donnie e de um tiroteio em que Lori é feita refém, Brian se aposenta com ela. Mais tarde, numa viagem pelas ilhas, ainda arranja um carregamento de armas para a equipe de Raul.${r(GW("Brian_Heder"))}`),
    trivia: (r) => ul([`Lori Heder é interpretada por Orlagh Cassidy.${r(CAST)}`, `Dirige uma Caracara 4x4 prateada.${r(GW("Brian_Heder"))}`]) },
};
L.people.forEach((pp) => reg("personagens/" + pp.id, { title: pp.name, cats: ["Personagens de GTA VI", pp.role === "Protagonista" ? "Protagonistas" : "Personagens principais"], text: [pp.role, pp.quote, pp.bio, pp.voice].join(" ") }, ({ r }) => {
  const x = PX[pp.id];
  const actor = pp.id === "dimez" ? "Hood Brat (Bae-Luxe), Krissy Celess (Roxy)" : pp.voice;
  return {
    title: pp.name, sub: "personagem de Grand Theft Auto VI",
    ib: { title: esc(pp.name), color: `hsl(${pp.hue} 55% 32%)`, img: ibImg("people", pp.id) || `<div class="pd-ib-svg">${P.avatar(pp, 290, 200, { svg: true })}</div>`, cap: ibCap("people", pp.id), rows: [["Papel", esc(pp.role) + r(OIL)], ["Interpretação", esc(actor || "—") + r(CAST)], ["Origem", esc(x.from) + r(x.wiki)], x.born !== "—" ? ["Nascimento", esc(x.born) + r(x.wiki)] : null, ["Afiliação", esc(x.aff)], ["Residência", esc(x.res)], ["Primeira aparição", esc(x.first)], ["Selo", badge(pp.conf)]] },
    lead: p(`<b>${esc(pp.name)}</b> ${pp.id === "dimez" ? "são uma dupla de rap" : pp.role === "Protagonista" ? "é um dos dois protagonistas" : "é um personagem"} de ${lk("jogo", "<i>Grand Theft Auto VI</i>")} (2026)${actor ? `, ${pp.id === "dimez" ? "interpretadas" : pp.id === "lucia" ? "interpretada" : "interpretado"} por ${esc(actor)}` : ""}.${r([OIL, CAST])} ${esc(pp.bio)}${r(pp.src)}`) + (pp.quote ? quote(pp.quote, "texto oficial de <i>Only in Leonida</i>" + r(OIL)) : ""),
    secs: [
      { h: "Biografia", html: x.bg(r) },
      { h: "Personalidade", html: x.pers(r) },
      x.story ? { h: "Papel na história", html: spoil(`a trajetória de ${esc(pp.name)} na campanha`, x.story(r)) } : null,
      { h: "Curiosidades", html: x.trivia(r) },
    ],
    see: ["personagens", "personagens-secundarios", "elenco", ...(pp.id === "jason" ? ["personagens/lucia"] : pp.id === "lucia" ? ["personagens/jason"] : [])],
    ext: [[OIL, "Only in Leonida (site oficial)"], [x.wiki, "Verbete na GTA Wiki (fãs)"]],
  };
}));

/* personagens secundários (créditos oficiais + wikis) */
const SEC = [
  ["Mia Caminos", "Roselyn Sanchez", "Mãe de Lucia, corretora de imóveis. A Rockstar diz que ela sonhava com uma vida melhor desde Liberty City.", [OIL, GW("Lucia_Caminos")], null],
  ["Lori Heder", "Orlagh Cassidy", "Terceira esposa de Brian, sócia no estaleiro.", [OIL, GW("Brian_Heder")], "É feita refém num tiroteio no Capítulo 1 e resgatada por Jason; depois se aposenta com Brian."],
  ["Donnie", "Brad Carter", "Piloto do esquema de Brian e amigo de Jason e Cal.", [CAST, GW("Cal_Hampton")], "É morto pela gangue Kingfishers no Capítulo 1; a morte abala Cal."],
  ["Kenton Rees", "Machel Montano", "Contato das Keys ligado a tesouros submersos; tem missões e troféu próprios.", [CAST, PX_SF], null],
  ["Moses “Mo” Watkins", "Aaron Morton", "Encomenda veículos roubados no Capítulo 2.", [CAST, PX_SF], null],
  ["Bret Vogel", "Jariko Denman", "Caçador veterano das missões “Veteran Hunted” e dos baralhos de alvos.", [CAST, PX_SF], null],
  ["Billy", "Spenser Granese", "Líder das missões “Thrillbillies” e afins.", [CAST, PX_SF], null],
  ["Wyman", "David Stishan", "Contato de missões de carros.", [CAST, PX_SF], null],
  ["Vicki", "Taryn Manning", "Ligada ao Delights, em Port Gellhorn.", [CAST, GW("Jason_Duval")], "Encomenda ao casal o roubo ao Delights no Capítulo 2 e paga US$ 10 mil."],
  ["DWNPLY", "Denzel Curry", "Rapper local; já gravou com as Real Dimez.", [OIL, CAST], "Afasta Roxy da dupla; Jason e Dre'Quan roubam o carro dele em vingança."],
  ["Yasmani Cabrera", "Hiram Delgado", "Amigo cubano de Boobie; dá trabalhos em joalherias.", [CAST, GW("Boobie_Ike"), GB_MIS], null],
  ["Kordell Grant", "Michael Jai White", "Ex-parceiro de assaltos de Raul, depois rival.", [CAST, GW("Raul_Bautista")], "Raul trai a equipe de Kordell no plano do aeroporto."],
  ["Nicole Park", "Sierra Katow", "Integrante da equipe de Raul.", [CAST, GW("Raul_Bautista")], null],
  ["Valentina", "Josephine Phoenix", "Ex-integrante da equipe de Raul.", [CAST, GW("Raul_Bautista")], "Trai Raul e o entrega a Aldo Méndez."],
  ["Capitão Aldo Méndez", "Chris McKinney", "Policial de Leonida.", [CAST], "É o policial corrupto que arma o massacre que incrimina Jason e Lucia e persegue o disco rígido até o fim."],
  ["Giorgio Gallo", "Sergio Castellitto", "Herdeiro e dono da empresa de navegação Bilgeco.", [CAST, GW("Jason_Duval")], "Quer o disco rígido para chantagear a senadora Camila Fuentes por acesso ao porto; mantém o casal cativo e depois os trai."],
  ["Camila Fuentes", "Annie Henk", "Senadora citada na trama.", [WIKI], "O disco rígido contém material comprometedor sobre ela."],
  ["Deputada Sarah Fitzroy", "Kelly Grago", "Policial que aparece no Capítulo 5.", [CAST, GW("Jason_Duval")], "Interroga Jason e depois é baleada por Méndez."],
  ["The Hitman", "Michael Hollick", "Nome do papel nos créditos.", [CAST, WIKI], "A Wikipedia identifica o personagem como Niko Bellic, protagonista de GTA IV, com o mesmo ator."],
  ["Jimmy De Santa", "Danny Tamberelli", "Personagem de GTA V que retorna.", [CAST], null],
  ["Cygnus", "Jesse James Rose", "Curadora de museu, descrita como a primeira personagem não binária da série.", [WIKI], null],
  ["Kent Paul", "Danny Dyer", "Personagem antigo da série que retorna.", [WIKI], null],
];
reg("personagens-secundarios", { title: "Personagens secundários de GTA VI", cats: ["Personagens de GTA VI"], text: SEC.map((s) => s.slice(0, 3).join(" ")).join(" ") }, ({ r }) => ({
  title: "Personagens secundários de GTA VI", sub: "artigo de lista",
  lead: p(`Além dos oito ${lk("personagens", "personagens apresentados pela Rockstar")}, os créditos de ${lk("jogo", "<i>Grand Theft Auto VI</i>")} listam 57 papéis principais e mais de 140 secundários.${r(CAST)} A maior parte do elenco só foi confirmada depois do lançamento.${r(WIKI)} Os papéis na trama ficam em blocos de spoiler.`),
  secs: SEC.map(([n, a, d, s, sp]) => ({ h: esc(n), html: p(`${esc(d)} Interpretação: ${esc(a)}.${r(s)}`) + (sp ? spoil("papel na história", p(esc(sp) + r(s))) : "") })),
  see: ["personagens", "elenco"],
}));

/* elenco */
const CASTL = [["Jason Duval", "Dylan Rourke"], ["Lucia Caminos", "Manni L. Perez"], ["Donnie", "Brad Carter"], ["Cal", "Bobby Moynihan"], ["Brian Heder", "Stephen Root"], ["Lori Heder", "Orlagh Cassidy"], ["Kenton Rees", "Machel Montano"], ["Andy", "Mallory Wu"], ["Katerina Rosselli", "Edwina Rai"], ["Mattia Tauro", "Massi Pregoni"], ["Pilot Pete", "Carl Palmer"], ["Capitão Aldo Méndez", "Chris McKinney"], ["Linda", "Lisa Emery"], ["Vicki", "Taryn Manning"], ["Dunk", "Brad Fleischer"], ["Moses “Mo” Watkins", "Aaron Morton"], ["Wyman", "David Stishan"], ["Billy", "Spenser Granese"], ["Bret Vogel", "Jariko Denman"], ["Dre'Quan", "Naiqui Macabroad"], ["Bae-Luxe", "Hood Brat"], ["Roxy Rashad", "Krissy Celess"], ["Boobie Ike", "Mike Forbs"], ["Tyrone Russo", "Taylor Novak"], ["Mia Caminos", "Roselyn Sanchez"], ["Papa Audacity", "Brian Furey"], ["Yago Jiménez", "Victor Almanzar"], ["Yasmani Cabrera", "Hiram Delgado"], ["Randy Kozlov", "Serge Didenko"], ["Benedict Halifax", "Ian Scott McGregor"], ["Karim", "Rafi Silver"], ["Raul Bautista", "Manny Perez"], ["Andrea", "Christine Spang"], ["DWNPLY", "Denzel Curry"], ["Raymond", "Jaime Lincoln Smith"], ["Felipe", "Alfredo Diaz"], ["Valentina", "Josephine Phoenix"], ["Nicole Park", "Sierra Katow"], ["Abraham Gonzalez", "Nick Pupo"], ["Francisco “Cisco” Delgado", "Mario D'Leon"], ["Nathan “Nate” Bozer", "Brendan Sagalow"], ["Raina Koleva", "Oksana Grishina"], ["Kordell Grant", "Michael Jai White"], ["Andrés de León", "J. Eddie Martinez"], ["Petra Navarro", "Elaine Del Valle"], ["César Navarro", "Anthony Ruiz"], ["Gustavo Herrera", "Josue Gutierrez"], ["KD", "Jordan J. Adams"], ["Rafa de León Navarro", "Sebastian Montañez"], ["Omar Dawoud", "Barzin Akhavan"], ["Dardan", "Jake Ventimiglia"], ["Giorgio Gallo", "Sergio Castellitto"], ["Vinny Capsik", "Roger Wayne"], ["Liz Jackson", "Tifané Williams"], ["Kevin Kueh", "Abraham Lim"], ["The Hitman", "Michael Hollick"], ["Deputada Sarah Fitzroy", "Kelly Grago"]];
const PLINK = { "Jason Duval": "jason", "Lucia Caminos": "lucia", Cal: "cal", "Brian Heder": "brian", "Dre'Quan": "drequan", "Bae-Luxe": "dimez", "Roxy Rashad": "dimez", "Boobie Ike": "boobie", "Raul Bautista": "raul" };
reg("elenco", { title: "Elenco de Grand Theft Auto VI", cats: ["Personagens de GTA VI", "Produção de GTA VI"], text: CASTL.map((c) => c.join(" ")).join(" ") + " Bad Bunny Tyreek Hill Bobby Lee Scott Storch Freddie Gibbs Kodak Black Sexyy Red Jeremy Irons" }, ({ r }) => ({
  title: "Elenco de Grand Theft Auto VI", sub: "créditos do jogo",
  lead: p(`A Rockstar divulgou o elenco completo nos créditos, no dia do lançamento: 57 papéis principais e 202 papéis creditados no total.${r(CAST)} Antes disso, só alguns nomes tinham sido noticiados.${r(WIKI)}`),
  secs: [
    { h: "Elenco principal", html: tbl(["Personagem", "Intérprete"], CASTL.map(([c, a]) => [PLINK[c] ? lk("personagens/" + PLINK[c], esc(c)) : esc(c), esc(a)])) + p(`Fonte: ${r(CAST)}. Alguns nomes revelam surpresas da trama; o papel de cada um está em ${lk("personagens-secundarios", "Personagens secundários")}.`) },
    { h: "Participações especiais", html: ul([`Bad Bunny como Mitico Mario.${r(CAST)}`, `O jogador de futebol americano Tyreek Hill como Maleek Rivers.${r(CAST)}`, `Bobby Lee como Andre Ye; o produtor Scott Storch como The Pianist.${r(CAST)}`, `Freddie Gibbs, Kodak Black e Sexyy Red como eles mesmos.${r(CAST)}`, `Lexie Shoaibi como Mandy, uma inquilina que não apareceu no marketing.${r(CAST)}`]) },
    { h: "Vozes do rádio", html: p(`Entre os locutores estão Jeremy Irons (DJ Dicky, na Kaleidoscope FM), Doug Stanhope (Doug Van Dyke, na Emotion 98.3), Craig Robinson (Liquid Wilson, na Honey FM) e Gilles Peterson (WorldWide FM). Veja ${lk("radio", "Rádio")}.${r([CAST, GW("Radio_Stations_in_GTA_VI")])}`) },
    { h: "Repercussão", html: p(`Depois do lançamento, a roteirista Alexa D'Agostino apagou sua conta no X por causa de assédio racista e misógino, e Lexie Shoaibi relatou perfis falsos se passando por ela.${r(WIKI)} Veja ${lk("controversias", "Controvérsias")}.`) },
  ],
  see: ["personagens", "personagens-secundarios", "desenvolvimento"],
}));
reg("personagens", { title: "Personagens de GTA VI", cats: ["Personagens de GTA VI"], text: "personagens protagonistas Only in Leonida" }, ({ r }) => ({
  title: "Personagens de GTA VI", sub: "artigo de lista",
  lead: p(`A Rockstar apresentou oito personagens em <i>Only in Leonida</i>, em maio de 2025.${r(OIL)} Os protagonistas são ${lk("personagens/jason", "Jason Duval")} e ${lk("personagens/lucia", "Lucia Caminos")}, e o jogador alterna entre os dois.${r(WIKI)}`) + `<div class="pd-grid">${L.people.map((pp) => A(W("personagens/" + pp.id), `<span class="art">${P.avatar(pp, 300, 120)}</span><div><b>${esc(pp.name)}</b><span>${esc(pp.role)}${pp.quote ? ` · “${esc(pp.quote)}”` : ""}</span></div>`, "pd-card")).join("")}</div>`,
  secs: [
    { h: "Personagens principais", html: tbl(["Personagem", "Papel", "Intérprete"], L.people.map((pp) => [lk("personagens/" + pp.id, esc(pp.name)), esc(pp.role), esc(pp.id === "dimez" ? "Hood Brat e Krissy Celess" : pp.voice || "—")])) + p(`Fontes: ${r([OIL, CAST])}`) },
    { h: "Outros personagens", html: p(`Veja ${lk("personagens-secundarios", "Personagens secundários")} e o ${lk("elenco", "elenco completo")}. Também aparecem nos créditos e no site oficial:`) + tbl(null, L.minorPeople.filter((m) => m[2] !== "RUMOR").map(([n, d, c]) => [esc(n), esc(d), badge(c)])) },
  ],
  see: ["elenco", "personagens-secundarios", "jogo"],
}));

/* ---------- o jogo ---------- */
const CRIT = [["Destructoid", "10/10"], ["Edge", "10/10"], ["Game Informer", "10/10"], ["GameSpot", "10/10"], ["IGN", "10/10"], ["Push Square", "10/10"], ["Shacknews", "10/10"], ["Famitsu", "39/40 (10, 10, 10, 9)"], ["Eurogamer", "5/5"], ["GamesRadar+", "5/5"], ["Giant Bomb", "5/5"], ["The Guardian", "5/5"], ["NME", "5/5"], ["TechRadar", "5/5"], ["Video Games Chronicle", "5/5"], ["HobbyConsolas", "100/100"], ["Jeuxvideo.com", "19/20"], ["ScreenHub", "4/5"], ["Kotaku", "sem nota"]];
reg("jogo", { title: "Grand Theft Auto VI", cats: ["Grand Theft Auto VI", "Jogos de 2026"], text: "GTA VI GTA 6 Rockstar North jogo ficha técnica lançamento PS5 Xbox" }, ({ r }) => ({
  title: "Grand Theft Auto VI", h1: "<i>Grand Theft Auto VI</i>", sub: "jogo eletrônico de 2026",
  hat: `“GTA 6” redireciona para cá. Para o estado onde o jogo se passa, veja ${lk("leonida", "Leonida")}.`,
  ib: { title: "Grand Theft Auto VI", color: "#202122", img: (() => { const M = MD(), g = M && M.gallery[1]; return g ? `<img class="md-img" src="${esc(g.src)}" alt="${esc(g.caption_pt)}" loading="lazy" width="640" height="360">` : ""; })(), cap: (() => { const M = MD(), g = M && M.gallery[1]; return g ? `${esc(g.caption_pt)}. ${M.creditLine(g)}` : ""; })(), rows: [
    ["Desenvolvedora", "Rockstar North e demais estúdios Rockstar" + r(WIKI)], ["Publicadora", "Rockstar Games (Take-Two Interactive)" + r(WIKI)], ["Motor", "RAGE" + r(WIKI)], ["Plataformas", "PlayStation 5, Xbox Series X|S" + r(R)], ["Lançamento", "19 de novembro de 2026" + r(R)], ["Gênero", "Ação e aventura em mundo aberto" + r(WIKI)], ["Modo", "Um jogador" + r(WIKI)], ["Cenário", lk("leonida", "Leonida") + " (" + lk("regioes/vice-city", "Vice City") + ")"], ["Protagonistas", lk("personagens/jason", "Jason Duval") + ", " + lk("personagens/lucia", "Lucia Caminos")], ["Trilha original", "Justice, com Overmono" + r(WIKI)], ["Metacritic", "99/100" + r(WIKI)], ["Vendas", "32,5 milhões em pré-venda" + r(WIKI)]] },
  lead: p(`<b><i>Grand Theft Auto VI</i></b> é um jogo de ação e aventura desenvolvido pela Rockstar North e publicado pela Rockstar Games. É o oitavo título principal da série <i>Grand Theft Auto</i>, lançado em 19 de novembro de 2026 para PlayStation 5 e Xbox Series X|S, depois de dois adiamentos.${r([WIKI, R])}`) + p(`A história acompanha ${lk("personagens/jason", "Jason Duval")} e ${lk("personagens/lucia", "Lucia Caminos")}, um casal de criminosos no estado fictício de ${lk("leonida", "Leonida")}, inspirado na Flórida.${r(WIKI)} Com Metacritic 99, empatou com <i>The Legend of Zelda: Ocarina of Time</i> como o jogo mais bem avaliado do site, e as 32,5 milhões de cópias em pré-venda fizeram dele o jogo mais encomendado da história.${r(WIKI)}`),
  secs: [
    { h: "Jogabilidade", html: p(`O jogador controla Jason ou Lucia em terceira pessoa num mundo aberto. A dupla pode agir junta ou separada, e um sistema de relacionamento permite gestos como andar de mãos dadas e abraçar.${r(WIKI)} O “Perfil criminal” registra a reputação do jogador, de modo parecido com o sistema de honra de <i>Red Dead Redemption 2</i>.${r(WIKI)}`) + p(`A polícia usa um sistema de “Heat”: procura o suspeito pelo que sabe (aparência, veículo, presença do parceiro) em vez de surgir imediatamente. Veja ${lk("procurado", "Procurado e Heat")}.${r(WIKI)} O jogador carrega no máximo duas armas principais e duas secundárias; veja ${lk("armas", "Armas")}.${r(WIKI)}`) + p(`Atividades incluem paraquedismo, luta livre, basquete, academia, caiaque, pesca e mergulho.${r(WIKI)} O app ${lk("celular", "Snapmatic")} volta de GTA V.${r(WIKI)}`),
      sub: [{ h: "Estrutura", html: p(`A campanha tem cinco capítulos e 93 missões de história (91 obrigatórias e duas opcionais), sem opção de rejogar missões de capítulos anteriores.${r(WIKI)} Lista: ${lk("guia/missoes", "Missões da história")}.`) }, { h: "Sistemas", html: ul([lk("procurado", "Procurado e Heat"), lk("assaltos", "Roubos e assaltos"), lk("celular", "Celular e apps"), lk("veiculos", "Veículos"), lk("armas", "Armas"), lk("mundo-vivo", "Mundo vivo"), lk("guia/atributos", "Habilidades e atributos")]) }] },
    { h: "Cenário", html: p(`Leonida tem cinco condados: Vice-Dale (inspirado em Miami-Dade), Kelly, Mariana, Leonard e Lummox. Além de Vice City, aparecem Vice Beach, Grassrivers e as Leonida Keys.${r(WIKI)} Em outubro de 2026, a Rockstar disse à <i>Edge</i> que a massa de terra é quase igual à soma dos mapas jogáveis de GTA IV, GTA V e RDR2.${r(WIKI)}`) },
    { h: "Enredo", html: p(`Premissa oficial: Jason e Lucia sabem que o jogo está armado contra eles. Quando um golpe fácil dá errado, vão parar no lado mais sombrio do lugar mais ensolarado dos Estados Unidos, no meio de uma conspiração criminosa que atravessa Leonida.${r(R)}`) + spoil("resumo da história e finais", p(`Jason e Lucia se conhecem em 2024. Lucia é presa e revela que Jason é pai do filho dela, Tomás. Depois de uma entrega fracassada, o casal é incriminado por um massacre armado pelo policial corrupto Aldo Méndez e foge de uma caçada estadual. Os dois são traídos por Giorgio Gallo, e o clímax gira em torno de Méndez e de um disco rígido com material de chantagem sobre a senadora Camila Fuentes.${r(WIKI)}`) + p(`Os finais dependem do perfil criminal, do saldo na poupança Family Savings, do nível de relacionamento e das escolhas do jogador. Entre os desfechos há morte numa ponte, prisão e Tomás criado em Liberty City. A maioria tem uma cena pós-créditos em que Cal decifra o disco.${r(WIKI)}`)) },
    { h: "Desenvolvimento", html: p(`O trabalho preliminar começou em 2014, e a produção principal em 2020, com o codinome <i>Project Americas</i>. É o primeiro título principal desde 1997 escrito sem Dan Houser, que saiu da Rockstar em 2020.${r(WIKI)} Artigo principal: ${lk("desenvolvimento", "Desenvolvimento de GTA VI")}.`) },
    { h: "Lançamento", html: p(`O jogo saiu em 19 de novembro de 2026. A Standard custava US$ 79,99 e a Ultimate, US$ 99,99.${r([R, PRICE])} Donos de Xbox One podem jogar pelo Xbox Cloud Gaming, anunciado em 10 de novembro; não havia versão para PC anunciada.${r(WIKI)} Artigo principal: ${lk("marketing", "Marketing e lançamento")}.`) + tbl(["Item", "Informação", "Selo", "Fonte"], L.release.map(([k, v, c, s]) => [esc(k), esc(v), badge(c), r(s)])) },
    { h: "Recepção", html: p(`Aclamação universal: Metacritic 99 (157 análises no PS5) e 100% de recomendação no OpenCritic.${r(WIKI)} Artigo principal: ${lk("critica", "Recepção de GTA VI")}.`) + tbl(["Veículo", "Nota"], CRIT.slice(0, 8).map(([a, b]) => [esc(a), esc(b)])) },
    { h: "Vendas", html: p(`Cerca de 32,5 milhões de cópias em pré-venda e US$ 3,79 bilhões em 24 horas, o maior lançamento de entretenimento já registrado.${r(WIKI)} Artigo principal: ${lk("vendas", "Vendas e recordes")}.`) },
    { h: "Prêmios", html: p(`Venceu “Jogo Mais Aguardado” no The Game Awards de 2024 e 2025 e no Golden Joystick Awards. No The Game Awards 2026, concorre em oito categorias, incluindo Jogo do Ano e Melhor Atuação (Manni L. Perez).${r(WIKI)}`) },
    { h: "Por que não há sites no celular", html: p(esc(L.noBrowser.text) + r(L.noBrowser.src)) },
  ],
  see: ["leonida", "personagens", "desenvolvimento", "marketing", "critica", "vendas", "controversias", "linha-do-tempo"],
  ext: [[R, "Site oficial de Grand Theft Auto VI"], [WIKI, "Grand Theft Auto VI na Wikipedia (inglês)"]],
}));

reg("desenvolvimento", { title: "Desenvolvimento de GTA VI", cats: ["Produção de GTA VI", "Grand Theft Auto VI"], text: "desenvolvimento Project Americas RAGE Rockstar North Dan Houser vazamento 2022 teapotuberhacker demissões sindicato IWGB" }, ({ r }) => ({
  title: "Desenvolvimento de GTA VI", sub: "história da produção",
  ib: { title: "Desenvolvimento", color: "#3a1450", rows: [["Início", "2014 (preliminar); 2020 (produção principal)" + r(WIKI)], ["Codinome", "<i>Project Americas</i>" + r(WIKI)], ["Estúdio líder", "Rockstar North (Edimburgo)" + r(WIKI)], ["Motor", "RAGE" + r(WIKI)], ["Equipe", "de 2.441 (2018) a 4.711 pessoas em 12 escritórios" + r(WIKI)], ["Orçamento", "não divulgado" + r(WIKI)]] },
  lead: p(`O desenvolvimento de ${lk("jogo", "<i>Grand Theft Auto VI</i>")} durou mais de uma década, do trabalho preliminar de 2014 ao lançamento em 2026.${r(WIKI)}`),
  secs: [
    { h: "Pré-produção e produção", html: p(`O trabalho preliminar começou em 2014; a pré-produção, em 2015. O desenvolvimento inicial ganhou força no fim de 2018, depois de <i>Red Dead Redemption 2</i>, e a produção principal começou em 2020 com o codinome <i>Project Americas</i>.${r(WIKI)} Rob Nelson (Rockstar North), Phil Hooker e Aaron Garbut são citados entre os líderes.${r(WIKI)}`) + p(`É o primeiro título principal desde 1997 escrito sem Dan Houser, que deixou a empresa em 2020.${r(WIKI)}`) },
    { h: "Tecnologia", html: p(`O jogo usa o motor RAGE e é o primeiro da Rockstar feito especificamente para a nona geração de consoles.${r(WIKI)} Em agosto de 2026, a empresa confirmou 30 quadros por segundo em todos os consoles no lançamento.${r(WIKI)}`) },
    { h: "Condições de trabalho", html: p(`A Rockstar disse ter evitado o “crunch”, oferecendo folga remunerada ou pagamento extra. Pediu a volta aos escritórios a partir de abril de 2024, o que foi criticado pelo sindicato IWGB.${r(WIKI)} No escritório de Edimburgo, janelas receberam película de privacidade e dispositivos pessoais e pen drives foram proibidos.${r(WIKI)}`) + p(`Em outubro de 2025, 34 funcionários foram demitidos; o IWGB chamou as demissões de antissindicais. Em novembro de 2026, uma votação sobre o reconhecimento sindical de cerca de 1.600 funcionários britânicos terminou com 75% contra.${r(WIKI)}`) },
    { h: "Vazamentos", html: p(`Em 18 de setembro de 2022, 90 vídeos (cerca de 50 minutos de material de desenvolvimento) foram publicados no GTAForums. A Rockstar disse no tribunal que o incidente custou US$ 5 milhões e milhares de horas de trabalho. O suspeito, de 17 anos, foi preso em 22 de setembro.${r(WIKI)}`) + p(`Em agosto de 2026, novos vídeos vazaram, e a resposta da Rockstar foi vista como confirmação de que eram reais.${r(LEAKGI)}`) },
    { h: "Adiamentos", html: tbl(["Data", "Anúncio"], [["Dezembro de 2023", "Trailer 1 anuncia 2025" + r(WIKI)], ["2 de maio de 2025", "Adiado para 26 de maio de 2026" + r(WIKI)], ["6 de novembro de 2025", "Adiado para 19 de novembro de 2026, “para mais polimento”" + r([WIKI, DELAY2])]]) },
  ],
  see: ["jogo", "marketing", "controversias", "elenco"],
}));

reg("marketing", { title: "Marketing e lançamento de GTA VI", cats: ["Marketing de GTA VI", "Grand Theft Auto VI"], text: "trailer 1 trailer 2 Tom Petty Pointer Sisters Only in Leonida Extended Look Netflix preço edições Ultimate Vintage Vice City lançamento eventos Kaseya Center Festival" }, ({ r }) => ({
  title: "Marketing e lançamento de GTA VI", sub: "trailers, preço e eventos",
  ib: { title: "Campanha", color: "#e0457f", img: (() => { const M = MD(), g = M && M.gallery[0]; return g ? `<img class="md-img" src="${esc(g.src)}" alt="${esc(g.caption_pt)}" loading="lazy" width="640" height="360">` : ""; })(), rows: [["Revelação", "Trailer 1, 4 de dezembro de 2023" + r(WIKI)], ["Recorde", "90,4 milhões de views no YouTube em 24 h (Trailer 1)" + r(T1REC)], ["Trailer 2", "6 de maio de 2025; 475 milhões de views em 24 h, somando plataformas" + r(T2REC)], ["Preço", "US$ 79,99 / US$ 99,99" + r(PRICE)], ["Lançamento", "19 de novembro de 2026" + r(R)]] },
  lead: p(`A campanha de ${lk("jogo", "<i>Grand Theft Auto VI</i>")} durou quase três anos, do primeiro trailer, em dezembro de 2023, ao lançamento, em novembro de 2026.${r(WIKI)}`),
  secs: [
    { h: "Trailers", sub: [
      { h: "Trailer 1", html: p(`Publicado em 4 de dezembro de 2023, um dia antes do previsto, depois de vazar. Apresentou Lucia e Vice City ao som de “Love Is a Long Road”, de Tom Petty.${r([NME1, WIKI])} Na semana seguinte, as execuções da música no Spotify subiram 36.979%.${r(WIKI)} Segundo o Guinness, teve 90.421.491 visualizações em 24 horas, recorde de revelação de jogo no YouTube.${r(T1REC)}`) },
      { h: "Trailer 2", html: p(`Lançado em 6 de maio de 2025, embalado por “Hot Together”, das Pointer Sisters.${r(NME2)} A Rockstar disse à <i>The Hollywood Reporter</i> que somou 475 milhões de visualizações em todas as plataformas em 24 horas, “o maior lançamento de vídeo de todos os tempos”. Só no YouTube, não superou o Trailer 1.${r([T2REC, T2THR, T1REC])}`) },
      { h: "An Extended Look", html: p(`Apresentação de cerca de 27 minutos exibida na Netflix em 27 de agosto de 2026 e no YouTube seis horas depois. A Netflix relatou instabilidade e a Twitch, quedas.${r(WIKI)} Detalhes em ${lk("extended-look", "An Extended Look")}.`) },
      { h: "Trailer de lançamento", html: p(`Publicado em outubro de 2026, com música de Justice.${r(LAUNCHTR)}`) }] },
    { h: "Only in Leonida", html: p(`Junto com o Trailer 2, o site oficial ganhou a seção <i>Only in Leonida</i>, com textos e imagens das seis ${lk("regioes", "regiões")} e dos oito ${lk("personagens", "personagens")} principais.${r([OIL, GI6])}`) },
    { h: "Preço e edições", html: p(`Em junho de 2026, a Rockstar fixou a Standard em US$ 79,99 e a Ultimate em US$ 99,99.${r(PRICE)} O preço foi visto por parte da indústria como um novo padrão para jogos AAA.${r(WIKI)} O bônus de pré-venda Vintage Vice City, válido até 20 de novembro, trazia um Vapid Stanier 1955, uma garagem em Shore Court e roupas clássicas.${r(EDIT)} A caixa de colecionador ${lk("goodtime-state", "The Goodtime State")} custava US$ 399,99, sem o jogo.${r(GOODBOX)}`) },
    { h: "Eventos de lançamento", html: ul([`18 de novembro: “A Night in Vice City”, do Miami Heat, no Kaseya Center, com a instalação “Welcome to Vice City”.${r(WIKI)}`, `20 de novembro: <i>GTA VI: The Album</i>, pela Atlantic Records. Veja ${lk("trilha-sonora", "Trilha sonora")}.${r(WIKI)}`, `21 de novembro: “GTA VI: The Festival”, no Mana Wynwood, em Miami.${r(WIKI)}`]) },
    { h: "Lançamento", html: p(`O pré-download abriu em 12 de novembro de 2026.${r("https://www.fox10tv.com/2026/10/16/gta-6-locks-nov-19-release-date-after-delays/")} Em 10 de novembro, a Microsoft anunciou que o jogo rodaria no Xbox One via Xbox Cloud Gaming.${r(WIKI)} A versão de PC não tinha data; a imprensa especulava o primeiro trimestre de 2027.${r(WIKI)}`) + p(`Jogadores usaram o “truque da Nova Zelândia”, trocando a região do console para jogar horas antes; estima-se que 2 milhões de usuários de Xbox nos EUA e no Reino Unido fizeram isso.${r(WIKI)}`) },
  ],
  see: ["linha-do-tempo", "extended-look", "goodtime-state", "vendas", "jogo"],
}));

reg("critica", { title: "Recepção de GTA VI", cats: ["Recepção de GTA VI", "Grand Theft Auto VI"], text: "crítica recepção review notas Metacritic OpenCritic análises review bombing prêmios Game Awards " + CRIT.map((c) => c.join(" ")).join(" ") }, ({ r }) => ({
  title: "Recepção de GTA VI", sub: "crítica e público",
  ib: { title: "Notas agregadas", color: "#006a5b", rows: [["Metacritic (PS5)", "99/100, 157 análises" + r(WIKI)], ["Metacritic (Xbox)", "14 análises" + r(WIKI)], ["OpenCritic", "100% recomendam, 119 análises" + r(WIKI)], ["Nota de usuários", "3,7 no dia seguinte; cerca de 5,7 em 24/11" + r(WIKI)], ["PlayStation Store", "≈ 4,84/5 (≈ 170 mil notas)" + r(WIKI)]] },
  lead: p(`${lk("jogo", "<i>Grand Theft Auto VI</i>")} recebeu aclamação universal. É o único jogo do século XXI com 99 no Metacritic e empata com <i>Ocarina of Time</i> como o mais bem avaliado do site.${r(WIKI)}`),
  secs: [
    { h: "Notas", html: tbl(["Veículo", "Nota"], CRIT.map(([a, b]) => [esc(a), esc(b)])) + p(`Fontes: ${r([WIKI, BREV, GIR])}. A HobbyConsolas deu sua primeira nota máxima em 35 anos.${r(WIKI)}`) },
    { h: "Elogios", html: p(`Os críticos destacaram visual, som, atenção aos detalhes, o mundo aberto, os personagens e a narrativa. A relação entre Jason e Lucia foi apontada como grande mudança em relação aos jogos anteriores. Jason Schreier e outros chamaram o jogo de obra-prima; o <i>New York Times</i> o incluiu entre os “Critic's Picks”.${r(WIKI)}`) + quote("Uma conquista monumental em história, imersão, jogabilidade e conteúdo.", "Game Informer, tradução livre" + r(GIR)) },
    { h: "Críticas", html: ul([`Limite de 30 fps (Push Square).${r(WIKI)}`, `Mira e tiroteio “um tanto complicados” (Keith Stuart, <i>The Guardian</i>).${r(WIKI)}`, `Fim do replay de missões (Josh West, GamesRadar+).${r(WIKI)}`, `Quedas de quadros e esconderijos de gangue repetitivos (Jeuxvideo.com).${r(WIKI)}`, `Trechos “chatos e limitados demais” (ScreenHub).${r(WIKI)}`]) },
    { h: "Público e review bombing", html: p(`A nota de usuários no Metacritic caiu para 3,7 no dia seguinte ao lançamento, em meio a review bombing, e se estabilizou perto de 5,7 em 24 de novembro. Fãs do remake de <i>Ocarina of Time</i> de 2026 criaram contas para defender o recorde de usuários; fãs de GTA VI revidaram em outros jogos.${r(WIKI)} Em lojas com compra verificada, as notas ficaram altas: cerca de 4,84/5 na PlayStation Store e 4,9/5 na Microsoft Store.${r(WIKI)}`) },
    { h: "Prêmios e indicações", html: tbl(["Ano", "Prêmio", "Categoria", "Resultado"], [["2024", "Golden Joystick Awards", "Most Wanted Game", "Venceu"], ["2024", "The Game Awards", "Jogo Mais Aguardado", "Venceu"], ["2025", "Golden Joystick Awards", "Melhor Trailer; Most Wanted Game", "Venceu"], ["2025", "The Game Awards", "Jogo Mais Aguardado", "Venceu"], ["2026", "The Game Awards", "Jogo do Ano, Direção, Narrativa, Direção de Arte, Trilha e Música, Design de Áudio, Ação/Aventura, Atuação (Manni L. Perez)", "Pendente"]].map((x) => x.map(esc))) + p(`Fonte: ${r(WIKI)}`) },
  ],
  see: ["vendas", "jogo", "controversias"],
}));

reg("vendas", { title: "Vendas e recordes de GTA VI", cats: ["Recepção de GTA VI", "Grand Theft Auto VI"], text: "vendas pré-venda recorde bilhões cópias Sensor Tower Newzoo PS5 jogadores Reino Unido Espanha França" }, ({ r }) => ({
  title: "Vendas e recordes de GTA VI", sub: "números comerciais",
  ib: { title: "Em números", color: "#8a5300", rows: [["Pré-venda", "≈ 32,5 milhões de cópias" + r(WIKI)], ["Primeiras 24 h", "US$ 3,79 bilhões" + r(WIKI)], ["Jogadores no PS5", "mais de 39 milhões" + r(WIKI)], ["Reino Unido", "£ 32 milhões em mídia física" + r(WIKI)], ["Pico de audiência ao vivo", "7,91 milhões" + r(WIKI)]] },
  lead: p(`${lk("jogo", "<i>Grand Theft Auto VI</i>")} bateu recordes de pré-venda e teve o maior lançamento de entretenimento já registrado.${r(WIKI)} A Take-Two ainda não havia divulgado números oficiais da primeira semana até 2 de dezembro de 2026; os dados abaixo vêm de imprensa e analistas.`),
  secs: [
    { h: "Pré-venda", html: p(`Cerca de 32,5 milhões de cópias antes do lançamento, o jogo mais encomendado da história, bem acima dos 8 milhões de <i>Cyberpunk 2077</i>. A Sensor Tower estimou 24,58 milhões de pré-vendas digitais, cerca de US$ 2,36 bilhões. Cerca de 75% foram no PS5 e 25% no Xbox Series.${r(WIKI)}`) + p(`Antes, em julho de 2026, a Newzoo projetava de 37 a 51 milhões de cópias na primeira semana.${r(NZ)}`) },
    { h: "Lançamento", html: p(`US$ 3,79 bilhões em 24 horas, quase US$ 1 bilhão acima da bilheteria de estreia de <i>Vingadores: Ultimato</i> e muito acima dos US$ 815,7 milhões do primeiro dia de GTA V.${r(WIKI)} Uma estimativa da Sensor Tower no dia do lançamento falava em 17 milhões de cópias e US$ 1,65 bilhão.${r(ST17)} A Sony registrou mais de 39 milhões de jogadores no PS5, o maior lançamento da história do PlayStation.${r(WIKI)}`) },
    { h: "Por país", html: ul([`Reino Unido: £ 32 milhões em mídia física, o maior lançamento físico desde 2018 e 74% dos jogos vendidos na semana.${r(WIKI)}`, `Espanha: maior lançamento físico de todos os tempos.${r(WIKI)}`, `França: segundo maior lançamento físico, com mais de 1 milhão de cópias.${r(WIKI)}`]) },
    { h: "Efeitos colaterais", html: ul([`Vendas de PS5 subiram 22% até outubro de 2026; perto do lançamento, a GameSpot relatou alta de 2,4× no PS5 e 2,3× no Xbox Series.${r(WIKI)}`, `Pedidos de folga para 19 de novembro subiram 32% segundo a Remote; na Austrália, 29%.${r(WIKI)}`, `A Visibrain contou mais de 2,6 milhões de posts em 24 horas, 7% a mais que a abertura da Copa de 2026; a Streams Charts registrou pico de 7,91 milhões de espectadores simultâneos.${r(WIKI)}`, `O álbum do jogo estreou em 1º lugar na Billboard 200. Veja ${lk("trilha-sonora", "Trilha sonora")}.${r(WIKI)}`]) },
  ],
  see: ["critica", "marketing", "jogo"],
}));

reg("controversias", { title: "Controvérsias de GTA VI", cats: ["Grand Theft Auto VI", "Produção de GTA VI"], text: "controvérsias vazamento código Project Leonida assédio Lucia misoginia Coreia do Sul polícia alerta sindicato demissões" }, ({ r }) => ({
  title: "Controvérsias de GTA VI", sub: "polêmicas e repercussão",
  lead: p(`Como os jogos anteriores da série, ${lk("jogo", "<i>Grand Theft Auto VI</i>")} gerou polêmicas antes e depois do lançamento: vazamentos, disputas trabalhistas, ataques a membros do elenco e alertas de autoridades.${r(WIKI)}`),
  secs: [
    { h: "Vazamento de 2022", html: p(`Em setembro de 2022, 90 vídeos de desenvolvimento foram publicados no GTAForums. A Rockstar estimou o prejuízo em US$ 5 milhões. O suspeito de 17 anos foi considerado inapto para julgamento e, em novembro de 2026, condenado a 7 anos.${r(WIKI)} Veja ${lk("desenvolvimento", "Desenvolvimento")}.`) },
    { h: "Demissões e sindicato", html: p(`As 34 demissões de outubro de 2025 foram chamadas de antissindicais pelo IWGB; 23 ex-funcionários entraram com ação por demissão injusta em setembro de 2026.${r(WIKI)}`) },
    { h: "Projeto “Project Leonida”", html: p(`Um esforço de recompilação do jogo, que usou ferramentas de IA para fazer engenharia reversa da versão de Xbox, foi derrubado pela Rockstar em 24 de novembro de 2026; outros grupos continuaram.${r(WIKI)}`) },
    { h: "Reações a Lucia e ao elenco", html: p(`Críticos classificaram parte da reação on-line a Lucia como sexista e misógina, vinda de figuras da direita e da “manosfera”. A roteirista Alexa D'Agostino apagou a conta no X depois de assédio, e a atriz Lexie Shoaibi (Mandy) relatou perfis falsos.${r(WIKI)}`) },
    { h: "Classificação e autoridades", html: p(`Na Coreia do Sul, o jogo quase teve a classificação recusada por conteúdo sexual. Polícias dos EUA, Canadá, Reino Unido, Austrália e Filipinas publicaram alertas sobre a fronteira entre jogo e vida real.${r(WIKI)}`) },
  ],
  see: ["desenvolvimento", "critica", "elenco"],
}));

/* ---------- música ---------- */
const ST_DET = [
  ["AfroBank FM", "Música africana", "Burna e Palmsy", "Burna Boy, Asake, Hugh Masekela, William Onyeabor"],
  ["Back Country Radio", "Country", "MW e Delta Dawne; Mud Dog Mike", "Glen Campbell, George Strait, Tony Joe White, Loretta Lynn"],
  ["CircoLoco Records Radio", "Dance", "Seth Troxler e Antonio Carbonaro", "Skream, Michael Bibi, Chris Stussy"],
  ["Cocoteo FM", "Latina", "El Martillo e La Gata", "Bad Bunny, Rosalía, Karol G, Romeo Santos"],
  ["Dirty South Classics", "Rap sulista", "Trick Daddy e Trina; Gucci Mane", "Jay-Z e UGK, OutKast, Lil Wayne, Geto Boys"],
  ["Emotion 98.3", "Soft rock", "Doug Van Dyke (Doug Stanhope)", "Phil Collins, Heart, Roxette, The Cars"],
  ["Flash FM", "Pop", "Robyn e Alex Consani", "Robyn, Daft Punk, Coldplay, Lorde"],
  ["Gloriana Blues Radio", "Blues", "Buddy Guy e Keith Richards", "Muddy Waters, Howlin' Wolf, Bo Diddley, John Lee Hooker"],
  ["Honey FM", "R&B", "Chilli e T-Boz; Liquid Wilson (Craig Robinson)", "TLC, Mariah Carey, D'Angelo, Mary J. Blige"],
  ["Kaleidoscope FM", "Música do mundo", "DJ Dicky (Jeremy Irons)", "Touré Kunda, Heinz Rudolf Kunze, Laibach"],
  ["La Ola", "Latina clássica", "Emilio e Gloria", "Celia Cruz, Gloria Estefan, Willie Colón e Rubén Blades, Oscar D'León"],
  ["Leonida Jazz Radio", "Jazz fusion", "DJ Randy e DJ Stanley", "Weather Report, Grover Washington Jr., Miles Davis, Thundercat"],
  ["Radio On-U", "Reggae e dub", "Adrian Sherwood", "Lee “Scratch” Perry, Horace Andy, Ken Boothe, Gregory Isaacs"],
  ["Stockyard FM", "Pop e eletrônica", "PinkPantheress e The Dare", "Caribou, Hot Chip, Tommy Richman, LCD Soundsystem"],
  ["Symphony FM", "Clássica", "Yuja", "Shostakovich, Mahler, Bach, Beethoven, Ravel"],
  ["The Chamber 106.6", "Heavy metal", "Kerry King, Tom Araya e Big Fan Brian (Brian Posehn)", "Metallica, Slayer, Megadeth, Pantera"],
  ["V-Rock", "Rock", "The Buck e Skipper McD", "Bon Jovi, Queen, Dire Straits, Van Halen"],
  ["Vice City FM", "Pop dos anos 80", "DJ Al e Madame Brigitte", "Culture Club, Genesis, Tears for Fears, The Cure"],
  ["Vice City Rap Radio", "Rap atual", "DJ JT e DJ Stevie; Charlamagne tha God e Ivy Rivera", "Future, Jeezy, French Montana, Sexyy Red"],
  ["WorldWide FM", "Música do mundo", "Gilles Peterson", "Roberta Flack, The Crusaders, Jamiroquai, Digable Planets"],
  ["The Wipe", "Entrevistas", "—", "Programas Ask Dr. Nita, El Otro Lado, She Got Assets"],
  ["WKTT Talk Radio", "Entrevistas", "—", "The Richard Bastion Show, Hit The Bricks"],
];
reg("radio", { title: "Rádio em GTA VI", cats: ["Cultura de Leonida", "Música de GTA VI"], text: "rádio estações " + ST_DET.map((s) => s.join(" ")).join(" ") + " The Sniper of La Perle Kodak Black The Vault Thrillbilly Mud Club" }, ({ r }) => ({
  title: "Rádio em GTA VI", sub: "estações de rádio de Leonida",
  ib: { title: "Rádio", color: "#ff6b5b", rows: [["Estações", "22 regulares + 3 especiais" + r(GW("Radio_Stations_in_GTA_VI"))], ["Anunciadas antes do lançamento", "6" + r(R)], ["Entrevistas", "The Wipe, WKTT" + r(GW("Radio_Stations_in_GTA_VI"))], ["Que voltam", "Vice City FM, V-Rock, WKTT, WorldWide FM" + r(GW("Radio_Stations_in_GTA_VI"))], ["Trilha original", "Justice e Overmono" + r(WIKI)]] },
  lead: p(`${lk("jogo", "<i>Grand Theft Auto VI</i>")} tem mais de vinte estações de rádio, com locutores famosos como Robyn, Trick Daddy e Trina, Buddy Guy e Keith Richards, Kerry King e Tom Araya, e Gilles Peterson.${r(GW("Radio_Stations_in_GTA_VI"))} Seis estações foram anunciadas pela Rockstar antes do lançamento.${r(R)} Pela primeira vez na série, podcasts podem ser ouvidos fora do carro.${r(WIKI)}`),
  secs: [
    { h: "Estações", html: tbl(["Estação", "Gênero", "Apresentação", "Artistas de destaque"], ST_DET.map((s) => s.map(esc))) + p(`Fonte: ${r(GW("Radio_Stations_in_GTA_VI"))}`) },
    { h: "Estações especiais", html: ul([`<b>The Sniper of La Perle</b>: playlist de Kodak Black, com artistas haitianos como Wyclef Jean, Emeline Michel e Carimi. Liberada ao escanear quatro cartazes pelo mapa.${r(GW("Radio_Stations_in_GTA_VI"))}`, `<b>The Vault Radio</b>: eletrônica com DJ Pretzel (Róisín Murphy, Âme, Pryda, Daphni). Liberada ao escanear um cartaz dentro da boate The Vault.${r(GW("Radio_Stations_in_GTA_VI"))}`, `<b>Thrillbilly Mud Club Radio</b>: ouvida só nos arredores do clube, em ${lk("regioes/ambrosia", "Ambrosia")}; tem “In the End”, do Linkin Park, e “Freak on a Leash”, do Korn, como exclusivas.${r(GW("Radio_Stations_in_GTA_VI"))}`]) },
    { h: "Anúncios oficiais", html: tbl(["Estação", "Gênero", "Apresentação", "Selo"], L.stations.filter((s) => s[3] === "OFFICIAL").map(([n, g, h, c]) => [esc(n), esc(g), esc(h || "—"), badge(c)])) + p(`Fonte: ${r(R)}`) },
  ],
  see: ["trilha-sonora", "marcas", "elenco"],
}));
reg("trilha-sonora", { title: "Trilha sonora de GTA VI", cats: ["Música de GTA VI"], text: "trilha sonora album Atlantic Records Justice Overmono Billboard 200 Flower in a Hurricane Dua Lipa Go Easy Carly Rae Jepsen" }, ({ r }) => ({
  title: "Trilha sonora de GTA VI", sub: "álbuns e paradas",
  ib: { title: "GTA VI: The Album", color: "#3a1450", rows: [["Lançamento", "20 de novembro de 2026" + r(WIKI)], ["Gravadora", "Atlantic Records" + r(WIKI)], ["Faixas", "34 (+23 na deluxe, 23/11)" + r(WIKI)], ["Billboard 200", "nº 1" + r(WIKI)], ["Trilha original", "Justice, prevista para 11/12/2026" + r(WIKI)]] },
  lead: p(`A música de ${lk("jogo", "<i>Grand Theft Auto VI</i>")} inclui a trilha original de Justice, com música adicional de Overmono, e o álbum de canções licenciadas <i>GTA VI: The Album</i>.${r(WIKI)}`),
  secs: [
    { h: "Músicas dos trailers", html: ul([`Trailer 1: “Love Is a Long Road”, Tom Petty.${r(NME1)}`, `Trailer 2: “Hot Together”, The Pointer Sisters.${r(NME2)}`, `Trailer de lançamento: Justice.${r(LAUNCHTR)}`]) },
    { h: "GTA VI: The Album", html: p(`Lançado pela Atlantic Records em 20 de novembro de 2026, com 34 faixas; a edição deluxe, com mais 23, saiu em 23 de novembro. Foi a primeira trilha de videogame a estrear em 1º lugar na Billboard 200.${r(WIKI)}`) },
    { h: "Nas paradas", html: ul([`No Reino Unido, dez músicas do jogo entraram no top 100 em 27 de novembro de 2026.${r(WIKI)}`, `“Flower in a Hurricane”, de Justice, chegou ao 3º lugar; “Go Easy”, de Dua Lipa, estreou em 21º.${r(WIKI)}`, `“Run Away with Me”, de Carly Rae Jepsen, voltou à parada em 28º, seu primeiro top 40 com a música.${r(WIKI)}`, `“Drive”, do The Cars, e “Money for Nothing”, do Dire Straits, também voltaram a crescer.${r(WIKI)}`]) },
    { h: "Trilha original", html: p(`<i>Original Score</i>, de Justice, estava prevista para 11 de dezembro de 2026.${r(WIKI)}`) },
  ],
  see: ["radio", "marketing"],
}));

/* ---------- sistemas ---------- */
reg("procurado", { title: "Nível de procurado e Heat", cats: ["Sistemas de jogo"], text: "procurado wanted estrelas heat polícia CCTV câmera busted perfil criminal despistar" }, ({ r }) => ({
  title: "Nível de procurado e Heat", sub: "sistema policial de GTA VI",
  ib: { title: "Procurado", color: "#b32424", rows: [["Escala", "6 estrelas" + r([WANT, RB])], ["Gatilho", "testemunha ou alarme" + r(VICE)], ["Memória", "aparência, roupa, veículo, arma, parceiro, câmeras" + r(WANT)], ["Ao ser preso", "perde o dinheiro do bolso; o do banco fica" + r([WANT, VICE])]] },
  lead: p(`Em ${lk("jogo", "<i>Grand Theft Auto VI</i>")}, o nível de procurado volta a ter seis estrelas e ganha o sistema de “Heat”: a polícia procura o suspeito pelo que sabe sobre ele, em vez de surgir imediatamente.${r([WIKI, WANT])} Sem testemunha ou alarme, ninguém é avisado do crime.${r(VICE)}`),
  secs: [
    { h: "Estados das estrelas", html: tbl(["Estado", "O que significa"], [["Cops Responding", "Crime denunciado, viaturas a caminho; fugir rápido pode evitá-las."], ["Suspect Unknown", "Estrelas vazadas: a polícia sabe do crime, não de quem foi."], ["In Pursuit", "A polícia vê e identificou você."], ["Visual Lost", "Estrelas piscando: perderam você de vista, mas seguem na área."], ["Heat", "Estrelas vermelhas: a perseguição acabou, mas a área do crime fica marcada; ser visto ali reacende o procurado."]].map((x) => x.map(esc))) + p(`Fonte: ${r(WANT)}`) },
    { h: "Indicadores de Heat", html: tbl(["Indicador", "Como limpar"], [["Appearance Recognized", "Trocar acessórios ou cabelo, ou pôr e tirar máscara."], ["Vehicle Recognized", "Pintar o carro na Pay 'n' Spray ou trocar de veículo."], ["Outfit Recognized", "Trocar de roupa; vale guardar uma muda no porta-malas."], ["Visible Weapon", "Guardar a arma; armas longas precisam ir para o porta-malas."], ["Partner Recognized", "Separar Jason e Lucia."], ["Recorded by CCTV", "Destruir a gravação no local."], ["Recorded by Cloud CCTV", "Não dá para destruir; limpe o resto e saia da área."]].map((x) => x.map(esc))) + p(`Fonte: ${r(WANT)}`) },
    { h: "Como despistar", html: ul([`Quebrar a linha de visão e sair do raio de busca; a seta do jogador no mapa mostra se você está escondido.${r(WANT)}`, `Queimar o carro comprometido, trocar de roupa ou se esconder no porta-malas.${r(RB)}`, `Tiro “tático”: mirar em colete e pneus; matar policiais endurece a resposta. Unidades K9 rastreiam sem parar.${r(WANT)}`, `Sangue e tinta de pacotes de segurança ajudam a reconhecer o suspeito; um banho no esconderijo limpa.${r(WANT)}`]) },
    { h: "Busted e Wasted", html: p(`A tela clássica de “Busted” volta. Ao ser preso ou morto, perde-se o dinheiro do bolso (o depositado no BuckMe fica), armas que não são suas e sacolas de saque; as armas próprias podem ser recuperadas no porta-malas ou num armário da Ammu-Nation.${r([VICE, WANT])}`) },
    { h: "Perfil criminal", html: p(`Um registro permanente do comportamento do jogador, com níveis como Professional e Psycho, que também influencia o final.${r([RB, PX_PROF, WIKI])} Veja ${lk("guia/atributos", "Habilidades e atributos")}.`) },
  ],
  see: ["assaltos", "armas", "guia/dicas"],
}));
reg("assaltos", { title: "Roubos e assaltos", cats: ["Sistemas de jogo", "Atividades"], text: "assaltos roubos heist banco loja joalheria carro-forte cofre receptador fence Sinfrontera" }, ({ r }) => ({
  title: "Roubos e assaltos", sub: "do caixa da loja ao cofre do banco",
  ib: { title: "Alvos (100%)", color: "#202122", rows: [["Bancos", "22" + r(PYX100)], ["Lojas de conveniência", "72" + r(PYX100)], ["Joalherias", "20" + r(PYX100)], ["Casas de penhor", "15" + r(PYX100)], ["Gangues", "9, com 39 operações" + r(PYX100)]] },
  lead: p(`Os roubos são o centro da campanha de ${lk("jogo", "<i>Grand Theft Auto VI</i>")}, inspirada em Bonnie e Clyde. A apresentação ${lk("extended-look", "An Extended Look")} mostrou uma escada de alvos: caixas de postos e lanchonetes, joalherias e carros-fortes, e por fim bancos e cofres das missões principais.${r([HEIST, GW("Jason_Duval")])}`),
  secs: [
    { h: "Pequenos roubos", html: p(`Lojas de conveniência, postos e uma lanchonete de waffles. O atendente pode reagir e transformar o assalto num tiroteio.${r([HEIST, RB])}`) },
    { h: "Joalherias e carros-fortes", html: p(`Nas joalherias, a dupla quebra vitrines controlando os reféns; o roubo de carro-forte começa barulhento e continua assim.${r(HEIST)}`) },
    { h: "Bancos e grandes golpes", html: p(`Os bancos são os alvos mais valiosos fora da história. Raul Bautista recruta Jason e Lucia como pilotos de fuga para golpes maiores.${r(HEIST)}`) + spoil("golpes da história", p(`Entre os grandes golpes da campanha estão o roubo ao Sinfrontera National Bank (“The Cartel Heist”, fim do Capítulo 3) e o assalto ao Vice City International Airport, no Capítulo 4.${r([GB_MIS, GW("Raul_Bautista")])}`)) },
    { h: "Depois do golpe", html: p(`A polícia lembra carro, roupa e rosto; a fuga exige trocar de carro e de roupa e separar a dupla (veja ${lk("procurado", "Procurado e Heat")}). Mercadoria roubada precisa passar por um receptador antes de virar dinheiro.${r([HEIST, PX_FENCE])} Dinheiro no bolso se perde ao ser preso; deposite no BuckMe.${r(WANT)}`) + p(`Dicas de renda: ${lk("guia/dinheiro", "Dinheiro")}.${r(PX_MONEY)}`) },
  ],
  see: ["procurado", "guia/dinheiro", "armas"],
}));
reg("celular", { title: "Celular e apps", cats: ["Sistemas de jogo", "Cultura de Leonida"], text: "celular telefone apps Snapmatic WAiNK BuckMe RydeMe Scooter Bros WhatUp Vice City Real Estate Fitness" }, ({ r }) => ({
  title: "Celular e apps", sub: "o telefone de Jason e Lucia",
  ib: { title: "Celular", color: "#1b6fb5", rows: [["Apps listados", "15" + r(APPS)], ["Rede social", "Snapmatic (só leitura)" + r(GIC)], ["Banco", "BuckMe" + r(APPS)], ["Navegador", "não há" + r(NOWEB)]] },
  lead: p(`O celular de ${lk("jogo", "<i>Grand Theft Auto VI</i>")} reúne mensagens, banco, transporte e redes sociais. O Snapmatic, de GTA V, volta como rede social principal.${r([WIKI, APPS])}`),
  secs: [
    { h: "Apps", html: tbl(["App", "Função"], [["WAiNK", "Escaneia carros estacionados: segurança, valor estimado e custo de registro. O 100% pede 108 registros."], ["Contatos", "Números dos personagens conhecidos."], ["Câmera", "Fotos e selfies com poses e filtros."], ["Snapmatic", "Feed social para seguir contas; Jason e Lucia não podem postar."], ["Galeria", "Fotos tiradas e imagens recebidas na história."], ["Fitness", "Força, cardio, foco, nutrição e calorias."], ["Notícias", "Ocorrências em Leonida, algumas causadas pelo jogador."], ["WhatUp", "Mensagens; muitas missões começam aqui."], ["Ajustes", "Papel de parede, toque e melhorias."], ["Clima", "Condições e previsão."], ["Scooter Bros", "Entrega seu veículo pessoal, mediante taxa."], ["BuckMe", "Banco para guardar dinheiro."], ["RydeMe", "Corridas e viagem rápida, com opção compartilhada."], ["Vice City Real Estate", "Compra de garagens."], ["App de namoro", "Aparece no celular de outros personagens; o casal não usa."]].map((x) => x.map(esc))) + p(`Fontes: ${r([APPS, PYX])}`) },
    { h: "Snapmatic e as Real Dimez", html: p(`Dá para ver o feed, mas não postar, porque os dois são procurados.${r(GIC)} A ascensão da dupla ${lk("personagens/dimez", "Real Dimez")} acontece por vídeos virais na rede.${r(WIKI)}`) },
    { h: "Sem navegador", html: p(esc(L.noBrowser.text) + r(NOWEB)) },
  ],
  see: ["marcas", "guia/lojas", "procurado"],
}));
reg("armas", { title: "Armas de GTA VI", cats: ["Sistemas de jogo"], text: "armas fuzil escopeta pistola Ammu-Nation limite duas armas munição" }, ({ r }) => ({
  title: "Armas de GTA VI", sub: "arsenal e regras",
  ib: { title: "Armas", color: "#54595d", rows: [["No banco de progresso", "196" + r(PYX)], ["Limite", "2 principais + 2 secundárias" + r(WIKI)], ["Lojas Ammu-Nation", "24" + r("https://www.powerpyx.com/gta-6-grand-theft-auto-vi/")]] },
  lead: p(`Em ${lk("jogo", "<i>Grand Theft Auto VI</i>")}, o jogador carrega no máximo duas armas principais e duas secundárias, e o resto fica no porta-malas do carro pessoal.${r([WIKI, WANT])} O banco de progresso lista 196 armas.${r(PYX)}`),
  secs: [
    { h: "Nomes conhecidos", html: p(`Rifles Duke Arms 556 e Shrewsbury AKM, escopeta Moreland 850 e a pistola K17; equipamentos como binóculos, colete, vara de pesca e lanterna. Parte dos nomes vem do vazamento de 2022.${r([GBW, GW("Boobie_Ike")])}`) + p(`Em ${lk("extended-look", "An Extended Look")}, um salto agulha aparece como arma corpo a corpo.${r(KG)}`) },
    { h: "Combate", html: p(`A mira tem câmera lenta.${r([WIKI, GIR])} Armas visíveis entram na descrição da polícia; as longas não podem ser escondidas.${r(WANT)} Em boates, as armas são restritas.${r(WIKI)}`) },
    { h: "Onde comprar", html: p(`Ammu-Nation vende armas, munição, colete, explosivos e iscas; as unidades com “Expanded Inventory” têm o arsenal melhor. Armas próprias perdidas podem ser recuperadas num armário da loja.${r(["https://www.powerpyx.com/gta-6-grand-theft-auto-vi/", WANT])} Veja ${lk("guia/lojas", "Lojas e garagens")}.`) },
  ],
  see: ["procurado", "assaltos", "veiculos"],
}));
const VEH = [["Vapid", "Ford"], ["Declasse", "Chevrolet"], ["Grotti Cheetah", "Ferrari Testarossa / 512 BB"], ["Invetero Coquette", "Corvette C8"], ["Pegassi Tempesta (viatura)", "Lamborghini Huracán"], ["Vapid Riata", "Ford Bronco de 1ª geração"], ["Vapid Caracara", "Ford F-150 Raptor"], ["Annis Elegy", "Nissan Skyline GT-R"], ["Pfister Growler", "Porsche 718 Cayman"], ["Seashark", "Sea-Doo Spark"], ["Airgator", "Aerobarco"], ["Maibatsu Manchez", "Moto de trilha"]];
reg("veiculos", { title: "Veículos de GTA VI", cats: ["Sistemas de jogo"], text: "veículos carros " + VEH.map((v) => v.join(" ")).join(" ") + " roubo de carro WAiNK garagem Pay n Spray oficina" }, ({ r }) => ({
  title: "Veículos de GTA VI", sub: "carros, barcos e aeronaves",
  ib: { title: "Veículos", color: "#ff9a3c", rows: [["No banco de progresso", "557 (277 modelos-base)" + r(PYX)], ["Marcas", "Vapid, Bravado, Benefactor, Grotti, Declasse, Truffade e outras" + r(PYX)], ["Garagens", "15" + r(PX_GAR)], ["Oficinas", "14" + r("https://www.powerpyx.com/gta-6-grand-theft-auto-vi/")]] },
  lead: p(`${lk("jogo", "<i>Grand Theft Auto VI</i>")} tem 557 veículos no banco de progresso, 277 deles modelos-base, todos réplicas sem licença de carros reais.${r([PYX, GBV])}`),
  secs: [
    { h: "Inspirações reais", html: tbl(["No jogo", "Inspiração (identificação de fãs)"], VEH.map((x) => x.map(esc))) + p(`Fonte: ${r(GBV)}`) },
    { h: "Roubo de carros", html: p(`An Extended Look mostrou chave mixa, clonador de chave, rastreadores e alarmes; o porta-malas guarda armas e roupas.${r(KG)} O app WAiNK mostra a segurança e o valor de um carro antes do roubo.${r(APPS)} Veja ${lk("celular", "Celular")}.`) },
    { h: "Oficinas e garagens", html: p(`As 14 oficinas são especializadas por tipo de veículo; a Pay 'n' Spray pinta o carro e ajuda a despistar a polícia. Garagens são compradas pelo app Vice City Real Estate.${r(["https://www.powerpyx.com/gta-6-grand-theft-auto-vi/", APPS, PX_GAR])}`) },
    { h: "Na água e no ar", html: p(`Jet skis, lanchas, aerobarcos e hidroaviões aparecem no material oficial e em An Extended Look.${r([OIL, KG])}`) },
  ],
  see: ["armas", "guia/lojas", "celular"],
}));
reg("fauna", { title: "Fauna de Leonida", cats: ["Mundo de Leonida"], text: "fauna animais espécies jacaré peixe-boi flamingo tubarão iguana sapo macaco caça pesca lendários" }, ({ r }) => ({
  title: "Fauna de Leonida", sub: "animais do jogo",
  ib: { title: "Fauna", color: "#24503a", img: (() => { const M = MD(), g = M && M.gallery[5]; return g ? `<img class="md-img" src="${esc(g.src)}" alt="${esc(g.caption_pt)}" loading="lazy" width="640" height="360">` : ""; })(), cap: (() => { const M = MD(), g = M && M.gallery[5]; return g ? `${esc(g.caption_pt)}. ${M.creditLine(g)}` : ""; })(), rows: [["Espécies", "mais de 170" + r(KOT)], ["Aves", "60+" + r(KOT)], ["Mamíferos terrestres", "30+" + r(KOT)], ["Animais no 100%", "255" + r(PYX)], ["Peixes no 100%", "35" + r(PYX)]] },
  lead: p(`${lk("leonida", "Leonida")} tem mais de 170 espécies animais, entre elas mais de 60 aves e mais de 30 mamíferos terrestres, além de tubarões, répteis e peixes, segundo a capa da Game Informer.${r(KOT)}`),
  secs: [
    { h: "Espécies", html: ul([`Símbolos: jacarés, peixes-boi, flamingos, pelicanos e tatus.${r(GIC)}`, `Invasoras: iguanas-verdes, sapos-cururus, gatos ferais e macacos-rhesus.${r(GIC)}`, `No mar: tubarões, baleias, raias, tartarugas e águas-vivas.${r(GIC)}`]) },
    { h: "Raridade", html: p(`Os animais são comuns, descobríveis ou lendários; os lendários são mantidos em segredo.${r(GIC)} Depois do lançamento, a observação de aves virou passatempo popular.${r(WIKI)}`) },
    { h: "Caça e pesca", html: p(`Caça a jacaré, pesca e caça em ${lk("regioes/mount-kalaga", "Mount Kalaga")} estão entre as atividades.${r([KG, OIL])} Veja ${lk("guia/atividades", "Atividades")}.`) },
    { h: "Macca, o mascote", html: p(`O jacaré cor-de-rosa Macca é o mascote de ${lk("goodtime-state", "The Goodtime State")}; o peixe-boi Chunkee é seu amigo no desenho <i>Macca & Friends</i>.${r(MACCA)}`) },
  ],
  see: ["mundo-vivo", "regioes/grassrivers", "guia/atividades"],
}));

/* ---------- página principal ---------- */
const FEAT = ["regioes/port-gellhorn", "personagens/lucia", "procurado", "radio", "leonida", "personagens/raul"];
const DYK = [
  ["jogo", "o Trailer 1 fez as execuções de “Love Is a Long Road”, de Tom Petty, subirem 36.979% no Spotify", "marketing"],
  ["regioes/vice-city", "só Vice City tem o dobro do tamanho de Los Santos, segundo a Rockstar North", "regioes/vice-city"],
  ["radio", "Jeremy Irons apresenta a Kaleidoscope FM como DJ Dicky", "radio"],
  ["procurado", "uma gravação em nuvem de câmera de segurança não pode ser destruída", "procurado"],
  ["fauna", "Leonida tem mais de 60 espécies de aves", "fauna"],
  ["vendas", "o jogo faturou US$ 3,79 bilhões nas primeiras 24 horas", "vendas"],
];
P.pages[""] = () => { const f = P.ART[FEAT[new Date().getDate() % FEAT.length]]; const fp = f && f.fn ? P.renderArt(f.key) : null; const lead = fp ? P.flat(fp.html.split('<div class="pd-toc"')[0].split("</aside>").pop() || "").replace(/\[\d+\]/g, "").replace(/\s+/g, " ").replace(/\s+([,.;:])/g, "$1").trim().slice(0, 420).replace(/[\s.,;:]+$/, "") : "";
  const nArt = Object.values(P.ART).filter((a) => a.fn && !a.noRandom).length;
  return P.pd("Página principal", `<div class="pd-mainhead"><h1>Bem-vindo à Leonidapedia</h1><p>a enciclopédia livre de Leonida que qualquer fã pode consultar. ${nArt} artigos, ${Object.keys(P.ART).length} páginas no índice.</p></div>
  <div class="pd-note"><b>Leonida</b> é o estado fictício de ${lk("jogo", "<i>Grand Theft Auto VI</i>")}, inspirado na Flórida. O jogo saiu em 19 de novembro de 2026 para PS5 e Xbox Series X|S. ${badge("OFFICIAL")}</div>
  <div class="pd-main">
    <section class="pd-box pd-box-a"><h2>Artigo em destaque</h2>${f ? `<p><b>${lk(f.key)}</b>: ${esc(lead)}… ${lk(f.key, "(leia mais)")}</p>` : ""}</section>
    <section class="pd-box pd-box-b"><h2>Você sabia…</h2><ul>${DYK.map(([, t, k]) => `<li>…que ${esc(t)}? ${lk(k, "→")}</li>`).join("")}</ul></section>
    <section class="pd-box pd-box-c"><h2>Explorar</h2><ul class="pd-cols">${[["leonida", "Estado de Leonida"], ["regioes", "Regiões"], ["condados", "Condados"], ["lugares", "Lugares do mapa"], ["personagens", "Personagens"], ["elenco", "Elenco"], ["jogo", "O jogo"], ["desenvolvimento", "Desenvolvimento"], ["critica", "Recepção"], ["vendas", "Vendas"], ["radio", "Rádio"], ["procurado", "Procurado e Heat"], ["assaltos", "Assaltos"], ["celular", "Celular"], ["guia", "Guia do jogador"], ["categorias", "Todas as categorias"]].map(([k, t]) => `<li>${lk(k, t)}</li>`).join("")}</ul></section>
    <section class="pd-box pd-box-d"><h2>Últimos acontecimentos</h2>${P.timelineHtml(L.timeline.slice(-4).reverse())}<p>${lk("linha-do-tempo", "Linha do tempo completa →")}</p></section>
  </div>
  <h2>Regiões</h2><div class="pd-grid">${L.regions.map((g) => A(W("regioes/" + g.id), `<span class="art">${P.scene(g.id, 300, 120)}</span><div><b>${g.name}</b><span>${esc(g.tag)} · ${esc(g.inspo)}</span></div>`, "pd-card")).join("")}</div>
  <h2>Personagens</h2><div class="pd-grid">${L.people.map((pp) => A(W("personagens/" + pp.id), `<span class="art">${P.avatar(pp, 300, 120)}</span><div><b>${esc(pp.name)}</b><span>${esc(pp.role)}</span></div>`, "pd-card")).join("")}</div>
  <div class="pd-stats">${[[String(nArt), "artigos"], ["6", "regiões oficiais"], ["5", "condados"], [String(PL().length || 1184), "lugares no mapa"], ["57", "papéis principais no elenco"], [String(C.cases.length), "investigações"]].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join("")}</div>`); };
}
}
