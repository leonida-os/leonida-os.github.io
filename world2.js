{
const esc = window.esc, site = window.LEO_SITE;
const { A, ad, st, dir } = window.LEO_UTIL;
const { scene } = window.LEO_ART;
dir.push(
  { url: "libertyledger.lnd", name: "Leonida Liberty Ledger", desc: "O jornal que grita as notícias que os outros só falam." },
  { url: "mangrovemonitor.lnd", name: "The Mangrove Monitor", desc: "Jornalismo independente, lento e sustentável." },
  { url: "hurricam.lnd", name: "HurriCam Live", desc: "Câmeras ao vivo de Leonida. Avalie a tempestade." },
  { url: "gatorpages.lnd/~ray", name: "Gator Pages", desc: "Páginas pessoais desde 2003. Assine o livro de visitas." },
  { url: "gatorguard.lnd", name: "GatorGuard Seguros", desc: "Proteção que morde de volta." },
  { url: "condoquest.lnd", name: "CondoQuest", desc: "Imóveis na planta em Vice City." },
);

/* ---------- jornais rivais: o mesmo fato, dois ângulos ---------- */
const STORIES = [
  { id: "jacare", fact: "Jacaré aparece em piscina de condomínio em Vice City",
    L: ["JACARÉ INVADE PISCINA E PREFEITURA NÃO FAZ NADA!", "Morador indignado: “No meu tempo, o jacaré pedia licença”. Ledger exige muro em volta do pântano INTEIRO.", ["Mais um dia, mais um réptil ocupando propriedade privada enquanto a prefeitura assiste de braços cruzados.", "Fontes do Ledger confirmam que o jacaré não pagou condomínio. Nenhum morador foi consultado sobre a presença dele.", "Até quando o cidadão trabalhador de Leonida vai pagar impostos para manter uma piscina que nem pode usar?"]],
    M: ["Quando o pântano volta para casa: o que um jacaré numa piscina diz sobre o avanço urbano", "Especialistas lembram que o condomínio foi construído sobre o que era, até pouco tempo, área alagada.", ["A cena viralizou nas redes: um jacaré tomando sol na borda de uma piscina azul-turquesa. Para biólogos ouvidos pelo Monitor, a pergunta certa não é como ele chegou ali, mas por que nós chegamos.", "O caso reacende o debate sobre a expansão imobiliária na direção de Grassrivers. Uma ecóloga sugeriu que o condomínio devolva a piscina ao animal. Ela não foi convidada para a próxima reunião de condomínio.", "Nesta reportagem, nenhum jacaré foi incomodado. Três repórteres foram."]] },
  { id: "pedagio", fact: "Pedágio da ponte de Catalan Bay sobe 25 centavos",
    L: ["ASSALTO NA PONTE: PEDÁGIO SOBE E MOTORISTA PAGA A CONTA!", "25 centavos hoje, sua casa amanhã. Ledger calcula que você vai gastar US$ 91 a mais por ano. Ou US$ 9, a calculadora travou.", ["O governo de Leonida meteu a mão no bolso do motorista honesto mais uma vez.", "O Ledger foi até a ponte entrevistar motoristas. Todos estavam parados no engarrafamento e muito irritados, o que comprova nossa tese.", "Exigimos respostas. E troco."]],
    M: ["Vinte e cinco centavos e uma ponte cansada: a infraestrutura que Leonida esqueceu", "A concessionária diz que o reajuste paga a manutenção. Engenheiros dizem que a ponte agradece.", ["Construída há décadas, a ponte de Catalan Bay carrega mais carros por dia do que foi projetada para carregar por semana.", "O reajuste de 25 centavos, segundo a concessionária, financia reparos atrasados. Um ciclista ouvido pelo Monitor sugeriu ciclovias. Foi atropelado pela ideia de um motorista que passava.", "Apoie o jornalismo independente: nossa assinatura custa menos que um ano de pedágio, por enquanto."]] },
  { id: "patinete", fact: "Ocean Beach discute proibir patinetes na orla",
    L: ["LIBERDADE SOBRE DUAS RODAS AMEAÇADA!", "Burocratas querem tirar seu patinete. Depois vão querer seu carro. Depois sua lancha.", ["Primeiro foram os canudos. Agora os patinetes. O Ledger pergunta: o que vem depois? A areia?", "Um leitor nos escreveu: “Ando de patinete de cueca na orla há 6 anos e nunca machuquei ninguém de propósito”."]],
    M: ["Patinetes, pedestres e o direito à orla: quem tem prioridade em Ocean Beach?", "Moradores relatam quedas, turistas relatam diversão. A prefeitura relata confusão.", ["Os patinetes elétricos chegaram a Ocean Beach prometendo mobilidade limpa. Entregaram também tornozelos torcidos e vídeos virais de gente fugindo de alguém de cueca.", "Uma proposta de faixa exclusiva circula na câmara. Ela atravessaria três hotéis art déco tombados. Os hotéis não comentaram."]] },
];
const ledgerNav = `<header class="ll-h"><div class="ll-top">EDIÇÃO EXTRA · ${new Date().toLocaleDateString("pt-BR")} · O JORNAL QUE NÃO TEM MEDO DE NINGUÉM (EXCETO DO JURÍDICO)</div><h1>${A("libertyledger.lnd", "LIBERTY<span>★</span>LEDGER")}</h1><div class="ll-strap">LEONIDA EM PRIMEIRO LUGAR · E EM SEGUNDO · E EM TERCEIRO</div></header>`;
const monNav = `<header class="mm-h">${A("mangrovemonitor.lnd", `<span class="mm-leaf"></span>The Mangrove Monitor`)}<nav><span>Clima</span><span>Cidades</span><span>Opinião</span><span>Podcast (episódio de 3h)</span></nav><button class="mm-sup">Apoie</button></header>`;
site("libertyledger.lnd", {
  render(path) {
    const s = path[0] && STORIES.find((x) => x.id === path[0]);
    if (path[0] && !s) return null;
    const other = (x) => `<p class="ll-x">Leia como o Monitor contou: ${A("mangrovemonitor.lnd/" + x.id, "versão do concorrente")}</p>`;
    if (s) return { title: s.L[0] + " · Liberty Ledger", html: `<div class="ll">${ledgerNav}<article class="ll-art"><span class="ll-ex">EXCLUSIVO</span><h2>${esc(s.L[0])}</h2><p class="ll-dek">${esc(s.L[1])}</p>${s.L[2].map((p) => `<p>${esc(p)}</p>`).join("")}${other(s)}<div class="ll-poll"><b>ENQUETE: Você está indignado?</b><span>Sim (97%) · Muito (3%)</span></div>${ad()}</article>${llFoot}</div>` };
    return { title: "Leonida Liberty Ledger", html: `<div class="ll">${ledgerNav}<section class="ll-grid">${STORIES.map((x, i) => `<article class="${i === 0 ? "big" : ""}">${A("libertyledger.lnd/" + x.id, `<span class="ll-ex">${i === 0 ? "URGENTE" : "ESCÂNDALO"}</span><h2>${esc(x.L[0])}</h2><p>${esc(x.L[1])}</p>`)}</article>`).join("")}<aside class="ll-side"><b>MAIS LIDAS</b><ol><li>Por que o seu vizinho talvez seja um jacaré</li><li>10 sinais de que o governo controla a umidade</li><li>Leitor descobre que o sol é estrangeiro</li></ol>${ad()}</aside></section>${llFoot}</div>` };
  },
  pages: () => [{ url: "libertyledger.lnd", title: "Leonida Liberty Ledger", text: "jornal notícias " + STORIES.map((s) => s.fact + " " + s.L[0]).join(" ") }, ...STORIES.map((s) => ({ url: "libertyledger.lnd/" + s.id, title: s.L[0] + " · Liberty Ledger", text: s.fact + " " + s.L[1] + " " + s.L[2].join(" ") }))],
});
const llFoot = `<footer class="ll-f">© Leonida Liberty Ledger. Jornal satírico fictício do LEO OS. As opiniões aqui expressas são gritadas, não necessariamente pensadas.</footer>`;
site("mangrovemonitor.lnd", {
  render(path) {
    const s = path[0] && STORIES.find((x) => x.id === path[0]);
    if (path[0] && !s) return null;
    if (s) return { title: s.M[0] + " · The Mangrove Monitor", html: `<div class="mm">${monNav}<article class="mm-art"><p class="mm-k">Reportagem · leitura de ${12 + s.M[2].length * 7} minutos</p><h1>${esc(s.M[0])}</h1><p class="mm-dek">${esc(s.M[1])}</p>${s.M[2].map((p) => `<p>${esc(p)}</p>`).join("")}<p class="mm-x">O mesmo fato, em outro tom: ${A("libertyledger.lnd/" + s.id, "como o Ledger noticiou")}</p><div class="mm-pay"><b>Você leu 1 de 1 matéria gratuita deste mês.</b><span>Jornalismo independente custa caro. Nosso tote bag também.</span></div></article>${mmFoot}</div>` };
    return { title: "The Mangrove Monitor", html: `<div class="mm">${monNav}<section class="mm-list">${STORIES.map((x) => `<article>${A("mangrovemonitor.lnd/" + x.id, `<p class="mm-k">Reportagem</p><h2>${esc(x.M[0])}</h2><p>${esc(x.M[1])}</p>`)}</article>`).join("")}<article class="mm-op"><p class="mm-k">Opinião</p><h2>Talvez o problema de Leonida seja a gente</h2><p>Um ensaio de 14 mil palavras que vai mudar sua vida, se você terminar.</p></article></section>${mmFoot}</div>` };
  },
  pages: () => [{ url: "mangrovemonitor.lnd", title: "The Mangrove Monitor", text: "jornal independente " + STORIES.map((s) => s.fact + " " + s.M[0]).join(" ") }, ...STORIES.map((s) => ({ url: "mangrovemonitor.lnd/" + s.id, title: s.M[0] + " · Mangrove Monitor", text: s.fact + " " + s.M[1] + " " + s.M[2].join(" ") }))],
});
const mmFoot = `<footer class="mm-f">The Mangrove Monitor é um jornal satírico fictício do LEO OS. Impresso em papel reciclado de outros jornais.</footer>`;

/* ---------- HurriCam ---------- */
const CAMS = [["vice-city", "Ocean Beach · orla", "sol", 18420], ["leonida-keys", "Key Lento · marina", "brisa", 3310], ["grassrivers", "Grassrivers · canal 4", "chuva", 902], ["port-gellhorn", "Port Gellhorn · estacionamento do motel", "neblina", 211], ["ambrosia", "Ambrosia · rodovia da refinaria", "calor", 640], ["mount-kalaga", "Mount Kalaga · mirante", "vento", 1288]];
site("hurricam.lnd", {
  render(path) {
    const rt = st.get("storm", {});
    const cam = path[0] && CAMS.find((c) => c[0] === path[0]);
    const tile = ([id, name, wx, v], big) => `<article class="hc-cam ${big ? "big" : ""}">${A("hurricam.lnd/" + id, `<div class="hc-view wx-${wx}">${scene(id, big ? 960 : 480, big ? 540 : 270)}<i class="hc-fx"></i><span class="hc-live">● AO VIVO</span><span class="hc-time" data-camclock>${new Date().toLocaleTimeString("pt-BR")}</span></div>`)}<div class="hc-meta"><b>${esc(name)}</b><small>${v.toLocaleString("pt-BR")} assistindo · ${wx}</small></div></article>`;
    if (cam) return { title: cam[1] + " · HurriCam", html: `<div class="hc">${hcHead}<div class="hc-wrap">${tile(cam, true)}<div class="hc-rate"><b>Avalie esta tempestade</b><div>${[1, 2, 3, 4, 5].map((n) => `<button data-rate="${n}" class="${(rt[cam[0]] || 0) >= n ? "on" : ""}" aria-label="${n} de 5">🌀</button>`).join("")}</div><small>${rt[cam[0]] ? "Sua nota: " + rt[cam[0]] + " de 5 furacões" : "Nenhuma nota ainda"}</small></div><p>${A("hurricam.lnd", "← Todas as câmeras")} · ${A("leonidapedia.lnd/regioes/" + cam[0], "Sobre a região")}</p></div></div>`,
      after(pg, nav) { clock(pg); pg.querySelectorAll("[data-rate]").forEach((b) => b.addEventListener("click", () => { const r = st.get("storm", {}); r[cam[0]] = +b.dataset.rate; st.set("storm", r); window.OS.toast("Obrigado! Sua nota não muda o clima."); nav.reload(); })); } };
    if (path[0]) return null;
    return { title: "HurriCam Live · Câmeras de Leonida", html: `<div class="hc">${hcHead}<div class="hc-wrap"><p class="hc-alert">⚠ Temporada de furacões: 1º de junho a 30 de novembro. Hoje é ${new Date().toLocaleDateString("pt-BR")}, então relaxa. Ou não.</p><div class="hc-grid">${CAMS.map((c) => tile(c)).join("")}</div>${ad("wide")}<p class="hc-fine">Imagens ilustradas pelo LEO OS, não transmissões reais nem cenas do jogo.</p></div></div>`, after: (pg) => clock(pg) };
  },
  pages: () => [{ url: "hurricam.lnd", title: "HurriCam Live: câmeras ao vivo", text: "câmera ao vivo tempestade furacão clima praia " + CAMS.map((c) => c[1]).join(" ") }],
});
const hcHead = `<header class="hc-h">${A("hurricam.lnd", "Hurri<b>Cam</b> <small>LIVE</small>")}<span>A tempestade é lá. O sofá é aqui.</span></header>`;
function clock(pg) { const t = setInterval(() => { if (!pg.isConnected || !pg.querySelector("[data-camclock]")) return clearInterval(t); pg.querySelectorAll("[data-camclock]").forEach((e) => (e.textContent = new Date().toLocaleTimeString("pt-BR"))); }, 1000); }

/* ---------- Gator Pages: homepage de 2003 ---------- */
const GB_SEED = [["xX_FlamingoBoy_Xx", "MUITO LEGAL SUA PAGINA RAY!!! visita a minha tb", "12/03/2003"], ["Darlene de Ambrosia", "Ray voce me deve 20 dolares do passeio", "04/07/2005"], ["anônimo", "o jacaré da foto 3 é o mesmo da foto 7?", "19/11/2009"], ["Ray", "obrigado a todos pelas visitas. o barco voltou a funcionar", "02/01/2014"]];
site("gatorpages.lnd", {
  render(path) {
    if (path[0] !== "~ray") return path[0] ? null : { title: "Gator Pages", html: `<div class="gp"><marquee>BEM-VINDO AO GATOR PAGES!!! CRIE SUA PÁGINA GRÁTIS!!!</marquee><h1>Gator Pages</h1><p>Hospedagem gratuita de páginas pessoais desde 2003. 5 MB de espaço!!!</p><p>Página em destaque: ${A("gatorpages.lnd/~ray", "Ray do Aerobarco")}</p></div>` };
    const n = st.get("hits", 48213) + 1; st.set("hits", n);
    const gb = [...st.get("gb", []), ...GB_SEED.slice().reverse()];
    return { title: "~ray · PASSEIOS DE AEROBARCO DO RAY", html: `<div class="gp"><marquee scrollamount="7">★★★ BEM VINDO A PAGINA DO RAY ★★★ PASSEIOS DE AEROBARCO EM GRASSRIVERS ★★★ JACARÉS GARANTIDOS OU SEU DINHEIRO DE VOLTA (NÃO) ★★★</marquee>
      <h1>PASSEIOS DE AEROBARCO DO RAY</h1><div class="gp-uc">🚧 PÁGINA EM CONSTRUÇÃO 🚧</div>
      <table class="gp-t"><tr><td class="gp-menu"><b>MENU</b><br>» Início<br>» Fotos (em breve)<br>» Preços<br>» ${A("gatorpages.lnd/~ray#gb", "Livro de visitas")}<br><br><b>WEBRING</b><br>${A("hurricam.lnd", "« HurriCam")}<br>${A("unknownfrequency.lnd", "Unknown Freq »")}<br><br><span class="gp-cnt">${String(n).padStart(7, "0")}</span><br><small>visitantes desde 2003</small></td>
      <td><p>Olá internet! Meu nome é Ray e eu levo turistas para conhecer os canais de Grassrivers desde 1998. Já vi de tudo nesse pântano. Algumas coisas eu nem conto.</p><p><b>PREÇOS:</b><br>Passeio de 1h: US$ 40<br>Passeio de 2h: US$ 70<br>Passeio noturno: US$ 120 (assinar termo)<br>Colete salva-vidas: grátis (temos 3)</p><p>Ligue: 555-0198 (deixe recado, estou no barco)</p><p><i>Melhor visualizado em 800x600 com o navegador Wavelength 2.0</i></p></td></tr></table>
      <h2 id="gb">LIVRO DE VISITAS</h2><form class="gp-f" data-gb><input name="n" maxlength="30" placeholder="Seu nome" aria-label="Seu nome"><input name="m" maxlength="160" placeholder="Sua mensagem" aria-label="Mensagem"><button>ASSINAR!</button></form>
      <div class="gp-gb">${gb.map(([a, m, d]) => `<p><b>${esc(a)}</b> <small>${esc(d)}</small><br>${esc(m)}</p>`).join("")}</div><p class="gp-fine">Página pessoal fictícia do LEO OS. Ray não existe, mas o pântano sim.</p></div>`,
      after(pg, nav) { pg.querySelector("[data-gb]").addEventListener("site-submit", (e) => { const f = e.target, m = f.m.value.trim(); if (!m) return; const g = st.get("gb", []); g.unshift([f.n.value.trim() || "anônimo", m, new Date().toLocaleDateString("pt-BR")]); st.set("gb", g.slice(0, 30)); window.OS.toast("Assinado! Ray vai ler (no Natal)."); nav.reload(); }); } };
  },
  pages: () => [{ url: "gatorpages.lnd/~ray", title: "Passeios de aerobarco do Ray (Gator Pages)", text: "aerobarco Grassrivers passeio jacaré livro de visitas página pessoal" }],
});
}
