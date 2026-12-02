/* A trilha: mistérios espalhados pela LeoNet.
   Os autores dos posts (apelidos de fórum, a blogueira, etc.) são personagens fictícios.
   Toda pista, lugar, código, recompensa e troféu vem de guias publicados, listados no rodapé de cada site.
   Progresso em localStorage "leo:trail" ({chave: data}). */
{
const esc = window.esc;
const site = window.LEO_SITE;
const U = window.LEO_UTIL;
const { A, X, st, norm, places } = U;

/* ---------------- fontes ---------------- */
const SRC = {
  marb: [["Dexerto", "https://www.dexerto.com/wikis/gta-6/easter-eggs/marbelle-hotel--silent-hill-easter-egg/"], ["VGC", "https://www.videogameschronicle.com/guide/gta-6-marbelle-hotel-location-and-safe-code-how-to-find-the-silent-hill-easter-egg/"], ["DualShockers", "https://www.dualshockers.com/gta-6-silent-hill-reference/"]],
  farol: [["GTA BOOM", "https://www.gtaboom.com/gta-6-ghost-lighthouse-cursed-knife-ghost-ship-guide-6682"], ["Dexerto", "https://www.dexerto.com/wikis/gta-6/easter-eggs/ghost-ship/"], ["GTA6BUGS", "https://gta6bugs.com/easter-eggs/st-lucia-lighthouse-ghosts-cursed-knife"], ["VGC", "https://www.videogameschronicle.com/guide/gta-6-cursed-knife-ghost-ship-easter-egg-walkthrough/"]],
  kirk: [["GTABase: Search for the Skunk Ape", "https://www.gtabase.com/gta-6/strangers/search-for-the-skunk-ape"], ["GTABase: Search for Tree Effigies", "https://www.gtabase.com/gta-6/strangers/search-for-tree-effigies"], ["GTABase: Help Kirk Find Mr. Mangrove", "https://www.gtabase.com/gta-6/strangers/help-kirk-find-mr-mangrove"], ["PowerPyx", "https://www.powerpyx.com/gta-6-help-kirk-find-mr-mangrove/"], ["VGC", "https://www.videogameschronicle.com/guide/gta-6-skunk-ape-questline-walkthrough-all-effigy-locations-and-choices/"]],
  pedra: [["GTABase: mapa de meteoritos (comunitário)", "https://www.gtabase.com/gta-6/map/?feature=meteorite"], ["PPE.pl: tesouros e Kenton Rees", "https://www.ppe.pl/poradniki/432031/gta-6-skarby-wodne-lokacje-nurkowanie-znajdzki-kenton-rees-znaleziska-pod-woda.html"]],
  kenton: [["GTABase: guia de 100%", "https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist"], ["GTABase: troféus", "https://www.gtabase.com/articles/gta-6/gta-6-achievements-trophies-list-ps5-xbox-series"]],
  gell: [["PC Gamer", "https://www.pcgamer.com/games/grand-theft-auto/gta-6-missing-persons-locations/"]],
};
const srcList = (...keys) => `<ul class="trl-src">${[...new Map(keys.flatMap((k) => (typeof k === "string" ? SRC[k] || [] : k || [])).map((x) => [x[1], x])).values()].map(([n, u]) => `<li>${X(u, esc(n))}</li>`).join("")}</ul>`;
const FICTION = "Os autores desta página são personagens fictícios. As pistas, lugares, códigos e recompensas são do jogo e vêm dos guias listados. Projeto de fã, sem afiliação com a Rockstar Games.";

/* ---------------- progresso ---------------- */
const KEYS = {
  m1: ["Marbelle", "Há um site antigo do Hotel Marbelle com uma área do hóspede trancada.", "marbellehotel.lnd/hospede"],
  m2: ["Marbelle", "A combinação 955214 abriu a área do hóspede do Marbelle.", "marbellehotel.lnd/hospede"],
  f1: ["Farol", "Os faroleiros da foto: Godfrey Asher e Frank Pudney.", "apagaramtudo.lnd/frank"],
  f2: ["Farol", "A Faca Amaldiçoada estava no barco afundado a leste do farol.", "apagaramtudo.lnd/navio"],
  k0: ["Mr. Mangrove", "Kirk procura o Skunk Ape. O panfleto dele está no Skeeter's, em Hamlet.", "leonidaoculta.lnd/t/kirk"],
  k1: ["Mr. Mangrove", "A efígie entalhada na árvore: Kirk acha que é um aviso para ele.", "leonidaoculta.lnd/t/kirk"],
  k2: ["Mr. Mangrove", "O nome verdadeiro do Mr. Mangrove: Harry Sherrick.", "perdidosleonida.lnd/harry-sherrick"],
  s1: ["Selkie Hole", "Mergulho registrado no Selkie Hole, em Emerald Springs.", "mergulholeonida.lnd/selkie"],
};
const MYST = [
  { id: "marb", lcf: ["LCF-004"], name: "O último hóspede do Marbelle", keys: ["m1", "m2"], start: "leonidaoculta.lnd/t/marbelle" },
  { id: "farol", lcf: ["LCF-005"], name: "Os faroleiros de St. Lucia", keys: ["f1", "f2"], start: "leonidaoculta.lnd/t/farol" },
  { id: "kirk", lcf: ["LCF-003"], name: "O homem que caça o Skunk Ape", keys: ["k0", "k1", "k2"], start: "classificadosvc.lnd" },
  { id: "pedra", lcf: ["LCF-019"], name: "As pedras que brilham", keys: ["s1"], start: "leonidaoculta.lnd/t/pedras" },
];
const T = {
  all: () => st.get("trail", {}),
  has: (k) => !!T.all()[k],
  add(k, loud = true) {
    const t = T.all(); if (t[k]) return false;
    t[k] = Date.now(); st.set("trail", t);
    if (loud) {
      const m = MYST.find((x) => x.keys.includes(k));
      const done = m && m.keys.every((x) => t[x]);
      window.OS?.blip?.(done ? "trophy" : "unlock");
      window.OS?.toast?.(done ? `Mistério resolvido: ${m.name}` : `Nova pista: ${KEYS[k] ? KEYS[k][1] : k}`);
    }
    return true;
  },
};
window.LEO_TRAIL = T;
/* status e abertura a partir de um caso (LCF-xxx): substitui o antigo app Investigações */
T.myst = (lcf) => MYST.find((m) => m.lcf && m.lcf.includes(lcf));
T.status = (lcf) => { const m = T.myst(lcf); if (!m) return "novo"; const t = T.all(), n = m.keys.filter((k) => t[k]).length; return n === m.keys.length ? "resolvido" : n ? "andamento" : "novo"; };
/* próximo passo: a página da primeira pista ainda fechada */
T.next = (id) => { const m = MYST.find((x) => x.id === id) || T.myst(id); if (!m) return "leonidaoculta.lnd"; const k = m.keys.find((x) => !T.has(x)); if (!k) return m.start; const at = st.get("gateAt", {})[k]; return at || (KEYS[k] && KEYS[k][2] && m.keys.indexOf(k) > 0 ? KEYS[k][2] : m.start); };
T.list = () => MYST.map((m) => ({ ...m, done: m.keys.filter((k) => T.has(k)).length }));
T.url = (arg) => {
  let url = "leonidaoculta.lnd";
  if (typeof arg === "string" && arg.startsWith("LCF")) { const m = T.myst(arg); const c = (window.LEO_CASES?.cases || []).find((x) => x.id === arg); url = m ? T.next(m.id) : c ? "leoogle.lnd/busca?q=" + encodeURIComponent(c.title) : url; }
  else if (typeof arg === "string" && MYST.some((m) => m.id === arg)) url = T.next(arg);
  else if (arg && arg.region) url = "leoogle.lnd/busca?q=" + encodeURIComponent(String(arg.region).replace(/-/g, " "));
  return url;
};
T.open = (arg) => window.OS?.open?.("browser", T.url(arg));
const ADS = [], POSTERS = [], DIVES = [];

/* ---------------- peças comuns ---------------- */
const P = (name) => { const [n, r] = name.split("|"); return places().find((p) => p[0] === n && (!r || p[2] === r)); };
const mapA = (name, label, cls = "trl-map") => { const p = P(name); return p ? `<button type="button" class="${cls}" data-map="${p[3]},${p[4]}" data-label="${esc(p[0])}">${label || "Ver no mapa"}</button>` : ""; };
const pin = (text) => `<button type="button" class="trl-pin" data-pin="${esc(text)}" title="Copiar para o caderno no app Notas">Anotar</button>`;
/* trava: só abre com algo visto no jogo */
const gate = (o) => T.has(o.key) ? "" : `<form class="trl-gate ${o.cls || ""}" data-gate="${o.key}" data-ans="${esc(o.ans.join("|"))}" autocomplete="off">
  <label><span>${o.q}</span><input name="a" placeholder="${esc(o.ph || "Resposta")}" spellcheck="false" autocomplete="off"></label>
  <button>${o.btn || "Enviar"}</button>
  <p class="trl-gate-err" hidden>${o.err || "Não é isso."}</p>
  <p class="trl-gate-help"><button type="button" data-spoil="${esc(o.ans[0])}">Não estou jogando: me mostre</button></p></form>`;
const locked = (msg) => `<div class="trl-locked" aria-label="Conteúdo trancado"><i aria-hidden="true">🔒</i><p>${msg}</p></div>`;
/* liga travas, "anotar" e o restante depois de renderizar */
function wire(page, nav) {
  const gAt = st.get("gateAt", {}); let gNew = false;
  page.querySelectorAll("[data-gate]").forEach((f) => { if (gAt[f.dataset.gate] !== nav.current()) { gAt[f.dataset.gate] = nav.current(); gNew = true; } });
  if (gNew) st.set("gateAt", gAt);
  /* guarda a pergunta para a lista "Para conferir no jogo" do Leoogle */
  const gQ = st.get("gateQ", {}); let qNew = false;
  page.querySelectorAll("[data-gate]").forEach((f) => { const q = (f.querySelector("label span")?.textContent || "").trim(); if (q && gQ[f.dataset.gate] !== q) { gQ[f.dataset.gate] = q; qNew = true; } });
  if (qNew) st.set("gateQ", gQ);
  page.querySelectorAll("[data-gate]").forEach((f) => {
    const ok = f.dataset.ans.split("|").map((a) => norm(a).replace(/[^a-z0-9]/g, ""));
    f.addEventListener("site-submit", () => {
      const v = norm(f.a.value).replace(/[^a-z0-9]/g, "");
      if (v && ok.some((a) => v === a || (a.length > 4 && v.includes(a)))) { T.add(f.dataset.gate); nav.reload(); }
      else { f.querySelector(".trl-gate-err").hidden = false; f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); window.OS?.blip?.("error"); }
    });
    const sp = f.querySelector("[data-spoil]");
    sp.onclick = () => {
      if (!sp.dataset.sure) { sp.dataset.sure = 1; sp.textContent = "Isso entrega a resposta. Mostrar mesmo?"; return; }
      f.a.value = sp.dataset.spoil; sp.parentElement.innerHTML = `Resposta: <b>${esc(sp.dataset.spoil)}</b>. Envie para continuar.`;
    };
  });
  page.querySelectorAll("[data-pin]").forEach((b) => (b.onclick = () => {
    let notes = st.get("notes", null) || [];
    let n = notes.find((x) => x.id === "trail");
    if (!n) { n = { id: "trail", t: "Caderno de pistas", b: "", d: Date.now() }; notes.unshift(n); }
    const line = `• ${b.dataset.pin} (${nav.current()})`;
    if (!n.b.includes(line)) n.b = (n.b ? n.b + "\n" : "") + line;
    n.d = Date.now(); st.set("notes", notes);
    b.textContent = "Anotado ✓"; b.disabled = true; window.OS?.toast?.("Anotado no Caderno de pistas (app Notas)");
  }));
}
const page = (o) => ({ ...o, after(pg, nav) { wire(pg, nav); o.after?.(pg, nav); } });

