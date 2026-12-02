/* Trilha, lote B: crime, história e encontros.
   Autores (apelidos, arquivistas, denunciantes) são personagens fictícios.
   Pistas, lugares, códigos, recompensas e troféus vêm dos guias citados no rodapé de cada página. */
{
const K = window.LEO_TRAILKIT;
const { esc, A, X, site, T, srcList, FICTION, THREADS, USERS, POSTS, DIVES, mapA, pin, gate, locked, page, post, U } = K;

/* ---------------- fontes ---------------- */
const S = {
  russo: [["TheGamer: President Russo Brainwashing Puzzle", "https://www.thegamer.com/grand-theft-auto-6-president-russo-brainwashing-puzzle-bunker-safe-code-location-how-to-solve-guide/"], ["GameByte: President's Bunker", "https://www.gamebyte.com/gta-6-presidents-bunker/"], ["Into Indie Games: President's Secret Bunker", "https://intoindiegames.com/walkthroughs/tips-tricks/grand-theft-auto-6-gta6-kill-president-secret-bunker-free-tank-easter-egg/"]],
  burg: [["PowerPyx: All Underwater Discoveries", "https://www.powerpyx.com/gta-6-all-underwater-discoveries-locations"], ["GTA6BUGS: Underwater Discoveries", "https://gta6bugs.com/collectibles/underwater-discoveries"]],
  hyde: [["GTABase: Manhunt (Hyde Island)", "https://www.gtabase.com/gta-6/strangers/manhunt-hyde-island"], ["PowerPyx: Hyde Island Kidnapping", "https://www.powerpyx.com/gta-6-hyde-island-kidnapping-easter-egg/"]],
  kitty: [["PowerPyx: All Kitty Litter Lab Locations", "https://www.powerpyx.com/gta-6-all-kitty-litter-lab-locations/"], ["GTABase: Take Out Kitty Litter", "https://www.gtabase.com/gta-6/strangers/take-out-kitty-litter"], ["PowerPyx: Spin On This", "https://www.powerpyx.com/gta-6-spin-on-this-shut-down-the-labs-walkthrough/"]],
  cogu: [["GTABase: Mushroom Trip", "https://www.gtabase.com/gta-6/strangers/mushroom-trip"], ["GTA BOOM: Mushroom Trip", "https://www.gtaboom.com/gta-6-mushroom-trip-location-and-rewards-how-to-get-a-permanent-stamina-boost-467c"]],
  capri: [["GTABase: Capri Cops (By Invitation Only)", "https://www.gtabase.com/gta-6/strangers/by-invitation-only"], ["GTA BOOM: Capri Corrupt Cops", "https://www.gtaboom.com/gta-6-capri-corrupt-cops-walkthrough-b26b"]],
  furry: [["GTABase: No Paws Clause", "https://www.gtabase.com/gta-6/strangers/no-paws-clause"], ["GTA Wiki: The Furverts", "https://gta.wiki/w/Furry_Network"], ["Dexerto: furries", "https://www.dexerto.com/gta/gta-6-outlaws-furries-and-lets-you-help-them-escape-the-cops-3429724/"]],
  yago: [["GTABase: Join a Street Race", "https://www.gtabase.com/gta-6/strangers/join-a-street-race"], ["PowerPyx: Join a Street Race", "https://www.powerpyx.com/?p=369787"], ["PowerPyx: Race Against Yago", "https://www.powerpyx.com/?p=369805"], ["GTABase: Brother to Brother", "https://www.gtabase.com/gta-6/strangers/brother-to-brother"]],
};
const SP = (title, html) => `<details class="trl-sp"><summary>Contém spoilers: ${title}</summary>${html}</details>`;

/* ---------------- mistérios ---------------- */
K.addMyst({ id: "b006", lcf: ["LCF-006"], name: "O dossiê Russo", short: "Dossiê Russo", start: "leonidaoculta.lnd/t/russo", keys: {
  b006_1: ["A data do gravador no apartamento de Little Cuba: 3 de janeiro de 1917, código 010317.", "arquivorusso.lnd/apartamento"],
  b006_2: ["O cofre de Sharktooth Island abriu com 2975 (Protocolo 2).", "arquivorusso.lnd/sharktooth"],
  b006_3: ["No verso da foto do cofre: OBSESS, que vira 085355 na escotilha da floresta.", "arquivorusso.lnd/floresta"] } });
K.addMyst({ id: "b011", lcf: ["LCF-011"], name: "As instalações BURG", short: "BURG", start: "mergulholeonida.lnd", keys: {
  b011_1: ["O menu de Exploração registra a estrutura submersa como uma instalação BURG.", "burg.lnd"],
  b011_2: ["Dentro da instalação ao norte de Mile Zero há um meteorito sobre a mesa.", "burg.lnd/rede"] } });
K.addMyst({ id: "b012", lcf: ["LCF-012"], name: "A caçada de Hyde Island", short: "Hyde Island", start: "leonidaoculta.lnd/t/hyde", keys: {
  b012_0: ["Hyde Island, no rio Moreau: quem pisa lá leva um dardo.", "leonidaoculta.lnd/t/hyde"],
  b012_1: ["O fuzil do Caçador: Island Poacher FF-50.", "apagaramtudo.lnd/hyde"] } });
K.addMyst({ id: "b026", lcf: ["LCF-026"], name: "Rastro de gás rosa", short: "Gás rosa", start: "leonidaoculta.lnd/t/fumaca-rosa", keys: {
  b026_0: ["Fumaça rosa saindo de garagens e trailers em Vice City: laboratórios de Kitty Litter.", "leonidaoculta.lnd/t/fumaca-rosa"],
  b026_1: ["O teclado da garagem de Balsero abre com 1999, o número do outdoor.", "bocanotrombone.lnd/fumaca-rosa"],
  b026_2: ["Cartão de visita no trailer de Vice-Dale: Rocky Chavez.", "bocanotrombone.lnd/fumaca-rosa"] } });
K.addMyst({ id: "b031", lcf: ["LCF-031"], name: "A viagem do contêiner laranja", short: "Contêiner laranja", start: "leonidaoculta.lnd/t/conteiner", keys: {
  b031_1: ["Dentro do contêiner, a placa vermelha que brilha diz EXIT.", "leonidaoculta.lnd/t/conteiner"],
  b031_2: ["A tatuagem da viagem: Mind Maze Left Leg Award.", "apagaramtudo.lnd/conteiner"] } });
K.addMyst({ id: "b032", lcf: ["LCF-032"], name: "Lei e ordem em Capri", short: "Capri", start: "leonidaoculta.lnd/t/capri", keys: {
  b032_0: ["Em Capri, quem é preso perto da artista dourada não vai para a delegacia.", "leonidaoculta.lnd/t/capri"],
  b032_1: ["No porta-malas da viatura: a espingarda CPD Moreland 850.", "bocanotrombone.lnd/capri"] } });
K.addMyst({ id: "b033", lcf: ["LCF-033"], name: "A raposa encurralada", short: "Raposa", start: "leonidaoculta.lnd/t/raposa", keys: {
  b033_1: ["O homem fantasiado de raposa se chama Chase.", "bocanotrombone.lnd/raposa"],
  b033_2: ["No esconderijo de Starfish Island: a submetralhadora Furry DW-9 ou US$ 15.000.", "bocanotrombone.lnd/raposa"] } });
K.addMyst({ id: "b034", lcf: ["LCF-034"], name: "Irmão para irmão", short: "Yago", start: "rachasalton.lnd", keys: {
  b034_1: ["A segunda corrida do Santiago: Freeway Run.", "rachasalton.lnd"],
  b034_2: ["O carro que ficou do Yago: o Elegy.", "rachasalton.lnd/fim"] } });

/* ---------------- usuários do fórum ---------------- */
Object.assign(USERS, {
  arquivista_vc: ["#8d6e63", "Membro", 403, "Downtown"],
  pista_quente: ["#d84315", "Membro", 156, "Crosstown"],
  lago_turvo: ["#558b2f", "Membro", 64, "Millport"],
  capri_insone: ["#f9a825", "Novato", 23, "Capri"],
  rabo_de_raposa: ["#ef6c00", "Membro", 98, "Bayside"],
  salton_turbo: ["#1565c0", "Membro", 277, "Salton"],
  barqueiro_moreau: ["#37474f", "Membro", 141, "Lummox County"],
});
const act = (...x) => `<p class="lof-act">${x.filter(Boolean).join(" ")}</p>`;

/* ======================================================================
   FÓRUM · Leonida Oculta
   ====================================================================== */
THREADS.russo = {
  t: "Um bêbado no memorial do Russo jura que matou o presidente", board: "História oculta", by: "arquivista_vc", n: 4, src: S.russo,
  k: "Russo presidente Joe Russo memorial Downtown Vice City bêbado matou o presidente bunker casamata Sharktooth Island José Bermúdez Little Cuba gravação código cofre president bunker",
  html: () => post("arquivista_vc", "26 nov 2026, 09:14", `<p>Passem no <b>memorial do presidente Joe Russo</b>, no lado leste de Downtown. Um guia descreve como uma área verde em meia-lua. Tem um homem bêbado sentado na frente. Puxem conversa e perguntem o que aconteceu: ele diz que <b>foi ele quem matou o presidente</b> e dá o endereço dele.</p><p>Um guia chama o sujeito de <b>José Bermúdez</b>. Os outros só o chamam de “Jose” ou não dão nome.</p>`, act(pin("Memorial de Joe Russo, leste de Downtown: o bêbado diz que matou o presidente")))
    + post("pista_quente", "26 nov 2026, 15:40", `<p>Fui à tarde e ele não estava. Um dos guias recomenda ir <b>de dia, perto das 9h</b>, porque no fim da tarde ele às vezes some.</p>`)
    + post("arquivista_vc", "26 nov 2026, 21:02", `<p>Estou montando um acervo com tudo que dá para conferir: ${A("arquivorusso.lnd", "arquivorusso.lnd")}. A primeira pasta é o apartamento dele em Little Cuba.</p>`)
    + (T.has("b006_3") ? post("arquivista_vc", "28 nov 2026, 02:30", `<p>Fechei o dossiê. As duas casamatas estão no ${A("arquivorusso.lnd/floresta", "arquivo")}. Quem chegar à poltrona marcada com “???”, boa sorte.</p>`) : `<p class="lof-hidden">1 resposta oculta. Ela aparece quando você terminar o ${A("arquivorusso.lnd", "dossiê do arquivo")}.</p>`),
};
THREADS.hyde = {
  t: "Hyde Island: alguém voltou de lá inteiro?", board: "Encontros", by: "barqueiro_moreau", n: 4, visit: "b012_0", src: S.hyde,
  k: "Hyde Island ilha rio Moreau Lummox County sequestro sequestrado caçador hunter cão coleira bomba sofá mulher sofá picape Manhunt caçada humana dardo tranquilizante",
  html: () => post("barqueiro_moreau", "24 nov 2026, 19:05", `<p>Tem uma ilha no <b>rio Moreau</b>, no norte de Lummox County, chamada <b>Hyde Island</b>. Peguei um barco nas docas <b>logo ao sul da ilha</b>, desembarquei e dei uns passos. Levei um <b>dardo tranquilizante</b> e apaguei.</p>`, act(mapA("Moreau River", "📍 Rio Moreau no mapa"), pin("Hyde Island: barco das docas ao sul da ilha, no rio Moreau")))
    + post("rabo_de_raposa", "24 nov 2026, 20:41", `<p>Comigo foi em Vice City. Uma mulher estava sofrendo para pôr um <b>sofá numa picape</b>. Fui ajudar, e ela e os amigos me sequestraram. Acordei no mesmo lugar que você.</p>`)
    + post("barqueiro_moreau", "24 nov 2026, 22:10", `<p>Acorda-se num <b>contêiner</b>, sem nada, com uma <b>coleira-bomba</b> que explode se você sair da ilha. Alguém faz um discurso e a caçada começa. A presa é você.</p><p>A Vigia Noturna escreveu tudo no ${A("apagaramtudo.lnd/hyde", "Apagaram Tudo")}.</p>`)
    + post("lago_turvo", "25 nov 2026, 08:02", `<p>Detalhe: os guias não batem no capítulo. O GTABase lista no <b>capítulo 2</b>, o PowerPyx diz que vale <b>em qualquer capítulo</b>. Se morrer, você volta ao continente. Para tentar de novo, é só voltar à ilha.</p>`),
};
THREADS["fumaca-rosa"] = {
  t: "Fumaça ROSA saindo de garagens em Vice City", board: "Fenômenos", by: "pista_quente", n: 3, visit: "b026_0", src: S.kitty,
  k: "fumaça rosa gás rosa pink smoke garagem trailer Crosstown Tequesta Balsero Kitty Litter laboratório lab Tyrone Dook Spin On This",
  html: () => post("pista_quente", "22 nov 2026, 23:30", `<p>Na rua de trás da <b>Cross My Heart Tattoos</b>, em Crosstown, tinha fumaça <b>rosa</b> saindo de uma garagem. Alguém sabe o que é isso?</p>`, act(pin("Fumaça rosa: garagem atrás da Cross My Heart Tattoos, Crosstown")))
    + post("salton_turbo", "23 nov 2026, 00:12", `<p>É laboratório de <b>Kitty Litter</b>. Depois da missão “Here, Kitty Kitty” (capítulo 3), o <b>Tyrone</b> quer fechar todos. Cada um aparece como uma área de busca roxa: procure o prédio vazando fumaça rosa. Tyrone e Dook dão mais endereços se você perguntar.</p>`)
    + post("pista_quente", "23 nov 2026, 01:45", `<p>O pessoal do ${A("bocanotrombone.lnd/fumaca-rosa", "Boca no Trombone")} está juntando as denúncias por bairro. Tem uma garagem com teclado que ninguém abriu ainda.</p>`),
};
THREADS.conteiner = {
  t: "Contêiner laranja aberto no Lake Tallaloko (NÃO coma o que está lá dentro)", board: "Fenômenos", by: "lago_turvo", n: 4, src: S.cogu,
  k: "contêiner laranja container Lake Tallaloko Millport obra acampamento pacote ??? cogumelo mushroom trip labirinto viagem alucinação vigor stamina tatuagem backrooms",
  html: () => post("lago_turvo", "21 nov 2026, 22:50", `<p>Na margem <b>sudeste do Lake Tallaloko</b>, logo ao norte de Millport, tem um acampamento de obra: contêineres, <b>churrasqueira vermelha</b>, cooler e mesa de piquenique. Um contêiner <b>laranja</b> está de portas abertas. Um guia diz que é o do meio de três, outro fala só numa fileira. À noite fica mais fácil achar, por causa dos holofotes.</p><p>Na bancada do fundo tem uma caixa com um prompt <b>“???”</b>.</p>`, act(mapA("Lake Tallaloko", "📍 Lake Tallaloko no mapa"), pin("Lake Tallaloko, margem sudeste, ao norte de Millport: contêiner laranja, caixa ??? na bancada")))
    + post("pista_quente", "21 nov 2026, 23:20", `<p>Antes de comer, escolha o personagem: <b>só quem come ganha a recompensa</b>. E não aperte “Give Up” no canto da tela, que encerra tudo sem prêmio.</p>`)
    + post("lago_turvo", "22 nov 2026, 00:40", `<p>Comi. As portas fecharam. Um <b>corredor cinza</b> sem fim. Dica de quem já passou: vá até o fundo e <b>puxe a alavanca</b> da parede (a luz fica vermelha). Sem isso, os corredores se repetem para sempre.</p><p>Depois vêm salas escuras com troncos pendurados, corredores coloridos e uma sala enorme de contêineres flutuando. Lá no alto tem uma placa vermelha que brilha. Que palavra está nela?</p>`)
    + (T.has("b031_1") ? post("lago_turvo", "22 nov 2026, 02:15", `<p>Isso, é a saída. O resto do caminho (e o que se ganha) está no ${A("apagaramtudo.lnd/conteiner", "Apagaram Tudo")}. A Vigia Noturna foi até o fim.</p>`)
      : gate({ key: "b031_1", q: "O que diz a placa vermelha que brilha?", ans: ["EXIT", "saída", "saida"], ph: "Uma palavra", btn: "Responder", err: "Não é isso. Suba nos contêineres flutuantes e olhe de novo." }) + `<p class="lof-hidden">1 resposta oculta.</p>`),
};
THREADS.capri = {
  t: "Capri: a polícia de lá não leva ninguém para a delegacia", board: "Encontros", by: "capri_insone", n: 3, visit: "b032_0", src: S.capri,
  k: "Capri polícia policiais corruptos presos jaula artista de rua dourada estátua viva Beacon Circle Bean Machine preso cela crooked cops By Invitation Only Moreland",
  html: () => post("capri_insone", "27 nov 2026, 01:12", `<p>No <b>pavilhão de Beacon Circle</b>, no centro de Capri, tem uma artista de rua <b>pintada de dourado</b> na frente do Bean Machine. Esbarrei nela, a polícia chegou, e depois que ela correu eu conversei com os policiais. Tudo normal… até eu ser preso na mesma cidade, dias depois.</p>`, act(mapA("Beacon Circle Park", "📍 Beacon Circle no mapa"), pin("Capri: artista dourada no pavilhão de Beacon Circle, frente do Bean Machine")))
    + post("salton_turbo", "27 nov 2026, 02:03", `<p>São dois jeitos. Se um policial te abordar, <b>continue respondendo</b> até ele dar voz de prisão e não resista. Se ninguém te abordar: esbarre na artista, fique por perto quando os policiais chegarem e fale com eles. Depois cometa uma infração em Capri (1 ou 2 estrelas) e <b>se renda</b>.</p><p>No lugar da tela de “preso” vem uma cena, e você acorda <b>numa jaula</b>.</p>`)
    + post("capri_insone", "27 nov 2026, 03:30", `<p>Mandei tudo para o ${A("bocanotrombone.lnd/capri", "Boca no Trombone")}. Alguém lá conseguiu sair.</p>`),
};
THREADS.raposa = {
  t: "Homem fantasiado de raposa cercado por viaturas (Crosstown, de madrugada)", board: "Encontros", by: "rabo_de_raposa", n: 3, src: S.furry,
  k: "raposa fantasia furry fursuit cercado polícia viaturas madrugada noite Crosstown Miramar Drive Bayside Jack of Hearts No Paws Clause Chase Starfish Island Furverts",
  html: () => post("rabo_de_raposa", "25 nov 2026, 02:44", `<p>Madrugada, sirene, e um cara com <b>fantasia de raposa</b> laranja e branca cercado pela polícia na <b>Miramar Drive</b>, em Crosstown. Os policiais mandando ele se entregar.</p><p>O GTABase põe o encontro na frente do apartamento de Jason e Lucia no capítulo 3, entre <b>21h e 4h</b>. Tem jogador que achou em <b>Bayside</b>, a leste do Jack of Hearts.</p>`, act(mapA("Jack of Hearts", "📍 Jack of Hearts no mapa"), pin("Raposa cercada: Miramar Drive (Crosstown), 21h–4h; ou Bayside, a leste do Jack of Hearts")))
    + post("pista_quente", "25 nov 2026, 03:10", `<p>Seja rápido. Se você demorar, <b>a polícia atira nele</b> e acabou. Chegue perto, segure ↑ no direcional e escolha <b>“Offer Ride”</b>.</p>`)
    + post("rabo_de_raposa", "25 nov 2026, 04:02", `<p>Em Leonida ser furry é crime no jogo: um jornal fala em “Governor declares Leonida furry-free” e passa um anúncio da Anti-Furry Association. Tem uma denúncia sobre isso no ${A("bocanotrombone.lnd/raposa", "Boca no Trombone")}, e alguém respondeu de dentro.</p>`),
};
THREADS.yago = {
  t: "Grupo de rachas de Salton: quem é o Yago?", board: "Pessoas", by: "salton_turbo", n: 3, src: S.yago,
  k: "racha corrida de rua street race Salton Yago Manuel Santiago Freeway Run Bumper to Bumper Brother to Brother El Rincón Notorio Elegy Jason",
  html: () => post("salton_turbo", "28 nov 2026, 22:30", `<p>Depois de “Dealer's Choice” (capítulo 3), o <b>Manuel</b>, contato do Dre'Quan, põe o Jason num grupo de mensagens e marca um racha em <b>Salton</b>. Lá aparece um piloto chamado <b>Yago</b>.</p><p>Montei a versão web do grupo: ${A("rachasalton.lnd", "rachasalton.lnd")}.</p>`)
    + post("arquivista_vc", "28 nov 2026, 23:05", `<p>A última missão dele começa na porta dos fundos do <b>El Rincón Notorio</b>, em Little Cuba. Pertinho do apartamento do homem do ${A("leonidaoculta.lnd/t/russo", "memorial do Russo")}, aliás.</p>`, act(mapA("El Rincón Notorio", "📍 El Rincón Notorio no mapa")))
    + (T.has("b034_2") ? post("salton_turbo", "30 nov 2026, 01:00", `<p>Terminei. Não vou contar aqui, ${A("rachasalton.lnd/fim", "está no grupo")}.</p>`) : ""),
};

/* ======================================================================
   BLOG · Apagaram Tudo
   ====================================================================== */
POSTS.hyde = {
  t: "A ilha onde você é a caça", d: "25 de novembro de 2026", need: null, src: S.hyde,
  k: "Hyde Island ilha caçador Hunter cão coleira bomba Island Poacher FF-50 fuzil sniper rio Moreau sequestro caçada humana manhunt",
  body: () => `<p>No norte de Lummox County, no meio do rio Moreau, tem uma ilha onde alguém montou um jogo. Você acorda num contêiner, sem armas, com uma <b>coleira-bomba</b>: se sair da ilha, ela explode. Um <b>cão</b> e um <b>atirador</b> vêm atrás de você.</p>
    <ol><li><b>Corra para a tenda iluminada</b> logo à frente. O GTABase dá <b>10 segundos</b> depois do discurso. Lá tem uma pistola com <b>2 balas</b>.</li>
    <li><b>Noroeste:</b> suba na pilha de contêineres. Tem uma <b>espingarda</b> e mais munição de pistola.</li>
    <li><b>Sul:</b> caixotes com munição e uma injeção de adrenalina.</li>
    <li><b>O cão:</b> ele tem uma <b>luz vermelha na coleira</b>. Um tiro de pistola em Focus resolve. O GTABase o chama de <b>Caesar</b>, o PowerPyx só diz “um cão”.</li>
    <li><b>O Caçador:</b> blindado, com <b>visão noturna verde</b>. Corpo a corpo não funciona. Se mova (ele erra mais), esconda-se no escuro, espere ele chegar perto e mire na cabeça em Focus. Espingarda nas pernas o derruba.</li></ol>
    <p>Quando ele cai, uma voz de mulher anuncia sua vitória. <b>Antes de sair, revire o corpo dele.</b> Que arma você pegou?</p>
    <p class="apz-act">${mapA("Moreau River", "📍 rio Moreau no mapa", "apz-map")} ${pin("Hyde Island: tenda iluminada (2 balas), espingarda nos contêineres a noroeste, cão com luz vermelha, Caçador de visão noturna")}</p>
    ${gate({ key: "b012_1", cls: "apz-gate", q: "Que fuzil você tirou do corpo do Caçador?", ans: ["Island Poacher FF-50", "Island Poacher", "FF-50", "FF50"], ph: "Nome da arma", btn: "Conferir", err: "Não é essa. Olhe a roda de armas depois de pegar." })}
    ${T.has("b012_1") ? `<p class="apz-next">O <b>Island Poacher FF-50</b>, um fuzil de precisão único. Se você saiu da ilha sem ele, perdeu.</p>
    ${SP("o barco e o pagamento", `<p>Siga o marcador até o <b>barco no lado oeste</b> da ilha, embarque e mexa na bolsa no banco: seus itens voltam e vem o dinheiro.</p><p><b>Os guias não batem no valor:</b> o GTABase fala em cerca de <b>US$ 15.000</b> em dinheiro (e diz que há relatos de US$ 10.000 a 25.000, e de mais US$ 15.000 por BuckMe). O PowerPyx diz <b>US$ 30.000</b>: 15.000 por BuckMe e 15.000 em dinheiro.</p><p>Nenhum dos dois cita troféu.</p>`)}
    <p class="apz-next">Lummox County tem outra armadilha, essa sem tiros: ${A("leonidaoculta.lnd/t/conteiner", "o contêiner laranja do Lake Tallaloko")}.</p>` : ""}`,
};
POSTS.conteiner = {
  t: "O contêiner que não cabe dentro de si", d: "29 de novembro de 2026", need: "b031_1", src: S.cogu,
  lockMsg: "Post protegido. Diga, no fórum, o que está escrito na placa vermelha de dentro do contêiner.",
  k: "contêiner laranja Lake Tallaloko labirinto túnel alagado EXIT cristais roxos fogo Mind Maze Left Leg Award tatuagem vigor stamina",
  body: () => `<p>Eu comi o que estava na caixa. Ninguém me obrigou. Continuação de onde o fórum parou, depois da placa <b>EXIT</b>:</p>
    <ol><li><b>Sala dos contêineres flutuantes:</b> suba nos contêineres do meio e pule pelos objetos até a abertura com <b>luz azul</b>. O túnel escuro atrás dela te joga de volta na mesma sala. É normal. Suba de novo e vire para a placa EXIT.</li>
    <li><b>Túnel alagado:</b> você cai em água funda. Mergulhe e siga o caminho iluminado (um guia fala em águas-vivas brilhando) até a luz <b>vermelha e verde</b>. <b>Ali não dá para se afogar.</b></li>
    <li><b>Salas finais:</b> verde, laranja, a sala de fogo e a dos <b>cristais roxos</b>. No fim, de uma borda, você vê o próprio personagem dançando e acenando lá embaixo. Pule.</li></ol>
    <p>Flash branco. Você acorda no contêiner de verdade. Se estava de Lucia com o Jason por perto, ele manda mensagem perguntando por que ela se trancou num contêiner.</p>
    <p class="apz-act">${pin("Contêiner: luz azul, volta, EXIT; túnel alagado até a luz vermelha e verde; cristais roxos; pular da borda")}</p>
    ${gate({ key: "b031_2", cls: "apz-gate", q: "Que tatuagem ficou liberada no estúdio?", ans: ["Mind Maze Left Leg Award", "Mind Maze"], ph: "Nome da tatuagem", btn: "Conferir", err: "Não é esse nome. Abra o catálogo de qualquer estúdio de tatuagem." })}
    ${T.has("b031_2") ? `<p class="apz-next">A <b>Mind Maze Left Leg Award</b>. Ela fica liberada para compra em qualquer estúdio, não vem aplicada. E o prêmio de verdade: <b>vigor máximo aumentado para sempre</b>, só para quem comeu. Para os dois protagonistas, faça a viagem de novo com o outro. Os guias não citam troféu.</p>` : ""}`,
};

/* ======================================================================
   CLUBE DE MERGULHO · cartão BURG
   ====================================================================== */
DIVES.push(() => `<article class="mgl-c tb-mgl">${A("burg.lnd", `<h3>Estruturas BURG</h3>`)}<p>Prédios de pesquisa no fundo do mar com o nome <b>BURG</b> na porta. A instalação a <b>oeste da Mile Zero Air Station</b> e ao sul de Riquezas Keys fica, segundo um guia, embaixo de uma <b>plataforma amarela</b> flutuando. Achamos um portal deles ainda no ar.</p><p class="mgl-tag">Mar · escotilha · ${A("burg.lnd", "portal BURG")}</p>${mapA("Mile Zero Air Station", "📍 Mile Zero Air Station", "mgl-map")}</article>`);

/* ======================================================================
   BURG · burg.lnd — portal corporativo frio e abandonado
   ====================================================================== */
const FAC = [
  ["01", "Oeste da Mile Zero Air Station, sul de Riquezas Keys", "Um cofre guarda um meteorito.", "Mile Zero Air Station"],
  ["02", "Norte da Mile Zero Air Station", "Entrada pela escotilha ao lado da placa “Do Not Enter”.", "Mile Zero Air Station"],
  ["03", "Leste de Key Lento, perto da loja do Kenton", "Funda: leve equipamento de mergulho. Os laptops iniciam um objetivo de meteorito submerso.", ""],
  ["04", "Oeste de Wild Hog Point, costa de Kelly County", "Funda.", "Wild Hog Point"],
  ["05", "Leste de Little Hardin Island, costa de Leonard County", "No extremo leste do mapa.", ""],
];
site("burg.lnd", {
  name: "BURG",
  fav: { bg: "#0b1418", fg: "#ffd400", t: "B", font: "Orbitron,sans-serif" },
  pages: () => [{ url: "burg.lnd", title: "BURG · acesso restrito", text: "BURG Burg Industries Burg Facility instalação submarina submersa pesquisa fundo do mar mergulho underwater discovery descoberta subaquática Mile Zero plataforma amarela meteorito" },
    ...(T.has("b011_1") ? [{ url: "burg.lnd/rede", title: "Rede de instalações · BURG", text: "BURG Burg Facility instalações Mile Zero Riquezas Keys Key Lento Wild Hog Point Little Hardin meteorito laptops cofre" }] : [])],
  render(path) {
    const head = `<header class="tb-bg-head"><span class="tb-bg-logo">BURG</span><nav>${A("burg.lnd", "Acesso")}${T.has("b011_1") ? A("burg.lnd/rede", "Rede") : `<span class="tb-bg-off">Rede</span>`}</nav></header>`;
    const foot = `<footer class="tb-bg-foot"><p>${esc(FICTION)}</p>${srcList(S.burg)}<p>Sessão expirada · servidor sem manutenção</p></footer>`;
    if (path[0] === "rede") {
      if (!T.has("b011_1")) return page({ title: "BURG · acesso negado", cls: "tb-bg-page", html: `<div class="tb-bg">${head}<main class="tb-bg-main">${locked("ACESSO NEGADO. Identifique a instalação na tela de acesso.")}</main>${foot}</div>` });
      const rows = FAC.map(([n, w, d, m]) => `<li class="tb-bg-fac"><b>${n}</b><div><h3>${esc(w)}</h3><p>${esc(d)}</p>${m ? mapA(m, "Abrir no mapa", "tb-bg-map") : ""}</div></li>`).join("");
      return page({ title: "Rede de instalações · BURG", cls: "tb-bg-page", html: `<div class="tb-bg">${head}<main class="tb-bg-main">
        <p class="tb-bg-kick">// REDE DE INSTALAÇÕES · 5 REGISTROS</p><h1>Instalações</h1>
        <ol class="tb-bg-list">${rows}</ol>
        <aside class="tb-bg-note"><b>Nota do Clube de Mergulho</b><p>Esta ordem é a do GTA6BUGS. O PowerPyx numera diferente (lá o 1 fica em Mariana County, o 2 em Leonard County, o 3 em Kelly County e o 4 e o 5 em Mariana County), então o número que o seu menu mostrar pode não bater com este. A plataforma amarela vem de um só guia, que cita outro site e diz que “a maioria” fica embaixo de uma, sem dizer quais.</p><p>O que a BURG é, nenhum guia explica. O conteúdo de cada instalação vem de uma fonte só.</p></aside>
        ${T.has("b011_2") ? `<section class="tb-bg-ok"><h2>REGISTRO CONFIRMADO</h2><p>Um meteorito na mesa da instalação ao norte de Mile Zero, outro no cofre da instalação a oeste. Os fragmentos brilham no escuro, e o fórum tem um ${A("leonidaoculta.lnd/t/pedras", "tópico sobre pedras que brilham embaixo d'água")}.</p></section>`
          : gate({ key: "b011_2", cls: "tb-bg-gate", q: "Instalação 02, ao norte de Mile Zero: o que está sobre a mesa?", ans: ["meteorito", "meteorite", "fragmento de meteorito"], ph: "Objeto", btn: "Registrar", err: "Registro não confere. Entre pela escotilha ao lado da placa Do Not Enter." })}
        <p>${pin("BURG 02: norte de Mile Zero, escotilha ao lado da placa Do Not Enter")}</p></main>${foot}</div>` });
    }
    if (path.length) return null;
    return page({ title: "BURG · acesso restrito", cls: "tb-bg-page", html: `<div class="tb-bg">${head}<main class="tb-bg-main">
      <section class="tb-bg-hero"><p class="tb-bg-kick">// TERMINAL REMOTO · ACESSO RESTRITO</p><h1>Identifique a instalação.</h1>
      <p>Este terminal só abre para quem esteve lá dentro. No jogo, a estrutura entra na sua lista em <b>Progresso › Coleções › Exploração › Pontos de interesse › Descobertas subaquáticas</b> (também dá para buscar pelo nome no mapa, em Exploração). São <b>33</b> descobertas subaquáticas no total.</p>
      <p>Comece pela que fica a <b>oeste da Mile Zero Air Station</b>. Vá de barco, com equipamento de mergulho.</p>
      ${mapA("Mile Zero Air Station", "Mile Zero Air Station no mapa", "tb-bg-map")} ${mapA("Riquezas Keys", "Riquezas Keys no mapa", "tb-bg-map")}</section>
      ${T.has("b011_1") ? `<p class="tb-bg-ok">IDENTIFICAÇÃO ACEITA. ${A("burg.lnd/rede", "Abrir a rede de instalações →")}</p>`
        : gate({ key: "b011_1", cls: "tb-bg-gate", q: "Nome da descoberta, como o menu Exploração mostra", ans: ["Burg Facility", "Burg Facility 1", "Instalação Burg", "Burg"], ph: "NOME", btn: "Entrar", err: "IDENTIFICAÇÃO INVÁLIDA. Confira o nome no menu do jogo." })}
      <p>${pin("BURG: instalação a oeste da Mile Zero Air Station, sul de Riquezas Keys")}</p></main>${foot}</div>` });
  },
});

/* ======================================================================
   ARQUIVO RUSSO · arquivorusso.lnd — acervo independente, pastas datilografadas
   ====================================================================== */
const ARQ = [["", "Ficha"], ["apartamento", "Pasta 1 · Little Cuba"], ["sharktooth", "Pasta 2 · Sharktooth"], ["floresta", "Pasta 3 · A floresta"]];
const arqNeed = { apartamento: null, sharktooth: "b006_1", floresta: "b006_2" };
site("arquivorusso.lnd", {
  name: "Arquivo Russo",
  fav: { bg: "#e9dfc6", fg: "#8b1a1a", t: "R", font: "'Libre Caslon Text',Georgia,serif" },
  pages: () => [{ url: "arquivorusso.lnd", title: "Arquivo Russo · acervo sobre o presidente Joe Russo", text: "Joe Russo presidente arquivo memorial Downtown José Bermúdez Little Cuba gravação 1917 bunker casamata Sharktooth Island cofre Protocolo OBSESS escotilha tanque Cold War 556 Russo's 1922" },
    { url: "arquivorusso.lnd/apartamento", title: "Pasta 1: o apartamento de Little Cuba · Arquivo Russo", text: "apartamento Little Cuba bandeiras cubanas Euroform Automotive gravação data de nascimento foto Sharktooth projeção telefone" }],
  render(path) {
    const id = path[0] || "";
    if (path.length > 1 || !ARQ.some(([k]) => k === id)) return null;
    const tabs = `<nav class="tb-ar-tabs">${ARQ.map(([k, t]) => { const open = !arqNeed[k] || T.has(arqNeed[k]); return open ? A("arquivorusso.lnd" + (k ? "/" + k : ""), esc(t), k === id ? "on" : "") : `<span class="tb-ar-x" title="Pasta lacrada">${esc(t)}</span>`; }).join("")}</nav>`;
    const shell = (title, body) => page({ title: title + " · Arquivo Russo", cls: "tb-ar-page", html: `<div class="tb-ar"><header class="tb-ar-head"><p class="tb-ar-kick">Acervo independente · Vice City</p><h1>Arquivo Russo</h1><p>Tudo o que se pode conferir sobre a morte do presidente Joe Russo.</p></header>${tabs}<main class="tb-ar-sheet">${body}</main><footer class="tb-ar-foot"><p>${esc(FICTION)}</p>${srcList(S.russo)}</footer></div>` });
    if (arqNeed[id] && !T.has(arqNeed[id])) return shell("Pasta lacrada", locked(id === "sharktooth" ? "Pasta lacrada. Diga o código que sai da gravação do apartamento (Pasta 1)." : "Pasta lacrada. Diga o código do cofre da casamata de Sharktooth (Pasta 2)."));
    if (id === "apartamento") return shell("Pasta 1", `<p class="tb-ar-stamp">PASTA 1</p><h2>O apartamento de Little Cuba</h2>
      <p>O homem do memorial dá o endereço, mas o jogo não marca nada no mapa. Pelos guias: <b>sul de Little Cuba</b>, um quarteirão abaixo da oficina <b>Euroform Automotive</b>, num prédio <b>cor de salmão com bandeiras cubanas</b>. Um guia dá a rua: <b>NE 4th Ave</b>. Entre no apartamento do andar de cima com a bandeira na janela.</p>
      <p>${mapA("Euroform Automotive", "📍 Euroform Automotive (o prédio fica ao sul)", "tb-ar-map")}</p>
      <h3>Examine tudo</h3><ul><li>a projeção na parede;</li><li>a foto no balcão;</li><li>a <b>gravação</b> na mesa (ouça inteira);</li><li>a foto na parede com o presidente em <b>Sharktooth Island</b>;</li><li>o telefone na bancada da cozinha, com um vídeo.</li></ul>
      <p>Na gravação aparece uma data de nascimento. Os guias concordam que ela vira o código da primeira porta.</p>
      <p>${pin("Russo: apartamento no sul de Little Cuba, prédio salmão com bandeiras cubanas; ouvir a gravação")}</p>
      ${T.has("b006_1") ? `<p class="tb-ar-ok">CONFERIDO: 3 de janeiro de 1917 → <b>010317</b>. ${A("arquivorusso.lnd/sharktooth", "Abrir a Pasta 2 →")}</p>`
        : gate({ key: "b006_1", cls: "tb-ar-gate", q: "Que código sai da data da gravação? (dia, mês e ano com 2 dígitos)", ans: ["010317", "03011917", "3 de janeiro de 1917", "january 3 1917", "january 3rd 1917", "3 january 1917"], ph: "DDMMAA", btn: "Carimbar", err: "Não confere. Ouça a gravação inteira de novo." })}`);
    if (id === "sharktooth") return shell("Pasta 2", `<p class="tb-ar-stamp">PASTA 2</p><h2>A casamata de Sharktooth Island</h2>
      <p><b>Onde:</b> Sharktooth Island, em Leonard County. Um guia diz “logo ao sul de Little Hardin Island, na altura do Richard Barebone State Park”. Outro diz “logo ao norte de Waning Sands”. A ilha fica entre os dois. Vá de lancha ou jet ski e procure a entrada na <b>costa norte</b>. Um guia sugere escanear a entrada com o app WAiNK.</p>
      <p>${mapA("Sharktooth Island", "📍 Sharktooth Island no mapa", "tb-ar-map")}</p>
      <ol><li>Porta: <b>010317</b>.</li><li>Primeira à direita: o quadro de força. Religue.</li><li>Duas portas adiante, a sala com o <b>selo presidencial</b> no chão. Ignore o cofre da parede por enquanto.</li>
      <li>Sente-se à mesa do canto. Gaveta da direita (um guia cita <b>charutos</b>), depois o <b>telefone vermelho</b>.</li>
      <li>Um bipe vem da outra sala: na estação de comunicação, toque a gravação <b>duas vezes</b>. Na segunda, Russo dita <b>5297</b>, embaralhado.</li>
      <li>Volte à mesa: o arquivo na gaveta lista três protocolos. Use o <b>Protocolo 2</b> (ordem 2-3-4-1).</li></ol>
      <p>${pin("Russo 2: Sharktooth, força à direita, telefone vermelho, gravação 2x = 5297, Protocolo 2")}</p>
      ${T.has("b006_2") ? `<p class="tb-ar-ok">CONFERIDO: o cofre abre com <b>2975</b>. Dentro: a pistola lendária <b>Russo's 1922</b>, munição e uma <b>foto</b>. Um guia também cita, em outro lugar da casamata, uma foto do presidente apertando a mão de um alienígena. ${A("arquivorusso.lnd/floresta", "Abrir a Pasta 3 →")}</p>`
        : gate({ key: "b006_2", cls: "tb-ar-gate", q: "Combinação do cofre", ans: ["2975"], ph: "····", btn: "Carimbar", err: "Não abre. Reordene os dígitos pelo Protocolo 2." })}`);
    if (id === "floresta") return shell("Pasta 3", `<p class="tb-ar-stamp">PASTA 3</p><h2>A segunda casamata</h2>
      <p>Vire a foto do cofre. No verso há uma palavra escrita em dígitos de calculadora, e ela vira o código da escotilha.</p>
      <p><b>Onde:</b> os guias divergem. O TheGamer diz <b>sudoeste do mapa, a oeste de Tola Bay</b> e ao sul da Richardson Hunting Supplies, morro abaixo a partir de uma estrada de terra. O GameByte cita um guia que põe entre <b>Tola Bay e Big Pine</b> e outro que diz noroeste de Grassrivers. Um terceiro diz sudoeste do norte de Mariana County, numa área de brejo. Todos falam de uma <b>escotilha quadrada</b> no chão e de um <b>teclado preso numa árvore</b>. Vá de dia.</p>
      <p>${mapA("Tola Bay", "📍 Tola Bay", "tb-ar-map")} ${mapA("Big Pine", "📍 Big Pine", "tb-ar-map")}</p>
      ${T.has("b006_3") ? `<p class="tb-ar-ok">CONFERIDO: <b>OBSESS</b> = <b>085355</b>.</p>
        <ol><li>Lanterna. Canto sudeste: depois da sala de arquivos, a bancada com o quadro de força. Religue.</li><li>Canto sudoeste: agache sob a porta de metal quebrada até a sala de controle. Na sala ao lado, gravações de voz com mais história.</li>
        <li><b>Primeiro botão vermelho:</b> abre o hangar. Lá estão um <b>tanque</b> e o fuzil <b>Cold War 556</b> (fundo à direita). Um guia diz que o tanque não pode ser guardado nem vendido, e que atirar com ele dá seis estrelas.</li></ol>
        ${SP("o segundo botão e a poltrona", `<p>Volte e aperte o <b>segundo botão vermelho</b>. Na sala da TV com espiral roxa e branca, sente na poltrona marcada com “???”. Começa um transe em primeira pessoa entre um “bunker do passado” e um “do futuro”, com telefones vermelhos, um relógio de parede e Russo andando pelos corredores.</p>
        <ul><li>Porta ao lado da mesa (passado): <b>090607</b>.</li><li>Senha do computador: <b>President Russo 0612</b>, depois “Find The Source”.</li><li>No futuro, examine a foto da parede para abrir o estojo da pistola. No passado, escolha “Break The Cycle”, passe pelas portas vermelhas e atire em Russo.</li></ul>
        <p><b>Recompensas citadas:</b> Focus máximo aumentado, uma tatuagem, a pistola <b>Brainwasher 1922</b> (ao lado da TV) e, segundo um guia, a <b>Duke 1922</b> do estojo e um arquivo para entregar ao Jose no sofá. Os guias não citam troféu.</p>`)}
        <p class="tb-ar-ok">Dossiê fechado. ${A("leonidaoculta.lnd/t/russo", "Voltar ao fórum →")}</p>`
        : gate({ key: "b006_3", cls: "tb-ar-gate", q: "O que está escrito no verso da foto?", ans: ["OBSESS", "085355"], ph: "Palavra ou código", btn: "Carimbar", err: "Não confere. Vire a foto que estava no cofre." })}`);
    return shell("Ficha", `<p class="tb-ar-stamp">FICHA</p><h2>Joe Russo, presidente</h2>
      <p>Em Downtown, no lado leste, há um <b>memorial</b> ao presidente Joe Russo. Na frente dele fica sentado um homem bêbado que diz ter matado o presidente. A história dele leva a <b>duas casamatas escondidas</b>.</p>
      <dl class="tb-ar-dl"><dt>Testemunha</dt><dd>José Bermúdez, segundo um guia. Os outros não dão nome.</dd><dt>Quando ir</dt><dd>De dia (um guia recomenda por volta das 9h).</dd><dt>Discussão</dt><dd>${A("leonidaoculta.lnd/t/russo", "Leonida Oculta")}</dd></dl>
      <p>As pastas se abrem conforme você confere as coisas no jogo. Comece pela ${A("arquivorusso.lnd/apartamento", "Pasta 1: o apartamento")}.</p>`);
  },
});

/* ======================================================================
   BOCA NO TROMBONE · bocanotrombone.lnd — denúncias anônimas de moradores
   ====================================================================== */
const BOCA = {
  "fumaca-rosa": { t: "Fumaça rosa em garagens de Vice City", tag: "Vice City · vários bairros", src: S.kitty, k: "fumaça rosa gás rosa garagem laboratório Kitty Litter Balsero teclado outdoor 1999 Crosstown Tequesta Vice-Dale Rocky Chavez Tyrone Spin On This Grayson" },
  capri: { t: "Presos que nunca chegaram à delegacia de Capri", tag: "Capri · Mariana County", src: S.capri, k: "Capri polícia jaula presos artista dourada Beacon Circle CPD Moreland 850 espingarda porta-malas estagiário fuga barco" },
  raposa: { t: "Fantasiado de raposa cercado pela polícia", tag: "Crosstown · madrugada", src: S.furry, k: "raposa furry Chase fantasia polícia Offer Ride garagem Starfish Island esconderijo Furry DW-9 Apex Spirit Furverts" },
};
site("bocanotrombone.lnd", {
  name: "Boca no Trombone",
  fav: { bg: "#ffd60a", fg: "#111", t: "!", font: "Anton,sans-serif" },
  pages: () => [{ url: "bocanotrombone.lnd", title: "Boca no Trombone · denúncias anônimas de Leonida", text: "denúncia anônima denúncias moradores Vice City Capri polícia " + Object.values(BOCA).map((b) => b.t + " " + b.k).join(" ") },
    ...Object.entries(BOCA).map(([id, b]) => ({ url: "bocanotrombone.lnd/" + id, title: b.t + " · Boca no Trombone", text: b.k }))],
  render(path) {
    const id = path[0] || "", b = BOCA[id];
    if (path.length > 1 || (id && !b)) return null;
    const head = `<header class="tb-bt-head"><div class="tb-bt-logo"><i aria-hidden="true">📣</i><b>BOCA NO<br>TROMBONE</b></div><p>Denúncia anônima de morador para morador. A gente não liga para a polícia, a gente publica.</p><nav>${A("bocanotrombone.lnd", "Denúncias")}${Object.keys(BOCA).map((k) => A("bocanotrombone.lnd/" + k, esc(BOCA[k].tag.split(" · ")[0]), k === id ? "on" : "")).join("")}</nav></header>`;
    const foot = (s) => `<footer class="tb-bt-foot"><p>${esc(FICTION)}</p>${srcList(...s)}</footer>`;
    const shell = (title, body, s) => page({ title: title + " · Boca no Trombone", cls: "tb-bt-page", html: `<div class="tb-bt">${head}${body}${foot(s)}</div>` });
    const rep = (n, when, txt) => `<article class="tb-bt-rep"><p class="tb-bt-who">Denúncia nº ${n} · ${esc(when)} · anônimo</p>${txt}</article>`;
    if (id === "fumaca-rosa") {
      const k1 = T.has("b026_1"), k2 = T.has("b026_2");
      return shell(b.t, `<section class="tb-bt-case"><p class="tb-bt-tag">${esc(b.tag)}</p><h1>${esc(b.t)}</h1>
        ${rep("0412", "22/11 · 23h50", `<p><b>Crosstown:</b> garagem atrás do prédio da <b>Cross My Heart Tattoos</b>. Sempre tem um cara de guarda na frente.</p>`)}
        ${rep("0415", "23/11 · 02h10", `<p><b>Tequesta:</b> andar de cima do motel em forma de <b>C</b>, o do lado leste. O cozinheiro jogou um béquer e pegou fogo em tudo.</p>`)}
        ${rep("0419", "23/11 · 14h05", `<p><b>Balsero:</b> garagem no prédio do meio, com <b>teclado numérico</b> na porta. O número está num <b>outdoor ali perto</b>, eu juro.</p>`)}
        <p class="tb-bt-note">Quem paga para fechar: <b>Tyrone</b>, por BuckMe, <b>US$ 2.000 ou 2.500</b> por laboratório. Na garagem, destrua o equipamento com explosivo ou fogo. Laboratório queimado fica com cara de queimado, é o único jeito de saber. Dá para fazer depois da história também. O PowerPyx diz que são 14, mas lista 13.</p>
        <p class="tb-bt-act">${pin("Gás rosa: Crosstown (atrás da Cross My Heart), Tequesta (motel em C, leste), Balsero (teclado; código no outdoor)")}</p>
        ${k1 ? `<p class="tb-bt-ok">Confirmado: <b>1999</b>. Lá dentro, no balcão do fundo à esquerda, tem um recibo para examinar.</p>`
          : gate({ key: "b026_1", cls: "tb-bt-gate", q: "Qual é o código do teclado da garagem de Balsero?", ans: ["1999"], ph: "····", btn: "Confirmar", err: "Errado. Olhe o outdoor perto da garagem." })}
        ${k1 ? rep("0431", "25/11 · 03h30", `<p><b>Vice-Dale:</b> trailer no centro, entrei pela janela do lado leste. Não tinha cozinheiro, só um sem-teto, que foi embora quando mandei. Em cima de uma mesa tinha um <b>cartão de visita</b>. De quem era?</p>`)
          + (k2 ? `<p class="tb-bt-ok">Confirmado: <b>Rocky Chavez</b>.</p>
            ${SP("o laboratório principal e o troféu", `<p>Com laboratórios suficientes fechados, abre a missão <b>Spin On This</b>, só com Jason. Ela começa num <b>restaurante na saída de Grayson</b>, em Lummox County. Vá de colete e com arma longa.</p>
            <ol><li>Tyrone distrai o recepcionista do motel a leste. Suba a escada da esquerda até a <b>porta verde</b> com um guarda.</li><li>No quarto, uma porta de madeira no chão. A chave está com o recepcionista.</li><li>Limpe o laboratório e plante explosivos nos <b>dois tonéis</b> de cima. Vem uma segunda leva pela porta.</li>
            <li>Tyrone abre uma escotilha junto a um <b>cano</b>: desça e persiga <b>Rocky</b> até o fim (atirar no cano não adianta). Lá fora, ele atira em você. Os guias não dizem se é o mesmo Rocky do cartão.</li></ol>
            <p>Recompensa: <b>US$ 10.000</b> e o troféu de bronze <b>Spin On This!</b>. O GTABase diz que a missão conta para os 100%.</p>`)}
            ${mapA("Grayson Motel", "📍 Grayson (Lummox County)", "tb-bt-map")}`
            : gate({ key: "b026_2", cls: "tb-bt-gate", q: "Que nome está no cartão de visita?", ans: ["Rocky Chavez", "Chavez"], ph: "Nome e sobrenome", btn: "Confirmar", err: "Não é esse. Examine o cartão no trailer de Vice-Dale." }))
          : `<p class="tb-bt-hid">1 denúncia oculta até alguém confirmar o código de Balsero.</p>`}
        <p class="tb-bt-act">Policiais que somem com gente: ${A("bocanotrombone.lnd/capri", "denúncia de Capri →")}</p></section>`, [b.src]);
    }
    if (id === "capri") {
      const k = T.has("b032_1");
      return shell(b.t, `<section class="tb-bt-case"><p class="tb-bt-tag">${esc(b.tag)}</p><h1>${esc(b.t)}</h1>
        ${rep("0388", "27/11 · 04h12", `<p>Fui preso em <b>Capri</b> e acordei numa <b>jaula</b>. Tinha mais gente presa e a <b>artista dourada</b> do pavilhão de Beacon Circle. Quando um policial levou ela lá para fora, eu apertei várias vezes <b>Quadrado</b> (PlayStation) / <b>X</b> (Xbox) na porta da jaula até ela ceder. Saí pela mesma porta que ele usou, sem ser visto.</p>`)}
        ${rep("0389", "27/11 · 04h40", `<p>Na porta da garagem tem um policial sozinho. Pegue por trás e reviste: ele está com as <b>chaves das jaulas</b>. Outro volta para ver o colega, então esconda o corpo. Passando a garagem, uma <b>viatura com o porta-malas aberto</b>: lá está o seu equipamento. E tem uma arma a mais, que você precisa pegar com <b>L1/LB</b>, porque ela não vem sozinha. Qual é?</p>`)}
        <p class="tb-bt-act">${mapA("Beacon Circle Park", "📍 Beacon Circle (Capri)", "tb-bt-map")} ${pin("Capri: jaula, apertar Quadrado/X quando levarem a artista; chaves com o policial da garagem; arma no porta-malas (L1/LB)")}</p>
        ${k ? `<p class="tb-bt-ok">Confirmado: a espingarda <b>CPD Moreland 850</b>. É a recompensa da missão (o GTABase não cita troféu) e só existe no porta-malas.</p>
          ${SP("o resto da noite", `<p>Os policiais perto da churrasqueira e da garagem se separam: dá para pegar um por um ou entrar atirando. O GTABase diz que um <b>estagiário</b> se rende e pede para ir embora, e você decide se poupa ou não. O GTA BOOM fala só que “um policial pediu para ser solto”.</p>
          <p>Abra as duas jaulas que sobraram (chave ou tiro na fechadura) e fuja de carro ou de barco pelo cais.</p><p><b>A artista dourada não pode ser salva</b>, segundo o GTABase: o policial a mata antes de você chegar. Um comentário lá diz o contrário, sem prova.</p>`)}`
          : gate({ key: "b032_1", cls: "tb-bt-gate", q: "Que arma estava no porta-malas da viatura?", ans: ["CPD Moreland 850", "Moreland 850", "Moreland"], ph: "Nome da arma", btn: "Confirmar", err: "Não é essa. Olhe o nome quando pegar a arma." })}
        <p class="tb-bt-act">Outra da polícia: ${A("bocanotrombone.lnd/raposa", "o homem fantasiado de raposa →")}</p></section>`, [b.src]);
    }
    if (id === "raposa") {
      const k1 = T.has("b033_1"), k2 = T.has("b033_2");
      return shell(b.t, `<section class="tb-bt-case tb-bt-fur"><p class="tb-bt-tag">${esc(b.tag)}</p><h1>${esc(b.t)}</h1>
        ${rep("0402", "25/11 · 02h50", `<p>Miramar Drive, Crosstown. Um homem de <b>fantasia de raposa</b> laranja e branca, viaturas em volta, policiais mandando ele vir “por bem”. Parei o carro e escolhi <b>“Offer Ride”</b>. Na hora: <b>três estrelas</b>.</p>`)}
        ${rep("0403", "25/11 · 03h05", `<p>Ele me mandou entrar num <b>estacionamento coberto</b>, e lá dentro a procura zerou. Tinha mais gente fantasiada esperando. Depois de um impasse tenso, viramos amigos. Ele se apresentou, mas o nome eu não guardei.</p>`)}
        <p class="tb-bt-note">No jogo, ser furry é proibido: um anúncio de TV pago pela “Anti-Furry Association” pede para a população denunciar atividade furry. Esta página não repassa nada para ninguém.</p>
        <p class="tb-bt-act">${mapA("Jack of Hearts", "📍 Jack of Hearts (Bayside fica a leste)", "tb-bt-map")} ${pin("Raposa: Offer Ride rápido; 3 estrelas; estacionamento coberto zera a procura")}</p>
        ${k1 ? `<article class="tb-bt-reply"><p class="tb-bt-who">Resposta de “uma amiga do Chase” · 25/11 · 05h00</p><p>Obrigada por não ter deixado o <b>Chase</b> lá. Um dos nossos levou o seu carro para despistar a polícia. Você dirigiu a nossa van, com cuidado, até a casa em <b>Starfish Island</b>. Lá você escolheu um presente. Qual foi a arma que a gente te ofereceu?</p></article>`
          + (k2 ? `<p class="tb-bt-ok">Confirmado: a <b>Furry DW-9</b>, submetralhadora única. A outra opção era <b>US$ 15.000</b>. Se você não escolhe, o GTABase diz que fica com a arma. O arsenal do esconderijo (armas raras, munição e colete) continua aberto depois. Sem troféu.</p>
            ${SP("o que acontece com eles", `<p>Segundo a GTA Wiki, o grupo se chama <b>Furverts</b>. A amiga é <b>Apex</b> (leoa) e o que leva o seu carro é <b>Spirit</b> (esquilo). A wiki diz que mais tarde o Weazel News mostra as cabeças das fantasias de Chase e Apex apreendidas, e que a polícia declarou os furries “extintos”.</p><p>A wiki também lista outros destinos possíveis: garagens como a <b>Fleeca Field</b> e esconderijos em <b>East Rialto Island</b> ou <b>Peacock Estates</b>. O GTABase só fala em Starfish Island.</p>`)}`
            : gate({ key: "b033_2", cls: "tb-bt-gate", q: "Que arma única ofereceram no esconderijo?", ans: ["Furry DW-9", "DW-9", "DW9"], ph: "Nome da arma", btn: "Confirmar", err: "Não foi essa. Olhe as opções de recompensa no esconderijo." }))
          : gate({ key: "b033_1", cls: "tb-bt-gate", q: "Como se chama o homem fantasiado de raposa?", ans: ["Chase"], ph: "Nome", btn: "Confirmar", err: "Não é esse nome. Escute quando ele se apresentar." })}
        <p class="tb-bt-act">Também em Vice City: ${A("bocanotrombone.lnd/fumaca-rosa", "fumaça rosa nas garagens →")}</p></section>`, [b.src]);
    }
    const cards = Object.entries(BOCA).map(([k, x]) => `<article class="tb-bt-card">${A("bocanotrombone.lnd/" + k, `<p class="tb-bt-tag">${esc(x.tag)}</p><h2>${esc(x.t)}</h2><span>Ler denúncias →</span>`)}</article>`).join("");
    return shell("Denúncias", `<section class="tb-bt-home"><h1>Denúncias recentes</h1><p>Cada denúncia foi conferida por outro morador no jogo antes de ir ao ar.</p><div class="tb-bt-grid">${cards}</div></section>`, [S.kitty, S.capri, S.furry]);
  },
});

/* ======================================================================
   RACHA SALTON · rachasalton.lnd — o grupo de mensagens dos rachas
   ====================================================================== */
site("rachasalton.lnd", {
  name: "Racha Salton",
  fav: { bg: "#0a0a12", fg: "#00e5ff", t: "RS", font: "'Barlow Condensed',sans-serif" },
  pages: () => [{ url: "rachasalton.lnd", title: "Racha Salton · grupo de corridas de rua", text: "racha rachas corrida de rua street race Salton Vice City Yago Manuel Santiago Freeway Run Dealer's Choice Bumper to Bumper Race Against Yago Brother to Brother aluguel de carro Jason" }],
  render(path) {
    if (path.length && path[0] !== "fim") return null;
    const m = (who, txt, me) => `<div class="tb-rs-msg${me ? " me" : ""}"><b>${esc(who)}</b><p>${txt}</p></div>`;
    const day = (t) => `<p class="tb-rs-day">${esc(t)}</p>`;
    const head = `<header class="tb-rs-head"><span class="tb-rs-av">RS</span><div><b>RACHA SALTON 🏁</b><small>grupo · 38 membros</small></div><nav>${A("rachasalton.lnd", "Chat")}${T.has("b034_1") ? A("rachasalton.lnd/fim", "Fixadas") : ""}</nav></header>`;
    const foot = `<footer class="tb-rs-foot"><p>${esc(FICTION)}</p>${srcList(S.yago)}</footer>`;
    const shell = (title, body) => page({ title, cls: "tb-rs-page", html: `<div class="tb-rs">${head}<main class="tb-rs-chat">${body}</main>${foot}</div>` });
    if (path[0] === "fim") {
      if (!T.has("b034_1")) return shell("Racha Salton", locked("Mensagens fixadas só para quem já correu a corrida do Yago."));
      const k = T.has("b034_2");
      return shell("Fixadas · Racha Salton", day("Mensagens fixadas") + m("salton_turbo", `📌 <b>Brother to Brother</b> (3ª missão do Yago, só Jason, capítulo 3). Alguns dias depois de “Race Against Yago” chega mensagem dele. Começa na <b>porta dos fundos do El Rincón Notorio</b>, em Little Cuba.`)
        + `<p class="tb-rs-act">${mapA("El Rincón Notorio", "📍 El Rincón Notorio", "tb-rs-map")} ${pin("Yago 3: porta dos fundos do El Rincón Notorio, Little Cuba")}</p>`
        + m("salton_turbo", `O Yago quer cobertura num encontro com um traficante. Dirija até o ponto no <b>oeste de Vice City</b> e estacione ao lado do carro de corrida.`)
        + m("nitro_nita", `Deu ruim lá. Pega a <b>bolsa</b> onde o cara caiu e volta lutando até o carro, perto do Yago. Depois é seguir ele.`)
        + m("nitro_nita", `Fiquei com o carro dele na garagem. Alguém mais ficou? Qual era?`)
        + (k ? m("salton_turbo", `O <b>Elegy</b> do Yago (“Yago's Elegy”). Guarde numa garagem ou venda num Pay 'n' Spray. E a bolsa do tiroteio dá para vender num receptador.`)
          + SP("o fim do Yago e a escolha", `<p>O Yago capota o carro. Nos destroços, ele confessa: era <b>policial infiltrado</b> e devia prender todo mundo no encontro, Jason incluído, mas não conseguiu porque tinha se apaixonado pelo Jason.</p><p>Você pode tentar arrancar a porta ou ir embora. <b>O Yago morre de qualquer jeito.</b> Ir embora dá a marca <b>Ruthless</b> no Perfil Criminal. A missão conta para o troféu <b>Strangers &amp; Freaks</b>.</p>`)
          + `<p class="tb-rs-act">Little Cuba guarda outra história: ${A("arquivorusso.lnd", "o arquivo do presidente Russo")}.</p>`
          : gate({ key: "b034_2", cls: "tb-rs-gate", q: "Que carro do Yago você pode guardar?", ans: ["Elegy", "Yago's Elegy", "Yagos Elegy"], ph: "Modelo", btn: "Enviar", err: "Não é esse. Olhe o nome do carro na garagem." })));
    }
    return shell("Racha Salton · grupo de corridas", day("Hoje")
      + m("salton_turbo", `Bem-vindos. Quem entrou pelo <b>Manuel</b> depois de “Dealer's Choice”: o racha é em <b>Salton</b>. Dá para alugar um de <b>três carros</b>, de US$ 600 a 900. O mais caro tem os melhores números e facilita. 1º lugar paga <b>US$ 3.000</b>.`)
      + m("nitro_nita", `O Yago estava lá na largada e veio falar comigo depois. Gente boa. Pediu mentoria (é a “Bumper to Bumper”).`)
      + m("salton_turbo", `⚠️ Depois disso, alguns dias no jogo e chega mensagem do Yago chamando para correr contra ele: <b>Race Against Yago</b>. Aparece com ícone de <b>ampulheta</b>, tempo limitado, faça logo. O PowerPyx diz que o 1º lugar paga <b>US$ 3.800</b>, e chegar atrás também encerra a missão, só paga menos.`)
      + m("nitro_nita", `No ponto de encontro, fala com o <b>Santiago</b>. Ele mostra uma lista de corridas. A do Yago é a segunda. Como chama mesmo?`)
      + `<p class="tb-rs-act">${pin("Yago: Race Against Yago (ampulheta), falar com Santiago em Salton, escolher a 2ª corrida")}</p>`
      + (T.has("b034_1") ? m("salton_turbo", `<b>Freeway Run</b>. Vai lá. Quando o Yago mandar a próxima, ${A("rachasalton.lnd/fim", "olha as fixadas")}.`, true)
        : gate({ key: "b034_1", cls: "tb-rs-gate", q: "Qual é a segunda corrida que o Santiago oferece?", ans: ["Freeway Run"], ph: "Nome da corrida", btn: "Enviar", err: "Não é essa. Confira a lista do Santiago." })));
  },
});

U.dir.push(
  { url: "arquivorusso.lnd", name: "Arquivo Russo", desc: "Acervo independente sobre o presidente Joe Russo." },
  { url: "bocanotrombone.lnd", name: "Boca no Trombone", desc: "Denúncias anônimas de moradores de Leonida." },
  { url: "rachasalton.lnd", name: "Racha Salton", desc: "O grupo das corridas de rua de Salton." },
);
}
