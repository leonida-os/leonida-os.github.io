/* Trilha, lote C: pessoas e estranhos.
   Autores (apelidos de fórum, a blogueira, o "atendente" etc.) são personagens fictícios.
   Toda pista, lugar, código, nome e recompensa vem dos guias listados no rodapé de cada página. */
{
const K = window.LEO_TRAILKIT;
const { esc, A, X, U, site, T, srcList, FICTION, THREADS, USERS, POSTS, ADS, POSTERS, mapA, pin, gate, locked, page, post, addMyst } = K;

/* ---------------- fontes ---------------- */
const S = {
  gell: [["GTABase: Gellhorn's Missing Tourists", "https://www.gtabase.com/gta-6/strangers/gellhorns-missing-tourists"], ["GTA BOOM: Serial Killer Walkthrough", "https://www.gtaboom.com/gta-6-serial-killer-missing-tourists-walkthrough-42f9"], ["KeenGamer: Missing Persons", "https://www.keengamer.com/articles/guides/gta-6-all-missing-persons-locations-and-serial-killer-walkthrough/"], ["PowerPyx: Strangers & Freaks", "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"]],
  lpl: [["TheGamer: Tommy Vercetti shirt & LPL", "https://www.thegamer.com/grand-theft-auto-6-tommy-vercetti-shirt-motorcycle-power-station-code-order-locations-lpl-guide/"], ["Game Rant: substation locations", "https://gamerant.com/gta-6-substation-locations-button-presses-tommy-vice-city/"]],
  flush: [["GTABase: The Final Flush", "https://www.gtabase.com/gta-6/strangers/the-final-flush"], ["PowerPyx: The Final Flush", "https://www.powerpyx.com/gta-6-the-final-flush-meet-at-franks-waffles-walkthrough/"], ["PowerPyx: Strangers & Freaks", "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"]],
  dodo: [["GTABase: Sisters of the Sea", "https://www.gtabase.com/gta-6/strangers/sisters-of-the-sea"], ["GTABase: Dodo, Rise!", "https://www.gtabase.com/gta-6/strangers/dodo-rise"], ["Game Rant: Dodos Rising", "https://gamerant.com/how-join-dodos-rising-protest-group-sister-of-the-sea-walkthrough/"], ["PowerPyx: Strangers & Freaks", "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"]],
  sos: [["Leonida List: SOS Island", "https://leonidalist.com/en/guides/find-sos-island-and-the-hidden-phone"], ["GTA6BUGS: SOS Island", "https://gta6bugs.com/easter-eggs/sos-island"]],
  love: [["TheGamer: Bonnie & Clyde", "https://www.thegamer.com/grand-theft-auto-6-bonnie-clyde-easter-egg-walkthrough/"], ["Game Rant: Bonnie and Clyde", "https://gamerant.com/gta-6-bonnie-and-clyde-easter-egg-location/"]],
  stunt: [["PowerPyx: The Unknown Stuntman", "https://www.powerpyx.com/gta-6-the-unknown-stuntman-walkthrough/"], ["GTABase: The Unknown Stuntman", "https://www.gtabase.com/gta-6/strangers/the-unknown-stuntman"], ["PowerPyx: AudaCity Stunts", "https://www.powerpyx.com/gta-6-audacity-stunts-walkthrough/"], ["PowerPyx: The Audacity", "https://www.powerpyx.com/gta-6-the-audacity-attend-the-launch-party-walkthrough/"], ["GTABase: The Audacity", "https://www.gtabase.com/gta-6/strangers/the-audacity"]],
};
const foot = (cls, keys, extra = "") => `<footer class="${cls}"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(...keys)}${extra}</footer>`;
const sp = (title, html) => `<details class="trl-sp"><summary>Contém spoilers: ${title}</summary>${html}</details>`;

/* ---------------- mistérios ---------------- */
addMyst({ id: "c001", lcf: ["LCF-001"], name: "Os desaparecidos de Port Gellhorn", short: "Port Gellhorn", start: "perdidosleonida.lnd/port-gellhorn", keys: {
  c001a: ["O cartaz do Starlet Motel põe a Kelly County Tip Line nos seus contatos.", "perdidosleonida.lnd/port-gellhorn"],
  c001b: ["O carro rosa no ferro-velho tem a placa PRTYGRL.", "leonidaoculta.lnd/t/c-gellhorn"],
  c001c: ["Quem atende a linha de denúncias é Alvan West.", "denunciakelly.lnd/retorno"] } });
addMyst({ id: "c010", lcf: ["LCF-010"], name: "A vida está passando", short: "Torre de Key Lento", start: "apagaramtudo.lnd/c-tv-key-lento", keys: {
  c010a: ["As letras azuis das subestações formam LIFE IS PASSING ME BY.", "apagaramtudo.lnd/c-tv-key-lento"],
  c010b: ["O SMS do número desconhecido: U-235 REACTOR2 19-06.", "lplenergia.lnd/avisos"],
  c010c: ["Atrás do bar da Vice City de 2002 está Kent Paul.", "lplenergia.lnd/reator-2"] } });
addMyst({ id: "c014", lcf: ["LCF-014"], name: "No Flushers", short: "No Flushers", start: "classificadosvc.lnd", keys: {
  c014a: ["O código da mensagem do No Flusher: 00-00-02.", "noflushers.lnd"],
  c014b: ["No Frank's Waffles: Dr. Merle O'Shaughnessy, PhD.", "noflushers.lnd/encontro"] } });
addMyst({ id: "c015", lcf: ["LCF-015"], name: "A revolta dos dodôs", short: "Dodos Rising", start: "leonidaoculta.lnd/t/c-orca", keys: {
  c015a: ["A ativista de cabelo verde do protesto se chama Rosebud.", "dodosrising.lnd"],
  c015b: ["No tanque do peixe-boi estava o cristal da Rosebud.", "dodosrising.lnd/orca"],
  c015c: ["O filhote de dodô só aceita Sprunk.", "dodosrising.lnd/ovo"] } });
addMyst({ id: "c017", lcf: ["LCF-017"], name: "Mande cerveja", short: "Ilha do SOS", start: "leonidaoculta.lnd/t/c-sos", keys: {
  c017a: ["Na areia da ilha: SOS e #SENDBEER.", "leonidaoculta.lnd/t/c-sos"],
  c017b: ["O vídeo do celular mostra um casal preso na ilha.", "apagaramtudo.lnd/c-sendbeer"] } });
addMyst({ id: "c018", lcf: ["LCF-018"], name: "Os pombinhos de Leonida", short: "Leonida Lovebirds", start: "leonidaoculta.lnd/t/c-bonanza", keys: {
  c018a: ["O álbum de recortes: os jornais os chamavam de Leonida Lovebirds.", "leonidaoculta.lnd/t/c-bonanza"],
  c018b: ["Da chaminé da casa caiu a Martha's 1922 Pistol.", "perdidosleonida.lnd/martha-e-lyle"] } });
addMyst({ id: "c024", lcf: ["LCF-024"], name: "O dublê desconhecido", short: "Papa Audacity", start: "classificadosvc.lnd", keys: {
  c024a: ["No parque de Ocean Beach: consertar o botijão de gás no fim da rampa.", "audacity.lnd"],
  c024b: ["A moeda da AudaCity tem o código DCTY.", "audacity.lnd/lancamento"] } });

/* ---------------- usuários do fórum (fictícios) ---------------- */
Object.assign(USERS, {
  linha_cruzada: ["#4e342e", "Membro", 156, "Port Gellhorn"],
  sargaco77: ["#00695c", "Membro", 63, "Watson Bay"],
  poeira_lummox: ["#8d6e63", "Membro", 248, "Lummox County"],
  orca_livre: ["#ad1457", "Novato", 11, "Catalan Key"],
});

/* ======================================================================
   LCF-001 · Port Gellhorn: mural → fórum → linha de denúncias
   ====================================================================== */
const victims = [["Susanne Keeble", "Foto da esquerda", "Ao lado de um carro clássico com um homem; o mesmo carro aparece num ferro-velho."], ["Patrick Murray", "Foto do meio", "Recorte de jornal; embaixo, um parque de trailers junto a uma caixa-d'água."], ["Donald Miller", "Foto da direita", "Com um violão, encostado num carro branco antigo; ao lado, uma árvore torta à beira de um lago."]];
POSTERS.push({
  slug: "port-gellhorn", title: "Turistas desaparecidos em Port Gellhorn", need: null, replacesGell: true, src: S.gell,
  k: "desaparecidos Port Gellhorn missing persons missing tourists cartaz Starlet Motel 24/7 Delights turistas sumidos Kelly County serial killer assassino em série tip line",
  card: () => `<article class="pdl-card tc-gcard">${A("perdidosleonida.lnd/port-gellhorn", `<p class="pdl-top">DESAPARECIDOS</p><div class="tc-gph" aria-hidden="true"><span>?</span><span>?</span><span>?</span></div><h2>Turistas em Port Gellhorn</h2><p>${T.has("c001c") ? "Caso encerrado." : T.has("c001b") ? "Três nomes. Três lugares." : "Cartazes no Starlet Motel e no 24/7 ao sul do Delights."}</p>`)}</article>`,
  page: () => `<article class="pdl-one"><div class="pdl-poster"><p class="pdl-top">DESAPARECIDOS</p><div class="tc-gph tc-gph-big" aria-hidden="true"><span>?</span><span>?</span><span>?</span></div><h2>Turistas em Port Gellhorn</h2><p>Condado de Kelly</p><p class="tc-tip">VIU ALGUMA COISA? LIGUE PARA A LINHA DE DENÚNCIAS</p></div>
    <div class="pdl-txt"><h2 class="tc-h">Onde estão os cartazes</h2>
    <p>Disponível a partir do <b>capítulo 2</b>, quando você chega a Port Gellhorn. O cartaz mais fácil está na <b>recepção do Starlet Motel</b>: o GTABase fala no escritório da Linda, e o GTA BOOM descreve <b>três cartazes num pilar branco</b> ao lado do balcão. Outro fica na parede do lado de fora do <b>24/7 ao sul do Delights</b>.</p>
    <p class="tc-act">${mapA("Starlet Motel", "📍 Starlet Motel", "trl-map")} ${mapA("Delights", "📍 Delights", "trl-map")} ${pin("Gellhorn: cartazes na recepção do Starlet Motel e fora do 24/7 ao sul do Delights")}</p>
    <p>Examine um dos cartazes no jogo. Ele acrescenta um contato novo ao seu telefone.</p>
    ${gate({ key: "c001a", q: "Que contato o cartaz acrescentou ao seu telefone?", ans: ["Kelly County Tip Line", "Kelly County", "Tip Line", "Linha de denúncias do Condado de Kelly"], ph: "Nome do contato", btn: "Conferir", err: "Não é esse. Examine o cartaz de novo." })}
    ${T.has("c001a") ? `<p>Isso. A linha tem ${A("denunciakelly.lnd", "até página na LeoNet")}. E alguém do fórum já entrou no ${A("leonidaoculta.lnd/t/c-gellhorn", "armazém em frente à oficina do Moses →")}</p>` : ""}
    ${T.has("c001b") ? `<h2 class="tc-h">Os nomes das fotos</h2><p class="pdl-warn">Os nomes abaixo vêm só do GTABase. Os outros guias que lemos não dão nomes.</p><div class="tc-vic">${victims.map(([n, w, d]) => `<div class="tc-v"><b>${esc(n)}</b><small>${esc(w)}</small><p>${esc(d)}</p></div>`).join("")}</div>` : ""}
    ${T.has("c001c") ? `<p class="tc-closed">Caso encerrado. Veja ${A("denunciakelly.lnd/retorno", "o que aconteceu com a linha")}.</p>` : ""}
    <p class="pdl-warn">O questline conta para o troféu <b>Strangers &amp; Freaks</b> (PowerPyx e GTABase). Não há recompensa em dinheiro.</p></div></article>`,
});

THREADS["c-gellhorn"] = {
  t: "Port Gellhorn: o armazém em frente à oficina do Moses", board: "Lugares abandonados", by: "linha_cruzada", n: 5, src: S.gell,
  k: "armazém abandonado Port Gellhorn Moses Burnout Scooters quarto de troféus trophy room armários fotos creepy photos ferro-velho carro rosa trailer caixa-d'água lago Wild Hog Point corpos desaparecidos Kelly County Tip Line",
  html: () => post("linha_cruzada", "27 nov 2026, 23:11", `<p>Liguei para a <b>Kelly County Tip Line</b> depois de ler o cartaz do Starlet. Eles me mandaram dar uma olhada no <b>armazém enferrujado e tomado pelo mato</b> do outro lado da rua da oficina do <b>Moses</b>, à direita da <b>Burnout Scooters</b>.</p><p>A porta de enrolar da frente <b>bate e fecha</b> na sua cara. Dê a volta pelo lado direito até os fundos: tem uma <b>passagem rente ao chão entre dois barris vermelhos</b>. Às vezes uns coiotes correm para lá e mostram o caminho.</p>`, `<p class="lof-act">${mapA("Burnout Scooters", "📍 Burnout Scooters no mapa")} ${pin("Gellhorn: armazém em frente ao Moses, à direita da Burnout Scooters; entrar pelos fundos, entre dois barris vermelhos")}</p>`)
    + post("gator_de_pijama", "28 nov 2026, 00:02", `<p>Leva o Modo Foco, é escuro e tem susto (o GTA BOOM fala de um manequim que cai). Passe pela sala de luz vermelha e pela cortina de plástico. É o <b>quarto de troféus</b>: uma cadeira virada para uma fileira de <b>armários</b>.</p><p>Três fotos são tiradas sozinhas e vão para a galeria do celular (a KeenGamer diz <b>Creepy Photos</b>). Esquerda: um casal com um carro clássico, e o mesmo carro num ferro-velho. Meio: um recorte de jornal e um parque de trailers junto a uma caixa-d'água. Direita: um cara com violão e uma árvore torta perto de um lago.</p>`)
    + post("linha_cruzada", "28 nov 2026, 00:40", `<p>Fui primeiro no ferro-velho. Os guias divergem no caminho: o GTABase manda ir <b>atrás do Pay 'n' Spray</b> e pular a cerca na placa de <b>No Parking</b>; a KeenGamer diz a leste do Pay 'n' Spray e a oeste do Delights; o GTA BOOM fala do fundo do ferro-velho ao lado da oficina de pintura, perto da ponte.</p><p>O carro é o <b>rosa</b>, o quarto da fila à esquerda (GTABase). Abri o porta-malas. Antes, olhei a placa.</p>`)
    + gate({ key: "c001b", q: "Qual é a placa do carro rosa?", ans: ["PRTYGRL", "PRTY GRL"], ph: "Letras da placa", btn: "Responder", err: "Não bate. Volte ao ferro-velho e olhe a traseira." })
    + (T.has("c001b") ? `<p class="lof-hidden">A placa só aparece na KeenGamer. Os outros guias não a citam.</p>`
      + post("mare_baixa", "28 nov 2026, 02:15", `<p><b>Trailer:</b> vá até a <b>caixa-d'água grande no norte da cidade</b> e entre no parque de trailers abandonado pelo portão aberto à direita dela. O trailer é <b>azul</b> (a KeenGamer diz verde-azulado claro). Olhe as <b>tábuas quebradas do piso</b> perto da porta.</p><p><b>Lago:</b> um laguinho em forma de <b>C</b> na borda sudoeste da cidade, perto dos brejos de <b>Wild Hog Point</b> (o GTA BOOM diz perto da pista de pouso). Ache a árvore torta da foto; logo depois há um tronco caído junto ao <b>teto de um carro afundado</b>. Cuidado com os jacarés.</p>`, `<p class="lof-act">${mapA("Wild Hog Point", "📍 Wild Hog Point")} ${pin("Gellhorn: trailer azul sob a caixa-d'água no norte; carro afundado no lago em C perto de Wild Hog Point")}</p>`)
      + post("linha_cruzada", "28 nov 2026, 03:30", `<p>Depois de cada achado aparece a opção de <b>denunciar o corpo</b>. Ligue e fique na linha até a chamada terminar. No trailer, alguém interrompe a ligação e pergunta como você continua encontrando os corpos.</p><p>Depois do terceiro, a voz me pediu para voltar ao armazém. Antes de ir: ${A("denunciakelly.lnd/retorno", "denunciakelly.lnd/retorno")}.</p>`)
      : `<p class="lof-hidden">2 respostas ocultas.</p>`),
};

site("denunciakelly.lnd", {
  name: "Kelly County Tip Line",
  fav: { bg: "#1d2a3a", fg: "#e8dcc0", t: "☎", font: "'Source Serif 4',Georgia,serif" },
  pages: () => [{ url: "denunciakelly.lnd", title: "Kelly County Tip Line · Linha de Denúncias do Condado de Kelly", text: "linha de denúncias Kelly County Tip Line Port Gellhorn desaparecidos denunciar corpo report body turistas" },
    { url: "denunciakelly.lnd/retorno", title: "Retorno ao armazém · Kelly County Tip Line", text: "voltar ao armazém quarto de troféus Missing Person Return to the Trophy Room mina Alvan West" }],
  render(path) {
    const done = T.has("c001c");
    const head = `<header class="tc-kc-head"><div class="tc-kc-seal" aria-hidden="true">KC</div><div><p>Condado de Kelly · Leonida</p><h1>Linha de Denúncias</h1><small>Kelly County Tip Line</small></div></header>
      <nav class="tc-kc-nav">${A("denunciakelly.lnd", "Início")}${A("denunciakelly.lnd/retorno", "Retorno")}${A("perdidosleonida.lnd/port-gellhorn", "Cartazes")}</nav>`;
    const wrap = (title, body) => page({ title, cls: "tc-kc-page" + (done ? " tc-kc-dead" : ""), html: `<div class="tc-kc">${head}${body}${foot("tc-kc-foot", [S.gell])}</div>` });
    if (path[0] === "retorno") {
      if (!T.has("c001b")) return wrap("Retorno · Kelly County Tip Line", `<main class="tc-kc-main">${locked(`Esta página só abre para quem já encontrou alguma coisa. Comece pelo ${A("leonidaoculta.lnd/t/c-gellhorn", "armazém")}.`)}</main>`);
      return wrap("Retorno · Kelly County Tip Line", `<main class="tc-kc-main"><h2>Obrigado pelas suas denúncias.</h2>
        <p>Depois do terceiro corpo, a voz da linha pede que você volte ao armazém. É a missão <b>Missing Person (Return to the Trophy Room)</b>, segundo a PowerPyx.</p>
        <p>No quarto de troféus há <b>mais um armário</b>. A KeenGamer diz que dentro dele está uma foto de Jason e Lucia. Então o homem da linha ataca: aperte repetidamente o botão indicado (Quadrado / X) na luta.</p>
        <p class="tc-kc-note">A KeenGamer diz que os dois protagonistas precisam estar jogáveis para concluir esta parte.</p>
        ${gate({ key: "c001c", cls: "tc-kc-gate", q: "Quem é o homem que atende a linha?", ans: ["Alvan West", "Alvin West", "Alvan"], ph: "Nome e sobrenome", btn: "Enviar denúncia", err: "Não é ele. Volte ao armazém." })}
        ${done ? `<p class="tc-kc-red">Alvan West. O GTABase lista as duas missões como dele; a grafia "Alvin" também aparece em guias, mas PowerPyx e KeenGamer escrevem Alvan.</p>
        ${sp("os dois finais", `<ul><li><b>Jason e Lucia juntos:</b> o parceiro intervém na cena do armazém e não há ida à mina (GTA BOOM, KeenGamer).</li>
          <li><b>Sozinho:</b> West usa clorofórmio e leva seu personagem para uma <b>mina abandonada</b> no norte de Leonida, perto de Dawson Dam e Mount Kalaga (KeenGamer). Você passa a controlar o outro protagonista, que recebe uma mensagem suspeita do número do parceiro. Na mina iluminada de verde, West embosca duas vezes; fique longe do poço fundo e atire quando ele aparecer. O parceiro está sob um <b>alçapão de madeira com pedras em cima</b>.</li></ul>
          <p class="tc-act">${mapA("Dawson Dam", "📍 Dawson Dam", "tc-kc-map")} ${mapA("Mount Kalaga", "📍 Mount Kalaga", "tc-kc-map")}</p>
          <p>Nos dois casos West morre; não dá para prendê-lo. Não há dinheiro nem arma única. O GTA BOOM notou que a relação entre Jason e Lucia melhorou. O questline conta para o troféu <b>Strangers &amp; Freaks</b>.</p>`)}
        <p class="tc-kc-note">Esta linha foi desativada. ${A("perdidosleonida.lnd/port-gellhorn", "Voltar ao mural")}</p>` : ""}</main>`);
    }
    if (path.length) return null;
    return wrap("Kelly County Tip Line", `<main class="tc-kc-main">
      <section class="tc-kc-hero"><p>${done ? "ESTE NÚMERO NÃO ESTÁ MAIS EM SERVIÇO" : "Viu alguma coisa? Diga alguma coisa."}</p><h2>${done ? "Linha desativada." : "Nós ouvimos você."}</h2></section>
      <h3>Como denunciar</h3>
      <ol class="tc-kc-steps"><li>O número entra nos seus contatos quando você examina um cartaz de desaparecidos em Port Gellhorn (${A("perdidosleonida.lnd/port-gellhorn", "veja onde")}).</li>
      <li>Ao encontrar algo, use a opção de <b>denunciar o corpo</b> e ligue.</li><li><b>Fique na linha</b> até a chamada terminar.</li></ol>
      <p class="tc-kc-note">${T.has("c001b") ? `Já denunciou os três? ${A("denunciakelly.lnd/retorno", "Instruções de retorno →")}` : "Não há instruções de retorno para você ainda."}</p></main>`);
  },
});

/* ======================================================================
   LCF-010 · A vida está passando: blog → LPL → reator
   ====================================================================== */
const SUBS = [
  ["L", "Sul de Vice City, ao norte de Tequesta, sob a rodovia", "Sul de Vice City", "D"],
  ["iF", "Distrito de Balsero, noroeste de Vice City", "Oeste de Balsero", "D"],
  ["Ei", "Norte de Key Lento, ao norte do Kenton, na beira da estrada (dispara alarme)", "Nordeste de Key Lento", "•"],
  ["S", "Penmarch Isle, Vice Beach, ao norte do hospital, no litoral", "Oeste de Washington Beach", "A"],
  ["P", "Limite noroeste de Bayside, junto a uma obra (alavanca na parede externa, não entre)", "Oeste de Bayside", "•"],
  ["A", "Port Gellhorn, a poucas quadras do Delights", "Sul de Port Gellhorn", "A"],
  ["Ss", "Hamlet, lado leste, junto ao rio, prédio pequeno de esquina", "Sudeste de Hamlet", "A"],
  ["iN", "Gloriana Key, lado leste, prédio pequeno", "Sul de Catalan Bay", "A"],
  ["G", "Hamlet, lado oeste, atrás do prédio das mesas de piquenique", "Oeste de Hamlet", "•"],
  ["Me", "Port Gellhorn, ponta sul, num morrinho", "Sul de Port Gellhorn", "W"],
  ["B", "Hamlet, lado sul, parede da esquerda", "Sul de Hamlet", "D"],
  ["Y", "Norte de Mariana County, a noroeste de Hamlet", "Norte de Grassrivers", "W"],
];
POSTS["c-tv-key-lento"] = {
  t: "A TV velha no alto da torre de Key Lento", d: "29 de novembro de 2026", need: null, src: S.lpl,
  k: "torre LPL Key Lento TV velha interruptor máquina KOCH subestações letras azuis fita roxa Leonida Power and Light cheat Vice City Tommy Vercetti",
  body: () => `<p>Subi na <b>torre da LPL em Key Lento</b> porque alguém disse que lá em cima tinha uma televisão. Tem mesmo: uma salinha com uma <b>TV velha</b> numa mesa e um <b>interruptor perto da escada</b>.</p>
    <p>Liguei o interruptor e apertei o único botão disponível da máquina grande do outro lado (o TheGamer diz que ela tem escrito <b>KOCH</b>). A TV acendeu com um barulho que qualquer um que jogou em 2002 reconhece.</p>
    <p>Aí comecei a reparar nos <b>prédios da companhia de energia</b> (a LPL, Leonida Power and Light). Cada subestação tem <b>letras azuis pintadas</b> na parede, e umas <b>fitas roxas</b> perto das alavancas. As letras, juntas, formam uma frase. Um <b>cheat</b> antigo.</p>
    <p class="apz-act">${pin("Torre LPL de Key Lento: interruptor perto da escada, depois o botão da máquina; letras azuis nas subestações formam uma frase")}</p>
    ${gate({ key: "c010a", cls: "apz-gate", q: "Que frase as letras azuis formam?", ans: ["Life is passing me by", "lifeispassingmeby", "a vida está passando"], ph: "A frase inteira", btn: "Conferir", err: "Não. Visite mais subestações e leia as paredes." })}
    ${T.has("c010a") ? `<p class="apz-next">LIFE IS PASSING ME BY. Eu sabia. E a própria LPL publicou ${A("lplenergia.lnd/avisos", "um aviso sobre as fitas roxas →")}</p>` : ""}`,
};

site("lplenergia.lnd", {
  name: "Leonida Power & Light",
  fav: { bg: "#0b3d91", fg: "#ffd200", t: "⚡", font: "'Barlow Condensed',sans-serif" },
  pages: () => [{ url: "lplenergia.lnd", title: "LPL · Leonida Power and Light", text: "LPL Leonida Power and Light energia elétrica subestações companhia de energia" },
    { url: "lplenergia.lnd/avisos", title: "Aviso: fitas roxas nas subestações · LPL", text: "subestações fitas roxas Press D Press A Press W ordem invasão LPL aviso" },
    ...(T.has("c010b") ? [{ url: "lplenergia.lnd/reator-2", title: "Reator 2 · LPL", text: "T.H. Power Station reator 2 portal Vice City 2002 Kent Paul American Glory Tommy Vercetti" }] : [])],
  render(path) {
    const head = `<header class="tc-lpl-head"><span class="tc-lpl-logo"><i>⚡</i>LPL<small>Leonida Power &amp; Light</small></span><nav>${A("lplenergia.lnd", "Início")}${A("lplenergia.lnd/avisos", "Avisos")}${T.has("c010b") ? A("lplenergia.lnd/reator-2", "Reator 2") : `<span class="tc-lpl-off">Área restrita</span>`}</nav></header>`;
    const wrap = (title, body) => page({ title, cls: "tc-lpl-page", html: `<div class="tc-lpl">${head}${body}${foot("tc-lpl-foot", [S.lpl])}</div>` });
    if (path[0] === "avisos") {
      const open = T.has("c010a");
      return wrap("Avisos · LPL", `<section class="tc-lpl-alert"><p class="tc-lpl-kick">Aviso de segurança</p><h1>Fitas roxas não autorizadas em 12 subestações</h1><p>Cada subestação tem de 3 a 4 alavancas. A fita roxa indica qual delas usar: “Press D”, “Press A”, “Press W” ou um ponto.</p></section>
        <section class="tc-lpl-box"><h2>Regras</h2><ul><li><b>Sem viagem rápida.</b> As subestações precisam ser visitadas em ordem, a caminho.</li><li>Rondar uma subestação é <b>invasão</b>: quem te vir chama ajuda.</li><li>A ordem começa no sul de Vice City e termina no norte, perto de Grassrivers.</li></ul></section>
        ${open ? `<section class="tc-lpl-box"><h2>Ordem das subestações</h2><p class="tc-lpl-warn">Os dois guias concordam nos comandos, mas descrevem alguns lugares de forma diferente. Mostramos os dois.</p>
          <div class="tc-lpl-tw"><table class="tc-lpl-t"><thead><tr><th>#</th><th>Letras</th><th>TheGamer</th><th>Game Rant</th><th>Comando</th></tr></thead><tbody>${SUBS.map((s, i) => `<tr><td>${i + 1}</td><td><b>${s[0]}</b></td><td>${esc(s[1])}</td><td>${esc(s[2])}</td><td class="tc-lpl-k">${s[3]}</td></tr>`).join("")}</tbody></table></div>
          <p>${pin("LPL: D, D, •, A, •, A, A, A, •, W, D, W, em ordem e sem viagem rápida")}</p>
          <p>Ao acionar a última na ordem certa, chega uma mensagem de um <b>número desconhecido</b>.</p>
          ${gate({ key: "c010b", cls: "tc-lpl-gate", q: "O que diz o SMS?", ans: ["U-235 REACTOR2 19-06", "U235 REACTOR2 1906", "REACTOR2 19-06"], ph: "Texto da mensagem", btn: "Validar", err: "Mensagem não reconhecida. Confira a ordem das alavancas." })}
          ${T.has("c010b") ? `<p class="tc-lpl-ok">Mensagem validada. ${A("lplenergia.lnd/reator-2", "Área restrita: Reator 2 →")}</p>` : ""}`
        : `<section class="tc-lpl-box">${locked(`A lista de subestações é só para quem leu as paredes. ${A("apagaramtudo.lnd/c-tv-key-lento", "Que frase as letras formam?")}`)}</section>`}`);
    }
    if (path[0] === "reator-2") {
      if (!T.has("c010b")) return wrap("Área restrita · LPL", `<section class="tc-lpl-box">${locked("Área restrita. Valide primeiro a mensagem em " + A("lplenergia.lnd/avisos", "Avisos") + ".")}</section>`);
      return wrap("Reator 2 · LPL", `<section class="tc-lpl-alert tc-lpl-night"><p class="tc-lpl-kick">U-235 · REACTOR2 · 19-06</p><h1>T.H. Power Station, Reator 2</h1><p>A leste de Hamlet, no centro da usina.</p></section>
        <section class="tc-lpl-box"><h2>Como abrir</h2><ul><li>Vá entre <b>19h e 6h</b> (é o “19-06” da mensagem).</li><li>Sem alarme e sem polícia atrás de você, senão o portal não abre. O TheGamer sugere chegar de paraquedas, saltando de um helicóptero.</li><li>Puxe a <b>alavanca à esquerda</b> do portal.</li></ul>
        <p>Do outro lado está a Vice City de 2002, com gráficos de PS2. Na boate, dance, tome uma bebida no bar e <b>suba a escada atrás do bar</b>.</p>
        ${gate({ key: "c010c", cls: "tc-lpl-gate", q: "Quem está lá em cima?", ans: ["Kent Paul", "Kent"], ph: "Nome", btn: "Validar", err: "Não. Suba a escada atrás do bar." })}
        ${T.has("c010c") ? sp("o que você ganha", `<p>É <b>Kent Paul</b>, do jogo original (o Game Rant lembra que é o Danny Dyer). Ele abre um portal de volta e depois liga para você.</p><p>Recompensas: a roupa do <b>Tommy Vercetti</b> (o TheGamer diz camisa, para Jason e Lucia; o Game Rant diz roupa/visual) e a moto <b>American Glory</b>, as duas permanentes. Nenhum dos dois guias cita troféu.</p>`) : ""}</section>`);
    }
    if (path.length) return null;
    return wrap("LPL · Leonida Power and Light", `<section class="tc-lpl-hero"><h1>Energia para Leonida.</h1><p>Torres, subestações e usinas por toda Leonida.</p></section>
      <div class="tc-lpl-grid"><article><h3>Aviso de segurança</h3><p>Fitas roxas encontradas em 12 subestações.</p>${A("lplenergia.lnd/avisos", "Ler aviso →")}</article>
      <article><h3>Torre de Key Lento</h3><p>Funcionários relatam uma TV ligada no alto da torre.</p>${A("apagaramtudo.lnd/c-tv-key-lento", "Relato de uma visitante →")}</article>
      <article><h3>Área restrita</h3><p>${T.has("c010b") ? A("lplenergia.lnd/reator-2", "Reator 2 →") : "Acesso só com mensagem validada."}</p></article></div>`);
  },
});

/* ======================================================================
   LCF-014 · No Flushers: classificados → noflushers.lnd
   ====================================================================== */
ADS.push(() => ({ cat: "Avisos", t: "PARE! NÃO DÊ DESCARGA!", big: 0, src: S.flush,
  k: "No Flushers No Flusher Movement Stop Don't Flush cartaz QR WAiNK banheiro público Corsair Key Final Flush",
  b: `Cartaz <b>“Stop, Don't Flush!”</b> com QR code, colado em banheiros públicos. Leia com o app <b>WAiNK</b> do celular. O GTABase lista três: no banheiro masculino na ponta norte de <b>Corsair Key</b>, nos banheiros do camping a leste de <b>Watson Bay</b> e numa cabine do banheiro feminino da <b>Nine1Nine</b>, em Salton.`,
  act: `${mapA("Corsair Key", "📍 Corsair Key")} ${A("noflushers.lnd", "Movimento No Flusher →", "cvc-l")}` }));

site("noflushers.lnd", {
  name: "No Flusher Movement",
  fav: { bg: "#f1ead2", fg: "#1b1b1b", t: "🚽", font: "'Courier New',monospace" },
  pages: () => [{ url: "noflushers.lnd", title: "No Flusher Movement · não dê descarga", text: "No Flushers No Flusher Movement Stop Don't Flush QR WAiNK TRUTH código mensagem Frank's Waffles Merle" },
    ...(T.has("c014a") ? [{ url: "noflushers.lnd/encontro", title: "Encontro no Frank's Waffles · No Flusher", text: "Frank's Waffles Tequesta noite Dr. Merle royal flush estação de tratamento Gloriana Key resistência stamina" }] : [])],
  render(path) {
    const head = `<header class="tc-nf-head"><p class="tc-nf-stamp">CONFIDENCIAL</p><h1>STOP,<br>DON'T<br>FLUSH!</h1><div class="tc-nf-qr" aria-hidden="true"></div><p>Movimento No Flusher · fotocópia nº 3</p></header>`;
    const wrap = (title, body) => page({ title, cls: "tc-nf-page", html: `<div class="tc-nf">${head}${body}${foot("tc-nf-foot", [S.flush])}</div>` });
    if (path[0] === "encontro") {
      if (!T.has("c014a")) return wrap("Acesso negado · No Flusher", `<section class="tc-nf-sec">${locked(`Sem código, sem encontro. ${A("noflushers.lnd", "Volte")}.`)}</section>`);
      return wrap("Encontro · No Flusher", `<section class="tc-nf-sec"><h2>O encontro</h2>
        <p>Lugar: <b>Frank's Waffles</b>, em <b>Tequesta</b>, Vice City. Vá <b>à noite</b>. De dia o ícone da missão aparece com cadeado e o homem não está lá (GTABase). Ele fica numa mesa perto dos banheiros.</p>
        <p>Ele fala de um <b>“royal flush”</b> e pede o código. Escolha a resposta com o código. Depois, ele se apresenta.</p>
        ${gate({ key: "c014b", cls: "tc-nf-gate", q: "Como ele se apresenta? (basta o sobrenome)", ans: ["O'Shaughnessy", "OShaughnessy", "Merle O'Shaughnessy", "Dr. Merle O'Shaughnessy"], ph: "Sobrenome", btn: "Confirmar", err: "Errado. Ele diz o nome completo, com o título." })}
        ${T.has("c014b") ? `<p class="tc-nf-ok">Dr. Merle O'Shaughnessy, PhD. O nome completo vem do GTABase; a PowerPyx o chama só de Dr. Merle.</p>
        ${sp("a estação de tratamento e a recompensa", `<ol><li>Dirija para o <b>sul</b>, vire para o <b>leste</b> no cruzamento que o Merle indicar e siga a rodovia até <b>Gloriana Key</b>. Estacione junto à estação de tratamento de esgoto do litoral, no canto sudoeste.</li>
          <li>Quando passar alguém (o GTABase diz uma van), avise o Merle e use <b>Defuse</b> (acalmar). Se perguntarem se vocês são eletricistas, escolha <b>Lie</b> (mentir) e use a porta lateral menor.</li>
          <li>Na passarela, aperte os botões das luzes vermelhas à esquerda até as <b>três ficarem verdes</b> e puxe a <b>alavanca da direita</b>. Abre-se uma escada no piso.</li>
          <li>Merle entra na câmara e pede que você aperte o botão vermelho de descarga. No fim, quem entra é você. Você acorda em casa com <b>resistência máxima aumentada para sempre</b>, e com 1 estrela de procurado.</li></ol>
          <p>A melhoria vale só para o protagonista que jogou a missão. Os dois guias recomendam a Lucia. A PowerPyx diz que a missão conta para o troféu <b>Strangers &amp; Freaks</b>. O GTABase a põe no capítulo 1; a PowerPyx diz que vale em qualquer capítulo.</p>`)}` : ""}</section>`);
    }
    if (path.length) return null;
    return wrap("No Flusher Movement", `<section class="tc-nf-sec"><h2>Achou um cartaz?</h2>
      <ol class="tc-nf-ol"><li>Leia o QR com o app <b>WAiNK</b>.</li><li>Chega uma mensagem automática. Responda <b>TRUTH</b>.</li><li>A segunda mensagem diz onde nos encontrar e traz um <b>código</b>. Guarde.</li></ol>
      <p class="tc-act">${pin("No Flushers: ler o QR com WAiNK e responder TRUTH; guardar o código da 2ª mensagem")}</p>
      <p>Não achou nenhum? Veja onde estão os cartazes nos ${A("classificadosvc.lnd", "classificados")}.</p>
      ${gate({ key: "c014a", cls: "tc-nf-gate", q: "Digite o código da mensagem", ans: ["00-00-02", "000002"], ph: "00-00-00", btn: "Entrar", err: "Código inválido. Você respondeu TRUTH?" })}
      ${T.has("c014a") ? `<p class="tc-nf-ok">Código aceito. ${A("noflushers.lnd/encontro", "Instruções do encontro →")}</p>` : ""}</section>`);
  },
});

/* ======================================================================
   LCF-015 · Dodos Rising: fórum → dodosrising.lnd (3 páginas)
   ====================================================================== */
THREADS["c-orca"] = {
  t: "Protesto com fantasia de orca no Oceanarium (Catalan Key)", board: "Gente estranha", by: "orca_livre", n: 2, src: S.dodo,
  k: "protesto orca fantasia ativistas Vice City Oceanarium Catalan Key Dodos Rising dodô cabelo verde ponto de interrogação roxo Sisters of the Sea",
  html: () => post("orca_livre", "26 nov 2026, 17:20", `<p>Apareceu um <b>ponto de interrogação roxo</b> no mapa, com cara de protesto. Era na frente do <b>Vice City Oceanarium</b>, em <b>Catalan Key</b>, a ilhota ao norte de Key Lento. Uma menina de <b>cabelo verde</b> fotografando outra vestida de <b>orca</b>.</p><p>Ajudei e ela salvou meu número. Um segurança botou todo mundo para correr.</p>`, `<p class="lof-act">${mapA("Vice City Oceanarium", "📍 Vice City Oceanarium")} ${pin("Dodos Rising: protesto em frente ao Vice City Oceanarium, Catalan Key")}</p>`)
    + post("pantano_fm", "26 nov 2026, 18:02", `<p>Não aparece todo dia: confira o mapa a cada dia do jogo. O Game Rant diz que pode surgir depois do aluguel do Brian e da história da Mandy; o GTABase avisa que pode aparecer antes de você chegar a Vice City. O grupo tem página: ${A("dodosrising.lnd", "dodosrising.lnd")}. Eles pedem o nome da organizadora.</p>`),
};

site("dodosrising.lnd", {
  name: "Dodos Rising!",
  fav: { bg: "#ff5fa2", fg: "#0f3d2e", t: "D", font: "Pacifico,cursive" },
  pages: () => [{ url: "dodosrising.lnd", title: "Dodos Rising! · libertação animal já", text: "Dodos Rising ativistas animais protesto orca Oceanarium Rosebud dodô" },
    ...(T.has("c015a") ? [{ url: "dodosrising.lnd/orca", title: "Sisters of the Sea · Dodos Rising!", text: "Sisters of the Sea orca peixe-boi cristal caminhão Key Lento polícia" }] : []),
    ...(T.has("c015b") ? [{ url: "dodosrising.lnd/ovo", title: "Dodo, Rise! · Dodos Rising!", text: "Dodo Rise ovo Emerald Springs Sprunk Yvonne torre Jeff PetPep Capri" }] : [])],
  render(path) {
    const nav = `<nav class="tc-dr-nav">${A("dodosrising.lnd", "O grupo")}${T.has("c015a") ? A("dodosrising.lnd/orca", "Ação: orca") : `<span>🔒 Ação</span>`}${T.has("c015b") ? A("dodosrising.lnd/ovo", "Ação: ovo") : `<span>🔒 Ação</span>`}</nav>`;
    const head = `<header class="tc-dr-head"><h1>Dodos Rising!</h1><p>nenhum animal atrás de vidro ✿ nenhuma espécie esquecida</p>${nav}</header>`;
    const wrap = (title, body) => page({ title, cls: "tc-dr-page", html: `<div class="tc-dr">${head}${body}${foot("tc-dr-foot", [S.dodo])}</div>` });
    if (path[0] === "orca") {
      if (!T.has("c015a")) return wrap("Só membros · Dodos Rising!", `<section class="tc-dr-card">${locked(`Só para membros. ${A("dodosrising.lnd", "Entre no grupo")}.`)}</section>`);
      return wrap("Sisters of the Sea · Dodos Rising!", `<section class="tc-dr-card"><p class="tc-dr-tag">Ação 1 · Sisters of the Sea</p><h2>A orca vai ser levada. Vamos soltá-la hoje à noite.</h2>
        <p>Alguns dias depois do protesto, a Rosebud manda mensagem. Ela fica numa <b>piscina inflável atrás de uma van colorida</b> no estacionamento ao sul do Oceanarium (o marcador dela é um <b>dodô rosa</b>).</p>
        <ul><li>Leve arma <b>não letal</b> (taco, taser). Nocauteie os guardas, não mate.</li><li>Pule a cerca, agache no mato e suba as escadas até o <b>tanque do peixe-boi</b>.</li><li>Ali ela deixa cair uma coisa na água. Mergulhe e use o <b>Modo Foco</b>: o objeto brilha branco.</li></ul>
        <p class="tc-act">${pin("Sisters of the Sea: à noite, sem matar guardas; algo cai no tanque do peixe-boi (Modo Foco)")}</p>
        ${gate({ key: "c015b", cls: "tc-dr-gate", q: "O que a Rosebud deixou cair no tanque?", ans: ["cristal", "crystal", "cristal de cura", "healing crystal"], ph: "O objeto", btn: "Achei!", err: "Não. Mergulhe de novo e use o Foco." })}
        ${T.has("c015b") ? `<p>O <b>cristal</b>. Ela deixa você ficar com ele (o Game Rant diz que ela tinha outro no bolso). Depois do tanque dos golfinhos, perto das máquinas de venda, há mais um guarda. Lá fora, a orca está sendo posta num caminhão: ameace um trabalhador e os outros fogem. Roube o caminhão e leve até o litoral <b>a nordeste de Key Lento</b>. A polícia chega de helicóptero no fim; trocar de carro facilita a fuga.</p>
        ${sp("o que acontece com a Rosebud", `<p>A orca sente o cheiro da isca que a Rosebud passou no corpo e a mata assim que chega à água. Não há pagamento, apesar das promessas (GTABase, Game Rant).</p>`)}
        <p class="tc-dr-next">O grupo continua: <b>Bring Out the Chimp</b> e <b>Twin Flames</b>, depois uma mensagem de número desconhecido. ${A("dodosrising.lnd/ovo", "Próxima ação →")}</p>` : ""}</section>`);
    }
    if (path[0] === "ovo") {
      if (!T.has("c015b")) return wrap("Só membros · Dodos Rising!", `<section class="tc-dr-card">${locked(`Ação trancada. Termine ${A("dodosrising.lnd/orca", "a ação da orca")} primeiro.`)}</section>`);
      return wrap("Dodo, Rise! · Dodos Rising!", `<section class="tc-dr-card tc-dr-egg"><p class="tc-dr-tag">Ação final · Dodo, Rise!</p><h2>Um ovo. Uma espécie de volta.</h2>
        <p>Depois de Twin Flames, espere a mensagem. Quem chama agora é a <b>Yvonne</b>. O GTABase diz que a missão é jogada com a <b>Lucia</b>, e o Jason aparece no fim para ajudar.</p>
        <ul><li>Vá a <b>Emerald Springs</b> (o GTABase descreve o lugar como um zoológico a leste de Port Gellhorn). Um segurança te dá uma bolsa vermelha: o “asset” está num tanque de incubação e vai para o <b>Jeff</b>.</li>
        <li>Siga as <b>placas verdes da Sprunk</b> e as setas no chão (o Foco destaca) até um prédio de vidro com um guarda, à esquerda do prédio de telhado azul.</li>
        <li>O alarme dispara de qualquer jeito. Pegue o ovo, arrombe a porta dos fundos e fuja de aerobarco até o trailer verde do Jeff.</li>
        <li>O dodô nasce e se apega à Lucia. Ele <b>recusa fruta</b>. Ao lado da banca de frutas há uma máquina de venda verde.</li></ul>
        ${gate({ key: "c015c", cls: "tc-dr-gate", q: "O que o filhote aceita?", ans: ["Sprunk", "refrigerante Sprunk"], ph: "Nome da bebida", btn: "Alimentar", err: "Ele cuspiu. Olhe a máquina verde." })}
        ${T.has("c015c") ? sp("o final", `<p><b>Sprunk</b>, claro. Logo depois, um homem nocauteia o Jeff e rouba o dodô: persiga de moto de trilha. Depois vem uma clínica veterinária, a <b>PetPep</b> em Capri, homens de terno, e uma <b>torre de vigia</b>. Lá em cima, a Yvonne joga o dodô lá de baixo. Mais tarde ela manda <b>US$ 5.000</b> e diz que os Dodos não vão mais procurar a Lucia.</p>
          <p class="tc-dr-warn">Os guias divergem: o GTABase põe o questline no capítulo 3; a PowerPyx o lista em “qualquer capítulo”. A PowerPyx não confirma se ele conta para o troféu Strangers &amp; Freaks.</p>`) : ""}</section>`);
    }
    if (path.length) return null;
    return wrap("Dodos Rising!", `<section class="tc-dr-hero"><div class="tc-dr-bird" aria-hidden="true">🦤</div><h2>Libertem a orca do Oceanarium!</h2><p>Protesto em frente ao <b>Vice City Oceanarium</b>, em Catalan Key. Traga sua fantasia.</p>${mapA("Vice City Oceanarium", "📍 Como chegar", "tc-dr-map")}</section>
      <section class="tc-dr-card"><h2>Quer entrar no grupo?</h2><p>Fale com a nossa organizadora no protesto. Ela é a de <b>cabelo verde</b>. Depois diga aqui o nome dela.</p>
      ${gate({ key: "c015a", cls: "tc-dr-gate", q: "Qual é o nome da organizadora?", ans: ["Rosebud"], ph: "Nome", btn: "Entrar no grupo", err: "Hmm, não é ela. Volte ao protesto." })}
      ${T.has("c015a") ? `<p class="tc-dr-next">Bem-vinda, bem-vindo. ${A("dodosrising.lnd/orca", "Nossa primeira ação →")}</p>` : ""}</section>`);
  },
});

/* ======================================================================
   LCF-017 · Mande cerveja: fórum → blog
   ====================================================================== */
THREADS["c-sos"] = {
  t: "Ilha com SOS escrito na areia, na Leonida Bay", board: "Fenômenos", by: "sargaco77", n: 3, src: S.sos,
  k: "ilha SOS areia náufragos celular vídeo Leonida Bay Watson Bay Bobcat Key send beer cerveja barco palmeiras",
  html: () => post("sargaco77", "24 nov 2026, 16:45", `<p>Saí de barco das <b>docas de Watson Bay</b> rumo <b>oés-sudoeste</b>, na <b>Leonida Bay</b>. Uma faixa de areia clara com palmeiras finas, e letras <b>gigantes</b> na praia: <b>SOS</b>, feito de lixo, corda e alga.</p><p>Mais acima na praia tem outra coisa escrita, menor.</p>`, `<p class="lof-act">${pin("Ilha do SOS: das docas de Watson Bay rumo oés-sudoeste, na Leonida Bay")}</p>`)
    + post("mare_baixa", "24 nov 2026, 17:30", `<p>Os guias situam um pouco diferente: o GTA6BUGS cita “ao sul de Bobcat Key, a oeste de Watson Bay” e outro texto fala em “bem a oeste de Watson Bay e dos Everglades de Grassrivers”. Não precisa de missão, só de barco. Diminua na água rasa e vá nadando se precisar.</p>`)
    + gate({ key: "c017a", q: "O que está escrito na areia, além do SOS?", ans: ["#SENDBEER", "send beer", "sendbeer", "mande cerveja"], ph: "A outra mensagem", btn: "Responder", err: "Não. Ande pela praia até o SOS e leia de novo." })
    + (T.has("c017a") ? post("sargaco77", "24 nov 2026, 19:02", `<p><b>#SENDBEER</b>. E tem mais: ao lado do <b>primeiro S</b>, perto de uma rede, há um <b>celular</b> largado na areia. Pegue e escolha <b>Play Video</b>.</p><p>Bônus: o Leonida List e o GTA6BUGS relatam <b>dois fragmentos de meteorito</b> na ilha, um no lixo do SOS e outro na praia oposta. Teve gente que achou dinheiro também, mas o valor varia nos relatos.</p><p>O que o vídeo mostra, a Vigia Noturna escreveu: ${A("apagaramtudo.lnd/c-sendbeer", "apagaramtudo.lnd/c-sendbeer")}.</p>`, `<p class="lof-act">${pin("Ilha do SOS: celular ao lado do primeiro S, perto da rede: Play Video")}</p>`) : `<p class="lof-hidden">1 resposta oculta.</p>`),
};
POSTS["c-sendbeer"] = {
  t: "#SENDBEER", d: "30 de novembro de 2026", need: "c017a", src: S.sos,
  k: "SOS ilha sendbeer celular vídeo casal influenciadores Leonida Bay náufragos",
  lockMsg: "Post protegido. Diga o que está escrito na areia da ilha.",
  body: () => `<p>Eles escreveram <b>SOS</b> com lixo e <b>#SENDBEER</b> na areia. Que tipo de gente pede cerveja num pedido de socorro?</p>
    <p>Assisti ao vídeo do celular que fica ao lado do primeiro S. É em primeira pessoa. Os guias descrevem como paródia de “influenciadores presos numa ilha”, com cara de filme de terror <i>found footage</i>: eles explicam como ficaram presos, reparam em alguma coisa fora da câmera… e o vídeo corta.</p>
    <p>O que atacou nunca aparece. Ninguém achou nada na ilha. Não há explicação oficial nem recompensa documentada além do próprio vídeo.</p>
    ${gate({ key: "c017b", cls: "apz-gate", q: "Quantas pessoas aparecem presas no vídeo?", ans: ["duas", "2", "dois", "casal", "um casal", "two"], ph: "Número", btn: "Conferir", err: "Assista de novo. Quem está falando?" })}
    ${T.has("c017b") ? `<p class="apz-next">Um casal. Se você nadar mar adentro a partir da ilha, o GTA6BUGS diz (citando a Sportskeeda) que o <b>Cool Dog</b> pode aparecer de jet ski para te levar de volta. Eu, hein. Mais coisas que não fecham: ${A("leonidaoculta.lnd/t/c-bonanza", "um galpão trancado em Lummox →")}</p>` : ""}`,
};

/* ======================================================================
   LCF-018 · Leonida Lovebirds: fórum → mural (procurados)
   ====================================================================== */
THREADS["c-bonanza"] = {
  t: "Galpão trancado em Bonanza (Lummox County) com um muscle car dentro", board: "Lugares abandonados", by: "poeira_lummox", n: 3, src: S.love,
  k: "galpão Bonanza Lummox County muscle car álbum de recortes casal fora da lei Bonnie e Clyde Martha Lyle Leonida Lovebirds Vamos revólver 1964",
  html: () => post("poeira_lummox", "25 nov 2026, 14:10", `<p>No <b>canto noroeste do mapa</b>, na região de <b>Bonanza</b> (Lummox County), tem um galpão com as portas da frente fechadas. <b>Entre pela porta lateral.</b> Lá dentro: um <b>muscle car abandonado</b> e, no fundo, um <b>álbum de recortes</b> velho sobre um casal de bandidos.</p>`, `<p class="lof-act">${pin("Bonanza (Lummox, noroeste): galpão, entrar pela porta lateral; álbum de recortes no fundo")}</p>`)
    + gate({ key: "c018a", q: "Como os jornais chamavam o casal?", ans: ["Leonida Lovebirds", "Lovebirds", "pombinhos de Leonida"], ph: "O apelido no álbum", btn: "Responder", err: "Não. Leia o álbum de novo." })
    + (T.has("c018a") ? post("gator_de_pijama", "25 nov 2026, 15:30", `<p><b>Leonida Lovebirds.</b> Martha e Lyle, a versão de Leonida de Bonnie e Clyde. O carro é da Martha: um <b>Declasse Vamos</b> (o TheGamer diz Vamos '74). Para ligar, acelere algumas vezes.</p><p><b>Abra o porta-malas antes de vender ou registrar o carro</b>: ali está o revólver do Lyle (o TheGamer chama de <b>Lyle's H&amp;L .38 Revolver</b>, o Game Rant de Lyle's H&amp;L Revolver). Se registrar na Pay N' Spray, o carro perde o nome único.</p>`)
      + post("poeira_lummox", "25 nov 2026, 16:02", `<p>Tem mais: logo <b>a leste</b> do galpão há uma casa abandonada com uma placa na parede. Os dois nunca foram pegos. Alguém colou o cartaz deles no ${A("perdidosleonida.lnd/martha-e-lyle", "mural de desaparecidos →")}</p>`) : `<p class="lof-hidden">2 respostas ocultas.</p>`),
};
POSTERS.push({
  slug: "martha-e-lyle", title: "Martha e Lyle, os Leonida Lovebirds", need: "c018a", src: S.love,
  k: "Martha Lyle Leonida Lovebirds procurados 1964 Bonanza Lummox casa abandonada porão lareira pistola 1922",
  lockMsg: `Este cartaz só aparece para quem leu o álbum de recortes. ${A("leonidaoculta.lnd/t/c-bonanza", "Comece pelo galpão")}.`,
  card: () => T.has("c018a")
    ? `<article class="pdl-card tc-want">${A("perdidosleonida.lnd/martha-e-lyle", `<p class="pdl-top">PROCURADOS</p><div class="pdl-ph tc-want-ph" aria-hidden="true">♥</div><h2>Martha &amp; Lyle</h2><p>Paradeiro desconhecido desde 1964</p>`)}</article>`
    : `<article class="pdl-card pdl-blur tc-want"><p class="pdl-top">PROCURADOS</p><div class="pdl-ph" aria-hidden="true">♥</div><h2>██████ &amp; ████</h2><p>Um casal. Alguém em ${A("leonidaoculta.lnd/t/c-bonanza", "Lummox")} sabe o apelido.</p></article>`,
  page: () => `<article class="pdl-one"><div class="pdl-poster tc-want"><p class="pdl-top">PROCURADOS</p><div class="pdl-ph tc-want-ph" aria-hidden="true">♥</div><h2>Martha &amp; Lyle</h2><p>“Leonida Lovebirds”</p></div>
    <div class="pdl-txt"><h2 class="tc-h">A casa a leste do galpão</h2>
    <p>Na parede da casa há uma <b>placa</b>. Segundo o TheGamer, ela é datada de <b>4 de setembro de 1964</b>, homenageia os policiais <b>Daniel Corman</b> e <b>Chris Deponte</b>, mortos “trazendo justiça aos bandidos”, e diz que o casal fugiu do país, paradeiro desconhecido. O Game Rant confirma a placa aos dois policiais, mas não dá data nem nomes.</p>
    <p>A porta da frente não serve. À direita da casa há um <b>alçapão externo</b> para o porão; dele, uma escada leva para dentro da casa. Examine a <b>lareira</b>.</p>
    <p class="tc-act">${pin("Lovebirds: casa a leste do galpão; alçapão do porão à direita; examinar a lareira")}</p>
    ${gate({ key: "c018b", q: "O que caiu da chaminé?", ans: ["Martha's 1922 Pistol", "pistola 1922", "1922 pistol", "pistola da Martha"], ph: "Nome da arma", btn: "Conferir", err: "Não. Examine a lareira." })}
    ${T.has("c018b") ? `<p class="tc-closed">A <b>Martha's 1922 Pistol</b>. Na mesma sala, o Game Rant cita uma carta colecionável, <b>Brianna Blue (Pink)</b>. O TheGamer acrescenta que a casa conta como marco para o app WAiNK.</p><p class="pdl-warn">Recompensas: o revólver do Lyle (porta-malas), a pistola da Martha (lareira) e o Vamos da Martha. Os guias não citam troféu.</p>` : ""}</div></article>`,
});

/* ======================================================================
   LCF-024 · O dublê desconhecido: classificados → audacity.lnd
   ====================================================================== */
ADS.push(() => ({ cat: "Eventos", t: "Dublê procura ajudante em Ocean Beach", big: 1, src: S.stunt,
  k: "dublê stuntman Papa Audacity AudaCity Bayside Apartments cartaz Ocean Beach evento promocional rampa moto DacityCoin cripto",
  b: `Cartaz no <b>saguão do Bayside Apartments</b> (a PowerPyx cita também o mural do prédio): <i>“A daredevil stuntman is throwing a promotional event in Ocean Beach, and he could use a hand.”</i> Evento no <b>parque do extremo sul de Ocean Beach</b>. Capítulo 3.`,
  act: `${mapA("Bayside Apartments", "📍 Bayside Apartments")} ${A("audacity.lnd", "AudaCity →", "cvc-l")}` }));

const JUMPS = [
  ["Estátua de Dalton Island", "Sem acesso por estrada: balsa, barco ou helicóptero. Suba a moto nas costas da estátua dourada e salte.", ""],
  ["Leonida Power and Light", "Siga ao norte até a rampa de terra e salte por cima do rio.", ""],
  ["Estacionamento de Ocean Beach", "Elevador logo na entrada do edifício-garagem até o terraço; salte no lado sul e caia no beco.", ""],
  ["St. Vitus Medical Center", "Elevador junto à rua até o terraço da garagem; siga a “estrada” do terraço até o canto nordeste.", "St. Vitus Medical Center"],
  ["Mastadon Sand Mill", "Dentro de uma obra: rampa de terra no canto nordeste, pelo buraco da placa, pousando em cima da rodovia.", ""],
  ["Downtown", "Elevador até o terraço, pegue o paraquedas, salte da rampa e pouse no círculo da rua.", ""],
  ["VCIA", "No lado oeste, uma série de saltos por cima de barcos e o salto final sobre o letreiro VICE CITY.", "VCIA Control Tower"],
];
site("audacity.lnd", {
  name: "AudaCity",
  fav: { bg: "#0b0b12", fg: "#f5c542", t: "₳", font: "Orbitron,sans-serif" },
  pages: () => [{ url: "audacity.lnd", title: "AudaCity · Papa Audacity", text: "AudaCity Papa Audacity dublê stuntman Ocean Beach rampa moto botijão pavio The Unknown Stuntman" },
    ...(T.has("c024a") ? [{ url: "audacity.lnd/lancamento", title: "Lançamento DacityCoin · AudaCity", text: "AudaCity Stunts saltos Dalton Island St. Vitus VCIA letreiro festa de lançamento Neo Paloma DacityCoin DCTY piscina" }] : [])],
  render(path) {
    const head = `<header class="tc-au-head"><span class="tc-au-logo">Auda<b>City</b></span><nav>${A("audacity.lnd", "Início")}${T.has("c024a") ? A("audacity.lnd/lancamento", "Lançamento") : `<span>Lançamento 🔒</span>`}</nav></header>`;
    const wrap = (title, body) => page({ title, cls: "tc-au-page", html: `<div class="tc-au">${head}${body}${foot("tc-au-foot", [S.stunt])}</div>` });
    if (path[0] === "lancamento") {
      if (!T.has("c024a")) return wrap("Lançamento · AudaCity", `<section class="tc-au-box">${locked(`Só para quem ajudou no primeiro salto. ${A("audacity.lnd", "Volte")}.`)}</section>`);
      return wrap("Lançamento · AudaCity", `<section class="tc-au-box"><p class="tc-au-kick">Antes do lançamento</p><h2>O caminho até a festa</h2>
        <p>Depois do primeiro salto vêm <b>Trial by Tire</b>, <b>Quit Your Job, Sell Your House</b>, <b>AudaCity Stunts</b>, <b>Catching a Whale</b> e, por fim, <b>The Audacity</b> (PowerPyx).</p>
        <h3>AudaCity Stunts: 7 saltos</h3><ol class="tc-au-jumps">${JUMPS.map(([n, d, m]) => `<li><b>${esc(n)}</b><span>${esc(d)}</span>${m ? mapA(m, "📍 mapa", "tc-au-map") : ""}</li>`).join("")}</ol>
        <p class="tc-au-note">Ordem e descrições da PowerPyx. Esta etapa não paga nada.</p></section>
        <section class="tc-au-box tc-au-party"><p class="tc-au-kick">The Audacity</p><h2>Festa de lançamento</h2>
        <p>No <b>Neo Paloma Apartments</b>, em Tequesta. Os engenheiros da AudaCity esperam perto dos elevadores no fundo do saguão. Lá em cima você recebe a moeda no app e pode vender.</p>
        <p class="tc-act">${mapA("Neo Paloma Apartments", "📍 Neo Paloma Apartments", "tc-au-map")} ${pin("The Audacity: festa no Neo Paloma Apartments (Tequesta); elevadores no fundo do saguão")}</p>
        ${gate({ key: "c024b", cls: "tc-au-gate", q: "Qual é o código da moeda no app?", ans: ["DCTY", "DacityCoin"], ph: "Ticker", btn: "Comprar ingresso", err: "Esse ticker não existe. Abra o app na festa." })}
        ${T.has("c024b") ? sp("quando vender e o salto final", `<p><b>DCTY</b>, a <b>DacityCoin</b>. Você tem <b>5.000 DCTY</b>. Dá para vender no elevador, mas o preço ainda sobe. O melhor momento é no <b>topo da rampa</b>, depois do passeio de helicóptero e antes de subir na moto: o GTABase fala em cerca de <b>US$ 5,05</b> por moeda, uns <b>US$ 25.250</b>; a PowerPyx em cerca de <b>US$ 25.000</b>. Os dois dizem que esperar rende uns US$ 3.000 a mais que vender no elevador. É preciso vender antes de a missão acabar.</p>
          <p>Salte com a moto segurando o turbo (L3) e mire na <b>piscina do terraço</b> do hotel. Os capangas de um traficante atiram: atravesse a piscina, pegue o elevador, fuja da polícia e <b>ligue para o Papa Audacity</b>.</p>
          <p>O questline conta para o troféu <b>Strangers &amp; Freaks</b> (PowerPyx; o GTABase diz que a missão em si não dá troféu).</p>`) : ""}</section>`);
    }
    if (path.length) return null;
    return wrap("AudaCity · Papa Audacity", `<section class="tc-au-hero"><p class="tc-au-kick">Ocean Beach · evento promocional</p><h1>Fama. Cripto.<br><b>O salto mais insano de Vice City.</b></h1><p>O dublê de <b>macacão branco</b> está no <b>parque do extremo sul de Ocean Beach</b>. Ele faz a propaganda da própria criptomoeda e precisa de uma mão.</p></section>
      <section class="tc-au-box"><h2>Como ajudar</h2><ol><li>Vá até o fim da pista. Na lateral da rampa há uma coisa para consertar.</li><li>Volte ao começo da rampa e acenda o <b>pavio</b> na frente da moto.</li><li>Fale com o <b>engenheiro da AudaCity</b> e dê seus dados para a promoção.</li></ol>
      ${gate({ key: "c024a", cls: "tc-au-gate", q: "O que você consertou no fim da rampa?", ans: ["botijão de gás", "gas canister", "botijao", "bujão de gás", "botijão", "canister"], ph: "O objeto", btn: "Confirmar", err: "Não. Vá até o fim da pista e olhe a lateral da rampa." })}
      ${T.has("c024a") ? `<p class="tc-au-ok">O botijão de gás. Bem-vindo à família. ${A("audacity.lnd/lancamento", "Os próximos passos →")}</p>` : ""}
      <p class="tc-au-note">Primeira missão: The Unknown Stuntman, capítulo 3, com Lucia ou Jason. Ela não dá recompensa direta.</p></section>`);
  },
});

U.dir.push({ url: "dodosrising.lnd", name: "Dodos Rising!", desc: "Ativistas pelos animais de Vice City." }, { url: "audacity.lnd", name: "AudaCity", desc: "Papa Audacity, saltos e DacityCoin." });
}
