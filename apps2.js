{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const st = {
  get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } },
};
const go = (u) => `<button class="lnk" data-go="${esc(u)}">${esc(u)}</button>`;

/* ---------- GatorMail ---------- */
const MAIL = [
  { id: "m1", box: "in", from: "Palmetto Systems", addr: "boasvindas@palmetto.lnd", subj: "Bem-vindo ao seu novo LEO OS", when: "Hoje, 08:02",
    body: ["Parabéns pela compra do seu computador Palmetto, montado com orgulho em Leonida por pessoas que preferem não ser identificadas.", `Para começar, abra o navegador Wavelength. A ${go("leonidapedia.lnd")} reúne tudo o que se sabe sobre o estado, com fonte para cada fato. O ${go("gator.lnd")} encontra o resto.`, "Atalhos úteis: Ctrl+K abre a busca do sistema. Clique com o botão direito na área de trabalho para mais opções. Ctrl+T abre uma nova aba no navegador.", "Atenciosamente,\nEquipe Palmetto · Computação, do jeito de Leonida"] },
  { id: "m2", box: "in", from: "Leonidapedia", addr: "resumo@leonidapedia.lnd", subj: "Resumo da semana: o jogo saiu",
    when: "Ontem", body: ["GTA VI chegou em 19 de novembro de 2026 ao PS5 e ao Xbox Series X|S. A versão para PC ainda não foi anunciada.", `As páginas mais lidas da semana: ${go("leonidapedia.lnd/regioes/vice-city")}, ${go("leonidapedia.lnd/personagens/lucia")} e ${go("leonidapedia.lnd/radio")}.`, `Todos os fatos têm selo de confiança. Veja as fontes em ${go("leonidapedia.lnd/fontes")}.`] },
  { id: "m3", box: "in", from: "The Vice Herald", addr: "newsletter@viceherald.lnd", subj: "Sua edição matinal: Port Gellhorn quer os turistas de volta", when: "Ontem",
    body: ["A Câmara de Comércio de Port Gellhorn tem novo slogan. O antigo era melhor, mas perdeu na votação.", `Leia em ${go("viceherald.lnd/gellhorn-starlet")}.`, "Você recebe este e-mail porque um dia, num momento de fraqueza, marcou uma caixinha."] },
  { id: "m4", box: "in", from: "GatorGuard Seguros", addr: "nao-responda@gatorguard.lnd", subj: "Sua cotação foi analisada (e negada)", when: "Seg",
    body: ["Prezado cliente,", "Após análise cuidadosa, concluímos que sua residência fica em Leonida. Infelizmente isso a coloca em área de risco para: enchente, furacão, jacaré, sumidouro e vizinhos.", `Você ainda pode contratar o plano Básico, que cobre tudo isso exceto as coisas mencionadas. Detalhes em ${go("gatorguard.lnd")}.`] },
  { id: "m5", box: "in", from: "Unknown Frequency", addr: "forum@unknownfrequency.lnd", subj: "Novo tópico: luzes vistas sobre Little Hardin Island", when: "Dom",
    body: ["neon_ghost respondeu a um tópico que você acompanha.", "“Fui lá às dez da noite, como o pessoal disse. Não vou contar o que vi. Vou contar que voltei de barco a remo.”", `Ver investigações: ${go("unknownfrequency.lnd")}`] },
  { id: "m6", box: "in", from: "Detran de Leonida", addr: "atendimento@dmv.gov.lnd", subj: "Atualização da sua posição na fila", when: "Sáb",
    body: ["Sua posição na fila virtual foi atualizada.", "Nova posição: 5.204. Agradecemos a paciência.", `Acompanhe em ${go("dmv.gov.lnd")}.`] },
  { id: "m7", box: "in", from: "Bolsa LNX", addr: "alertas@lnx.lnd", subj: "Seu saldo inicial de US$ 10.000 está disponível", when: "Sex",
    body: ["Sua conta na Bolsa de Leonida foi aberta com US$ 10.000 em dinheiro de mentira, que é o único tipo de dinheiro que corretoras de Leonida aceitam sem perguntas.", "Abra o app Bolsa na área de trabalho para investir em empresas sólidas como CondoQuest e GatorGuard."] },
  { id: "s1", box: "spam", from: "Herdeiro Distante", addr: "heranca.iate@keylento-yachts.lnd", subj: "URGENTE: herdeiro de iate em Key Lento precisa da sua ajuda", when: "Hoje",
    body: ["Prezado amigo de confiança,", "Sou o único herdeiro de um iate de 90 pés atracado em Key Lento. Para liberar a herança preciso apenas de uma pequena taxa de US$ 4.000 em cartões-presente de posto de gasolina.", "Em troca ofereço metade do iate. A metade com o motor, provavelmente."] },
  { id: "s2", box: "spam", from: "Dr. Bronze", addr: "promo@bronzeado-instantaneo.lnd", subj: "Bronzeado de Ocean Beach em 4 minutos SEM SOL", when: "Ontem",
    body: ["Nossa loção com 0% de protetor e 100% de confiança dá a você a cor de quem mora em Vice City há 40 anos.", "Efeitos colaterais podem incluir: laranja."] },
  { id: "s3", box: "spam", from: "CondoQuest", addr: "vip@condoquest.lnd", subj: "Você foi pré-aprovado para uma cobertura que ainda não existe", when: "Seg",
    body: ["Últimas unidades na planta! A planta ainda está sendo desenhada, mas as unidades estão acabando.", `Garanta a sua: ${go("condoquest.lnd")}`] },
];
R.mail = (body) => {
  let box = "in", sel = null; const read = st.get("mailread", {});
  body.innerHTML = `<div class="ml"><nav class="ml-nav"><div class="ml-logo">Gator<b>Mail</b></div><button data-box="in">Entrada</button><button data-box="spam">Spam</button><p class="ml-quota">Armazenamento: 14,9 de 15 MB usados por newsletters</p></nav><div class="ml-list"></div><article class="ml-read"></article></div>`;
  const $ = (s) => body.querySelector(s), root = $(".ml");
  const list = () => {
    body.querySelectorAll("[data-box]").forEach((b) => { const n = MAIL.filter((m) => m.box === b.dataset.box && !read[m.id]).length; b.classList.toggle("on", b.dataset.box === box); b.innerHTML = (b.dataset.box === "in" ? "Entrada" : "Spam") + (n ? ` <i>${n}</i>` : ""); });
    $(".ml-list").innerHTML = MAIL.filter((m) => m.box === box).map((m) => `<button data-m="${m.id}" class="${read[m.id] ? "" : "new"} ${m.id === sel ? "on" : ""}"><b>${esc(m.from)}</b><span>${esc(m.subj)}</span><small>${esc(m.when)}</small></button>`).join("");
  };
  const open = (id) => {
    const m = MAIL.find((x) => x.id === id); if (!m) return; sel = id; read[id] = 1; st.set("mailread", read);
    $(".ml-read").innerHTML = `<button class="btn ml-back">← ${box === "in" ? "Entrada" : "Spam"}</button><h2>${esc(m.subj)}</h2><p class="ml-from"><b>${esc(m.from)}</b> &lt;${esc(m.addr)}&gt; · ${esc(m.when)}</p>${m.box === "spam" ? `<p class="ml-warn">Esta mensagem parece golpe. Em Leonida, isso é tecnicamente um elogio.</p>` : ""}${m.body.map((p) => `<p>${p.includes("<button") ? p : esc(p).replace(/\n/g, "<br>")}</p>`).join("")}`;
    root.classList.add("detail"); list();
  };
  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-box]"); if (b) { box = b.dataset.box; sel = null; $(".ml-read").innerHTML = `<p class="empty">Selecione uma mensagem.</p>`; root.classList.remove("detail"); list(); }
    const m = e.target.closest("[data-m]"); if (m) open(m.dataset.m);
    if (e.target.closest(".ml-back")) root.classList.remove("detail");
    const g = e.target.closest("[data-go]"); if (g) window.OS.browse(g.dataset.go);
  });
  list(); open("m1"); if (matchMedia("(max-width:820px)").matches) root.classList.remove("detail");
  return { back: () => { if (root.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { root.classList.remove("detail"); return true; } return false; } };
};