/* ======================================================================
   LEONIDA OCULTA · leonidaoculta.lnd — fórum de mistérios estilo phpBB
   ====================================================================== */
const AV = (n, c) => `<span class="lof-av" style="--c:${c}">${esc(n[0].toUpperCase())}</span>`;
const USERS = {
  neon_vigil: ["#c2185b", "Membro", 212, "Crosstown"],
  gator_de_pijama: ["#2e7d32", "Veterano", 1408, "Hamlet"],
  kayla_r: ["#6a1b9a", "Membro", 87, "Vice City"],
  mare_baixa: ["#0277bd", "Membro", 341, "Little Hardin"],
  pantano_fm: ["#5d4037", "Moderador", 2290, "Mariana County"],
  bolha_azul: ["#00838f", "Novato", 19, "Emerald Springs"],
};
const post = (u, when, body, extra = "") => { const x = USERS[u]; return `<article class="lof-post"><aside class="lof-user">${AV(u, x[0])}<b>${esc(u)}</b><small>${x[1]}</small><small>Mensagens: ${x[2]}</small><small>De: ${esc(x[3])}</small></aside><div class="lof-body"><p class="lof-when">Enviado: ${esc(when)}</p>${body}${extra}</div></article>`; };
const THREADS = {
  marbelle: {
    t: "Hotel Marbelle (Crosstown): a frente é tapada, mas…", board: "Lugares abandonados", by: "neon_vigil", n: 4,
    k: "hotel abandonado Marbelle Crosstown NW 8th Street NINE1NINE à venda tábuas fantasma assombrado Silent Hill",
    html: () => post("neon_vigil", "20 nov 2026, 23:52", `<p>Passei de carro na <b>NW 8th Street</b>, no sul de Crosstown, perto da boate NINE1NINE e quase colado na interestadual. Tem um hotel velho com as janelas tapadas por tábuas e uma placa de <b>à venda</b> na frente. Chama <b>Marbelle</b>.</p><p>Alguém sabe o que tem lá dentro?</p>`, `<p class="lof-act">${mapA("Marbelle Hotel", "📍 Marbelle Hotel no mapa")} ${pin("Hotel Marbelle: NW 8th Street, sul de Crosstown, perto da NINE1NINE")}</p>`)
      + post("gator_de_pijama", "21 nov 2026, 00:20", `<p>O site antigo do hotel ainda está no ar, acredita? ${A("marbellehotel.lnd", "marbellehotel.lnd")}. As reservas estão fora do ar, mas tem uma <i>área do hóspede</i> que pede uma combinação.</p>`)
      + post("neon_vigil", "21 nov 2026, 01:05", `<p>A porta da frente não abre. Dei a volta no prédio e a <b>porta dos fundos</b> abre. No térreo tem um <b>cofre trancado</b> e uma escada.</p>`, `<p class="lof-act">${pin("Marbelle: entrar pelos fundos. Cofre trancado no térreo.")}</p>`)
      + post("kayla_r", "21 nov 2026, 02:41", `<p>Subi. Manequins virados para o canto, portas que abrem sozinhas. Não tive coragem de ir até o fim. Quem for, sobe até a cobertura e me conta o que encontrou lá em cima.</p>`)
      + (T.has("m2") ? post("neon_vigil", "22 nov 2026, 03:10", `<p>Fui até o telhado. As luzes piscaram e apagaram, apareceram símbolos vermelhos nas paredes e uns sussurros. Quando a porta abriu, a cidade estava coberta de névoa.</p><p>O bilhete no chão tinha a combinação, e o cofre do térreo abriu. Também tem uma <b>carta colecionável de gibi</b> num armário em frente à escada, não percam.</p>`) : `<p class="lof-hidden">1 resposta oculta. Ela aparece quando você abrir a área do hóspede do ${A("marbellehotel.lnd/hospede", "site do Marbelle")}.</p>`),
  },
  farol: {
    t: "Luz verde no alto do farol de Little Hardin", board: "Assombrações", by: "mare_baixa", n: 3,
    k: "farol St. Lucia Lighthouse Little Hardin Island luz verde fantasma faroleiros navio fantasma noite",
    html: () => post("mare_baixa", "23 nov 2026, 22:14", `<p>Estava de barco perto de <b>Little Hardin Island</b> depois que escureceu e vi uma luz verde lá em cima no <b>St. Lucia Lighthouse</b>. Pelo binóculo eram duas figuras discutindo na varanda da lanterna.</p><p>Não sou de acreditar nessas coisas, mas…</p>`, `<p class="lof-act">${mapA("St. Lucia Lighthouse", "📍 St. Lucia Lighthouse no mapa")} ${pin("St. Lucia Lighthouse (Little Hardin Island): duas figuras verdes na varanda, à noite")}</p>`)
      + post("pantano_fm", "23 nov 2026, 22:40", `<p>Esse farol tem história. Leiam o ${A("apagaramtudo.lnd", "apagaramtudo.lnd")}: a autora é obcecada por ele e foi juntando as peças.</p>`)
      + post("mare_baixa", "24 nov 2026, 00:02", `<p>Voltei e subi as escadas até o topo. Vi tudo de perto: um empurra o outro lá de cima. Ao pé da escada tem uma <b>foto velha</b>, mas não consegui ler direito.</p>`),
  },
  kirk: {
    t: "O cara do drone procurando o Skunk Ape (Mr. Mangrove)", board: "Criaturas", by: "pantano_fm", n: 5, visit: "k0",
    k: "Kirk Skunk Ape Mr. Mangrove pé grande bigfoot criatura pântano Pelican River drone efígie Cottonmouth Lake Strangers & Freaks",
    html: () => post("pantano_fm", "21 nov 2026, 21:30", `<p>Quem leu o panfleto do Kirk (${A("classificadosvc.lnd", "nos classificados")} e no Skeeter's) e ligou para ele? Ele só aparece <b>à noite</b>. Me mandou para o caminhão dele perto do <b>Pelican River</b>.</p><p>O sujeito é todo desfigurado e diz que foi o <b>pólen do Skunk Ape</b>. Ele chama o bicho de <b>Mr. Mangrove</b> e vai atrás dele com um drone.</p>`, `<p class="lof-act">${mapA("Pelican River", "📍 Pelican River no mapa")} ${pin("Kirk: só à noite, caminhão perto do Pelican River")}</p>`)
      + post("gator_de_pijama", "21 nov 2026, 22:15", `<p>Leva lanterna. Ele para num <b>ninho</b>, depois você examina o lugar onde o bicho <b>comeu</b> e as <b>marcas de garra</b> numa árvore. Quando ele avista o Mr. Mangrove, não dá para alcançar. Na beira do mato tem uma coisa <b>entalhada numa árvore</b>, e foi aí que eu travei: o que era aquilo?</p>`)
      + (T.has("k1") ? post("pantano_fm", "22 nov 2026, 01:12", `<p>Era uma <b>efígie</b>. O Kirk acha que representa ele e que o Mr. Mangrove deixou ali para assustá-lo. Logo depois aparece um <b>javali enorme</b>. Corre pro caminhão, ele sempre te derruba, mas o Kirk te salva. O guia do GTABase diz que o Kirk manda <b>US$ 1.000</b> (tem gente nos comentários dizendo que recebeu US$ 500).</p><p>Dias depois chega mensagem: ele quer as posições das <b>efígies nas árvores de Pelican Valley</b> para triangular o bicho. Bastam <b>três</b>, em qualquer ordem. Há mais efígies do que o necessário.</p>`, `<p class="lof-act">${pin("Kirk 2: achar 3 efígies nas árvores de Pelican Valley (qualquer ordem)")}</p>`)
        + post("kayla_r", "24 nov 2026, 23:58", `<p>A última parte: mensagem do Kirk de novo, encontro no <b>Cottonmouth Lake</b>, sempre à noite. Ele te dá um rifle tranquilizante único, o <b>Mister Mangrove Laird 350</b>, e você caça de helicóptero seguindo o holofote. Acertando ou não, o bicho foge para um barraco abandonado e desmaia lá dentro.</p><p>Quando você pega o corpo, respira os esporos e apaga. Aí fica estranho: você vira sapo, come moscas… e no meio disso <b>ouve o nome verdadeiro</b> do Mr. Mangrove.</p>`, `<p class="lof-act">${mapA("Cottonmouth Lake", "📍 Cottonmouth Lake no mapa")} ${pin("Kirk 3: Cottonmouth Lake à noite; rifle Mister Mangrove Laird 350")}</p>`)
        + gate({ key: "k2", q: "Qual é o nome verdadeiro do Mr. Mangrove?", ans: ["Harry Sherrick", "Sherrick"], ph: "Nome e sobrenome", btn: "Responder", err: "Não foi esse o nome que se ouviu no pântano." })
        + (T.has("k2") ? `<p class="lof-hidden">O nome bate com um cartaz antigo: ${A("perdidosleonida.lnd/harry-sherrick", "perdidosleonida.lnd/harry-sherrick")}.</p>` : "")
      : gate({ key: "k1", q: "O que estava entalhado na árvore, na beira do mato?", ans: ["efígie", "efigie", "effigy"], ph: "Uma palavra", btn: "Responder", err: "Não. Volte ao Pelican River à noite e olhe de novo." }) + `<p class="lof-hidden">3 respostas ocultas.</p>`),
  },
  pedras: {
    t: "Pedras que brilham embaixo d'água?", board: "Fenômenos", by: "bolha_azul", n: 2,
    k: "pedras brilham meteorito meteoritos fragmentos mergulho caverna Selkie Hole Emerald Springs brilho vermelho rosa detector de metais",
    html: () => post("bolha_azul", "25 nov 2026, 20:47", `<p>Mergulhando à noite vi umas pedras <b>brilhando</b> no fundo, umas vermelhas, outra meio rosa. Alguém sabe o que é?</p>`)
      + post("gator_de_pijama", "25 nov 2026, 21:30", `<p>São <b>fragmentos de meteorito</b>. Brilham no escuro, então à noite é bem mais fácil. Muitos ficam no fundo, e o <b>detector de metais</b> ajuda. O mapa comunitário do GTABase marca <b>154</b> pontos (alguns com mais de um fragmento).</p><p>Tem uma caverna alagada em <b>Emerald Springs</b> chamada <b>Selkie Hole</b> que concentra vários. O ${A("mergulholeonida.lnd/selkie", "clube de mergulho")} tem a rota.</p>`, `<p class="lof-act">${pin("Meteoritos brilham à noite; Selkie Hole em Emerald Springs tem vários")}</p>`),
  },
};
const lofHead = `<header class="lof-head"><div class="lof-logo"><b>LEONIDA</b><span>OCULTA</span></div><p>Fórum de mistérios, assombrações e coisas sem explicação do estado</p></header>
  <nav class="lof-nav">${A("leonidaoculta.lnd", "Índice do fórum")}${A("leonidaoculta.lnd/perfil", "Minhas descobertas")}<span>Você está conectado como <b>visitante</b></span></nav>`;
