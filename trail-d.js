/* Trilha D: bicos, contratos e linhas de missão (Pete, Moses, Randy, Bret, Billy, Andy, Dunk, Kingpin, Mile Zero).
   Autores (apelidos, o "Despachante", o ex-funcionário do boliche) são personagens fictícios.
   Pistas, lugares, códigos, valores e troféus vêm dos guias listados no rodapé de cada página. */
{
const K = window.LEO_TRAILKIT;
const { esc, A, X, site, T, SRC, srcList, FICTION, THREADS, USERS, POSTS, ADS, mapA, pin, gate, locked, page, post, addMyst } = K;

/* ---------------- fontes ---------------- */
const PPX_TROF = ["PowerPyx: guia de troféus", "https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/"];
Object.assign(SRC, {
  d_pete: [["PowerPyx: The Last Mile: Passing the Torch", "https://www.powerpyx.com/gta-6-the-last-mile-passing-the-torch-recover-petes-plane-walkthrough/"], ["GTABase: The Last Mile: Passing the Torch", "https://www.gtabase.com/gta-6/strangers/the-last-mile-passing-the-torch"], ["PowerPyx: The Last Mile: Backseat Pilot", "https://www.powerpyx.com/gta-6-the-last-mile-backseat-pilot-deliver-packages-walkthrough/"], ["GTABase: The Last Mile: Backseat Pilot", "https://www.gtabase.com/gta-6/strangers/the-last-mile-backseat-pilot"], PPX_TROF],
  d_moses: [["PowerPyx: Steal Vehicles for Moses", "https://www.powerpyx.com/gta-6-steal-vehicles-for-moses-walkthrough/"], ["GTABase: Moses (missão)", "https://www.gtabase.com/gta-6/missions/moses"], PPX_TROF],
  d_randy: [["PowerPyx: Randy's Wish List", "https://www.powerpyx.com/gta-6-randys-wish-list-car-locations-walkthrough"], ["GTABase: Randy's Wish List", "https://www.gtabase.com/gta-6/strangers/randys-wish-list"], PPX_TROF],
  d_bret: [["PowerPyx: Bret's Target Decks", "https://www.powerpyx.com/gta-6-all-brets-target-decks-locations-brets-hunts/"], ["GTABase: Veteran Hunted", "https://www.gtabase.com/gta-6/strangers/veteran-hunted"], PPX_TROF],
  d_billy: [["PowerPyx: Thrillbillies", "https://www.powerpyx.com/gta-6-thrillbillies-check-out-the-mud-club-walkthrough/"], ["GTABase: Hometown Heroes", "https://www.gtabase.com/gta-6/strangers/hometown-heroes"], PPX_TROF],
  d_andy: [["PowerPyx: Climbing the Cellerichain", "https://www.powerpyx.com/gta-6-climbing-the-cellerichain-walkthrough/"], ["GTABase: Climbing the Cellerichain", "https://www.gtabase.com/gta-6/strangers/climbing-the-cellerichain"], ["GTABase: Puff Puff Pass", "https://www.gtabase.com/gta-6/strangers/puff-puff-pass"], PPX_TROF],
  d_dunk: [["GTABase: Dunk's Robbery Tips", "https://www.gtabase.com/gta-6/strangers/dunks-robbery-tips"], ["KeenGamer: receptadores", "https://www.keengamer.com/articles/guides/how-to-fence-stolen-goods-in-gta-6-all-fence-locations-and-marked-bills/"]],
  d_king: [["PowerPyx: Hit Kingpin Bowling", "https://www.powerpyx.com/gta-6-hit-kingpin-bowling-walkthrough/"], ["GTABase: Hit Kingpin Bowling", "https://www.gtabase.com/gta-6/strangers/hit-kingpin-bowling"], PPX_TROF],
  d_tank: [["PowerPyx: tanque militar", "https://www.powerpyx.com/gta-6-military-tank-location/"], ["games.gg: tanque e troféu", "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-military-tank-how-to-get-challenging-tank-trophy/"], PPX_TROF],
});
const foot = (cls, ...keys) => `<footer class="${cls}"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(...keys)}</footer>`;
const sp = (title, html) => `<details class="trl-sp"><summary>Contém spoilers: ${title}</summary>${html}</details>`;

/* ---------------- mistérios ---------------- */
addMyst({ id: "d025", lcf: ["LCF-025"], name: "A última milha", short: "Pete", start: "leonidaoculta.lnd/t/aviao-do-pete", keys: {
  d025_1: ["Na mesa do quarto dos fundos do hangar: o rifle Pete's KZ-59.", "leonidaoculta.lnd/t/aviao-do-pete"],
  d025_2: ["O cofre do Pete abriu com 3718. Depois vêm as 7 entregas de hidroavião.", "quadrodebicos.lnd/pete"] } });
addMyst({ id: "d027", lcf: ["LCF-027"], name: "A lista de Moses", short: "Moses", start: "quadrodebicos.lnd/moses", keys: {
  d027_1: ["O segundo pedido do Moses foi um Karin Futo.", "quadrodebicos.lnd/moses"],
  d027_2: ["O galpão do Vamos, perto de Grayson, abriu com 2727.", "quadrodebicos.lnd/moses"] } });
addMyst({ id: "d028", lcf: ["LCF-028"], name: "A lista de Randy", short: "Randy", start: "quadrodebicos.lnd/randy", keys: {
  d028_1: ["A lista do Randy abre depois de entregar o Zorrusso.", "quadrodebicos.lnd/randy"],
  d028_2: ["Banshee pela vitrine do showroom: troféu Capital Offense.", "quadrodebicos.lnd/randy"] } });
addMyst({ id: "d029", lcf: ["LCF-029"], name: "O legado de Bret", short: "Bret", start: "killtelligence.lnd", keys: {
  d029_1: ["O rifle que o Bret dá: Killtelligence SM-69.", "killtelligence.lnd"],
  d029_2: ["O primeiro cartão do Bret pede White Tail (corça e cervo).", "killtelligence.lnd/cartoes"] } });
addMyst({ id: "d035", lcf: ["LCF-035"], name: "Lama, motos e a gangue de Billy", short: "Billy", start: "thrillbillymudclub.lnd", keys: {
  d035_1: ["A locadora de motos do Mud Club: Roostere's Rentals.", "thrillbillymudclub.lnd"],
  d035_2: ["Quem embosca a turma do Billy na pista: a gangue Final Chapter.", "leonidaoculta.lnd/t/golpes-do-billy"] } });
addMyst({ id: "d036", lcf: ["LCF-036"], name: "O culto do vape", short: "Cellerica", start: "cellerica.lnd", keys: {
  d036_1: ["O produto do kit de boas-vindas da Cellerica: o Manifestick.", "cellerica.lnd/membro"],
  d036_2: ["Cecilia chama Lucia ao armazém da Paper Boys, em Belville.", "apagaramtudo.lnd/escada-cellerica"] } });
addMyst({ id: "d038", lcf: ["LCF-038"], name: "As dicas de Dunk", short: "Dunk", start: "quadrodebicos.lnd/dunk", keys: {
  d038_1: ["O esconderijo de Lost Vista tinha comprimidos.", "quadrodebicos.lnd/dunk"] } });
addMyst({ id: "d039", lcf: ["LCF-039"], name: "Strike no Kingpin", short: "Kingpin", start: "kingpinbowling.lnd", keys: {
  d039_1: ["Na mesa de sinuca do Kingpin: a espingarda Gutterball Moreland 850.", "kingpinbowling.lnd"],
  d039_2: ["O cofre do escritório do Kingpin: 0300 (ou bomba adesiva).", "kingpinbowling.lnd/escritorio"] } });
addMyst({ id: "d040", lcf: ["LCF-040"], name: "Calor dentro do Rhino", short: "Mile Zero", start: "leonidaoculta.lnd/t/tanque-mile-zero", keys: {
  d040_1: ["Os tanques da Mile Zero Air Station são Rhinos.", "apagaramtudo.lnd/mile-zero"] } });

/* ======================================================================
   FÓRUM · leonidaoculta.lnd (tópicos novos)
   ====================================================================== */
Object.assign(USERS, {
  hangar_nove: ["#455a64", "Membro", 64, "Waning Sands"],
  lama_nos_dentes: ["#8d6e63", "Membro", 133, "Kelly County"],
  trailer_83: ["#827717", "Novato", 11, "Port Gellhorn"],
  vigia_de_radar: ["#37474f", "Membro", 298, "Goose Key"],
});
THREADS["aviao-do-pete"] = {
  t: "Piloto velho me ligou depois de “Pool Day” (Sundown)", board: "Bicos e contratos", by: "hangar_nove", n: 3, src: "d_pete",
  k: "Pilot Pete piloto avião hangar Sundown Private Airfield Leonard County The Last Mile última milha Passing the Torch cofre porta vermelha KZ-59 entregas pacotes Jason capítulo 4",
  html: () => post("hangar_nove", "26 nov 2026, 19:05", `<p>Jogando de <b>Jason</b>, capítulo 4, logo depois de <b>Pool Day</b>: um tal de <b>Pilot Pete</b> me ligou. Marcou a <b>Sundown Private Airfield</b>, em Leonard County.</p><p>No hangar tem uma <b>porta vermelha</b> que dá num quarto dos fundos.</p>`, `<p class="lof-act">${mapA("Sundown Private Airfield", "📍 Sundown Private Airfield no mapa")} ${pin("Pete: Sundown Private Airfield; porta vermelha no hangar, quarto dos fundos")}</p>`)
    + post("gator_de_pijama", "26 nov 2026, 19:40", `<p>Entrei nesse quarto. Em cima da mesa tem uma arma única, com o nome do Pete. É colecionável. Alguém lembra o nome exato?</p>`)
    + (T.has("d025_1") ? post("hangar_nove", "26 nov 2026, 20:12", `<p>É o <b>Pete's KZ-59</b>, um fuzil de assalto. No mesmo quarto tem um <b>cofre</b>. O Despachante já pôs a ficha inteira no ${A("quadrodebicos.lnd/pete", "Quadro de Bicos")}, com o resto do serviço.</p>`, `<p class="lof-act">${A("quadrodebicos.lnd/pete", "Ficha do Pete no Quadro de Bicos →")}</p>`)
      : gate({ key: "d025_1", q: "Qual é o nome da arma em cima da mesa?", ans: ["Pete's KZ-59", "KZ-59", "KZ59", "Pete's KZ-59 Assault Rifle"], ph: "Nome da arma", btn: "Responder", err: "Não é essa. Volte ao quarto dos fundos do hangar." }) + `<p class="lof-hidden">1 resposta oculta.</p>`),
};
THREADS["golpes-do-billy"] = {
  t: "O último trampo do Billy (Hometown Heroes): quem eram aqueles caras?", board: "Bicos e contratos", by: "lama_nos_dentes", n: 3, src: "d_billy",
  k: "Billy Thrillbilly Mud Club Hometown Heroes golpe autódromo raceway emboscada gangue fábrica de açúcar sugar factory The Impaler viatura Lone Rider",
  html: () => post("lama_nos_dentes", "27 nov 2026, 22:30", `<p>Depois de <b>The Impaler</b>, esperem uns dias do jogo: o Billy manda mensagem e o serviço novo aparece marcado no <b>Thrillbilly Mud Club</b>. É o <b>Hometown Heroes</b>, “o maior trabalho que a turma já planejou”.</p><p>O Billy vai na viatura que vocês roubaram em The Impaler e a gente segue os motoqueiros até o <b>autódromo</b>. Lá fomos emboscados por uma gangue. Quem era?</p>`, `<p class="lof-act">${mapA("Thrillbilly Mud Club", "📍 Thrillbilly Mud Club")} ${A("thrillbillymudclub.lnd", "Site do clube →")}</p>`)
    + post("trailer_83", "27 nov 2026, 23:02", `<p>O GTABase põe essa missão no <b>capítulo 3</b> e chama de terceira missão do Billy, mas no mesmo texto fala em “quinto e último trabalho”. Pela lista de missões do guia de troféus da PowerPyx, é a quinta: Thrillbillies, Twist Wrist, Smash, Grab, Mall Rats, The Impaler e Hometown Heroes.</p>`)
    + (T.has("d035_2") ? post("lama_nos_dentes", "28 nov 2026, 00:15", `<p>Era a <b>Final Chapter</b>, o mesmo clube de motoqueiros que guarda a Nightblade que o ${A("quadrodebicos.lnd/moses", "Moses pede")} em Ambrosia.</p>`,
      sp("como termina o Hometown Heroes", `<ol><li>Como <b>Lucia</b>, de moto atrás do Billy, entre a pé no <b>escritório da pista</b> e esvazie o cofre.</li><li>Proteja o Billy da emboscada da Final Chapter.</li><li>O controle passa para o <b>Jason</b>: dirija até a <b>fábrica de açúcar</b>, ache a Lucia no andar de cima e saia atirando.</li><li>Na divisão do dinheiro você fica com <b>US$ 10.000</b>.</li></ol><p>Fim da história do Billy e troféu <b>The Lone Rider</b> (bronze, “Complete the final mission for Billy”). Ele <b>não</b> conta para Strangers &amp; Freaks.</p>`))
      : gate({ key: "d035_2", q: "Qual gangue armou a emboscada na pista?", ans: ["Final Chapter", "The Final Chapter"], ph: "Nome da gangue", btn: "Responder", err: "Não foram eles. Olhe de novo as jaquetas na emboscada." }) + `<p class="lof-hidden">1 resposta oculta.</p>`),
};
THREADS["esconderijos-kelly"] = {
  t: "Um tal de Dunk compra o que a gente acha nos trailers", board: "Bicos e contratos", by: "trailer_83", n: 2, src: "d_dunk",
  k: "Dunk receptador fence trailer Port Gellhorn esconderijo stash Kelly County Scattered Pines Lost Vista crystal comprimidos Dunk's Robbery Tips",
  html: () => post("trailer_83", "25 nov 2026, 17:48", `<p>Tem um traficante pequeno em Port Gellhorn, o <b>Dunk</b>, que sabe de uns esconderijos de droga em Kelly County e compra o que você achar. O trailer dele aparece no mapa.</p>`, `<p class="lof-act">${mapA("Dunk's Trailer", "📍 Trailer do Dunk")} ${pin("Dunk: trailer em Port Gellhorn, compra o que achar nos esconderijos")}</p>`)
    + post("gator_de_pijama", "25 nov 2026, 18:20", `<p>As dicas dele estão no mapa: passe o cursor em cima de cada uma para ler a pista. O Despachante montou a ficha no ${A("quadrodebicos.lnd/dunk", "Quadro de Bicos")}. Aviso: o guia do GTABase chama o Dunk de “um dos piores receptadores de Leonida”.</p>`, `<p class="lof-act">${A("quadrodebicos.lnd/dunk", "Ficha do Dunk →")}</p>`),
};
THREADS["tanque-mile-zero"] = {
  t: "Tanque destrancado numa base militar no fim do mapa??", board: "Lugares proibidos", by: "vigia_de_radar", n: 3, src: "d_tank",
  k: "tanque militar tank Rhino base militar Mile Zero Air Station Goose Key Mariana County ilha sudoeste salto de dublê Challenging Tank troféu blindado",
  html: () => post("vigia_de_radar", "24 nov 2026, 02:11", `<p>Ilha na <b>ponta sudoeste</b> do mapa, Mariana County: <b>Mile Zero Air Station</b>. Tem blindados parados no <b>sul da base</b> e ninguém trancou nada.</p>`, `<p class="lof-act">${mapA("Mile Zero Air Station", "📍 Mile Zero Air Station no mapa")} ${pin("Mile Zero Air Station: ilha no sudoeste (Mariana County); tanques no sul da base")}</p>`)
    + post("mare_baixa", "24 nov 2026, 02:40", `<p>Dá para entrar pelo <b>portão</b> ou pelo <b>salto de dublê ao lado da entrada sudeste</b>, que passa por cima da cerca. Um guia também fala em entrar de paraquedas.</p>`)
    + post("pantano_fm", "24 nov 2026, 03:05", `<p>A Vigia Noturna escreveu sobre essa base, com o que acontece quando você entra num deles: ${A("apagaramtudo.lnd/mile-zero", "apagaramtudo.lnd/mile-zero")}.</p>`),
};

/* ======================================================================
   BLOG · apagaramtudo.lnd (posts novos)
   ====================================================================== */
POSTS["mile-zero"] = { t: "A base que ninguém tranca", d: "25 de novembro de 2026", need: null, src: "d_tank",
  k: "Mile Zero Air Station base militar tanque Rhino Challenging Tank Kinda hot in these Rhinos estrelas procurado Goose Key",
  body: () => `<p>No fim do mundo, numa ilha na <b>borda sudoeste</b> de Leonida, em Mariana County, fica a <b>Mile Zero Air Station</b>. Eles deixam os tanques estacionados no <b>sul da base</b>, perto dos hangares e bunkers, com as escotilhas abertas. Um guia cita um segundo grupo mais adiante na pista, atrás dos prédios, perto de um hangar grande com helicópteros na frente.</p>
    <p><b>Como entrar:</b> pelo portão, ou pelo salto de dublê ao lado da entrada sudeste. Ignore o blindado de transporte (um guia o chama de <b>Hainers APC</b>) e vá no do canhão grande.</p>
    <p><b>O preço:</b> aqui os guias discordam. A PowerPyx diz que pegar o tanque dá <b>3 estrelas</b> na hora. O games.gg fala em perseguição de <b>5 estrelas</b>, podendo chegar a 6, e diz que o tanque tem rastreador. E não adianta sonhar: ele <b>não cabe na garagem</b>.</p>
    <p class="apz-act">${mapA("Mile Zero Air Station", "📍 Mile Zero no mapa", "apz-map")} ${pin("Mile Zero: tanques no sul da base; portão ou salto de dublê na entrada sudeste")}</p>
    ${T.has("d040_1") ? `<p class="apz-next">Rhino. Até o nome do troféu brinca com isso: <b>Challenging Tank</b> (bronze), descrição “Kinda hot in these Rhinos”. A PowerPyx, na página do tanque, diz que só roubar já desbloqueia. O guia de troféus da mesma PowerPyx e o games.gg dizem para entrar e <b>atirar em inimigos de dentro do tanque</b> até aparecer. Faça os dois e pronto.</p><p>Quem gosta de lugar proibido também vai gostar do ${A("leonidaoculta.lnd/t/marbelle", "hotel tapado de Crosstown")}.</p>`
    : gate({ key: "d040_1", cls: "apz-gate", q: "Entre num deles. Que nome o jogo dá a esse tanque?", ans: ["Rhino", "Rhinos"], ph: "Modelo do tanque", btn: "Conferir", err: "Não é esse. Olhe o nome quando entrar no tanque." })}` };
POSTS["escada-cellerica"] = { t: "A escada que só sobe", d: "29 de novembro de 2026", need: "d036_1", src: "d_andy",
  lockMsg: `Post protegido. Entre primeiro na ${A("cellerica.lnd", "área do membro da Cellerica")}.`,
  k: "Cellerica culto vape Manifestick Andy Cecilia Felix Bailey Paper Boys armazém Belville Puff Puff Pass Road to Rehabilitation pirâmide",
  body: () => `<p>Uma amiga de infância da Lucia, a <b>Andy</b>, entrou para a <b>Cellerica</b>. Vende vape (os <b>Manifesticks</b>), tem mentora (a “pillar” dela se chama <b>Bailey</b>), tem kit de boas-vindas, tem taxa. A própria Lucia pergunta, de brincadeira, se aquilo é uma seita. Eu não estaria brincando.</p>
    <p>Depois das entregas vêm <b>Pay the Cellerica Fee</b> (a taxa), <b>Peach!</b> (a iniciação) e <b>Read the Label</b>, em que é preciso recuperar a van da Cellerica. Aí chega uma mensagem da chefona, a <b>Cecilia</b>, chamando a Lucia a um <b>armazém em Belville</b> para “resolver um problema”.</p>
    <p class="apz-act">${mapA("Cellerica Campus", "📍 Campus da Cellerica", "apz-map")} ${pin("Cellerica: depois de Read the Label, Cecilia chama Lucia a um armazém em Belville")}</p>
    ${T.has("d036_2") ? `<p class="apz-next">Paper Boys. ${mapA("Paper Boys Paper Company Warehouse", "📍 Armazém da Paper Boys", "apz-map")}</p>
    ${sp("o que tem dentro do armazém (Puff Puff Pass)", `<ol><li>O <b>Felix</b>, mordomo da Cecilia, mostra a linha de produção. Os Manifesticks são misturados com <b>crack</b>.</li><li>Numa sala trancada lá em cima está a Andy. Ela roubou a van porque estava atrasada nos pedidos e precisava de dinheiro. A Cecilia manda a Lucia <b>matar a Andy</b>.</li><li>A Lucia recusa. Proteja a Andy dos membros e limpe o prédio.</li><li>Vá até a <b>mansão da Cecilia</b>: porta da direita no saguão, escada acima, quarto no fim do corredor. A Cecilia de verdade não lembra em nada as videochamadas retocadas por IA. Ela parte para cima: atire rápido.</li><li>Andy, Bailey e Felix decidem manter o negócio, tirando os clientes da droga aos poucos.</li></ol><p>Recompensa: <b>US$ 10.000</b> e a taxa de iniciação de <b>US$ 5.000</b> de volta (GTABase). Troféu oculto <b>Road to Rehabilitation</b> (bronze, “Complete the final mission for Andy”). A linha da Andy é só da Lucia e não conta para Strangers &amp; Freaks.</p>`)}`
    : gate({ key: "d036_2", cls: "apz-gate", q: "Qual é o nome do armazém para onde a Cecilia chama a Lucia?", ans: ["Paper Boys", "Paper Boys Paper Company", "Paper Boys Warehouse"], ph: "Nome no armazém", btn: "Conferir", err: "Não é esse nome. Leia a mensagem da Cecilia de novo." })}` };

/* ======================================================================
   CLASSIFICADOS · classificadosvc.lnd (anúncios novos: trabalhos reais do jogo)
   ====================================================================== */
ADS.push(() => ({ cat: "Procura-se", t: "PROCURA-SE: carros da lista de desejos do Randy", b: `Depois da missão <b>Clonin' Keys, Makin' Gs</b> (capítulo 3), o <b>Randy</b>, de Balsero, paga por carros de luxo específicos. A lista fica no mapa, na seção de assaltos (ícone de saco de dinheiro). Carro amassado vale menos.`, act: A("quadrodebicos.lnd/randy", "Ficha completa no Quadro de Bicos →", "cvc-l"), src: "d_randy", k: "Randy wish list lista de desejos carros de luxo Balsero showroom Zorrusso" }));
ADS.push(() => ({ cat: "Procura-se", t: "Oficina em Port Gellhorn encomenda veículos", b: `Depois de <b>Daily Driver</b> (capítulo 2), o <b>Moses</b> manda pedidos de veículos específicos, um de cada vez, para entregar na oficina dele em Port Gellhorn. Valor fixo por pedido, com bônus se o veículo chegar inteiro.`, act: A("quadrodebicos.lnd/moses", "Ficha no Quadro de Bicos →", "cvc-l"), src: "d_moses", k: "Moses oficina Port Gellhorn encomenda veículos Steal Vehicles for Moses Yosemite Futo Hellion Bandito Vamos Nightblade" }));
ADS.push(() => ({ cat: "Eventos", t: "Corrida de terra no Thrillbilly Mud Club", b: `Na missão <b>Coffee Break</b> (capítulo 2), o Wyman comenta as corridas de terra do <b>Thrillbilly Mud Club</b>, em Kelly County. Depois disso o clube aparece no mapa. Na entrada há uma barraca de lembranças.`, act: `${mapA("Thrillbilly Mud Club", "📍 Mud Club")} ${A("thrillbillymudclub.lnd", "Site do clube →", "cvc-l")}`, src: "d_billy", k: "corrida de terra motocross dirt bike Thrillbilly Mud Club Kelly County Billy" }));

/* ======================================================================
   QUADRO DE BICOS · quadrodebicos.lnd — mural de serviços por fora
   ====================================================================== */
const QB = {
  pete: { t: "A última milha", who: "Pilot Pete", where: "Sundown Private Airfield, Leonard County", req: "Capítulo 4, depois de Pool Day · só Jason", pay: "US$ 12.000, depois US$ 20.000 por serviço", src: "d_pete" },
  moses: { t: "Encomendas da oficina", who: "Moses", where: "Oficina em Port Gellhorn", req: "Capítulo 2, depois de Daily Driver · Jason ou Lucia", pay: "US$ 1.400 a US$ 6.310 por veículo", src: "d_moses" },
  randy: { t: "A lista de desejos", who: "Randy", where: "Showroom em Balsero, Vice City", req: "Capítulo 3, depois de Clonin' Keys, Makin' Gs · Jason ou Lucia", pay: "US$ 3.150 a US$ 20.200 por carro", src: "d_randy" },
  dunk: { t: "Dicas de esconderijo", who: "Dunk", where: "Trailer em Port Gellhorn", req: "Capítulo 2 ou 3 (os guias divergem)", pay: "Paga pouco pelo que você acha", src: "d_dunk" },
};
const QB_OUT = [
  { url: "killtelligence.lnd", t: "Cartões de caça", who: "Bret", where: "Killtelligence Provisions, Mount Kalaga", req: "Capítulo 2, depois de Veteran Hunted · só Jason" },
  { url: "kingpinbowling.lnd", t: "O boliche dos Kolt", who: "Lucia sugere", where: "Kingpin Bowling, Port Gellhorn", req: "Capítulo 2, depois de Coffee Break" },
  { url: "thrillbillymudclub.lnd", t: "A turma do Billy", who: "Billy", where: "Thrillbilly Mud Club, Kelly County", req: "Capítulo 2, depois de Coffee Break" },
];
const qbHead = `<header class="td-qb-head"><a data-href="quadrodebicos.lnd" href="#" class="td-qb-logo">QUADRO <b>DE</b> BICOS</a><p>Trabalho por fora em Leonida. Quem lista é o Despachante; quem paga é quem pediu.</p></header>`;
const qbCard = (url, x) => `<article class="td-qb-card">${A(url, `<p class="td-qb-who">${esc(x.who)}</p><h2>${esc(x.t)}</h2>`)}<dl><dt>Onde</dt><dd>${esc(x.where)}</dd><dt>Requisito</dt><dd>${esc(x.req)}</dd>${x.pay ? `<dt>Pagamento</dt><dd>${esc(x.pay)}</dd>` : ""}</dl><p class="td-qb-go">${A(url, "Abrir ficha →")}</p></article>`;
const qbFicha = (id, body) => { const x = QB[id]; return `<article class="td-qb-ficha"><p class="td-qb-crumb">${A("quadrodebicos.lnd", "Quadro")} › ${esc(x.who)}</p><h1>${esc(x.t)}</h1><dl class="td-qb-meta"><dt>Contato</dt><dd>${esc(x.who)}</dd><dt>Onde</dt><dd>${esc(x.where)}</dd><dt>Requisito</dt><dd>${esc(x.req)}</dd><dt>Pagamento</dt><dd>${esc(x.pay)}</dd></dl>${body}</article>`; };
const QBF = {
  pete: () => `<p>O <b>Pilot Pete</b> (Pete Wozniak, segundo a lista de personagens do guia de troféus da PowerPyx) liga para o Jason no começo do capítulo 4, pouco depois de <b>Pool Day</b>. No GTABase, dois comentários dizem que a ligação veio no capítulo 3.</p>
    <h2>Parte 1 · The Last Mile: Passing the Torch</h2>
    <ol><li>No hangar da <b>Sundown Private Airfield</b>, passe pela porta vermelha até o quarto dos fundos. ${mapA("Sundown Private Airfield", "📍 Sundown")}</li>
    <li>${T.has("d025_1") ? "Pegue o <b>Pete's KZ-59</b> da mesa." : `Pegue a arma única da mesa. ${A("leonidaoculta.lnd/t/aviao-do-pete", "Qual é? O fórum discute.")}`}</li>
    <li>Abra o cofre do mesmo quarto.</li></ol>
    ${!T.has("d025_1") ? locked(`O resto da ficha está guardado. Primeiro diga no ${A("leonidaoculta.lnd/t/aviao-do-pete", "fórum")} qual arma estava na mesa.`)
    : T.has("d025_2") ? `<p class="td-qb-ok">Cofre aberto com <b>3718</b>.</p>
    <ol start="4"><li>Entre no avião do Pete e passe por cima dos <b>três pontos de entrega</b> marcados, apertando o botão de soltar (X no PlayStation, A no Xbox) em cada um.</li>
    <li>Pouse na <b>pista ao sul de Port Gellhorn</b>, pare perto do hangar e desça. O Pete manda <b>US$ 12.000</b> pelo BuckMe.</li></ol>
    <h2>Parte 2 · The Last Mile: Backseat Pilot</h2>
    <p>Cerca de meio dia do jogo depois, chega mensagem do Pete. O hidroavião está num hangar da <b>Wild Hog Airfield</b>, no lado oeste de Port Gellhorn. ${mapA("Wild Hog Airfield", "📍 Wild Hog Airfield")}</p>
    <ul><li>Pouse na água perto do fornecedor.</li><li>Solte os pacotes nos <b>7 pontos de entrega</b>. O prazo é de <b>2 horas do jogo</b>, e o GTABase diz que a devolução do avião também conta.</li><li>Fuja dos <b>círculos vermelhos</b> do mapa: dão nível de procurado e fazem perder tempo. O GTABase diz que é a Guarda Costeira.</li><li>Devolva o avião ao hangar de onde saiu. O GTABase diz que o Pete desconta se você não devolver.</li></ul>
    <p>Pagamento: <b>US$ 20.000</b> com tudo entregue no prazo.</p>
    <h2>Depois</h2><p>Vem <b>Pete's Deliveries</b>, em 3 partes, ligada à Southpoint Airfield ${mapA("Southpoint Airfield", "📍 Southpoint")}. O GTABase diz que os serviços de entrega pagam US$ 20.000 cada.</p>
    <p class="td-qb-trophy">🏆 O Pete não tem troféu próprio, mas a linha dele está na lista da PowerPyx das que contam para <b>Strangers &amp; Freaks</b> (prata, “Complete 8 mission strands for strangers across the state of Leonida”).</p>`
    : `${gate({ key: "d025_2", cls: "td-qb-gate", q: "O cofre do quarto dos fundos tem uma combinação de 4 dígitos. Qual é?", ans: ["3718"], ph: "····", btn: "Abrir a ficha", err: "Combinação errada. O cofre está no mesmo quarto da arma." })}<p>${pin("Pete: cofre no quarto dos fundos do hangar, combinação de 4 dígitos")}</p>`}`,
  moses: () => `<p>Os pedidos chegam por mensagem, <b>um de cada vez</b>: o próximo só aparece depois que você entrega o anterior na oficina do <b>Moses</b> (Moses Watkins, na lista de personagens da PowerPyx), em Port Gellhorn. Cada veículo paga um valor fixo, com bônus se chegar em bom estado. Só a PowerPyx lista os seis pedidos. O GTABase cobre a missão de apresentação na oficina.</p>
    <h2>Pedido 1 · Declasse Yosemite 1500</h2><p>O Moses diz que tem um em “Bastion St.”. Procure no bairro do sudoeste de Port Gellhorn: a picape está sendo rebocada de uma entrada de garagem na parte leste da área. <b>US$ 1.850.</b></p>
    ${T.has("d027_1") ? `<h2>Pedido 2 · Karin Futo</h2><p>“Num depósito nas docas de Draper Island”: garagem na ponta oeste de um prédio da borda sul da ilha, com entrada por uma porta do lado norte. <b>US$ 1.500.</b></p>
    <h2>Pedido 3 · Annis Hellion</h2><p>Parado numa casa da “Orchard Avenue”, na entrada da casa no centro da área de busca, bairro sul de Port Gellhorn. <b>US$ 1.400.</b></p>
    <h2>Pedido 4 · BF Bandito</h2><p>O carro prateado entre os off-road que rodam o <b>Buckskin Swamp</b>, no sudeste de Kelly County. <b>US$ 3.350.</b> ${mapA("Buckskin Swamp", "📍 Buckskin Swamp")}</p>
    <h2>Pedido 5 · Declasse Vamos</h2><p>Um Vamos “envenenado” em Grayson: fica num <b>galpão</b> a leste de uma casa a nordeste de Grayson. A porta lateral tem teclado e não dá para arrombar. A senha está em <b>placas dentro do trailer principal</b>. <b>US$ 4.200.</b></p>
    ${T.has("d027_2") ? `<p class="td-qb-ok">Galpão aberto com <b>2727</b>.</p>
    <h2>Pedido 6 · Western Nightblade</h2><p>A moto está com o clube de motoqueiros <b>Final Chapter</b>, em Ambrosia: prédio central de garagens da operação ilegal deles, no andar de baixo. <b>US$ 6.310.</b> A mesma gangue aparece no ${A("leonidaoculta.lnd/t/golpes-do-billy", "último trampo do Billy")}.</p>
    <p>Depois vem <b>Collect Moses' Gift</b>.</p>
    <p class="td-qb-trophy">🏆 A linha do Moses <b>não</b> conta para Strangers &amp; Freaks. O troféu ligado à oficina dele é outro: <b>On the Spot</b> (bronze), registrar 10 veículos no app Scooter Bros. No começo ele só aceita veículos sem rastreador.</p>`
    : `${gate({ key: "d027_2", cls: "td-qb-gate", q: "Qual é a senha do teclado do galpão?", ans: ["2727"], ph: "····", btn: "Conferir", err: "Não abriu. Leia as placas dentro do trailer principal." })}<p>${pin("Moses 5: Vamos num galpão a NE de Grayson; senha nas placas do trailer principal")}</p>`}`
    : `${gate({ key: "d027_1", cls: "td-qb-gate", q: "Entregou o Yosemite? Qual foi o segundo veículo que o Moses pediu?", ans: ["Karin Futo", "Futo"], ph: "Modelo", btn: "Conferir", err: "Não foi esse. Veja a mensagem que o Moses mandou depois da entrega." })}<p>${pin("Moses 1: Yosemite 1500 em Bastion St., sudoeste de Port Gellhorn")}</p>`}`,
  randy: () => `<p>O <b>Randy</b> (Randy Kozlov, na lista de personagens da PowerPyx) tem um showroom em <b>Balsero</b>. A PowerPyx diz que fica ao sul de um posto onde dá para consertar veículos. A lista abre depois da missão do capítulo 3 <b>Clonin' Keys, Makin' Gs</b>, em que você rouba e entrega o primeiro carro dele.</p>
    ${T.has("d028_1") ? `<p>Acompanhe a lista no mapa, na seção de assaltos (ícone de saco de dinheiro), em “Randy's Wish List”. Os carros pedidos costumam ter <b>rastreador avançado</b>: entregue rápido. Dano reduz o pagamento e carro inteiro dá bônus.</p>
    <p class="td-qb-warn">O GTABase lista 15 carros. A PowerPyx lista 16, porque conta o Zorrusso entregue na missão. Valores aproximados, da PowerPyx:</p>
    <ul class="td-qb-list">${[["Pegassi Vitello", "Waning Sands, Leonard County", "17.150"], ["Pegassi Infernus", "Crosstown, pátio da polícia", "15.600"], ["Buckingham Windsor Drop", "Bayside, concessionária", "7.100"], ["Pegassi Toros", "Southside", "13.250"], ["Pegassi Tempesta", "Rialto Islands (Vespucci Island)", "16.300"], ["Ascot Paragon", "Bayside, concessionária", "14.755"], ["Ocelot Jugular", "Belville, Leonard County", "9.650"], ["Buckingham Jubilee", "Bayside, concessionária", "15.650"], ["Grotti Itali RSX", "Bayside, concessionária", "16.600"], ["Pfister Growler", "Southside", "12.100"], ["Bravado Gauntlet Hellfire", "Capri, Mariana County", "9.200"], ["Piccia Furia", "Rialto Islands (Vespucci Island)", "20.200"], ["Benefactor Dubsta", "Bayside, concessionária", "5.650"], ["Bravado Banshee", "Southside", "3.150"], ["Gallivanter Baller ST-D", "Rialto Islands (Casanova Island)", "20.200"]].map(([n, w, v]) => `<li><b>${n}</b><span>${w}</span><i>US$ ${v}</i></li>`).join("")}</ul>
    ${T.has("d028_2") ? `<p class="td-qb-ok">Isso: <b>Capital Offense</b>. A PowerPyx escreve “Capitol Offense” e só diz que sai com o Banshee; o GTABase explica que é atravessando a vitrine do showroom com ele.</p>
    <p>Depois da lista, a linha do Randy segue com <b>Dale Mamba</b>, <b>Mansion Thrax</b>, <b>Delivery Day</b> e <b>Collect the Tempesta</b>.</p>
    <p class="td-qb-trophy">🏆 <b>Supply &amp; Demand</b> (bronze, “Complete the final mission for Randy”) sai na última missão, Delivery Day. A linha do Randy <b>não</b> conta para Strangers &amp; Freaks.</p>`
    : gate({ key: "d028_2", cls: "td-qb-gate", q: "Leve o Bravado Banshee ao Randy atravessando a vitrine do showroom. Que troféu aparece?", ans: ["Capital Offense", "Capitol Offense"], ph: "Nome do troféu", btn: "Conferir", err: "Não é esse troféu." })}`
    : `${gate({ key: "d028_1", cls: "td-qb-gate", q: "Que carro você entregou ao Randy na missão que abre a lista?", ans: ["Zorrusso", "Granforma Zorrusso"], ph: "Modelo", btn: "Abrir a lista", err: "Não foi esse. Lembre da missão Clonin' Keys, Makin' Gs." })}`}`,
  dunk: () => `<p>O <b>Dunk</b> (Dunk Porter, na lista de personagens da PowerPyx) é um traficante pequeno de Port Gellhorn que sabe de esconderijos de droga em Kelly County e compra o que você achar. O GTABase põe a missão <b>Dunk's Robbery Tips</b> no capítulo 3. A KeenGamer diz que ele vira receptador já no capítulo 2, pela missão “Slam Dunk”. ${mapA("Dunk's Trailer", "📍 Trailer do Dunk")}</p>
    <p>No mapa, passe o cursor sobre cada dica para ler a pista do Dunk e marque como destino. Chegando perto, use o <b>Focus</b> (L3 + R3).</p>
    <h2>Dica 1 · Scattered Pines</h2><p>Parque de trailers em Port Gellhorn, ao sul de Wild Hog Point. Tem <b>crystal</b> num ponto de traficante: revire os trailers. ${mapA("Wild Hog Point", "📍 Wild Hog Point")}</p>
    <h2>Dica 2 · Lost Vista</h2><p>Parque de trailers em Kelly County. O Dunk não diz em qual trailer está: vá de porta em porta.</p>
    ${T.has("d038_1") ? `<p class="td-qb-ok">Comprimidos, isso.</p>
    <h2>Venda no trailer do Dunk</h2><p>O menu do mapa mostra o valor antes de vender. No guia, as duas primeiras cargas valiam <b>US$ 2.160</b>.</p>
    <h2>Dica 3 · Posto 247</h2><p>O <b>247 Gas Station</b> de Kelly County, perto da divisa com Leonard County, seria ponto de encontro de traficantes de crystal. Revire o posto e venda o crystal ao Dunk.</p>
    <p class="td-qb-warn">O Dunk paga pouco por drogas e joias, e menos ainda por notas marcadas. Joias e notas marcadas valem mais em outros receptadores. Tem joia para vender? O ${A("kingpinbowling.lnd", "relógio do boliche")} é uma.</p>`
    : `${gate({ key: "d038_1", cls: "td-qb-gate", q: "O que estava escondido no trailer de Lost Vista?", ans: ["comprimidos", "pills", "pílulas", "pilulas", "comprimido"], ph: "Uma palavra", btn: "Conferir", err: "Não é isso. Continue de porta em porta em Lost Vista." })}<p>${pin("Dunk: Scattered Pines (crystal) e Lost Vista (trailer desconhecido)")}</p>`}`,
};
site("quadrodebicos.lnd", {
  name: "Quadro de Bicos",
  fav: { bg: "#6b4a2b", fg: "#fff3c4", t: "$", font: "'Barlow Condensed',sans-serif" },
  pages: () => [{ url: "quadrodebicos.lnd", title: "Quadro de Bicos · serviços por fora em Leonida", text: "bicos contratos serviços side jobs trabalho Pete Moses Randy Dunk Bret Billy Kingpin Strangers & Freaks pagamento" },
    { url: "quadrodebicos.lnd/pete", title: "A última milha (Pilot Pete) · Quadro de Bicos", text: "Pilot Pete piloto The Last Mile Passing the Torch Backseat Pilot entregas avião hidroavião cofre Sundown Wild Hog Airfield" },
    { url: "quadrodebicos.lnd/moses", title: "Encomendas do Moses (lista de carros) · Quadro de Bicos", text: "Moses carros veículos encomenda oficina Steal Vehicles for Moses lista veículos Yosemite Futo Hellion Bandito Vamos Nightblade Grayson galpão senha car jobs" },
    { url: "quadrodebicos.lnd/randy", title: "A lista de desejos do Randy · Quadro de Bicos", text: "Randy Wish List lista de desejos carros wishlist Balsero showroom Zorrusso Banshee Capital Offense Supply & Demand" },
    { url: "quadrodebicos.lnd/dunk", title: "As dicas do Dunk · Quadro de Bicos", text: "Dunk Robbery Tips receptador fence esconderijo stash Scattered Pines Lost Vista crystal comprimidos 247 trailer" }],
  render(path) {
    const id = path[0];
    if (id && QBF[id]) return page({ title: QB[id].t + " · Quadro de Bicos", cls: "td-qb-page", html: `<div class="td-qb">${qbHead}${qbFicha(id, QBF[id]())}${foot("td-qb-foot", QB[id].src)}</div>` });
    if (path.length) return null;
    return page({ title: "Quadro de Bicos", cls: "td-qb-page", html: `<div class="td-qb">${qbHead}
      <p class="td-qb-rules"><b>Regras do quadro:</b> só entra serviço que alguém fez no jogo e conferiu num guia. Os valores são os que os guias registraram. No seu jogo, o estado do carro ou da carga muda o pagamento.</p>
      <div class="td-qb-wall">${Object.entries(QB).map(([k, x]) => qbCard("quadrodebicos.lnd/" + k, x)).join("")}${QB_OUT.map((x) => qbCard(x.url, x)).join("")}</div>
      ${foot("td-qb-foot", "d_pete", "d_moses", "d_randy", "d_dunk")}</div>` });
  },
});

/* ======================================================================
   KILLTELLIGENCE · killtelligence.lnd — loja de caça do Bret
   ====================================================================== */
const DECKS = [
  ["Adrenal Glands and Venison", "White Tail Doe e White Tail Buck", "Wartham W-22 e ~US$ 885"],
  ["Hog Endocrine Glands", "Leonida Wild White Tom, Eastern Spotted Skunk, Wild Boar (fotografar)", "~US$ 2.350"],
  ["Cane Toad Venom Glands", "Cane Toad, Nutria, Nile Monitor", "~US$ 920"],
  ["Rattlesnake Venom and an Armadillo Shell", "Golden Fox, Eastern Diamondback Rattlesnake, Nine-Banded Armadillo", "~US$ 3.100 e roupa Killtelligence"],
  ["Black Fur and Predator Glands", "Northern Black Coyote, Black Fox, Leonida Black Panther", "~US$ 7.250"],
  ["Crocodile Meat and Cottonmouth Glands", "American Crocodile (fotografar), Leonida Cottonmouth Snake, Marsh Rabbit", "~US$ 1.100"],
  ["White Fur and Feathers", "Northern Albino Raccoon (só à noite), Canada Goose, North American White River Otter", "~US$ 3.755"],
  ["Boar Meat and Bear Meat", "Gloriana Opossum (só à noite), Spotted Wild Boar, American Black Bear", "~US$ 3.500"],
  ["Turtle Shells and Iguana Genes", "Gulf Coast Box Turtle, Blue Axanthic Iguana, Leonida Black Bobcat", "~US$ 5.100, Shrewsberry SMS-01 e camisa Killtelligence Provisions"],
  ["Musk Glands and Gator Skin", "Round-Tailed Muskrat, Mosaic Mottled Duck, Albino American Alligator", "~US$ 5.600"],
  ["Iguana Glands and Turtle Meat", "Super Red Iguana, Softshell Turtle, Piebald Whitetail Buck", "~US$ 4.000"],
  ["Rare Pelts and Rarer Glands", "Northern Silver Coyote, Soot-Spotted Cottontail Rabbit, Albino Spectacled Caiman", "~US$ 6.900"],
  ["Snapmatic Panther", "Pantera única, em Belpoint Island, a oeste de Capri", "~US$ 15.000"],
  ["Snapmatic Coyote", "Coiote único, ao norte de Belville, perto da vala a leste do campo", "~US$ 16.750"],
  ["Snapmatic White Fox", "Raposa-branca única, no campo entre a rodovia e o parque de diversões de Emerald Springs", "~US$ 18.250 e a picape Bret's Rebel"],
];
const ktHead = `<header class="td-kt-head"><a data-href="killtelligence.lnd" href="#" class="td-kt-logo">KILL<b>TELLIGENCE</b><small>PROVISIONS</small></a><nav>${A("killtelligence.lnd", "A loja")}${A("killtelligence.lnd/cartoes", "Cartões do Bret")}</nav></header>`;
site("killtelligence.lnd", {
  name: "Killtelligence Provisions",
  fav: { bg: "#2f3a1f", fg: "#ff6a00", t: "K", font: "'Black Ops One',sans-serif" },
  pages: () => [{ url: "killtelligence.lnd", title: "Killtelligence Provisions · Mount Kalaga", text: "Killtelligence Provisions Bret Bret Vogel caça hunting Kill Salt Veteran Hunted Mount Kalaga Lummox County SM-69 rifle loja de caça" },
    { url: "killtelligence.lnd/cartoes", title: "Cartões do Bret · Killtelligence", text: "Bret's Target Decks cartões de caça fauna animal target decks 15 cartões Pristine Kalaga River Mount Kalaga Park Fair Game troféu Snapmatic" }],
  render(path) {
    if (path[0] === "cartoes") {
      const body = !T.has("d029_1") ? locked(`Área do caçador. Volte à ${A("killtelligence.lnd", "página da loja")} e diga que rifle o Bret te deu.`)
        : `<section class="td-kt-sec"><h2>Como funciona</h2><ul>
        <li>Os pedidos chegam por mensagem, um cartão por vez. A linha é <b>só do Jason, sozinho</b>. A PowerPyx diz que as mensagens às vezes demoram: salve e recarregue, ou saia dirigindo sozinho com a SM-69.</li>
        <li>A carcaça tem de estar <b>Good</b> ou <b>Pristine</b>. Pristine exige a arma certa e acertar os pontos vermelhos que aparecem no Focus.</li>
        <li>Alguns animais grandes (javali, crocodilo, urso-negro) são <b>fotografados</b>, e o Bret vai buscar.</li>
        <li>Levar uma carcaça para dentro da loja entrega todas as que você tem.</li>
        <li>Com chuva forte os animais podem sumir. Avançar o dia muda o tempo.</li></ul></section>
        <section class="td-kt-sec td-kt-card1"><p class="td-kt-kick">Cartão 1 de 15</p><h2>Adrenal Glands and Venison</h2><p>Área de busca: a fábrica de concreto abandonada, o <b>Kalaga River</b> ou o Mount Kalaga Park. Arma: SM-69. Prêmio: o rifle Wartham W-22 e cerca de US$ 885.</p><p>${mapA("Kalaga River", "📍 Kalaga River", "td-kt-map")} ${mapA("Mount Kalaga", "📍 Mount Kalaga", "td-kt-map")}</p>
        ${T.has("d029_2") ? "" : gate({ key: "d029_2", cls: "td-kt-gate", q: "Que espécie o primeiro cartão pede (um macho e uma fêmea)?", ans: ["White Tail", "Whitetail", "White Tail Deer", "cauda-branca", "veado-de-cauda-branca", "cervo-de-cauda-branca"], ph: "Espécie", btn: "Conferir", err: "Não é essa. Releia o cartão no telefone do Jason." })}</section>
        ${T.has("d029_2") ? `<section class="td-kt-sec"><h2>Os 15 cartões</h2><p class="td-kt-warn">Lista e valores aproximados de um só guia (PowerPyx). Ainda não achamos um segundo guia com os 15 cartões.</p><ol class="td-kt-decks">${DECKS.map(([n, a, r]) => `<li><b>${n}</b><span>${a}</span><i>${r}</i></li>`).join("")}</ol>
        <p>Os cartões 1 a 12 pedem animais comuns ou variantes. Os 13 a 15 (“Snapmatic”) pedem animais únicos. Os 15 contam para o checklist de 100%.</p>
        <p class="td-kt-trophy">🏆 <b>Fair Game</b> (bronze): “Hunt a unique animal for Bret”. Fotografe a carcaça do animal único e ligue para o Bret buscar. O guia de troféus da PowerPyx diz que terminar os cartões também desbloqueia.</p></section>` : ""}`;
      return page({ title: "Cartões do Bret · Killtelligence", cls: "td-kt-page", html: `<div class="td-kt">${ktHead}<section class="td-kt-hero td-kt-hero-s"><p class="td-kt-kick">Área do caçador</p><h1>Cartões do Bret</h1></section>${body}${foot("td-kt-foot", "d_bret")}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Killtelligence Provisions", cls: "td-kt-page", html: `<div class="td-kt">${ktHead}
      <section class="td-kt-hero"><p class="td-kt-kick">Mount Kalaga National Park · Lummox County</p><h1>KILL SALT</h1><p>O sal da Killtelligence, segundo o Bret, vem com adrenalina e cortisol de animais recém-abatidos.</p>${mapA("Killtelligence Provisions", "📍 Como chegar", "td-kt-map")}</section>
      <section class="td-kt-sec"><h2>Quem é o Bret</h2><p><b>Bret Vogel</b> é um velho amigo de exército do Jason e quer ajuda com o negócio de caça perto do Mount Kalaga. No jogo, a mensagem chega algum tempo depois de <b>Coffee Break</b>. A missão <b>Veteran Hunted</b> é marcada em Lummox County, no extremo norte, e o Jason tem de ir sem a Lucia.</p>
      <p>É o tutorial de caça. Pagamento: <b>US$ 500</b> pelo BuckMe, mais um rifle único de presente. Depois o Bret passa a pedir animais específicos, que aparecem como marcadores roxos no mapa.</p></section>
      <section class="td-kt-sec td-kt-dark"><h2>Área do caçador</h2>
      ${T.has("d029_1") ? `<p>Bem-vindo de volta. Seus cartões: ${A("killtelligence.lnd/cartoes", "Cartões do Bret →", "td-kt-btn")}</p>`
      : gate({ key: "d029_1", cls: "td-kt-gate", q: "Para entrar, diga o nome do rifle que o Bret te deu em Veteran Hunted.", ans: ["Killtelligence SM-69", "SM-69", "SM69", "SM 69"], ph: "Nome do rifle", btn: "Entrar", err: "Não é esse rifle." })}</section>
      ${foot("td-kt-foot", "d_bret")}</div>` });
  },
});

/* ======================================================================
   KINGPIN BOWLING · kingpinbowling.lnd — boliche tomado pelos Kolt
   ====================================================================== */
const kpHead = `<header class="td-kp-head"><a data-href="kingpinbowling.lnd" href="#" class="td-kp-logo"><span>Kingpin</span><b>BOWLING</b></a><nav>${A("kingpinbowling.lnd", "Pistas")}${A("kingpinbowling.lnd/escritorio", "Escritório")}</nav></header>`;
site("kingpinbowling.lnd", {
  name: "Kingpin Bowling",
  fav: { bg: "#1a0b2e", fg: "#ff3fa4", t: "K", font: "Pacifico,cursive" },
  pages: () => [{ url: "kingpinbowling.lnd", title: "Kingpin Bowling · Port Gellhorn", text: "Kingpin Bowling boliche Port Gellhorn Kolt Kolts Kolt & Associates Hit Kingpin Bowling assalto Gutterball Moreland 850 relógio Let's Go Bowling" },
    { url: "kingpinbowling.lnd/escritorio", title: "Escritório · Kingpin Bowling", text: "Kingpin cofre safe código escritório Kolt bomba adesiva sticky bomb 0300" }],
  render(path) {
    if (path[0] === "escritorio") {
      const body = !T.has("d039_1") ? locked(`Acesso só para funcionários. Volte às ${A("kingpinbowling.lnd", "pistas")} e diga o que está na mesa de sinuca.`)
        : `<section class="td-kp-box"><h2>O escritório</h2><p>O cofre fica no <b>escritório pequeno do corredor nordeste</b>.</p>
        <p class="td-kp-warn">O guia de troféus da PowerPyx dá um código de 4 dígitos para ele. No GTABase, esse mesmo código só aparece num comentário de leitor. Os dois walkthroughs da missão abrem o cofre com <b>bomba adesiva</b>, então leve algumas.</p>
        ${T.has("d039_2") ? `<p class="td-kp-ok">Cofre aberto: <b>0300</b>.</p>
        <h2>A saída</h2><p>Com os três valores no bolso, saia, despiste as <b>2 estrelas</b> e fuja de carro. O troféu <b>Let's Go Bowling</b> (bronze, “Follow-through at the Kolt &amp; Associates' bowling alley”) aparece com um pequeno atraso depois de você escapar, não ao pegar o terceiro item.</p>
        <p>O pagamento depende do que você vender a um receptador. O ${A("quadrodebicos.lnd/dunk", "Dunk")} paga mal por joias.</p>
        <p>Esqueceu algum item? O boliche volta a ter os valores no <b>capítulo 3</b>. Não é perdível.</p>`
        : gate({ key: "d039_2", cls: "td-kp-gate", q: "Combinação do cofre", ans: ["0300", "300"], ph: "····", btn: "Abrir", err: "Combinação errada. Na dúvida, bomba adesiva." })}</section>`;
      return page({ title: "Escritório · Kingpin Bowling", cls: "td-kp-page", html: `<div class="td-kp">${kpHead}${body}${foot("td-kp-foot", "d_king")}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Kingpin Bowling · Port Gellhorn", cls: "td-kp-page", html: `<div class="td-kp">${kpHead}
      <section class="td-kp-hero"><p class="td-kp-neon">Port Gellhorn</p><h1>Kingpin</h1><p class="td-kp-sub">BOWLING</p><div class="td-kp-tape">SOB NOVA DIREÇÃO · KOLT &amp; ASSOCIATES</div></section>
      <section class="td-kp-box"><h2>Recado de um ex-funcionário</h2>
      <p>O boliche agora é da gangue dos <b>Kolt</b> (a missão chama de Kolt &amp; Associates), cheio de capangas. No jogo, depois de <b>Coffee Break</b> (capítulo 2), a Lucia sugere o alvo. É a missão opcional <b>Hit Kingpin Bowling</b>, que Jason ou Lucia podem começar.</p>
      <p><b>Antes de ir:</b> chame o parceiro (segure o direcional para a direita e peça para encontrar), leve <b>5 Zombix</b> de loja de conveniência, encha o colete e compre <b>bombas adesivas</b> na Ammu-Nation. Não é preciso matar todo mundo.</p>
      <p><b>Os três valores</b> (ícone dourado):</p><ol><li>Um <b>relógio de luxo</b> na sala sudeste.</li><li>Uma <b>espingarda única</b> na mesa de sinuca do canto nordeste.</li><li>O <b>cofre</b> do escritório. ${A("kingpinbowling.lnd/escritorio", "Ver escritório")}</li></ol>
      ${T.has("d039_1") ? `<p class="td-kp-ok">A espingarda é a <b>Gutterball Moreland 850</b>. A chave do ${A("kingpinbowling.lnd/escritorio", "escritório →")} é sua.</p>`
      : gate({ key: "d039_1", cls: "td-kp-gate", q: "Que espingarda está em cima da mesa de sinuca?", ans: ["Gutterball Moreland 850", "Gutterball", "Moreland 850", "Gutterball Moreland"], ph: "Nome da arma", btn: "Conferir", err: "Não é essa. Canto nordeste, mesa de sinuca." })}
      <p>${pin("Kingpin: relógio na sala SE, espingarda na sinuca NE, cofre no escritório do corredor NE")}</p></section>
      ${foot("td-kp-foot", "d_king")}</div>` });
  },
});

/* ======================================================================
   THRILLBILLY MUD CLUB · thrillbillymudclub.lnd — clube de motocross
   ====================================================================== */
site("thrillbillymudclub.lnd", {
  name: "Thrillbilly Mud Club",
  fav: { bg: "#4a3420", fg: "#ffcc00", t: "T", font: "Anton,sans-serif" },
  pages: () => [{ url: "thrillbillymudclub.lnd", title: "Thrillbilly Mud Club · Kelly County", text: "Thrillbilly Mud Club Thrillbillies motocross dirt bike corrida de terra lama Billy Wyman Ricky Brittney Kelly County Route 32 Sanchez Manchez aluguel de motos mud club" }],
  render(path) {
    if (path.length) return null;
    return page({ title: "Thrillbilly Mud Club", cls: "td-mc-page", html: `<div class="td-mc">
      <header class="td-mc-head"><p class="td-mc-kick">Route 32 · Kelly County</p><h1>THRILLBILLY<span>MUD CLUB</span></h1><p class="td-mc-tag">Lama, motor e a turma do Billy</p>${mapA("Thrillbilly Mud Club", "📍 Como chegar", "td-mc-map")}</header>
      <div class="td-mc-grid">
      <section class="td-mc-box"><h2>Como achar a gente</h2><p>Na missão <b>Coffee Break</b> (capítulo 2), o Wyman comenta as corridas de terra. Depois disso o clube aparece no mapa. Jason ou Lucia podem vir.</p><p>Compre roupas para os dois na <b>barraca de lembranças da entrada</b> e você conhece o <b>Billy</b> e a turma: Ricardo (o “Ricky”), Brittney e o próprio Wyman.</p></section>
      <section class="td-mc-box td-mc-race"><h2>A corrida</h2><ul><li><b>13 pilotos</b> contra você.</li><li>Não precisa vencer: para impressionar o Billy, basta <b>não chegar em último</b>. A PowerPyx escreve “pelo menos 13º”, o que não fecha com 14 motos, então confira no jogo.</li><li>Prêmio: até <b>US$ 2.500</b> pelo 1º lugar. O guia registrou US$ 625 pelo 3º.</li><li>Evite trombar nos outros, ou você voa da moto.</li></ul></section>
      <section class="td-mc-box"><h2>Aluguel de motos</h2><p>Tem <b>Manchez</b> e <b>Sanchez</b>. A Sanchez é mais cara e mais rápida, e é a recomendada.</p>
      ${T.has("d035_1") ? `<p class="td-mc-ok">Isso, <b>Roostere's Rentals</b>. Você é da turma.</p>` : gate({ key: "d035_1", cls: "td-mc-gate", q: "Qual é o nome da locadora onde você alugou a moto?", ans: ["Roostere's Rentals", "Roostere's", "Roosteres", "Roostere"], ph: "Nome da locadora", btn: "Entrar na turma", err: "Não é essa. Olhe de novo na hora de alugar." })}</section>
      </div>
      <section class="td-mc-box td-mc-crew"><h2>A turma do Billy</h2>
      ${T.has("d035_1") ? `<p>Depois da corrida o Billy diz que vai entrar em contato com mais trabalhos. A ordem, segundo a PowerPyx:</p>
      <ol class="td-mc-jobs"><li><b>Thrillbillies</b><span>A corrida.</span></li><li><b>Twist Wrist, Smash, Grab</b><span>Trabalho com o Billy.</span></li><li><b>Mall Rats</b><span>Trabalho com o Billy.</span></li><li><b>The Impaler</b><span>Roubar o Impaler, a viatura que volta no golpe final.</span></li><li><b>Hometown Heroes</b><span>O maior trabalho da turma. ${A("leonidaoculta.lnd/t/golpes-do-billy", "Discussão no fórum →")}</span></li></ol>
      <p class="td-mc-trophy">🏆 O último trabalho dá <b>The Lone Rider</b>. A linha do Billy não conta para Strangers &amp; Freaks.</p>` : locked("Só a turma vê esta parte. Alugue uma moto e diga o nome da locadora.")}</section>
      ${foot("td-mc-foot", "d_billy")}</div>` });
  },
});

/* ======================================================================
   CELLERICA · cellerica.lnd — página de recrutamento
   ====================================================================== */
const ceHead = `<header class="td-ce-head"><a data-href="cellerica.lnd" href="#" class="td-ce-logo">cellerica<sup>✦</sup></a><nav>${A("cellerica.lnd", "Início")}${A("cellerica.lnd/membro", "Área do membro")}</nav></header>`;
site("cellerica.lnd", {
  name: "Cellerica",
  fav: { bg: "#ffe3ec", fg: "#d6336c", t: "✦", font: "Fraunces,serif" },
  pages: () => [{ url: "cellerica.lnd", title: "Cellerica · Manifesticks · Belville", text: "Cellerica Manifestick Manifesticks vape culto seita Andy Lucia Belville Campus pillar Bailey Climbing the Cellerichain cult vape cult" },
    { url: "cellerica.lnd/membro", title: "Área do membro · Cellerica", text: "Cellerica membro Climbing the Cellerichain entregas Waning Sands Ambrosia banca Vice City Pure Manifestick boné Cellerica Cap revista" }],
  render(path) {
    if (path[0] === "membro") {
      const body = !T.has("d036_1") ? `<section class="td-ce-box">${locked(`Área restrita. Faça a ${A("cellerica.lnd", "verificação de membro")} na página inicial.`)}</section>`
        : `<section class="td-ce-box"><p class="td-ce-kick">Sua jornada</p><h2>Climbing the Cellerichain</h2><p>São três entregas curtas. Depois de cada uma, volte à casa da Andy, em Belville.</p>
        <ol class="td-ce-steps"><li><b>Waning Sands.</b> Entre no quintal dos fundos e deixe o pacote na mesa, perto do grupo de mulheres. Elas estão discutindo livros eróticos, e você pode dar sua opinião.</li>
        <li><b>A foto.</b> A Andy pede uma foto dela para a divulgação: siga-a até a sala e fotografe com o celular. Depois leve o pacote à <b>banca da Cellerica</b> no mercado do norte de Vice City e deixe na mesa.</li>
        <li><b>Ambrosia.</b> Pegue o pacote na <b>garagem da Andy</b>. Ao lado dele há uma <b>revista colecionável</b>: leia. Bata na porta da casa em Ambrosia. Um viciado finge ser o dono e tenta levar o pacote. Recusar é o caminho mais rápido. Se entregar, dá para correr atrás e recuperar. O dono de verdade abre a garagem, e o pacote vai lá dentro.</li></ol>
        <p>Prêmios: <b>Pure Manifestick</b> e <b>Cellerica Cap</b>.</p>
        <p>${pin("Cellerica: entregas em Waning Sands, banca no norte de Vice City e Ambrosia; revista na garagem da Andy")}</p></section>
        <section class="td-ce-box"><p class="td-ce-kick">Próximos degraus</p><ol class="td-ce-next"><li>Pay the Cellerica Fee</li><li>Peach! (Join the Cellerica Initiation)</li><li>Read the Label (Retrieve the Cellerica Van)</li><li>Puff Puff Pass (Meet at the Warehouse)</li></ol>
        <p class="td-ce-leak">Aviso da moderação: tem gente de fora escrevendo sobre nós num ${A("apagaramtudo.lnd/escada-cellerica", "blog de teorias")}. Não leia.</p></section>`;
      return page({ title: "Área do membro · Cellerica", cls: "td-ce-page", html: `<div class="td-ce">${ceHead}${body}${foot("td-ce-foot", "d_andy")}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Cellerica", cls: "td-ce-page", html: `<div class="td-ce">${ceHead}
      <section class="td-ce-hero"><p class="td-ce-kick">Belville · Leonard County</p><h1>Manifeste.<br><em>Entregue.</em> Suba.</h1><p>A Cellerica vende os vapes <b>Manifesticks</b>. Todo membro tem uma mentora, a sua <i>pillar</i>.</p>${mapA("Cellerica Campus", "📍 Visite o Campus", "td-ce-map")}</section>
      <section class="td-ce-box"><h2>Como chegar até nós (no jogo)</h2><p>No <b>capítulo 3</b>, só com a <b>Lucia</b>. Depois de <b>Mami Knows Best</b> e <b>Car Service</b>, a Andy, amiga dela, liga e manda o endereço novo em <b>Belville</b>. Lá ela conta que entrou para a Cellerica, que lhe deu a casa, e apresenta a pillar dela, a <b>Bailey</b>.</p>
      <p>O <b>kit de boas-vindas</b> está na bancada da cozinha.</p>
      ${T.has("d036_1") ? `<p class="td-ce-ok">Verificação concluída. ${A("cellerica.lnd/membro", "Entrar na área do membro →", "td-ce-btn")}</p>`
      : gate({ key: "d036_1", cls: "td-ce-gate", q: "Verificação de membro: qual produto veio no seu kit de boas-vindas, junto com o boné?", ans: ["Manifestick", "Manifesticks", "Pure Manifestick"], ph: "Nome do produto", btn: "Verificar", err: "Não reconhecemos esse produto." })}</section>
      ${foot("td-ce-foot", "d_andy")}</div>` });
  },
});

/* entradas no diretório da LeoBusca */
K.U.dir.push({ url: "quadrodebicos.lnd", name: "Quadro de Bicos", desc: "Serviços por fora em Leonida: pilotos, oficinas, receptadores." });
}