/* ---------- Bolsa LNX ---------- */
const TICK = [
  ["PLMT", "Palmetto Systems", "Computadores montados em Leonida", 41.2],
  ["GTRG", "GatorGuard Seguros", "Seguro que não cobre água", 18.6],
  ["CNDQ", "CondoQuest", "Imóveis na planta", 7.4],
  ["TDWC", "Tidewater Cable", "Internet que cai quando chove", 22.9],
  ["RSPL", "Raspa & Lamenta", "Loteria estadual", 3.15],
  ["FLMG", "Flamingo Air Leonida", "Voos regionais, assentos opcionais", 12.8],
  ["SWMP", "SwampDrop Logística", "Entregas no pântano, provavelmente", 9.7],
  ["MNGV", "Mangue Verde Energia", "Energia limpa de usina a carvão", 31.5],
  ["HRLD", "Vice Herald Media", "Jornalismo e paywall", 5.6],
];
const EVENTS = [["CNDQ", 0.12, "CondoQuest anuncia varanda à prova de furacão"], ["GTRG", -0.1, "Cliente da GatorGuard pede indenização por água"], ["PLMT", 0.06, "Palmetto sobe sem motivo aparente"], ["TDWC", -0.08, "Chuva derruba a internet da Tidewater de novo"], ["RSPL", 0.15, "Alguém ganhou na Raspa & Lamenta (dizem)"], ["FLMG", -0.09, "Flamingo Air perde a bagagem de um voo inteiro"], ["MNGV", 0.07, "Mangue Verde pinta chaminé de verde"], ["SWMP", -0.06, "Entregador da SwampDrop encontra jacaré, entrega atrasa"], ["HRLD", 0.05, "Herald descobre que leitores leem manchetes"]];
let mkt = null;
function market() {
  if (mkt) return mkt;
  let s = Math.floor(Date.now() / 864e5); const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  mkt = { q: TICK.map(([t, n, d, p]) => { const h = [p]; for (let i = 0; i < 59; i++) h.push(Math.max(0.5, h[h.length - 1] * (1 + (rnd() - 0.5) * 0.04))); return { t, n, d, h }; }), subs: new Set() };
  setInterval(() => {
    let ev = null; if (Math.random() < 0.06) { ev = EVENTS[Math.floor(Math.random() * EVENTS.length)]; }
    mkt.q.forEach((x) => { let ch = (Math.random() - 0.49) * 0.018; if (ev && ev[0] === x.t) ch += ev[1]; x.h.push(Math.max(0.5, x.h[x.h.length - 1] * (1 + ch))); if (x.h.length > 120) x.h.shift(); });
    if (ev) { mkt.last = ev[2]; if (mkt.subs.size) window.OS.notify({ app: "stocks", from: "Bolsa LNX", text: `${ev[0]} ${ev[1] > 0 ? "dispara" : "despenca"}: ${ev[2]}`, open: "stocks" }); }
    mkt.subs.forEach((f) => f());
  }, 3000);
  return mkt;
}
const price = (x) => x.h[x.h.length - 1];
const chg = (x) => (price(x) / x.h[0] - 1) * 100;
const money = (v) => "US$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
R.stocks = (body) => {
  const M = market(); let sel = "CNDQ";
  const pf = st.get("pf", { cash: 10000, pos: {} });
  body.innerHTML = `<div class="sk"><div class="sk-tape"><span data-tape></span></div><div class="sk-main"><div class="sk-list" data-list></div><div class="sk-card" data-card></div></div></div>`;
  const $ = (s) => body.querySelector(s);
  const spark = (h, W, H, pad = 4) => { const lo = Math.min(...h), hi = Math.max(...h), sx = (W - pad * 2) / (h.length - 1); const pts = h.map((v, i) => `${(pad + i * sx).toFixed(1)},${(H - pad - ((v - lo) / (hi - lo || 1)) * (H - pad * 2)).toFixed(1)}`).join(" "); return pts; };
  const worth = () => pf.cash + Object.entries(pf.pos).reduce((a, [t, n]) => a + n * price(M.q.find((x) => x.t === t)), 0);
  const draw = () => {
    $("[data-tape]").textContent = M.q.map((x) => `${x.t} ${price(x).toFixed(2)} ${chg(x) >= 0 ? "▲" : "▼"}${Math.abs(chg(x)).toFixed(1)}%`).join("   ·   ") + (M.last ? "   ·   ÚLTIMA: " + M.last : "");
    $("[data-list]").innerHTML = `<div class="sk-pf"><small>Patrimônio</small><b>${money(worth())}</b><span class="${worth() >= 10000 ? "up" : "dn"}">${worth() >= 10000 ? "+" : ""}${((worth() / 10000 - 1) * 100).toFixed(2)}% desde a abertura</span></div>` + M.q.map((x) => `<button data-t="${x.t}" class="${x.t === sel ? "on" : ""}"><span><b>${x.t}</b><small>${esc(x.n)}</small></span><svg viewBox="0 0 80 28"><polyline points="${spark(x.h.slice(-30), 80, 28, 2)}" fill="none" stroke="${chg(x) >= 0 ? "#3ddc84" : "#ff5c6c"}" stroke-width="1.6"/></svg><span class="r"><b>${price(x).toFixed(2)}</b><small class="${chg(x) >= 0 ? "up" : "dn"}">${chg(x) >= 0 ? "+" : ""}${chg(x).toFixed(2)}%</small></span></button>`).join("");
    const x = M.q.find((q) => q.t === sel), own = pf.pos[sel] || 0, W = 560, H = 200;
    const pts = spark(x.h, W, H, 6);
    $("[data-card]").innerHTML = `<button class="btn sk-back">← Ações</button><h2 class="apph">${esc(x.n)} <span class="sub">${x.t}</span></h2><p class="sub">${esc(x.d)}</p><div class="sk-px"><b>${money(price(x))}</b><span class="${chg(x) >= 0 ? "up" : "dn"}">${chg(x) >= 0 ? "▲" : "▼"} ${Math.abs(chg(x)).toFixed(2)}% no pregão</span></div><svg class="sk-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${chg(x) >= 0 ? "#3ddc84" : "#ff5c6c"}" stop-opacity=".35"/><stop offset="1" stop-color="${chg(x) >= 0 ? "#3ddc84" : "#ff5c6c"}" stop-opacity="0"/></linearGradient></defs><polygon points="6,${H - 6} ${pts} ${W - 6},${H - 6}" fill="url(#skg)"/><polyline points="${pts}" fill="none" stroke="${chg(x) >= 0 ? "#3ddc84" : "#ff5c6c"}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>
      <div class="sk-trade"><div><small>Você tem</small><b>${own} ações</b><small>${money(own * price(x))}</small></div><div><small>Caixa</small><b>${money(pf.cash)}</b></div><div class="sk-btns"><button class="btn hot" data-buy="1">Comprar 1</button><button class="btn hot" data-buy="10">Comprar 10</button><button class="btn" data-sell="1" ${own ? "" : "disabled"}>Vender 1</button><button class="btn" data-sell="all" ${own ? "" : "disabled"}>Vender tudo</button></div></div><p class="sk-fine">Bolsa fictícia e satírica do LEO OS. Dinheiro de mentira; empresas inventadas. Rentabilidade passada não garante nada, muito menos em Leonida.</p>`;
  };
  M.subs.add(draw);
  body.addEventListener("click", (e) => {
    const t = e.target.closest("[data-t]"); if (t) { sel = t.dataset.t; body.querySelector(".sk").classList.add("detail"); draw(); }
    if (e.target.closest(".sk-back")) body.querySelector(".sk").classList.remove("detail");
    const x = M.q.find((q) => q.t === sel), p = price(x);
    const b = e.target.closest("[data-buy]"); if (b) { const n = +b.dataset.buy; if (pf.cash < n * p) { window.OS.toast("Saldo insuficiente. Tente a Raspa & Lamenta."); return; } pf.cash -= n * p; pf.pos[sel] = (pf.pos[sel] || 0) + n; st.set("pf", pf); window.OS.blip("tick"); draw(); }
    const s = e.target.closest("[data-sell]"); if (s && pf.pos[sel]) { const n = s.dataset.sell === "all" ? pf.pos[sel] : 1; pf.cash += n * p; pf.pos[sel] -= n; if (!pf.pos[sel]) delete pf.pos[sel]; st.set("pf", pf); window.OS.blip("tick"); draw(); }
  });
  draw();
  return { destroy: () => M.subs.delete(draw), back: () => { const k = body.querySelector(".sk"); if (k.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { k.classList.remove("detail"); return true; } return false; } };
};
}