const lofFoot = (keys) => `<footer class="lof-foot"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(...keys)}<p>Powered by lnBB © 2001–2026</p></footer>`;
site("leonidaoculta.lnd", {
  name: "Leonida Oculta",
  fav: { bg: "#1d2b1d", fg: "#9cff57", t: "◉", font: "Verdana,sans-serif" },
  pages: () => [{ url: "leonidaoculta.lnd", title: "Leonida Oculta · fórum de mistérios", text: "fórum mistérios assombrações lendas fantasma criatura " + Object.values(THREADS).map((t) => t.t).join(" ") },
    ...Object.entries(THREADS).map(([id, t]) => ({ url: "leonidaoculta.lnd/t/" + id, title: t.t + " · Leonida Oculta", text: t.k }))],
  render(path) {
    if (path[0] === "t" && THREADS[path[1]]) {
      const id = path[1], t = THREADS[id];
      if (t.visit) T.add(t.visit, false);
      return page({ title: t.t + " · Leonida Oculta", cls: "lof-page", html: `<div class="lof">${lofHead}
        <p class="lof-crumb">${A("leonidaoculta.lnd", "Índice")} › ${esc(t.board)}</p><h1 class="lof-t">${esc(t.t)}</h1>
        <div class="lof-thread">${t.html()}</div>${lofFoot([t.src || { marbelle: "marb", farol: "farol", kirk: "kirk", pedras: "pedra" }[id]])}</div>` });
    }
    if (path[0] === "perfil") {
      const tr = T.all();
      const sorted = MYST.map((m) => ({ m, got: m.keys.filter((k) => tr[k]) })).sort((a, b) => { const r = (x) => (x.got.length === x.m.keys.length ? 2 : x.got.length ? 0 : 1); return r(a) - r(b); });
      const rows = sorted.map(({ m, got }) => { const done = got.length === m.keys.length; return `<section class="lof-my${done ? " done" : ""}"><h2>${esc(m.name)} <small>${got.length}/${m.keys.length}${done ? " · resolvido ✓" : got.length ? " · em andamento" : ""}</small></h2>${got.length ? `<ul>${got.map((k) => `<li>${esc(KEYS[k][1])}</li>`).join("")}</ul>` : ""}<p class="lof-next">${done ? A(m.start, "Rever do começo") : A(T.next(m.id), got.length ? "<b>Continuar de onde parei →</b>" : "Começar →")}</p></section>`; }).join("");
      const nDone = sorted.filter((x) => x.got.length === x.m.keys.length).length, nGo = sorted.filter((x) => x.got.length && x.got.length < x.m.keys.length).length;
      return page({ title: "Minhas descobertas · Leonida Oculta", cls: "lof-page", html: `<div class="lof">${lofHead}<h1 class="lof-t">Minhas descobertas</h1><p class="lof-intro"><b>${nDone}</b> de ${MYST.length} resolvidos · <b>${nGo}</b> em andamento. Os em andamento aparecem primeiro. Fica salvo só neste navegador.</p>${rows}${lofFoot(["marb", "farol", "kirk", "pedra"])}</div>` });
    }
    if (path.length) return null;
    const rows = Object.entries(THREADS).sort((a, b) => (b[1].pin ? 1 : 0) - (a[1].pin ? 1 : 0)).map(([id, t]) => `<tr><td class="lof-ic">${t.pin ? "📌" : "💬"}</td><td>${A("leonidaoculta.lnd/t/" + id, `<b>${esc(t.t)}</b>`)}<small>em ${esc(t.board)} · por ${esc(t.by)}</small></td><td class="lof-n">${t.n}</td></tr>`).join("");
    return page({ title: "Leonida Oculta · fórum", cls: "lof-page", html: `<div class="lof">${lofHead}
      <div class="lof-welcome"><b>Bem-vindo, visitante.</b> Regra número 1 do fórum: viu, conferiu, postou. Nada de “meu primo disse”.</div>
      <table class="lof-tab"><thead><tr><th></th><th>Tópicos recentes</th><th>Respostas</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="lof-stats">Quem está online: 1 visitante (você). Recorde: 4.112 usuários em 19 nov 2026.</p>${lofFoot(["marb", "farol", "kirk", "pedra"])}</div>` });
  },
});

