/* Leonidapedia · Guia do jogador. Pesquisa de 2 de dezembro de 2026 em guias publicados
   (PowerPyx, GTABase, Red Bull). Só fatos com fonte; sem trama. Carregar depois de data2.js. */
{
const P = window.LEO_PEDIA, U = window.LEO_UTIL;
if (P && U) {
const { badge, srcs, A } = U, esc = window.esc;

/* ---------- fontes ---------- */
const PX = "https://www.powerpyx.com/gta-6-grand-theft-auto-vi/";
const PX_SF = "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/";
const PX_MONEY = "https://www.powerpyx.com/gta-6-money-guide-how-to-get-money-fast/";
const PX_STATS = "https://www.powerpyx.com/gta-6-how-to-increase-character-stats-health-cardio-focus/";
const PX_PROF = "https://www.powerpyx.com/gta-6-criminal-profile-explained/";
const PX_TIPS = "https://www.powerpyx.com/gta-6-tips-tricks/";
const PX_GAR = "https://www.powerpyx.com/gta-6-all-garage-locations/";
const PX_FENCE = "https://www.powerpyx.com/gta-6-all-fence-locations-how-to-fence-stolen-goods/";
const PX_RANGE = "https://www.powerpyx.com/gta-6-all-shooting-range-gold-medal-challenges/";
const PX_DRONE = "https://www.powerpyx.com/gta-6-all-top-fun-drone-race-time-trial-locations/";
const PX_RACE = "https://www.powerpyx.com/gta-6-all-unique-race-locations-racing-activities/";
const PX_ARC = "https://www.powerpyx.com/gta-6-all-video-game-locations/";
const PX_MED = "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/";
const PX_FISH = "https://www.powerpyx.com/gta-6-all-fish-fishing/";
const PX_GOLF = "https://www.powerpyx.com/gta-6-all-golf-course-locations/";
const PX_POOL = "https://www.powerpyx.com/gta-6-all-pool-opponent-locations/";
const PX_CHAL = "https://www.powerpyx.com/gta-6-all-challenges-guide/";
const PX_100 = "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/";
const PX_WALK = "https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/";
const GB_MIS = "https://www.gtabase.com/missions/gta-6/";
const RB_MIS = "https://www.redbull.com/gb-en/gta-6-complete-mission-list";

const G = "leonidapedia.lnd/guia";
const srcLine = (s) => `<p class="pd-src">Fonte: ${srcs(s)}</p>`;
/* tabela genérica: head = cabeçalhos; rows = arrays de células (texto puro, escapado aqui) */
const T = (head, rows, first = true) => `<div class="scroll"><table class="pd-table pdg-t${head ? " pdg-stack" : ""}">${head ? `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 && first ? `<th>${esc(c)}</th>` : `<td${head && head[i] ? ` data-l="${esc(head[i].replace(/&amp;/g, "&"))}"` : ""}>${esc(c)}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
const stats = (arr) => `<div class="pd-stats">${arr.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>`;
const back = () => `<p class="pdg-back">${A(G, "← Guia do jogador")}</p>`;
/* Números do 100%: fonte única em LEO_CASES.targets (cases.js). Metas de troféu: contadores de LEO_PLAT (plat.js). */
const TG = (id) => (window.LEO_CASES?.targets || []).find((t) => t.id === id) || {};
const num = (v) => (v == null ? "?" : Number(v).toLocaleString("pt-BR"));
const usd = (v) => "US$ " + num(v);
const CNT = "clubeplatina.lnd/contadores";
const cntLink = (txt = "metas nos contadores") => A(CNT, txt);
/* meta de troféu de um contador do Guia da Platina; "all" = total, "100%" = meta do checklist */
const tGoal = (cid, trophy) => { const c = (window.LEO_PLAT?.counters || []).find((x) => x.id === cid); const g = c && c.goals.find((x) => x[1] === trophy); if (!g) return null; const t = TG(c.key); return g[0] === "all" ? (c.all ? (LISTS[c.all] ? LISTS[c.all]().length : null) : t.total) : g[0] === "100%" ? t.target : g[0]; };

/* ---------- 1. missões da história ---------- */
const CH = [
  ["Prólogo", "", ["Prologue"]],
  ["Capítulo 1", "Just Like Paradise", ["Gone Fishing", "Gear Up", "Unwanted Attention", "Lab Fees", "Pipework", "Just a Scratch", "Hey Arnold!", "Island Dreams", "Feng Shui", "Coming Home", "Clean Up After Donnie", "Buck Me", "Down to Earth", "Deposit Cash Into BuckMe", "Save for the Future", "Day Release", "Clear Skies", "Building a Life", "Swamped", "Don Gone", "Recalibration", "Tourist Trap", "Home Sweet Home", "Discharge Time"]],
  ["Capítulo 2", "Paradise Lost", ["What's in the Bag?", "Ambulance Chaser", "Play Nurse", "Overnight Charges", "Just Moved In", "Girls' Trip", "Moses", "New Look", "How Do I Look?", "Got Pills?", "Daily Driver", "Behind on Payments", "Slam Dunk", "Breakfast Run", "Coffee Break", "Prepare for Vice City", "Afternoon Delight", "Checking Out"]],
  ["Capítulo 3", "T**s Ass Drug Money", ["Welcome to Vice City", "Dealer's Choice", "Meet the Heders", "Dubious Provenance", "Mami Knows Best", "Tyrone", "Here, Kitty Kitty", "Send Money to Lorena", "Car Service", "Send More Money to Lorena", "Top Billing", "Boobie Time", "Yasmani's Jewelry Jobs", "First Impressions", "Caught Slipping", "Crosstown Traffic", "Credit Check", "Clonin' Keys, Makin' Gs", "Sinfrontera National Bank", "Security Expert", "Heist Planning", "Ride or Die", "Company Property", "The Missing Link", "Safe Word", "Cooties", "South Leonida Real Estate", "Hidden Charges", "Bricked Up", "The Cartel Heist"]],
  ["Capítulo 4", "Vice City, Baby", ["Ocean Beach", "Another Life", "Company Cars", "Lawyer Up", "Party Hard", "Heavy Lifting", "Photo/Shoot", "Making Gainz", "Too Much Baggage", "Watch It", "Cash Injections", "Amateur Hour", "Dirty Work", "Adventures in Babysitting", "Fresh Evidence", "Power Play", "Child's Play", "Headliners", "Close Surveillance", "Delivery Method", "Team Building", "Fully Catered", "VCIA Takedown", "Tie Up Loose Ends", "Sunset", "Starting From Zero"]],
  ["Capítulo 5", "Top of the World, Ma", ["Bird in the Hand", "Taking Liberties", "Doggie Bag", "VC Baby", "Operation Savage Glory", "Honest Abe", "Unfinished Business", "Protective Custody", "The End of the Road"]],
];
const nMis = CH.reduce((n, c) => n + c[2].length, 0);
const missoes = () => P.pd("Missões da história", `${back()}<h1>Missões da história</h1><p class="from">Prólogo e cinco capítulos, na ordem da GTABase. Só os nomes, sem trama. ${badge("REPORTED")}</p>
  ${stats([["5", "capítulos + prólogo"], [String(nMis), "entradas na lista da GTABase"], ["60–80 h", "duração da história (PowerPyx)"]])}
  <div class="pd-note"><b>Aviso de spoiler.</b> Até o nome de uma missão pode entregar uma surpresa. Cada capítulo fica fechado: toque para abrir só o que você já jogou.</div>
  ${CH.map(([c, t, list], i) => `<details class="pdg-spoil"><summary><b>${esc(c)}</b>${t ? ` <i>${esc(t)}</i>` : ""}<span>${list.length} ${list.length > 1 ? "entradas" : "entrada"}</span></summary><ol${i ? ` start="${CH.slice(0, i).reduce((n, x) => n + x[2].length, 0) + 1}"` : ""}>${list.map((m) => `<li>${esc(m)}</li>`).join("")}</ol></details>`).join("")}
  ${srcLine([GB_MIS, PX_WALK])}
  <h2>O que saber antes</h2>
  <div class="scroll"><table class="pd-table pdg-t"><tbody>
  <tr><th>Contagem varia</th><td>A GTABase numera ${nMis} entradas porque inclui passos curtos, como depositar dinheiro. Red Bull e Dexerto contam 91 missões; a diferença está no que cada guia considera “missão”.</td><td>${badge("REPORTED")}</td><td class="pd-src">${srcs([GB_MIS, RB_MIS])}</td></tr>
  <tr><th>Missão opcional fora da lista</th><td>“Pool Day”, do Capítulo 4, é opcional e a GTABase deixa fora da numeração.</td><td>${badge("REPORTED")}</td><td class="pd-src">${srcs(GB_MIS)}</td></tr>
  <tr><th>Sem replay</th><td>Não dá para rejogar missões nem há medalhas de ouro por missão. Salve manualmente no começo e no fim de cada capítulo.</td><td>${badge("REPORTED")}</td><td class="pd-src">${srcs(PX_WALK)}</td></tr>
  <tr><th>Opcionais e troféus</th><td>Perder missões opcionais não afeta troféus nem o 100%.</td><td>${badge("REPORTED")}</td><td class="pd-src">${srcs(PX_SF)}</td></tr>
  <tr><th>Títulos dos capítulos</th><td>Os nomes acima são os que a GTABase usa; eles coincidem com nomes de troféus da história.</td><td>${badge("REPORTED")}</td><td class="pd-src">${srcs(GB_MIS)}</td></tr>
  </tbody></table></div>
  <p>Troféus de cada capítulo: ${A("leonidapedia.lnd/colecionaveis", "Colecionáveis e 100%")} e o Guia do site ${A("clubeplatina.lnd", "Clube Platina")}.</p>`);

/* ---------- 2. contatos ---------- */
/* Linhas de estranhos e contatos: fonte única em plat.js (LEO_PLAT.strands). Aqui só se monta a tabela.
   [contato, missões, quem joga, capítulo, conta p/ Strangers & Freaks] */
const WHO3 = { J: "Jason", L: "Lucia", 2: "Jason e Lucia" };
const strands = () => (window.LEO_PLAT?.strands || []).slice().sort((a, b) => a.ch - b.ch);
const SF = () => strands().map((x) => [x.name, `${x.missions.length} · ${x.missions.join("; ")}${x.note ? " (" + x.note.replace(/\.$/, "") + ")" : ""}`, x.whoTxt || WHO3[x.who] || "—", String(x.ch), (x.counts ? "Sim" : x.counts === false ? "Não" : "Não informado") + (x.trophy && !x.counts ? " (tem troféu próprio)" : "")]);
const counting = () => strands().filter((x) => x.counts);
const FENCE = [
  ["Brian", "South Key Lento", "Cap. 1 (“Lab Fees”); some depois do Cap. 1", "Muito baixo", "Muito baixo", "Muito baixo"],
  ["Donnie", "South Key Lento", "Cap. 1; some depois de “Swamped”", "Baixo", "Muito baixo", "Muito baixo"],
  ["Moses", "Port Gellhorn", "Cap. 2 (“Moses”); fica após a história", "Só carros sem rastreador", "—", "—"],
  ["Dunk", "Port Gellhorn", "Cap. 2 (“Slam Dunk”); some por um tempo", "Baixo", "Baixo", "Muito baixo"],
  ["Tyrone", "Vice City, La Perle", "Cap. 3; fica após a história", "Alto", "Médio", "Médio"],
  ["Yasmani", "Vice City, Little Cuba", "Cap. 3; fica após a história", "Médio", "Alto", "Alto"],
  ["Randy", "Vice City, Balsero", "Cap. 3 (“Clonin' Keys, Makin' Gs”); fica", "Só carros de luxo com rastreador avançado", "—", "—"],
];
const contatos = () => { const sf = SF(), ok = counting(); return P.pd("Contatos e personagens secundários", `${back()}<h1>Contatos e personagens secundários</h1><p class="from">Quem passa trabalho, em que capítulo aparece e se conta para o troféu Strangers &amp; Freaks. ${badge("REPORTED")}</p>
  ${stats([[String(ok.length), "linhas que contam"], [String(sf.length), "contatos com missões"], [String(FENCE.length), "receptadores (fences)"]])}
  <div class="pd-note">As linhas que contam para <b>Strangers &amp; Freaks</b> são: ${esc(ok.map((x) => x.name.replace(/ \(.*\)$/, "")).join(", "))}. Marque o avanço no ${A("clubeplatina.lnd/estranhos", "Clube Platina")}. Nenhuma missão perdível conta para troféus. Depois de cada missão, o contato demora um tempo para ligar de novo: jogue outras coisas em vez de dormir em sequência.</div>
  <h2>Missões de estranhos e contatos</h2>${T(["Contato", "Missões", "Personagem", "Cap.", "Strangers &amp; Freaks"], sf)}
  <p>“—” = a fonte não restringe o personagem. Os nomes das missões ficam no original em inglês.</p>${srcLine(PX_SF)}
  <h2>Receptadores (fences)</h2><p>Compram drogas, joias e notas marcadas roubadas. Ficam no mapa com ícone verde e mudam conforme a história. Depois do Yasmani (Cap. 3), dá para deixar a mercadoria na garagem e escolher quem compra.</p>
  ${T(["Receptador", "Onde", "Quando", "Drogas", "Joias", "Notas marcadas"], FENCE)}${srcLine(PX_FENCE)}
  <p>Mais personagens: ${A("leonidapedia.lnd/personagens", "elenco principal")} · ${A(G + "/dinheiro", "como cada contato rende dinheiro")}</p>`); };

/* ---------- 3. dinheiro ---------- */
const MONEY = [
  ["Cap. 1", "Avançar na história", "Juntar dinheiro no Cap. 1 é inútil: você perde o saldo no fim do capítulo.", "—"],
  ["Cap. 1", "Assaltar lojas (mirar no caixa)", "Rende pouco, mas está disponível desde o começo.", "Baixo"],
  ["Cap. 1", "Operações de gangue", `Ícones amarelos; ${num(TG("P03").total)} no mapa. Melhor dinheiro do começo.`, "Não informado"],
  ["Cap. 1", "Corridas", `Têm taxa de inscrição e aluguel, mas vencer dá lucro. ${num(TG("P22").total)} corridas únicas.`, "Não informado"],
  ["Cap. 2", "Vender carros ao Moses", "Só carros sem rastreador; pagam “US$ 1.000+”. Espera de ~2 min entre vendas.", "US$ 1.000+"],
  ["Cap. 3", "Joalherias (Smash 'n' Grab)", "Liberadas por Yasmani's Jewelry Jobs. Abra o cofre dos fundos.", "US$ 10.000–25.000"],
  ["Cap. 3", "Carros com rastreador na Pay 'n' Spray", "Um carro bom rende cerca de US$ 4.000+.", "~US$ 4.000"],
  ["Cap. 3", "Superesportivos para o Randy", "Lista de carros de luxo em Vice City; exige o Key Cloner (“Clonin' Keys, Makin' Gs”).", "US$ 30.000+ em perfeito estado"],
  ["Fim do Cap. 3", "Pagamento da história", "Você recebe automaticamente.", "US$ 120.000"],
  ["Fim do Cap. 4", "Cofres de banco grandes", "Via “That's Where The Money Is…”. Dão 4 estrelas na hora. Fuja de moto rápida e troque de veículo.", "Até US$ 205.000"],
  ["Cap. 4+", "Dicas de carro-forte do Yasmani", "Depois de roubar 2 Payday Loans, ele vende dicas por US$ 10.000.", "Custo: US$ 10.000"],
];
const dinheiro = () => { const gs = garSale(); return P.pd("Guia de dinheiro", `${back()}<h1>Guia de dinheiro</h1><p class="from">Do mais cedo ao mais lucrativo, com os valores publicados pela PowerPyx. ${badge("REPORTED")}</p>
  ${stats([["US$ 1.000+", "por carro vendido ao Moses (Cap. 2)"], ["US$ 10–25 mil", "por joalheria (Cap. 3)"], ["US$ 205 mil", "teto de um cofre de banco"]])}
  ${T(["Quando", "Método", "Como", "Quanto"], MONEY)}${srcLine([PX_MONEY, PX_TIPS])}
  <h2>Não jogue dinheiro fora</h2><ul>
  <li>Depois de liberar o app <b>BuckMe</b>, deposite tudo: compras saem do banco mesmo com zero no bolso, e itens acima de US$ 1.000 só se pagam pelo app. ${badge("REPORTED")}</li>
  <li>Dinheiro posto na <b>poupança da família</b> (“Save for the Future”) some para sempre, inclusive depois da história. Investir só serve para aumentar o limite da conta. A meta máxima custa US$ 2 milhões. ${badge("REPORTED")}</li>
  <li>Ser preso (Busted) pode custar o dinheiro do bolso; o do banco fica. ${badge("REPORTED")}</li>
  <li>Os troféus de dinheiro pedem ${usd(tGoal("spend", "Treat Yo Self"))} gastos em lojas (Treat Yo Self), ${usd(tGoal("marked", "Dime on the Dollar"))} lavados em notas marcadas (Dime on the Dollar) e ${usd(gs.sum)} nas ${gs.n} garagens à venda (Little Boxes). ${badge("REPORTED")}</li></ul>
  ${srcLine([PX_TIPS, PX_MONEY, "https://www.vice.com/en/article/gta-6-wanted-system-explained/", PX])}
  <p>Onde vender o que roubou: ${A(G + "/contatos", "receptadores")}. Seu avanço nessas metas: ${cntLink("contadores do Clube Platina")}.</p>`); };

/* ---------- 4. atributos ---------- */
const STAT = [
  ["Força (vida, coração rosa)", "Aumenta a vida máxima.", "Levante peso: há pesos no terraço da casa no Cap. 1, e as academias cobram mensalidade."],
  ["Cardio (fôlego, raio verde)", "Aumenta o fôlego máximo.", "Esteira ou bicicleta na academia (melhor). Correr, pedalar e nadar também contam."],
  ["Foco (olho roxo)", "Aumenta a duração do Combat Focus, a câmera lenta (L3 + R3).", "Market Range (iniciante) no Rodgers Ranch: passe de US$ 5, ~5 s por rodada, repetível. Também golfe, sinuca, pesca e eliminações conforme o perfil criminal."],
];
const PROF = [
  ["Professional", "Furtividade, destruir provas, fugir limpo, ameaçar sem ferir, desligar alarmes.", "Nocautes furtivos aumentam o Foco."],
  ["Hardened", "Atirar nos membros para incapacitar sem matar.", "Nocautes furtivos aumentam o Foco."],
  ["Violent", "Matar inimigos (tiros na cabeça, finalizar caídos), civis e policiais.", "Tiros na cabeça aumentam o Foco."],
  ["Psycho", "Matar animais domésticos, muitos civis e policiais, passar por cima de túmulos.", "Tiros na cabeça aumentam o Foco. Policiais podem atirar sem aviso; não dá mais para se render."],
  ["Irredeemable", "Permanente: violência excessiva por muito tempo sem voltar para Professional.", "Sem ganho passivo de Foco. A polícia atira sem aviso; sem rendição."],
];
const atributos = () => P.pd("Habilidades e atributos", `${back()}<h1>Habilidades e atributos</h1><p class="from">Jason e Lucia têm três atributos, vistos no menu “Jason &amp; Lucia” do mapa. ${badge("REPORTED")}</p>
  ${T(["Atributo", "Efeito", "Como evoluir"], STAT)}${srcLine([PX_STATS, PX_TIPS])}
  <h2>Regras do treino</h2><ul>
  <li>Termine o treino: se parar no meio, o ganho é perdido.</li>
  <li>Proteína depois do treino (shake da geladeira ou barra da academia) acelera a recuperação.</li>
  <li>Na academia, treinar com os dois é mais rápido: um termina sozinho enquanto o outro treina. O troféu Personal Best pede Força máxima nos dois.</li>
  <li>Coma ou beba algo no começo de cada dia para ganhar bônus. Dormir várias vezes sem comer nem treinar derruba os atributos.</li>
  <li>Concluir ou sair de um desafio de estande de tiro aumenta o Foco para sempre. Comer, beber ou lavar o rosto em casa recarrega a barra.</li></ul>${srcLine([PX_STATS, PX_TIPS, PX_RANGE])}
  <h2>Perfil criminal</h2><p>Cada personagem tem o seu, do melhor ao pior. Ele muda como o Foco cresce e como a polícia reage. ${badge("REPORTED")}</p>
  ${T(["Perfil", "O que leva a ele", "Efeito"], PROF)}
  <details class="pdg-spoil"><summary><b>Perfil e finais</b><span>spoiler leve</span></summary><p>Segundo a PowerPyx, alguns finais exigem um perfil específico. A sugestão do guia é manter Professional primeiro e só depois partir para a bagunça.</p></details>${srcLine(PX_PROF)}`);

/* ---------- 5. atividades ---------- */
const RACES = [
  ["Hit 'N Run VC", "9", "Vice City: Salton, La Perle, Ocean Beach, Gloriana Key", "Missão opcional “Join a Street Race”, após “Dealer's Choice” (Cap. 3)"],
  ["Animal Crackers", "8", "Condados de Lummox e Mariana: Grayson, Redshaw's, Ranchers, Big Pine", "Explorando"],
  ["Gellhorn International Raceway", "11", "Kelly County, ao sul de Port Gellhorn", "“Gellhorn Raceway – Introduction” abre a série amadora “Keep it PG”"],
  ["Boone Speedway (eliminação)", "2", "Hamlet, extremo sudoeste", "Não informado"],
  ["Ambrosia Raceway (demolição)", "2", "Norte de Ambrosia", "Aparece no mapa quando você chega perto"],
  ["Thrillbilly Mud Club", "8", "Norte de Kelly County (6 terra + 2 oval)", "Missões do Billy (Cap. 2)"],
];
const MED = [["Casa do Jason", "Só no Cap. 1, opcional e perdível; não conta"], ["Smooth Sand", "Mariana County, banco de areia a oeste de Capri"], ["Swamp", "Kelly County, píer junto a uma torre em Buckskin Swamp"], ["Worn Stone", "Kelly County, margem do Emerald River em Camp Moonflower"], ["Red Rocks", "Kelly County, trilhos sobre a rodovia em Manifest Canyon"], ["Water Wheel", "Lummox County, moinho em ruínas no sul de Moreau"], ["Jutting Cliff", "Lummox County, torre sobre uma mina no Mount Kalaga National Park"], ["Waterfall", "Lummox County, noroeste de Tallaloko"], ["Seaside", "Leonard County, rochas na praia a leste de Waning Sands"], ["Ascent Mountain", "Lummox County, círculo de pedras no topo do Mount Kalaga; só depois de todas as outras"]];
const DRONE = ["Hamlet", "Watson Bay", "Capri", "Buckskin Swamp", "Balsero", "Downtown", "Dalton Island (só de barco ou aeronave)", "Vice Beach", "Waning Sands", "Ambrosia", "Port Gellhorn", "Draper Island", "Moreau Sawmill", "Millport"];
const RANGE = [["Griffin Shooting Range", "Noroeste de Vice City", "6 desafios × 3 medalhas: 3-Point, Hook, Loop, Maze, Compound, Villa. Jogue com a Lucia, que corre mais."], ["Rodgers Ranch", "Kelly County, borda nordeste de Port Gellhorn", "6 desafios × 4 medalhas: Market, Zombie, Hunting, Saloon, Cops & Robbers, Alien. Errar tiro derruba o multiplicador."]];
const GOLF = [["King Gator Adventure Golf", "Minigolfe", "Buckskin Swamp (Vice-Dale)"], ["Frontier Adventure Golf", "Minigolfe", "Waning Sands (Leonard)"], ["Dino Golf Challenge", "Minigolfe", "Frogswater (Kelly)"], ["Leaf Links Golf Challenge", "Campo completo", "Leaf Links, Vice Beach"], ["Mount Hailes Golf Challenge", "Campo completo", "Mount Hailes Club, Waning Sands"]];
const POOL = [["The Rusty Anchor", "Key Lento (Mariana); o oponente nem sempre está lá"], ["Skeeter's", "Hamlet, borda sul (Vice-Dale)"], ["Zotico's", "Balsero, Vice City"], ["The Thirsty Wolf", "Belville (Leonard)"], ["Jacob's Tavern", "Millport (Lummox), ao lado da Pay 'n' Spray"], ["Delights Cabaret", "Port Gellhorn (Kelly); se perder até o fim do Cap. 2, volte quando reabrir"], ["Kowaachobee Cafe & Bar", "Buckskin Swamp (Kelly)"]];
const ARC = [["Tenebrae Lux", "Console JoySystem em casa; indisponível no Cap. 2"], ["Street Trash III", "Console JoySystem em casa; indisponível no Cap. 2"], ["Time Jackers Rewind", "Console JoySystem em casa; indisponível no Cap. 2"], ["Bang For Your Buck", "Máquinas de fliperama, como a da Bargain World em Port Gellhorn"]];
/* [atividade, quantidade, meta, fonte]: números lidos das metas e dos contadores, nunca copiados */
const ACT = () => {
  const all = (id) => (TG(id).target === TG(id).total ? "todas" : num(TG(id).target));
  return [
    ["Corridas", `${num(TG("P22").total)} únicas em ${RACES.length} séries`, `Vença ${num(tGoal("races", "Earn Cash, Not Kudos"))} (troféu) · ${num(TG("P22").target)} para o 100%`, PX_RACE],
    ["Drones Top Fun", `${DRONE.length} locais · ${num(TG("P29").total)} provas`, `Uma vitória por local (troféu) · ${all("P29")} no 100%`, PX_DRONE],
    ["Estandes de tiro", `${RANGE.length} estandes · 12 desafios · ${num(TG("P24").total)} ouros`, "Ouro em tudo (The Shootist)", PX_RANGE],
    ["Meditação", `${MED.length} pontos · ${num(TG("P21").total)} sessões`, `Todas (troféu) · ${num(TG("P21").target)} no 100%`, PX_MED],
    ["Pesca e peixes", "35 espécies", "Estudar nadando já conta", PX_FISH],
    ["Golfe", `${GOLF.length} campos (${GOLF.filter((g) => g[1] === "Minigolfe").length} de minigolfe)`, `${num(TG("P27").target)} minigolfes no 100%`, PX_GOLF],
    ["Sinuca", `${num(TG("P26").total)} oponentes · 17 mesas`, `${num(TG("P26").target)} oponentes no 100%`, PX_POOL],
    ["Fliperama e videogame", `${num(TG("P25").total)} jogos`, `Zerar 1 (Stick Fiddler) · abrir ${TG("P25").target === TG("P25").total ? "todos" : num(TG("P25").target)} no 100%`, PX_ARC],
    ["Acrobacias", `${num(TG("P30").total)} de quatro tipos (detalhe nos contadores)`, `${num(tGoal("stunts", "Cunning Stunts"))} (troféu) · ${num(TG("P30").target)} no 100%`, PX],
    ["Desafios", num(TG("P31").total), `${num(tGoal("chal", "One Last Thing"))} (troféu) · ${num(TG("P31").target)} no 100%`, PX_CHAL],
  ];
};
const atividades = () => P.pd("Atividades", `${back()}<h1>Atividades</h1><p class="from">Contagens, onde ficam e quanto cada uma pede para troféus e 100%. ${badge("REPORTED")}</p>
  ${stats([[num(TG("P22").total), "corridas"], [num(TG("P29").total), "provas de drone"], ["12", "desafios de tiro"], [num(TG("P21").total), "meditações"], ["35", "peixes"], [num(TG("P31").total), "desafios"]])}
  ${`<div class="scroll"><table class="pd-table pdg-t"><thead><tr><th>Atividade</th><th>Quantidade</th><th>Meta</th><th>Fonte</th></tr></thead><tbody>${ACT().map(([a, b, c, s]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td><td>${esc(c)}</td><td class="pd-src">${srcs(s)}</td></tr>`).join("")}</tbody></table></div>`}
  <p>Para registrar o seu avanço em cada meta, use os ${cntLink("contadores do Clube Platina")}.</p>
  <div class="pd-note">Alguns guias resumem como “12 estandes de tiro”. O guia detalhado da PowerPyx esclarece: são <b>2 estandes</b> com 12 desafios no total. O passe (waiver) custa US$ 5 e alugar a arma, US$ 10 por desafio.</div>
  <h2>Corridas</h2><p>Cada corrida cobra inscrição e aluguel do veículo; vencer dá lucro.</p>${T(["Série", "Provas", "Onde", "Como liberar"], RACES)}${srcLine(PX_RACE)}
  <h2>Estandes de tiro</h2>${T(["Estande", "Onde", "Desafios"], RANGE)}${srcLine(PX_RANGE)}
  <h2>Drones Top Fun</h2><p>Três provas por local: bata o tempo-par nas duas primeiras para abrir a terceira, que só precisa ser concluída. Segure o direcional para frente e não bata. Os drones aparecem como ícones azuis a menos de 100 m. Do sul para o norte:</p><ol class="pdg-cols">${DRONE.map((d) => `<li>${esc(d)}</li>`).join("")}</ol>${srcLine(PX_DRONE)}
  <h2>Meditação</h2><p>Depois de “Coffee Break” (Cap. 2), cada ponto vale duas sessões, uma com cada personagem. Quem pulou a meditação na varanda recebe “Learn to Meditate Together” no Cap. 2. Os pontos viram ícones roxos quando você chega perto.</p>${T(["Ponto", "Onde"], MED)}${srcLine(PX_MED)}
  <h2>Golfe</h2>${T(["Campo", "Tipo", "Onde"], GOLF)}${srcLine(PX_GOLF)}
  <h2>Sinuca</h2>${T(["Bar", "Onde"], POOL)}${srcLine(PX_POOL)}
  <h2>Videogames e fliperama</h2><p>Abrir e sair de cada jogo uma vez já conta para o 100%. Para Stick Fiddler, termine todas as fases de um deles.</p>${T(["Jogo", "Onde"], ARC)}${srcLine(PX_ARC)}
  <h2>Pesca</h2><p>São 35 espécies. Para o banco de progresso basta nadar perto e segurar R1/RB para estudar o peixe. Para pescar de fato, compre isca numa Ammu-Nation que venda, vá de barco e lance a linha. O troféu Baited My Tackle vem de vencer o Cal num desafio de pesca no Cap. 1. ${badge("REPORTED")}</p>${srcLine([PX_FISH, PX])}`);

/* ---------- 6. lojas, garagens, propriedades ---------- */
const SHOPS = [["Roupas", "67", "Lojas da mesma marca têm o mesmo estoque: basta visitar uma por marca."], ["Ammu-Nation", "24", "Armas, munição, colete, explosivos e iscas. As com “Expanded Inventory” têm as melhores armas."], ["Pay 'n' Spray", "19", "Pintar o carro ajuda a despistar a polícia; também compra carros com rastreador (Cap. 3)."], ["Salões e barbearias", "18", ""], ["Calçados", "17", ""], ["Eletrônicos", "15", ""], ["Oficinas (Mod Shops)", "14", "Cada oficina é especializada num tipo de veículo."], ["Estúdios de tatuagem", "11", ""]];
const GAR = [
  ["Mitchell Auto Center", "Compra", "US$ 4.000", "1"], ["Persistence Road Garage", "Compra", "US$ 7.600", "1"], ["7th Avenue Garage", "Compra", "US$ 12.000", "1"], ["Store n' Bolt", "Compra", "US$ 16.800", "1"], ["Wyatt Motors", "Compra", "US$ 21.600", "1"], ["Vela Rota Driver Garage", "Compra", "US$ 24.000", "1"], ["Bonita Court Garage", "Compra", "US$ 34.000", "1"], ["Atlantic Court Garage", "Compra", "US$ 40.000", "1"],
  ["Port Gellhorn Station Garage", "História · “Daily Driver” (Cap. 2)", "Grátis", "1"], ["Thompson Court Garage", "História · Cap. 4", "Grátis", "2"], ["NE 15th Street Garage", "História · Cap. 5", "Grátis", "2"], ["Pegassi Residences Garage", "História · Cap. 5", "Grátis", "3"],
  ["Mcclane Garage", "Achado: interaja com o portão", "Grátis", "1 (deduzido)"], ["Southside Storage", "Prêmio: todos os murais 1010", "Grátis", "1"], ["Domestic Timbers", "Prêmio: fim das missões do Randy", "Grátis", "1"],
];
/* garagens à venda: quantas e quanto custam todas, contadas na lista acima */
const garSale = () => { const f = GAR.filter((g) => g[1] === "Compra"); return { n: f.length, sum: f.reduce((a, g) => a + (+g[2].replace(/\D/g, "") || 0), 0) }; };
const garSlots = () => GAR.reduce((a, g) => a + (parseInt(g[3], 10) || 0), 0);
window.LEO_GUIDE = { garages: GAR, droneSites: DRONE };
const LISTS = { garagesForSale: () => GAR.filter((g) => g[1] === "Compra"), droneSites: () => DRONE, garages: () => GAR };
const lojas = () => { const gs = garSale(), sl = garSlots(); return P.pd("Lojas, garagens e propriedades", `${back()}<h1>Lojas, garagens e propriedades</h1><p class="from">Quantas lojas de cada tipo existem e todas as garagens do jogo. ${badge("REPORTED")}</p>
  <h2>Lojas</h2>${T(["Tipo", "Quantas", "Dica"], SHOPS)}<p>A PowerPyx também mapeia lojas de conveniência, fast-food, cafés, lojas de bebida, bares e ambulantes, sem contagem publicada.</p>${srcLine([PX, PX_TIPS])}
  <h2>Garagens</h2>${stats([[String(GAR.length), "garagens"], [String(gs.n), `à venda: ${usd(gs.sum)} no total`], [String(sl + 2), `vagas (${sl} + 2 na rua)`]])}
  <p>As garagens à venda ficam no app <b>Vice City Real Estate</b>, liberado logo depois de “Daily Driver” (Cap. 2). Comprar todas dá o troféu Little Boxes. Os nomes das missões que liberam as garagens de história podem ser spoiler; veja na fonte.</p>
  ${T(["Garagem", "Como conseguir", "Preço", "Vagas"], GAR)}${srcLine(PX_GAR)}
  <h2>Veículo pessoal</h2><ul><li>A partir do Cap. 2, registre um carro roubado como veículo pessoal e chame-o pelo app <b>Scooter Bros</b>. O troféu On the Spot pede ${num(tGoal("scooter", "On the Spot"))} veículos registrados, e para isso você precisa de vagas livres. ${badge("REPORTED")}</li></ul>${srcLine([PX_TIPS, PX])}
  <h2>Casas</h2><p>Não há um sistema de compra de casas confirmado: os esconderijos vêm da história. ${badge("REPORTED")}</p>${srcLine("https://gtabase.com/gta-6/properties/")}`); };

/* ---------- 7. dicas para iniciantes ---------- */
const TIPS = [
  ["Mapa e missões", [["Cores dos ícones", "Balão rosa com letra preta = missão principal; preto com letra rosa = opcional; ícones roxos = tarefas menores."], ["Filtros do mapa", "No mapa, use baixo e direita no direcional para escolher categoria e subcategoria."], ["Notificações", "Ligue todas em Configurações > UI para acompanhar colecionáveis e o perfil criminal."], ["Snapmatic e notícias", "Os apps às vezes marcam pontos de interesse no mapa."], ["Missões de estranhos", "Elas avançam com o tempo de jogo, não dormindo: faça outras coisas enquanto espera a ligação."]]],
  ["Deslocamento", [["Táxi e RydeMe", "Olhe para o motorista (L2/LT) e segure Triângulo/Y para pagar US$ 100 e pular a viagem. RydeMe chega depois do Cap. 2; o preço sobe com a distância."], ["Piloto automático", "Marque um ponto, segure baixo, aperte Options, segure Círculo/B; R2/RT acelera."], ["Combustível", "Todo veículo gasta, inclusive aviões e helicópteros. Sem combustível no ar? Roube outro: eles reaparecem nos mesmos lugares."], ["Desfazer a névoa do mapa", "Chame um táxi até um avião e voe; o mapa inteiro leva de 2 a 3 horas."]]],
  ["Polícia", [["Moto esportiva", "Costure o trânsito e saia da área de busca."], ["4 estrelas ou mais", "Siga os trilhos no sudoeste de Vice City ou o túnel de trem ao norte de Ambrosia e derrube os helicópteros. Depois, pinte o carro na Pay 'n' Spray."], ["Disfarce", "Bandana, óculos ou boné pela roda de itens atrapalham o reconhecimento. Ícones vermelhos no canto superior direito mostram os crimes registrados."], ["Abaixar no carro", "Segure Círculo dirigindo para se abaixar atrás do volante."]]],
  ["Combate e saúde", [["Colete", "Recarregue na Ammu-Nation e equipe pela roda de itens."], ["Cura", "Zombix (L1+Quadrado / LB+X) recupera meia vida; Adrenaline (L1+Triângulo / LB+Y) recupera mais."], ["Porta do carro", "Dirigindo, Quadrado/X bate a porta em quem estiver perto; de moto, chuta."], ["Acessibilidade", "Combate acessível e dano reduzido ao veículo ficam em Configurações > Jogabilidade. Mudam bastante o equilíbrio: use só se travar ou para limpar colecionáveis."]]],
  ["Coleção e progresso", [["Registrar veículos", "Segure cima no direcional em vez de abrir o app WAiNK."], ["Estudar animais", `Olhe pelo binóculo e segure R1/RB. O 100% pede ${num(TG("P35").target)} dos ${num(TG("P35").total)} animais.`], ["Consertar o carro de graça", "Salve manualmente e recarregue. No Cap. 1, isso também leva de volta para casa."], ["Sem cheats", "Cheats desativam troféus e o salvamento. O jogo tem 15 saves manuais e 1 automático."]]],
  ["Conforto", [["Noite escura", "Durma até de manhã e ajuste o brilho em Configurações > Tela > Calibração de brilho."], ["Roupas", "Passe o cursor sobre o ícone da loja para ver a marca e o que ela vende."]]],
];
const dicas = () => P.pd("Dicas para iniciantes", `${back()}<h1>Dicas para iniciantes</h1><p class="from">Atalhos e hábitos que poupam horas, tirados de guias publicados. Comandos no padrão PlayStation / Xbox. ${badge("REPORTED")}</p>
  ${TIPS.map(([h, rows]) => `<h2>${esc(h)}</h2><dl class="pdg-tips">${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>`).join("")}
  ${srcLine([PX_TIPS, "https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/"])}
  <p>Próximos passos: ${A(G + "/dinheiro", "ganhar dinheiro")} · ${A(G + "/atributos", "evoluir atributos")} · ${A(G + "/atividades", "atividades")}</p>`);

/* ---------- índice + filtro ---------- */
const SUB = {
  missoes: ["Missões da história", "Prólogo e 5 capítulos, nomes escondidos contra spoiler", missoes],
  contatos: ["Contatos", "Quem dá missões, em que capítulo e o que conta para Strangers & Freaks", contatos],
  dinheiro: ["Dinheiro", "Do assalto de loja ao cofre de US$ 205 mil", dinheiro],
  atributos: ["Habilidades e atributos", "Força, Cardio, Foco e perfil criminal", atributos],
  atividades: ["Atividades", "Corridas, drones, tiro, meditação, golfe, sinuca, pesca", atividades],
  lojas: ["Lojas e garagens", `Quantas lojas existem e as ${GAR.length} garagens com preço`, lojas],
  dicas: ["Dicas para iniciantes", "Atalhos de mapa, polícia, cura e coleção", dicas],
};
/* itens para o filtro do índice e para a busca */
const ITEMS = () => [
  ...CH.map(([c, t, l]) => ({ t: c + (t ? " · " + t : ""), d: l.length + " entradas (abra a página para ver os nomes)", u: "missoes" })),
  ...SF().map((r) => ({ t: r[0], d: r[1] + " · Cap. " + r[3] + " · S&F: " + r[4], u: "contatos" })),
  ...FENCE.map((r) => ({ t: r[0] + " (receptador)", d: r[1] + " · " + r[2], u: "contatos" })),
  ...MONEY.map((r) => ({ t: r[1], d: r[0] + " · " + r[3], u: "dinheiro" })),
  ...STAT.map((r) => ({ t: r[0], d: r[2], u: "atributos" })),
  ...PROF.map((r) => ({ t: "Perfil " + r[0], d: r[1], u: "atributos" })),
  ...ACT().map((r) => ({ t: r[0], d: r[1] + " · " + r[2], u: "atividades" })),
  ...RACES.map((r) => ({ t: "Corrida: " + r[0], d: r[1] + " provas · " + r[2], u: "atividades" })),
  ...MED.map((r) => ({ t: "Meditação: " + r[0], d: r[1], u: "atividades" })),
  ...DRONE.map((r) => ({ t: "Drone: " + r, d: "Top Fun, 3 provas", u: "atividades" })),
  ...GOLF.map((r) => ({ t: r[0], d: r[1] + " · " + r[2], u: "atividades" })),
  ...POOL.map((r) => ({ t: "Sinuca: " + r[0], d: r[1], u: "atividades" })),
  ...ARC.map((r) => ({ t: "Jogo: " + r[0], d: r[1], u: "atividades" })),
  ...RANGE.map((r) => ({ t: r[0], d: r[1] + " · " + r[2], u: "atividades" })),
  ...SHOPS.map((r) => ({ t: r[0], d: r[1] + " lojas" + (r[2] ? " · " + r[2] : ""), u: "lojas" })),
  ...GAR.map((r) => ({ t: r[0], d: "Garagem · " + r[1] + " · " + r[2], u: "lojas" })),
  ...TIPS.flatMap(([h, rows]) => rows.map(([a, b]) => ({ t: a, d: h + " · " + b, u: "dicas" }))),
];
const DIA = /[̀-ͯ]/g;
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(DIA, "");
const indice = () => ({ ...P.pd("Guia do jogador", `<h1>Guia do jogador</h1><p class="from">Tudo o que ajuda a jogar Leonida de verdade: missões, contatos, dinheiro, atributos, atividades, lojas e dicas. Cada dado tem fonte; os nomes de missões ficam escondidos para evitar spoiler.</p>
  <div class="pdg-filter"><label for="pdg-q">Procurar no guia</label><input id="pdg-q" type="search" placeholder="Ex.: Kenton, golfe, garagem, foco, Moses" autocomplete="off"><p class="pdg-count" aria-live="polite"></p><ul class="pdg-res"></ul></div>
  <div class="pdg-cards">${Object.entries(SUB).map(([k, [t, d]]) => A(G + "/" + k, `<b>${esc(t)}</b><span>${esc(d)}</span>`, "pdg-card")).join("")}</div>
  <h2>Em números</h2>${stats([[String(nMis), "entradas de missão (GTABase)"], [String(SF().length), "contatos com missões"], [String(GAR.length), "garagens"], [num(TG("P22").total), "corridas únicas"], ["~200 h", "para a platina (PowerPyx)"]])}
  <p>Para troféus e o checklist de 100%, use o Guia do site ${A("clubeplatina.lnd", "Clube Platina")} e a página ${A("leonidapedia.lnd/colecionaveis", "Colecionáveis")}.</p>${srcLine([PX, PX_100, GB_MIS])}`),
  after(page) {
    const q = page.querySelector("#pdg-q"), ul = page.querySelector(".pdg-res"), cnt = page.querySelector(".pdg-count");
    if (!q || !ul) return;
    const idx = ITEMS().map((it) => ({ it, n: norm(it.t + " " + it.d + " " + SUB[it.u][0]) }));
    const run = () => {
      const terms = norm(q.value).split(/\s+/).filter(Boolean);
      if (!terms.length) { ul.innerHTML = ""; cnt.textContent = ""; return; }
      const hits = idx.filter((x) => terms.every((w) => x.n.includes(w))).slice(0, 12);
      cnt.textContent = hits.length ? `${hits.length === 12 ? "12+" : hits.length} resultado${hits.length > 1 ? "s" : ""}` : "Nada encontrado no guia. Tente a busca geral no topo.";
      ul.innerHTML = hits.map(({ it }) => `<li>${A(G + "/" + it.u, `<b>${esc(it.t)}</b><span>${esc(it.d)}</span><small>${esc(SUB[it.u][0])}</small>`)}</li>`).join("");
    };
    q.addEventListener("input", run);
    q.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); const a = ul.querySelector("a"); if (a) a.click(); } });
  },
});
P.pages.guia = (sub) => (sub ? (SUB[sub] ? SUB[sub][2]() : null) : indice());