/* ======================================================================
   APAGARAM TUDO · apagaramtudo.lnd — blog pessoal anos 2000
   ====================================================================== */
const POSTS = {
  farol: { t: "Os faroleiros de St. Lucia", d: "24 de novembro de 2026", need: null },
  frank: { t: "O diário de Frank", d: "25 de novembro de 2026", need: "f1" },
  navio: { t: "O que o farol vê antes do amanhecer", d: "27 de novembro de 2026", need: "f2" },
};
const apzBody = {
  farol: () => `<p>Todo mundo em Little Hardin já ouviu falar das luzes do farol. Eu fui ver com meus próprios olhos.</p>
    <p><b>Quando ir:</b> depois que escurecer. Um guia chegou à ilha por volta das <b>20h30</b> do jogo. Outros falam em <b>a partir das 22h</b> ou por volta da <b>1h30</b>. Ninguém cravou um horário fixo, então vá à noite e tenha paciência.</p>
    <p><b>O que fazer:</b> escute as vozes dos faroleiros, olhe para a varanda da lanterna e suba: escadas, degraus e uma escadinha curta até o topo. Lá em cima, os dois discutem e um empurra o outro pela grade.</p>
    <p>Na volta, <b>ao pé da escada</b>, tem uma <b>foto velha</b>. Vire a foto. Atrás estão os nomes dos dois faroleiros.</p>
    <p class="apz-act">${mapA("St. Lucia Lighthouse", "📍 ver o farol no mapa", "apz-map")} ${pin("Farol: ir à noite, subir até o topo; foto velha ao pé da escada, nomes no verso")}</p>
    ${gate({ key: "f1", cls: "apz-gate", q: "Quais são os nomes no verso da foto? (basta um sobrenome)", ans: ["Pudney", "Asher", "Godfrey Asher", "Frank Pudney"], ph: "Nome do faroleiro", btn: "Conferir", err: "Não é esse nome. Volte ao pé da escada do farol." })}
    ${T.has("f1") ? `<p class="apz-next">Isso, eram eles. Continuei no próximo post: ${A("apagaramtudo.lnd/frank", "O diário de Frank →")}</p>` : ""}`,
  frank: () => `<p>Godfrey Asher e Frank Pudney. Um dos guias diz que a foto é <b>de 1909</b>. Os outros não falam em data.</p>
    <p>A oeste do farol há uma <b>casa em ruínas</b> (há quem diga noroeste). Entre pelo térreo e vire à direita: <b>junto à lareira</b> um livro cai no chão. É o registro do Frank.</p>
    <p>Resumindo o que ele escreve: <b>visões de um navio</b> voltaram Godfrey contra ele. Frank subiu para tirar Godfrey lá de cima, e foi Godfrey quem tentou empurrá-lo.</p>
    <p>Um navio, então. Aí vem a parte molhada:</p>
    <ol><li>Arrume <b>equipamento de mergulho</b> e um <b>detector de metais</b>. Num dos guias, um barco de toldo laranja no cais da ilha já tinha os dois. O trabalho do Kenton em Key Lento é outro jeito de conseguir o equipamento (${A("mergulholeonida.lnd", "o clube de mergulho explica")}).</li>
    <li>Saia de barco além da <b>ponta leste da ilha</b>. Quando o <b>motor morrer e a neblina chegar</b>, você está no lugar certo. Espere as vozes terminarem.</li>
    <li>Mergulhe. Há um <b>barco pequeno de madeira afundado</b> logo a leste do farol (não confunda com o naufrágio grande). Siga o sinal do detector até ficar verde.</li></ol>
    <p class="apz-act">${pin("Farol 2: casa em ruínas a oeste, livro junto à lareira; mergulhar a leste quando o motor morrer na neblina")}</p>
    ${gate({ key: "f2", cls: "apz-gate", q: "O que você trouxe do fundo?", ans: ["Faca Amaldiçoada", "Faca amaldicoada", "Cursed Knife"], ph: "Nome do item", btn: "Conferir", err: "Não é isso. O detector ficou verde em cima de quê?" })}
    ${T.has("f2") ? `<p class="apz-next">A faca. Falta uma coisa: ${A("apagaramtudo.lnd/navio", "O que o farol vê antes do amanhecer →")}</p>` : ""}`,
  navio: () => `<p>A <b>Faca Amaldiçoada</b> (Cursed Knife). Um guia diz que é uma variante única da faca Bushcraft coberta de símbolos estranhos, e outro diz que ela brilha verde no escuro. Se o motor não pegar depois do mergulho, fique com o barco e tente de novo quando tudo acalmar.</p>
    <p>A última parte é opcional, mas eu precisava ver: volte para a <b>varanda da lanterna</b> enquanto ainda está escuro, antes do amanhecer. Dê a volta por fora e procure um <b>brilho verde no mar</b>. Quando achar, use o <b>binóculo</b> rápido, porque o navio some depressa.</p>
    <p>Se chegar tarde demais, volte na noite seguinte. E, já que está lá, escaneie a placa na base do farol: ele conta como marco para o WAiNK.</p>
    <p class="apz-act">${pin("Farol 3: voltar à varanda antes do amanhecer e procurar o brilho verde no mar com binóculo")}</p>
    <p class="apz-next">Falando em brilho no fundo d'água: ${A("leonidaoculta.lnd/t/pedras", "o pessoal do fórum anda vendo pedras que brilham")}.</p>`,
};
site("apagaramtudo.lnd", {
  name: "Apagaram Tudo",
  fav: { bg: "#000", fg: "#39ff14", t: "A", font: "'Courier New',monospace" },
  pages: () => [{ url: "apagaramtudo.lnd", title: "Apagaram Tudo · o blog que eles não querem que você leia", text: "blog farol faroleiros St. Lucia Little Hardin fantasma navio fantasma lendas" },
    ...Object.entries(POSTS).filter(([, p]) => !p.need || T.has(p.need)).map(([id, p]) => ({ url: "apagaramtudo.lnd/" + id, title: p.t + " · Apagaram Tudo", text: p.k || "farol St. Lucia Little Hardin " + (id === "frank" ? "diário Frank Godfrey lareira casa em ruínas mergulho" : id === "navio" ? "Faca Amaldiçoada Cursed Knife navio fantasma binóculo" : "faroleiros foto noite") }))],
  render(path) {
    const id = path[0] || "", p = POSTS[id];
    if (path.length && !p) return null;
    const side = `<aside class="apz-side"><div class="apz-box"><b>Sobre mim</b><p>Vigia Noturna. Moro em Leonida desde sempre e anoto tudo que não fecha.</p></div><div class="apz-box"><b>Arquivo</b><ul>${Object.entries(POSTS).map(([k, x]) => `<li>${!x.need || T.has(x.need) ? A("apagaramtudo.lnd/" + k, esc(x.t)) : `<span class="apz-x">post protegido</span>`}</li>`).join("")}</ul></div><div class="apz-box"><b>Links amigos</b><ul><li>${A("leonidaoculta.lnd", "Leonida Oculta")}</li><li>${A("mergulholeonida.lnd", "Clube de Mergulho")}</li></ul></div><div class="apz-count">visitas: <span>0</span><span>0</span><span>4</span><span>7</span><span>1</span><span>3</span></div></aside>`;
    const art = (k) => { const x = POSTS[k]; const open = !x.need || T.has(x.need); return `<article class="apz-post"><p class="apz-date">${esc(x.d)}</p><h2>${A("apagaramtudo.lnd/" + k, esc(x.t))}</h2>${open ? (x.body || apzBody[k])() : locked(x.lockMsg || (k === "frank" ? "Post protegido. Diga os nomes da foto no post anterior." : "Post protegido. Diga o que havia no fundo do mar."))}<p class="apz-meta">postado por Vigia Noturna · ${k === "farol" ? 12 : k === "frank" ? 7 : 3} comentários</p></article>`; };
    const main = p ? art(id) : Object.keys(POSTS).filter((k) => !POSTS[k].need || T.has(POSTS[k].need)).reverse().map(art).join("");
    return page({ title: (p ? p.t + " · " : "") + "Apagaram Tudo", cls: "apz-page", html: `<div class="apz"><header class="apz-head"><marquee scrollamount="4">*** a verdade está lá fora, só que está debaixo d'água ***</marquee><h1>APAGARAM TUDO</h1><p>o blog que eles não querem que você leia · desde 2009</p></header>
      <div class="apz-wrap"><main>${main}</main>${side}</div>
      <footer class="apz-foot"><p>${esc(FICTION)}</p>${srcList(...(p ? [p.src || "farol"] : ["farol", ...Object.values(POSTS).map((x) => x.src).filter(Boolean)]))}<p>melhor visualizado em 800x600</p></footer></div>` });
  },
});

/* ======================================================================
   HOTEL MARBELLE · marbellehotel.lnd — site abandonado de hotel art déco
   ====================================================================== */
site("marbellehotel.lnd", {
  name: "Hotel Marbelle",
  fav: { bg: "#efe6d2", fg: "#7a1f2b", t: "M", font: "Limelight,serif" },
  pages: () => [{ url: "marbellehotel.lnd", title: "Hotel Marbelle · Crosstown, Vice City", text: "hotel Marbelle Crosstown Vice City reservas hóspede à venda abandonado" }],
  render(path) {
    const fog = T.has("m2");
    if (path[0] === "hospede") {
      T.add("m1", false);
      const body = fog ? `<section class="mbl-in"><h2>Bem-vindo de volta.</h2>
        <p>A combinação era <b>955214</b>, a do bilhete na cobertura. O cofre fica no <b>térreo</b>. Lá dentro há <b>dinheiro</b> e um <b>relógio Crowex Ambassador</b>.</p>
        <p>Segundo a Dexerto, abrir o cofre pode desbloquear o troféu <b>The Truth Is Out There</b>, caso você ainda não o tenha ganhado no encontro com o OVNI.</p>
        <p><b>Para a névoa acabar:</b> abrir o cofre é o jeito mais confiável. Também funciona ir para longe dentro de Vice City ou trocar entre Jason e Lucia quando estão em partes diferentes do mapa. A névoa não fica para sempre.</p>
        <p>Não esqueça a <b>carta de gibi</b> no armário em frente à escada.</p>
        <p class="mbl-ref">Névoa, luzes que morrem, símbolos vermelhos, portas que se abrem sozinhas: os guias chamam isto de referência a <i>Silent Hill</i>.</p>
        <p class="mbl-ref">Outro hóspede deixou um recado no livro: “se gostou disso, vá ver a luz verde do farol”. ${A("leonidaoculta.lnd/t/farol", "Leonida Oculta: luz verde no farol →")}</p></section>`
        : `<section class="mbl-in"><h2>Área do hóspede</h2><p>Reservas antigas, pertences esquecidos e o cofre da recepção. Digite a combinação que foi deixada para você.</p>
        <p class="mbl-hint">O último hóspede deixou um bilhete na cobertura.</p>
        ${gate({ key: "m2", cls: "mbl-gate", q: "Combinação", ans: ["955214"], ph: "······", btn: "Abrir", err: "Combinação incorreta. O bilhete está lá em cima." })}
        <p class="mbl-act">${pin("Marbelle: a combinação está num bilhete na cobertura")}</p></section>`;
      return page({ title: "Área do hóspede · Hotel Marbelle", cls: "mbl-page" + (fog ? " mbl-fog" : ""), html: `<div class="mbl">${mblHead()}${body}${mblFoot()}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Hotel Marbelle · Crosstown, Vice City", cls: "mbl-page" + (fog ? " mbl-fog" : ""), html: `<div class="mbl">${mblHead()}
      <section class="mbl-hero"><p class="mbl-kick">Crosstown · Vice City</p><h1>Marbelle</h1><p class="mbl-sub">HOTEL</p><div class="mbl-sale">IMÓVEL À VENDA</div></section>
      <section class="mbl-off"><h2>Reservas suspensas</h2><p>O hotel está fechado. A frente foi tapada com tábuas e o imóvel está à venda.</p><p>Hóspedes antigos podem acessar a ${A("marbellehotel.lnd/hospede", "área do hóspede")}.</p><p class="mbl-addr">NW 8th Street · Crosstown · Vice City</p>${mapA("Marbelle Hotel", "Como chegar", "mbl-map")}</section>
      ${mblFoot()}</div>` });
  },
});
const mblHead = () => `<header class="mbl-head"><span class="mbl-logo">Marbelle</span><nav>${A("marbellehotel.lnd", "O hotel")}<span class="mbl-dead" title="Fora do ar">Quartos</span><span class="mbl-dead" title="Fora do ar">Reservar</span>${A("marbellehotel.lnd/hospede", "Área do hóspede")}</nav></header>`;
const mblFoot = () => `<footer class="mbl-foot"><p>${esc(FICTION)}</p>${srcList("marb")}<p>© Marbelle · todos os direitos reservados · página não atualizada</p></footer>`;

/* ======================================================================
   CLASSIFICADOS VC · classificadosvc.lnd — anúncios de jornal
   ====================================================================== */
site("classificadosvc.lnd", {
  name: "Classificados VC",
  fav: { bg: "#fff200", fg: "#111", t: "C", font: "'Archivo',sans-serif" },
  pages: () => [{ url: "classificadosvc.lnd", title: "Classificados VC · anúncios de Leonida", text: "classificados anúncios procura-se Skunk Ape Kirk panfleto criatura recompensa mergulho Kenton despedida de solteiro imóvel à venda hotel Marbelle " + ADS.map((f) => { const a = typeof f === "function" ? f() : f; return a.t + " " + (a.k || ""); }).join(" ") }],
  render(path) {
    if (path.length) return null;
    const ads = [
      { cat: "Procura-se", t: "PROCURA-SE: informações sobre o SKUNK APE", b: `Homem chamado <b>Kirk</b> pede informações sobre uma criatura misteriosa, o <b>Skunk Ape</b>. Panfleto afixado no <b>Skeeter's</b>, em Hamlet (um guia também cita o <b>Rusty Anchor</b>, em Key Lento). No jogo, ler o panfleto põe Kirk nos seus contatos. Ligue para ele <b>à noite</b>.`, act: `${mapA("Skeeter's", "📍 Skeeter's")} ${mapA("The Rusty Anchor", "📍 Rusty Anchor")} ${A("leonidaoculta.lnd/t/kirk", "Discussão no fórum →", "cvc-l")}`, src: "kirk", big: 1 },
      { cat: "Serviços", t: "Guia de mergulho para despedida de solteiro", b: `Kenton precisa de alguém para levar uma despedida de solteiro num mergulho até um naufrágio, com uma caça ao tesouro de quebra. É a missão <b>Island Dreams</b>, no capítulo 1. Depois ele liga com mais trabalhos de tesouro em Key Lento.`, act: A("mergulholeonida.lnd", "Clube de Mergulho →", "cvc-l"), src: "kenton" },
      { cat: "Imóveis", t: "VENDE-SE: hotel em Crosstown", b: `Prédio de hotel na NW 8th Street, janelas tapadas com tábuas, placa de venda na frente. Nome na fachada: Marbelle.`, act: `${mapA("Marbelle Hotel", "📍 ver no mapa")} ${A("marbellehotel.lnd", "Site do hotel →", "cvc-l")}`, src: "marb" },
    ];
    ads.push(...ADS.map((f) => (typeof f === "function" ? f() : f)));
    const card = (a) => `<article class="cvc-ad${a.big ? " cvc-big" : ""}"><p class="cvc-cat">${esc(a.cat)}</p><h2>${esc(a.t)}</h2><p>${a.b}</p><p class="cvc-act">${a.act}</p><p class="cvc-s">Fonte: ${(typeof a.src === "string" ? SRC[a.src] : a.src).slice(0, 2).map(([n, u]) => X(u, esc(n))).join(" · ")}</p></article>`;
    return page({ title: "Classificados VC", cls: "cvc-page", html: `<div class="cvc"><header class="cvc-head"><h1>CLASSIFICADOS<span>VC</span></h1><p>Leonida compra, vende, procura e acha · edição de dezembro de 2026</p><nav><span class="on">Todos</span>${[...new Set(ads.map((a) => a.cat))].map((c) => `<span>${esc(c)}</span>`).join("")}</nav></header>
      <div class="cvc-grid">${ads.map(card).join("")}</div>
      <footer class="cvc-foot"><p>Os anúncios reproduzem coisas que existem no jogo, com fonte. Projeto de fã, sem afiliação com a Rockstar Games.</p></footer></div>` });
  },
});

/* ======================================================================
   PERDIDOS LEONIDA · perdidosleonida.lnd — mural de desaparecidos
   ====================================================================== */
site("perdidosleonida.lnd", {
  name: "Perdidos Leonida",
  fav: { bg: "#b71c1c", fg: "#fff", t: "?", font: "'Archivo',sans-serif" },
  pages: () => [{ url: "perdidosleonida.lnd", title: "Perdidos Leonida · mural de desaparecidos", text: "desaparecidos cartazes Port Gellhorn Starlet Motel missing persons mural" },
    ...(T.has("k2") ? [{ url: "perdidosleonida.lnd/harry-sherrick", title: "Harry Sherrick · Perdidos Leonida", text: "Harry Sherrick desaparecido dez anos pântano esporos Mr. Mangrove" }] : []),
    ...POSTERS.filter((x) => !x.need || T.has(x.need)).map((x) => ({ url: "perdidosleonida.lnd/" + x.slug, title: x.title + " · Perdidos Leonida", text: x.k || x.title }))],
  render(path) {
    const head = `<header class="pdl-head"><h1>PERDIDOS<b>LEONIDA</b></h1><p>Mural de quem sumiu. Se você viu, avise.</p><nav>${A("perdidosleonida.lnd", "Mural")}</nav></header>`;
    const foot = (k) => `<footer class="pdl-foot"><p>${esc(FICTION)}</p>${srcList(...k)}</footer>`;
    const ps = POSTERS.find((x) => x.slug === path[0]);
    if (ps) { if (ps.visit) T.add(ps.visit, false); return page({ title: ps.title + " · Perdidos Leonida", cls: "pdl-page", html: `<div class="pdl">${head}${ps.need && !T.has(ps.need) ? locked(ps.lockMsg || "Este cartaz só aparece para quem já sabe o nome.") : ps.page()}${foot([ps.src])}</div>` }); }
    if (path[0] === "harry-sherrick") {
      if (!T.has("k2")) return page({ title: "Página protegida · Perdidos Leonida", cls: "pdl-page", html: `<div class="pdl">${head}${locked("Este cartaz só aparece para quem já sabe o nome.")}${foot(["kirk"])}</div>` });
      return page({ title: "Harry Sherrick · Perdidos Leonida", cls: "pdl-page", html: `<div class="pdl">${head}
        <article class="pdl-one"><div class="pdl-poster"><p class="pdl-top">DESAPARECIDO</p><div class="pdl-ph" aria-hidden="true">?</div><h2>Harry Sherrick</h2><p>Sumiu há <b>dez anos</b>.</p></div>
        <div class="pdl-txt"><p>No apagão do pântano dá para ouvir a verdade: o Mr. Mangrove é <b>Harry Sherrick</b>, desfigurado pelos esporos do pântano, como o Kirk. E ele não quer que você saiba.</p>
        <details class="trl-sp"><summary>Contém spoilers: a escolha final</summary>
        <p>Você acorda e decide:</p><ul><li><b>Atirar no Mr. Mangrove:</b> você o leva ao helicóptero, e Kirk quer vendê-lo como Pé Grande. Você recebe <b>US$ 10.000</b> via BuckMe. Depois da decolagem ele acorda e derruba o helicóptero.</li>
        <li><b>Atirar no Kirk</b> ou <b>não atirar:</b> o Mr. Mangrove leva Kirk para o pântano. Se ninguém atirou, ele arranca a cabeça de Kirk antes. Não há pagamento.</li></ul>
        <p>Qualquer final conclui a missão e conta para o troféu <b>Strangers &amp; Freaks</b>. Você também fica com o rifle Mister Mangrove Laird 350.</p>
        <p class="pdl-warn">Os guias divergem: o GTABase põe a última missão no capítulo 1, e o PowerPyx diz que é do capítulo 2 em diante. Comentários relatam valores diferentes de pagamento, mas não confirmados.</p></details></div></article>${foot(["kirk"])}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Perdidos Leonida · mural", cls: "pdl-page", html: `<div class="pdl">${head}
      <div class="pdl-wall">
      ${T.has("k2") ? `<article class="pdl-card">${A("perdidosleonida.lnd/harry-sherrick", `<p class="pdl-top">DESAPARECIDO</p><div class="pdl-ph">?</div><h2>Harry Sherrick</h2><p>Há dez anos · pântanos de Leonida</p>`)}</article>` : `<article class="pdl-card pdl-blur"><p class="pdl-top">DESAPARECIDO</p><div class="pdl-ph">?</div><h2>████ ███████</h2><p>Cartaz desbotado. Alguém no ${A("leonidaoculta.lnd/t/kirk", "fórum")} pode saber o nome.</p></article>`}
      ${POSTERS.map((x) => x.card()).join("")}
      <article class="pdl-card pdl-note"${POSTERS.some((x) => x.replacesGell) ? " hidden" : ""}><p class="pdl-top">CARTAZES EM PORT GELLHORN</p><p>Há cartazes de desaparecidos em Port Gellhorn: no saguão do <b>Starlet Motel</b> (capítulo 2) e, mais tarde, do lado de fora do 24/7 ao sul de Delights. Perto da loja do Mo existe um <b>armazém abandonado</b> com mais cartazes e três armários.</p><p class="pdl-soon">Trilha em construção no LEO OS.</p>${mapA("Starlet Motel", "📍 Starlet Motel", "pdl-map")}</article>
      </div>${foot(["kirk", "gell"])}</div>` });
  },
});

/* ======================================================================
   CLUBE DE MERGULHO DE LEONIDA · mergulholeonida.lnd
   ====================================================================== */
site("mergulholeonida.lnd", {
  name: "Clube de Mergulho de Leonida",
  fav: { bg: "#003b5c", fg: "#4dd0e1", t: "≈", font: "Rajdhani,sans-serif" },
  pages: () => [{ url: "mergulholeonida.lnd", title: "Clube de Mergulho de Leonida · pontos de mergulho", text: "mergulho clube naufrágio tesouro Kenton Key Lento detector de metais equipamento Island Dreams" },
    { url: "mergulholeonida.lnd/selkie", title: "Rota: Selkie Hole (Emerald Springs) · Clube de Mergulho", text: "Selkie Hole caverna subaquática Emerald Springs meteorito fragmentos rota mergulho noite brilho" }],
  render(path) {
    const head = `<header class="mgl-head"><span class="mgl-logo">≈ CLUBE DE MERGULHO <b>DE LEONIDA</b></span><nav>${A("mergulholeonida.lnd", "Pontos")}${A("mergulholeonida.lnd/selkie", "Selkie Hole")}</nav></header>`;
    const foot = (k) => `<footer class="mgl-foot"><p>${esc(FICTION)}</p>${srcList(...k)}</footer>`;
    if (path[0] === "selkie") {
      const done = T.has("s1");
      return page({ title: "Selkie Hole · Clube de Mergulho", cls: "mgl-page", html: `<div class="mgl">${head}
        <section class="mgl-hero mgl-cave"><p class="mgl-kick">Rota noturna · água doce</p><h1>Selkie Hole</h1><p>Caverna subaquática em Emerald Springs. Os fragmentos de meteorito brilham no escuro, então mergulhe à noite.</p>${mapA("Cave|Emerald Springs", "📍 Caverna de Emerald Springs no mapa", "mgl-map")}</section>
        <section class="mgl-route"><h2>A rota</h2><ol>
        <li><b>Lago de Emerald Springs:</b> debaixo d'água, siga o <b>cabo amarelo</b>.</li>
        <li><b>Entrada da caverna:</b> o primeiro fragmento fica logo na entrada.</li>
        <li><b>Túnel:</b> há fragmento no túnel e dentro da caverna.</li>
        <li><b>Passagem subterrânea:</b> entre na poça d'água e mergulhe na <b>parte escura</b>.</li>
        <li><b>Saída:</b> o último fica na saída, pouco antes do lago.</li></ol>
        <p class="mgl-warn">As posições vêm do mapa comunitário do GTABase (entradas #77 a #83), enviadas por jogadores. O mapa diz que há “vários” fragmentos nos túneis, mas a entrada principal lista dois. Ainda não há um segundo guia para confirmar.</p>
        <p>E depois? Segundo o PowerPyx e o guia polonês PPE.pl, o <b>Kenton</b> (Key Lento) compra meteoritos, e casas de penhores também.</p>
        <p>${pin("Selkie Hole: seguir o cabo amarelo no lago; fragmentos na entrada, túnel, poça escura e saída")}</p></section>
        <section class="mgl-log"><h2>Livro de bordo</h2>${done ? `<p class="mgl-ok">Mergulho registrado. Bem-vindo ao clube.</p><p>Mais pontos com brilho: o mapa comunitário marca 154 lugares com meteoritos em Leonida, vários em naufrágios. Um mergulho a leste de ${A("apagaramtudo.lnd", "Little Hardin Island")} esconde outra coisa.</p>` : `<p>Fez a rota no jogo? Registre o mergulho.</p><button type="button" class="mgl-btn" data-log>Fiz o mergulho</button>`}</section>
        ${foot(["pedra"])}</div>`,
        after(pg, nav) { const b = pg.querySelector("[data-log]"); if (b) b.onclick = () => { T.add("s1"); nav.reload(); }; } });
    }
    if (path.length) return null;
    return page({ title: "Clube de Mergulho de Leonida", cls: "mgl-page", html: `<div class="mgl">${head}
      <section class="mgl-hero"><p class="mgl-kick">Desde as Keys até os pântanos</p><h1>O que está lá embaixo</h1><p>Pontos de mergulho que os sócios confirmaram no jogo.</p></section>
      <div class="mgl-grid">
      <article class="mgl-c">${A("mergulholeonida.lnd/selkie", `<h3>Selkie Hole</h3>`)}<p>Caverna alagada em Emerald Springs, com fragmentos de meteorito que brilham à noite.</p><p class="mgl-tag">Noite · água doce · caverna</p></article>
      <article class="mgl-c"><h3>Tesouros do Kenton</h3><p>Depois de <b>Island Dreams</b>, Kenton liga e aparece com um ícone verde “KR” em <b>Key Lento</b>. São <b>7 conjuntos</b> de tesouro: mergulhe, use o detector de metais para desenterrar e leve para ele. Ele some depois do capítulo 1 e volta entre os capítulos 2 e 3. A última missão dele dá o troféu <b>This Was No Boat Accident</b>.</p><p class="mgl-tag">Detector · mar · ${A("classificadosvc.lnd", "anúncio")}</p>${mapA("The Rusty Anchor", "📍 Key Lento", "mgl-map")}</article>
      ${DIVES.map((f) => f()).join("")}
      <article class="mgl-c mgl-dark"><h3>Barco afundado de Little Hardin</h3><p>Barco pequeno de madeira a leste do St. Lucia Lighthouse. Os sócios não gostam de falar dele. Leia ${A("apagaramtudo.lnd", "o blog da Vigia Noturna")} antes de ir.</p><p class="mgl-tag">Noite · neblina · detector</p></article>
      </div>${foot(["kenton", "pedra"])}</div>` });
  },
});

/* kit para os outros arquivos de trilha (trail-*.js) */
window.LEO_TRAILKIT = { esc, A, X, U, site, T, SRC, srcList, FICTION, KEYS, MYST, THREADS, USERS, POSTS, ADS, POSTERS, DIVES, P, mapA, pin, gate, locked, page, post, AV,
  addMyst(m) { MYST.push({ id: m.id, lcf: m.lcf || [], name: m.name, start: m.start, keys: Object.keys(m.keys) }); for (const [k, v] of Object.entries(m.keys)) KEYS[k] = [m.short || m.name, v[0], v[1]]; },
};

/* entradas na Leoogle */
U.dir.push({ url: "leonidaoculta.lnd", name: "Leonida Oculta", desc: "Fórum de mistérios, assombrações e criaturas de Leonida." }, { url: "classificadosvc.lnd", name: "Classificados VC", desc: "Anúncios de Leonida: procura-se, serviços e imóveis." });
}