/* ---------- busca geral ---------- */
const KW = {
  missoes: "missões história capítulos prólogo lista ordem story missions chapter walkthrough spoiler",
  contatos: "contatos personagens secundários side missions strangers freaks estranhos receptador fence vender",
  dinheiro: "dinheiro grana money ganhar rápido assalto banco cofre joalheria carros vender buckme poupança",
  atributos: "habilidades atributos stats força strength cardio stamina fôlego foco focus vida academia treino perfil criminal",
  atividades: "atividades corridas drones estande tiro meditação pesca peixes golfe sinuca bilhar fliperama arcade acrobacias desafios",
  lojas: "lojas garagens propriedades comprar casa ammu-nation roupas tatuagem pay n spray oficina mod shop imóveis",
  dicas: "dicas iniciantes truques tips tricks começar polícia fast travel táxi combustível",
};
P.extra.push({ url: G, title: "Guia do jogador · Leonidapedia", text: "guia do jogador como jogar ajuda detonado " + Object.values(KW).join(" ") });
/* texto calculado na hora da busca: contatos e atividades dependem de plat.js, que carrega depois */
Object.entries(SUB).forEach(([k, [t, d]]) => P.extra.push({ url: G + "/" + k, title: t + " · Guia do jogador", get text() { return d + " " + KW[k] + " " + ITEMS().filter((i) => i.u === k).map((i) => i.t + " " + (k === "missoes" ? "" : i.d)).join(" "); } }));
/* entradas finas para quem procura um nome exato */
[["Garagens: preços e vagas", "lojas", "garagem garage Vice City Real Estate Little Boxes " + GAR.map((g) => g[0]).join(" ")], [`Meditação: os ${MED.length} pontos`, "atividades", "meditar meditation Positive Mental Attitude " + MED.map((m) => m[0] + " " + m[1]).join(" ")], [`Drones Top Fun: ${DRONE.length} locais`, "atividades", "drone race corrida " + DRONE.join(" ")], ["Perfil criminal", "atributos", "Professional Hardened Violent Psycho Irredeemable polícia"]]
  .forEach(([t, k, x]) => P.extra.push({ url: G + "/" + k, title: t, text: x }));
}
}
