/* Trilha E: lugares, tesouros e detalhes escondidos.
   Autores (apelidos, moradores, blogueiros, sócios de clube) são personagens fictícios.
   Pistas, lugares, nomes de itens e troféus vêm dos guias citados no rodapé de cada página. */
{
const K = window.LEO_TRAILKIT;
const { esc, A, X, U, site, T, srcList, FICTION, THREADS, USERS, POSTS, DIVES, mapA, pin, gate, locked, page, post, addMyst } = K;

/* ---------------- fontes ---------------- */
const R = ["PowerPyx: guia de troféus", "https://www.powerpyx.com/gta-6-grand-theft-auto-vi-trophy-guide-roadmap/"];
const G = ["GTABase: troféus", "https://www.gtabase.com/gta-6/achievements"];
const S = {
  kenton: [["PowerPyx: Kenton Sets", "https://www.powerpyx.com/gta-6-all-kenton-sets-locations-search-the-dive-sites/"], ["GTA BOOM: caça ao tesouro", "https://www.gtaboom.com/gta-6-treasure-hunting-2b73"], G, R],
  mar: [["GTABase: Maritime Disputes", "https://www.gtabase.com/gta-6/strangers/maritime-disputes"], ["PowerPyx: Maritime Dispute", "https://www.powerpyx.com/gta-6-maritime-dispute-stop-by-kentons-shop-walkthrough/"], R],
  vcia: [R, G],
  banshee: [R, ["PowerPyx: Key Cloner", "https://www.powerpyx.com/gta-6-how-to-get-key-cloner/"], ["RockstarINTEL", "https://rockstarintel.com/gta-vi-brings-back-a-classic-gta-iii-banshee-easter-egg/"]],
  cal: [["PowerPyx: Catch A Bigger Fish", "https://www.powerpyx.com/gta-6-catch-a-bigger-fish-walkthrough/"], G, R],
  med: [["PowerPyx: meditações", "https://www.powerpyx.com/gta-6-all-meditation-spot-locations/"], G, ["KeenGamer: guia de troféus", "https://www.keengamer.com/articles/guides/gta-6-trophy-guide-platinum-roadmap-all-55-trophies/"], R],
  bel: [["Dexerto", "https://www.dexerto.com/gta/gta-6-screenshot-hidden-in-san-andreas-back-in-2021-was-real-and-the-house-has-a-dark-secret-3429837/"], ["Kotaku", "https://kotaku.com/turns-out-gta-san-andreas-remastered-was-teasing-gta-6-back-in-2021-2000758132"]],
  trin: [["Dexerto", "https://www.dexerto.com/gta/gta-6-players-find-dexters-apartment-serial-killer-kit-and-can-even-steal-his-boat-3429888/"], ["Insider Gaming", "https://insider-gaming.com/dexter-morgans-apartment-gta-6/"]],
  ovh: [R, ["GTA6BUGS", "https://gta6bugs.com/easter-eggs/ocean-view-hotel-in-the-beginning"], ["Game Rant", "https://gamerant.com/gta-6-ocean-beach-cocktail-in-the-beginning-trophy/"]],
  pay: [R, ["Insider Gaming", "https://insider-gaming.com/bad-luck-i-guess-gta-6-trophy/"], ["PowerPyx: Payday Loans", "https://www.powerpyx.com/gta-6-all-payday-loans-jobs-locations/"]],
};
const foot = (cls, ...src) => `<footer class="${cls}"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(...src)}</footer>`;

/* ---------------- mistérios ---------------- */
addMyst({ id: "e-kenton", lcf: ["LCF-022"], name: "Os sete naufrágios do Kenton", short: "Naufrágios do Kenton", start: "mergulholeonida.lnd", keys: {
  e022_v: ["Kenton Rees atende na Island Dreams Boat Charters, em Key Lento.", "islanddreams.lnd"],
  e022_1: ["Um dobrão do fundo do mar abriu o catálogo completo dos 7 naufrágios.", "islanddreams.lnd/naufragios"],
  e022_2: ["Com 3 naufrágios limpos, aparece a tarefa Check in with Kenton.", "islanddreams.lnd/naufragios"] } });
addMyst({ id: "e-barco", lcf: ["LCF-037"], name: "Isto não foi um acidente de barco", short: "Acidente de barco", start: "leonidaoculta.lnd/t/kenton-sumiu", keys: {
  e037_1: ["Quem esperava na loja do Kenton era o Todd (Sir Todd Bancroft).", "leonidaoculta.lnd/t/kenton-sumiu"],
  e037_2: ["Kenton estava preso no compartimento de carga D do cargueiro.", "leonidaoculta.lnd/t/kenton-sumiu"] } });
addMyst({ id: "e-vcia", lcf: ["LCF-041"], name: "Partida não programada", short: "VCIA", start: "spottersvc.lnd", keys: {
  e041_v: ["Os spotters dizem que só vale o avião encostado na ponte de embarque do VCIA.", "spottersvc.lnd"],
  e041_1: ["Decolagem não programada no VCIA: Catch Me If You Can.", "spottersvc.lnd/e3-e4"] } });
addMyst({ id: "e-banshee", lcf: ["LCF-042"], name: "O Banshee azul da vitrine", short: "Banshee azul", start: "sunrisepremiumautos.lnd", keys: {
  e042_1: ["O carro azul da vitrine da Sunrise Premium Autos é um Bravado Banshee.", "sunrisepremiumautos.lnd"],
  e042_2: ["Saindo pela vitrine com o Banshee: Capital Offense.", "sunrisepremiumautos.lnd/vitrine"] } });
addMyst({ id: "e-cal", lcf: ["LCF-043"], name: "Peixe maior", short: "Desafio do Cal", start: "pescaleonida.lnd", keys: {
  e043_v: ["O Cal desafia o Jason para uma pescaria em Gambit Bay.", "pescaleonida.lnd/cal"],
  e043_1: ["O peixe do desafio do Cal: peixe-papagaio stoplight (stoplight parrotfish).", "pescaleonida.lnd/cal"] } });
addMyst({ id: "e-medit", lcf: ["LCF-044"], name: "Dez lugares para respirar", short: "Meditações", start: "leonidaoculta.lnd/t/circulo-kalaga", keys: {
  e044_1: ["O banco de areia a oeste de Capri se chama Smooth Sand.", "respiraleonida.lnd"],
  e044_2: ["O último ponto, no topo do Mount Kalaga: Ascent Mountain.", "respiraleonida.lnd/topo"] } });
addMyst({ id: "e-belville", lcf: ["LCF-045"], name: "O vizinho que sabe demais", short: "Garagem de Belville", start: "leonidaoculta.lnd/t/quadro-probe", keys: {
  e045_1: ["Na garagem de Belville, o número 6 está por toda parte.", "leonidaoculta.lnd/t/quadro-probe"],
  e045_2: ["As anotações falam de duas pessoas imunes às regras: J e L.", "apagaramtudo.lnd/belville"] } });
addMyst({ id: "e-trinity", lcf: ["LCF-046"], name: "Os apartamentos Trinity", short: "Trinity Apartments", start: "leonidaoculta.lnd/t/predio-dexter", keys: {
  e046_1: ["O barco no cais do Trinity é um Lure Predator L35P.", "trinityapts.lnd"],
  e046_2: ["A caixa de ferramentas laranja do telhado tinha US$ 68.", "trinityapts.lnd/telhado"] } });
addMyst({ id: "e-martini", lcf: ["LCF-048"], name: "Um martini com vista", short: "Martini com vista", start: "oceanviewhotel.lnd", keys: {
  e048_1: ["O bar certo do Ocean View fica atrás da porta Rooftop Access.", "oceanviewhotel.lnd"],
  e048_2: ["O coquetel do terraço: Apple Martini.", "oceanviewhotel.lnd/terraco"] } });
addMyst({ id: "e-payday", lcf: ["LCF-049"], name: "Raio cai duas vezes", short: "Payday Loans", start: "leonidaoculta.lnd/t/raio", keys: {
  e049_1: ["A porta para o fundo da Payday Loans diz Staff Only.", "paydayloans.lnd/little-cuba"],
  e049_2: ["A segunda vez é que vale: Bad Luck, I Guess.", "paydayloans.lnd/little-cuba"] } });

/* ---------------- fórum: usuários e tópicos ---------------- */
Object.assign(USERS, {
  ancora_torta: ["#ef6c00", "Membro", 153, "Key Lento"],
  lua_de_kalaga: ["#7b1fa2", "Membro", 64, "Lummox County"],
  fio_terra: ["#455a64", "Veterano", 988, "Leonard County"],
  maresia_vc: ["#00897b", "Novato", 22, "Vice Beach"],
  sexta13: ["#b71c1c", "Membro", 131, "Little Cuba"],
});

THREADS["kenton-sumiu"] = {
  t: "O Kenton sumiu e tem outro cara na loja dele", board: "Desaparecimentos", by: "ancora_torta", n: 4, src: S.mar,
  k: "Kenton Rees sumiu desaparecido loja Key Lento Island Dreams Todd cargueiro Gambit Bay Maritime Dispute medalhões avião afundado This Was No Boat Accident",
  html: () => post("ancora_torta", "26 nov 2026, 19:02", `<p>Eu estava fazendo os naufrágios do Kenton (${A("islanddreams.lnd", "a loja dele")}) e do nada ele parou de responder. O ícone verde <b>KR</b> sumiu de Key Lento.</p><p>Alguém sabe o que aconteceu?</p>`, `<p class="lof-act">${mapA("Island Dreams Boat Charters", "📍 Island Dreams no mapa")}</p>`)
    + post("gator_de_pijama", "26 nov 2026, 19:40", `<p>Calma, é assim mesmo. Os guias dizem que ele <b>some depois do capítulo 1</b> e volta mais para a frente, perto do <b>capítulo 3</b>, com uma mensagem para o Jason. Um guia diz que <b>ligar para o Brian como Jason</b> no fim do capítulo 2 adianta isso.</p><p>Só que tem pré-requisito: limpar <b>pelo menos três</b> naufrágios e ver a cena <b>Check in with Kenton</b> na loja. Quando ele ligar, vai até lá.</p>`, `<p class="lof-act">${pin("Kenton volta no capítulo 3 (ligação). Requisito: 3 naufrágios + Check in with Kenton")}</p>`)
    + post("ancora_torta", "28 nov 2026, 22:15", `<p>Ele ligou e eu fui. Mas o Kenton <b>não estava</b> na loja. Tinha outro sujeito lá dentro, com um assistente, falando como se fosse dono do lugar.</p>`)
    + (T.has("e037_1")
      ? post("fio_terra", "29 nov 2026, 00:31", `<p>É o <b>Todd</b>, o rival do Kenton (o GTABase chama de <b>Sir Todd Bancroft</b>). A missão é <b>Maritime Dispute</b>. Ele pilota o barco até <b>Gambit Bay</b> atrás de um <b>cargueiro</b>, e o Jason vai olhando de binóculo.</p>
        <ol><li>Suba a escada do cargueiro e vista o <b>equipamento de mergulho</b> na plataforma.</li>
        <li>Mergulhe ao <b>sul</b> do marcador, para dentro de um vale submarino, e use o <b>detector de metais</b> para seguir os destroços de um <b>avião afundado</b> (o caminho passa por baixo de uma formação de rocha).</li>
        <li>Prenda um <b>balão de içamento</b> em cada caixa marcada no fundo.</li>
        <li>Segundo a PowerPyx, o navio explode e aparece gente de uma gangue. Derrube um deles e pegue o <b>arpão</b>. Dá para acertar os dois mergulhadores inimigos com ele.</li>
        <li>Volte ao navio pela <b>abertura no casco</b>. O <b>fuzil de assalto</b> fica à esquerda, antes da escada.</li></ol>
        <p>Aí é atravessar o navio até um compartimento de carga com uma <b>letra pintada enorme</b> na parede. O Kenton está lá.</p>`, `<p class="lof-act">${mapA("Gambit Bay", "📍 Gambit Bay no mapa")} ${pin("Maritime Dispute: Todd leva até Gambit Bay; avião afundado ao sul; balões nas caixas; voltar pelo casco")}</p>`)
        + (T.has("e037_2")
          ? `<details class="trl-sp"><summary>Contém spoilers: o fim da missão</summary><p>No compartimento <b>D</b>, vire à esquerda na letra pintada e use a porta. Derrube quem está atirando no Kenton, siga ele até a saída e nade para a superfície. Uma cena leva o Jason de volta à terra.</p><p>Recompensa: o Kenton marca os <b>dois últimos naufrágios</b> e a loja continua aberta para você vender tesouros. Troféu <b>This Was No Boat Accident</b> (bronze), “Complete the final mission for Kenton”.</p><p class="lof-hidden">Os guias não dão nome ao cargueiro. A explosão aparece no guia da PowerPyx, e o do GTABase não fala nela.</p></details>
            <p class="lof-hidden">De volta à loja: ${A("islanddreams.lnd/naufragios", "os dois últimos naufrágios estão no catálogo")}.</p>`
          : gate({ key: "e037_2", q: "Qual letra está pintada na parede do compartimento onde o Kenton está preso?", ans: ["D", "compartimento D", "cargo bay D"], ph: "Uma letra", btn: "Responder", err: "Não. Atravesse o navio até o fim e olhe a parede." }))
      : gate({ key: "e037_1", q: "Quem estava esperando na loja do Kenton?", ans: ["Todd", "Todd Bancroft", "Sir Todd Bancroft"], ph: "Nome", btn: "Responder", err: "Não é ele. Volte à loja quando o Kenton ligar e veja quem está lá." }) + `<p class="lof-hidden">2 respostas ocultas.</p>`),
};

THREADS["circulo-kalaga"] = {
  t: "Círculo de pedras no topo do Mount Kalaga: não acontece nada?", board: "Lugares", by: "lua_de_kalaga", n: 2, src: S.med,
  k: "círculo de pedras Mount Kalaga pico topo meditação meditar Lucia Jason ícone roxo Positive Mental Attitude meditation stone circle",
  html: () => post("lua_de_kalaga", "27 nov 2026, 18:20", `<p>Subi até o pico do <b>Mount Kalaga</b> e tem um <b>círculo de pedras</b> lá em cima. Fiquei esperando alguma coisa acontecer e nada. Nenhum ícone, nenhum prompt.</p>`, `<p class="lof-act">${mapA("Mount Kalaga", "📍 Mount Kalaga no mapa")}</p>`)
    + post("pantano_fm", "27 nov 2026, 19:05", `<p>Não é ritual, é meditação. Esse é o <b>último</b> ponto de meditação e só aparece depois que você faz <b>todos os outros</b>. Tem uma moça que mantém um ${A("respiraleonida.lnd", "blog com o roteiro inteiro")}, começa por lá.</p>`, `<p class="lof-act">${pin("Círculo de pedras do Kalaga: último ponto de meditação, só aparece depois dos outros")}</p>`),
};

THREADS["quadro-probe"] = {
  t: "O quadro do Lil' Probe'Inn era Leonida (e a casa existe)", board: "Lugares", by: "fio_terra", n: 3, src: S.bel,
  k: "Lil Probe Inn quadro casa OVNI San Andreas Trilogy Definitive Edition 2021 Belville Leonard County garagem conspiração simulação quarta parede número 6",
  html: () => post("fio_terra", "21 nov 2026, 10:12", `<p>Lembram do quadro na parede do <b>Lil' Probe'Inn</b>, o bar de OVNI de San Andreas na <i>GTA Trilogy: The Definitive Edition</i>, em 2021? Uma <b>casa de subúrbio</b> com palmeiras e um <b>OVNI</b> passando por cima. Todo mundo dizia que era o GTA VI.</p><p>Era. Um membro da comunidade de mapeamento, o <b>Jared</b>, achou a casa em <b>Belville</b>, Leonard County, no dia em que o jogo saiu na Nova Zelândia. Garagem, palmeiras, até os canteiros batem.</p>`, `<p class="lof-act">${mapA("Belville Police", "📍 Belville no mapa (o bairro; a casa não tem marcador)")} ${pin("Casa do quadro do Lil' Probe'Inn: Belville, Leonard County. Entrar na garagem.")}</p>`)
    + post("maresia_vc", "21 nov 2026, 11:40", `<p>A Kotaku descreve a casa como de quintal arrumado, <b>cerquinha branca</b> e <b>duas palmeiras</b> na frente. E o mais interessante está na <b>garagem</b>: alguém mora ali e escreveu nas paredes. Tem um gráfico de crimes violentos subindo e um número que aparece em todo canto.</p>`)
    + (T.has("e045_1")
      ? post("fio_terra", "22 nov 2026, 02:03", `<p>Seis, seis, seis por todo lado. O dono é um <b>teórico da conspiração</b> que acha que vive dentro de um videogame. A ${A("apagaramtudo.lnd/belville", "Vigia Noturna leu as anotações inteiras no blog dela")}.</p>`)
      : gate({ key: "e045_1", q: "Que número aparece repetido pela garagem?", ans: ["6", "seis", "six"], ph: "Um número", btn: "Responder", err: "Não. Entre na garagem e olhe as paredes de novo." }) + `<p class="lof-hidden">1 resposta oculta.</p>`),
};

THREADS["predio-dexter"] = {
  t: "Prédio do Dexter em Vice Beach?", board: "Lugares", by: "maresia_vc", n: 2, src: S.trin,
  k: "Dexter Morgan Trinity Apartments Trinity Killer prédio Washington Island Vice Beach barco Slice of Life Lure Predator telhado kit série",
  html: () => post("maresia_vc", "23 nov 2026, 21:10", `<p>Tem um prédio à beira d'água em <b>Washington Island</b>, Vice Beach, chamado <b>Trinity Apartments</b>. Quem viu <i>Dexter</i> entende: Trinity é o assassino da 4ª temporada. Os próprios moradores têm um ${A("trinityapts.lnd", "mural online")} e estão meio assustados com umas coisas no telhado.</p>`)
    + post("neon_vigil", "23 nov 2026, 21:44", `<p>A Rockstar <b>não confirmou</b> que é homenagem ao Dexter. Mas vai lá ver o barco no cais antes de decidir.</p>`, `<p class="lof-act">${pin("Trinity Apartments: Washington Island, Vice Beach. Olhar o barco no cais e o telhado.")}</p>`),
};

THREADS.raio = {
  t: "Raio cai duas vezes no mesmo lugar? (Payday Loans de Little Cuba)", board: "Coincidências", by: "sexta13", n: 3, src: S.pay,
  k: "raio cai duas vezes Payday Loans Little Cuba Lucia assalto prólogo segunda vez Second time's the charm Bad Luck I Guess",
  html: () => post("sexta13", "25 nov 2026, 13:13", `<p>A descrição de um troféu escondido diz só <b>“Second time's the charm”</b>. A segunda vez é que vale.</p><p>A Lucia já tentou assaltar uma <b>Payday Loans</b> no prólogo, e um guia lembra que aquilo terminou com ela <b>nove meses presa</b>. Coincidência ou é para voltar lá?</p>`)
    + post("gator_de_pijama", "25 nov 2026, 14:02", `<p>É para voltar. Vários guias apontam a mesma loja: a <b>Payday Loans de Little Cuba</b>. Os assaltos a Payday Loans só liberam no <b>capítulo 3</b>, depois de <b>Credit Check (Meet Raul's Crew)</b>. E tem que ser a <b>Lucia sozinha</b>, sem o Jason.</p><p>A empresa ainda tem ${A("paydayloans.lnd", "site no ar")}, acredita?</p>`, `<p class="lof-act">${mapA("Little Cuba Visitors Center", "📍 Little Cuba no mapa")} ${pin("Payday Loans de Little Cuba: Lucia sozinha, depois de Credit Check (capítulo 3)")}</p>`)
    + post("sexta13", "25 nov 2026, 23:59", `<p>Voltei lá. Não vou contar como saí. Só digo: <b>a pé</b>.</p>`),
};

/* ---------------- clube de mergulho e blog ---------------- */
DIVES.push(() => `<article class="mgl-c">${A("islanddreams.lnd/naufragios", "<h3>Os 7 naufrágios do Kenton</h3>")}<p>Os nomes, a posição aproximada e quantas peças tem cada um, segundo dois guias. O catálogo completo fica no balcão da <b>Island Dreams</b>, em Key Lento.</p><p class="mgl-tag">Detector · 41 peças · ${A("islanddreams.lnd", "loja do Kenton")}</p>${mapA("Island Dreams Boat Charters", "📍 Island Dreams", "mgl-map")}</article>`);

POSTS.belville = {
  t: "A garagem de Belville", d: "23 de novembro de 2026", need: "e045_1", src: S.bel,
  k: "Belville garagem conspiração simulação NPCs idênticos Los Santos passagem divisa barco J e L quarta parede Lil Probe Inn",
  lockMsg: "Post protegido. Diga no fórum que número se repete na garagem.",
  body: () => `<p>Fui à casa do quadro, em Belville. A garagem é o esconderijo de alguém que chegou à mesma conclusão que eu, só que por outro caminho: ele acha que <b>vive dentro de um videogame</b>.</p>
    <p>O que ele anotou, segundo quem leu tudo antes de mim:</p>
    <ul><li><b>NPCs idênticos</b>, gente com a mesma cara;</li><li>vizinhos que <b>não conseguem entrar em casa</b>;</li><li>pessoas <b>atravessando paredes</b>;</li><li>prédios com <b>nada atrás das portas trancadas</b>.</li></ul>
    <p>Ele tenta ir embora de Leonida, mas <b>não consegue comprar passagem para Los Santos</b> nem passar da <b>divisa do estado</b> de carro. Está pensando em fugir <b>de barco</b>.</p>
    <p>E tem duas pessoas nas anotações que ele só identifica por iniciais. Para ele, essas duas são <b>imunes</b> às regras do mundo.</p>
    <p class="apz-act">${mapA("Belville Police", "📍 Belville (o bairro)", "apz-map")} ${pin("Garagem de Belville: anotações citam duas pessoas por iniciais, imunes às regras")}</p>
    ${gate({ key: "e045_2", cls: "apz-gate", q: "Quais são as iniciais das duas pessoas?", ans: ["J e L", "JL", "J and L", "L e J", "LJ"], ph: "Duas letras", btn: "Conferir", err: "Não são essas. Leia as anotações na garagem de novo." })}
    ${T.has("e045_2") ? `<p class="apz-next">J e L. A Dexerto acha que são o Jason e a Lucia. Eu acho que ele está certo sobre tudo. Não tem recompensa nenhuma, só a quarta parede quebrada no chão da garagem. Ninguém sabe se a Rockstar planejou a garagem lá em 2021 ou depois.</p>` : ""}`,
};

/* ======================================================================
   ISLAND DREAMS BOAT CHARTERS · islanddreams.lnd — loja do Kenton, Key Lento
   ====================================================================== */
const SITES7 = [
  ["Nuestra Señora de la Noche", 7, "a sudeste da ponta de Key Lento, no círculo mais perto da ilha", ["Antique Candlestick", "Dragon Pipe", "Ivory Saint", "Pewter Gauntlet", "Purple Gemstone", "Serpentine Statue", "Stained Doubloon"]],
  ["Nuestra Señora de la Ética Laxa", 5, "mais ao sul, perto de Abismo Key", ["Ancient Snuff Box", "Battered Doubloon", "Ceremonial Spoon", "Golden Chalice", "Golden Pendant"]],
  ["Urca de Cinco Torres", 6, "sudeste de Key Lento, a leste de uma ilhota em forma de gancho", ["Ancient Ceremonial Mask", "Ceremonial Plate", "Golden Glove", "Jade-Eye Cup", "Rusty Doubloon", "Sacred Necklace"]],
  ["Nuestra Señora Lujuriosa", 6, "logo a sudoeste da ilhota em forma de gancho", ["Ceremonial Bowl", "Ceremonial Knife", "Golden Llama", "Golden Statuette", "Jade-Lobe Tankard", "Shiny Doubloon"]],
  ["Urca de Santa Sierra", 6, "mais longe, a leste dos dois anteriores", ["Brass Spyglass", "Dividing Compass", "Ornate Pocket Watch", "Santa Sierra Bell", "Silver Hip Flask", "Worn Doubloon"]],
  ["Bobcat Dive Site", 6, "a oeste, na costa de Mariana County (só a PowerPyx lista)", ["Captain's Whistle", "Pirate's Buckle", "Ivory Sundial", "Astrolabe", "Ceramic Pirate", "Naval Hourglass"]],
  ["Belpoint Strait", 5, "só a PowerPyx lista, sem posição descrita", ["Avian Plate", "Ancient Ingot", "Golden Fish", "Lover's Grail", "Ancient Bracelet"]],
];
site("islanddreams.lnd", {
  name: "Island Dreams Boat Charters",
  fav: { bg: "#ffd23f", fg: "#0b3954", t: "⚓", font: "Pacifico,cursive" },
  pages: () => [{ url: "islanddreams.lnd", title: "Island Dreams Boat Charters · Key Lento", text: "Island Dreams Boat Charters Kenton Rees loja amarela Key Lento mergulho tesouro vender tesouros treasures Kenton's shop barco" },
    { url: "islanddreams.lnd/naufragios", title: "Os 7 naufrágios do Kenton · Island Dreams", text: "naufrágios Kenton sets dive sites shipwrecks Nuestra Señora de la Noche Ética Laxa Urca de Cinco Torres Lujuriosa Santa Sierra Bobcat Belpoint Strait dobrão doubloon detector de metais baú roxo Check in with Kenton" }],
  render(path) {
    T.add("e022_v", false);
    const head = `<header class="te-id-head"><span class="te-id-logo">Island Dreams</span><span class="te-id-sub">Boat Charters · Key Lento</span><nav>${A("islanddreams.lnd", "A loja")}${A("islanddreams.lnd/naufragios", "Naufrágios")}</nav></header>`;
    if (path[0] === "naufragios") {
      const open = T.has("e022_1");
      const rows = SITES7.map(([n, c, w, items], i) => `<li class="te-id-wreck${i > 4 ? " te-id-late" : ""}"><div><b>${esc(n)}</b><small>${esc(w)}</small></div><span class="te-id-n">${c}</span>${open ? `<p>${items.map(esc).join(" · ")}</p>` : ""}${i > 4 ? `<em>marcado por último${T.has("e037_2") ? "" : ": depois da missão final do Kenton"}</em>` : ""}</li>`).join("");
      return page({ title: "Naufrágios · Island Dreams", cls: "te-id-page", html: `<div class="te-id">${head}
        <section class="te-id-box"><h1>Os 7 naufrágios</h1><p>Leve um barco que tenha <b>equipamento de mergulho</b>. Lá embaixo, tire o <b>detector de metais</b> da roda de itens e desenterre tudo. No mapa, passe o cursor no <b>baú roxo</b> de cada sítio para ver quantas peças já achou.</p>
        <p>Só conta como conjunto quando você acha <b>todas</b> as peças do sítio. Visitar o naufrágio é outra lista (Underwater Discoveries). Para os 100%, a PowerPyx diz que bastam <b>5 dos 7</b>.</p>
        <p class="te-id-note">O naufrágio da missão <b>Island Dreams</b>, o <b>Nuestra Señora del Ocio</b> (10 dobrões de ouro, segundo o GTA BOOM), <b>não</b> conta entre os sete.</p>
        <ol class="te-id-list">${rows}</ol>
        ${open ? "" : `<p class="te-id-note">O catálogo com o nome de cada peça só sai do balcão para quem já mergulhou.</p>`}
        ${gate({ key: "e022_1", cls: "te-id-gate", q: "Diga o nome de um dos dobrões que você tirou do fundo (como aparece no jogo).", ans: ["Battered Doubloon", "Stained Doubloon", "Stained Dubloon", "Rusty Doubloon", "Shiny Doubloon", "Worn Doubloon"], ph: "… Doubloon", btn: "Mostrar no balcão", err: "Esse não está no livro. Mergulhe e pegue um dobrão." })}
        ${open ? `<p class="te-id-note">Grafias: a PowerPyx escreve “Stained Dubloon”, o GTA BOOM escreve “Stained Doubloon”.</p>${pin("Kenton: 7 naufrágios, 41 peças; baú roxo no mapa mostra a contagem")}` : ""}
        ${open ? (T.has("e022_2") ? `<p class="te-id-ok">Três limpos, cena vista. O Kenton marca os próximos três. Depois disso ele some por um tempo… ${A("leonidaoculta.lnd/t/kenton-sumiu", "o pessoal do fórum explica →")}</p>`
          : gate({ key: "e022_2", cls: "te-id-gate", q: "Limpe três naufrágios. Que tarefa aparece no mapa para voltar à loja?", ans: ["Check in with Kenton", "Check in"], ph: "Nome da tarefa", btn: "Conferir", err: "Não é isso. Limpe três sítios e veja o que aparece em Key Lento." })) : ""}
        <p class="te-id-note">Onde acompanhar: a PowerPyx diz <b>Progresso &gt; Contatos &gt; Kenton Rees &gt; Shipwrecks Cleared</b>; o GTABase diz <b>Progresso &gt; Coleções &gt; Kenton's Treasures</b>.</p></section>
        ${foot("te-id-foot", S.kenton)}</div>` });
    }
    if (path.length) return null;
    const back = T.has("e037_2");
    return page({ title: "Island Dreams Boat Charters · Key Lento", cls: "te-id-page", html: `<div class="te-id">${head}
      <section class="te-id-hero"><p class="te-id-kick">Key Lento · Leonida Keys</p><h1>Tem tesouro<br>lá embaixo.</h1><p>A loja amarela do <b>Kenton Rees</b>. Ele procura quem mergulhe nos naufrágios das Keys e traga o que achar.</p>${mapA("Island Dreams Boat Charters", "📍 Como chegar", "te-id-map")}</section>
      <div class="te-id-cols">
      <section class="te-id-box"><h2>Como começa</h2><p>Na missão <b>Island Dreams</b> (capítulo 1), o Kenton pede ajuda para levar uma despedida de solteiro num mergulho até um naufrágio. Depois ele liga e aparece como um ícone verde <b>KR</b> em Key Lento. Os naufrágios ficam marcados com <b>baús roxos</b>.</p><p>${A("islanddreams.lnd/naufragios", "Ver os 7 naufrágios →")}</p></section>
      <section class="te-id-box"><h2>Vender tesouros</h2><p>Entre na loja, foque no Kenton (L2 ou LT) e escolha <b>Treasures</b> (Círculo ou B). O valor aparece antes de você confirmar. Os guias não publicam uma tabela de preços.</p></section>
      <section class="te-id-box ${back ? "te-id-open" : "te-id-shut"}"><h2>${back ? "Aberto de novo" : "Kenton sumiu?"}</h2>${back ? `<p>O Kenton voltou e a loja continua aberta para vender tesouros. Os dois últimos naufrágios estão no ${A("islanddreams.lnd/naufragios", "catálogo")}.</p>` : `<p>Ele some depois do capítulo 1 e volta perto do capítulo 3. Quem foi à loja quando ele ligou encontrou outra pessoa atrás do balcão. ${A("leonidaoculta.lnd/t/kenton-sumiu", "Leia no fórum →")}</p>`}</section>
      <section class="te-id-box"><h2>Vizinhos</h2><p>Pescaria na baía? O ${A("pescaleonida.lnd", "Clube de Pesca")} tem o desafio do Cal, que mora aqui em Key Lento.</p></section>
      </div>
      ${foot("te-id-foot", S.kenton)}</div>` });
  },
});

/* ======================================================================
   SUNRISE PREMIUM AUTOS · sunrisepremiumautos.lnd — showroom em Southside
   ====================================================================== */
site("sunrisepremiumautos.lnd", {
  name: "Sunrise Premium Autos",
  fav: { bg: "#0d0d12", fg: "#ff9e2c", t: "S", font: "Orbitron,sans-serif" },
  pages: () => [{ url: "sunrisepremiumautos.lnd", title: "Sunrise Premium Autos · showroom em Southside, Vice City", text: "Sunrise Premium Autos concessionária showroom vitrine Southside Vice City carro azul Banshee Bravado GTA III Capital Offense Key Cloner" },
    ...(T.has("e042_1") ? [{ url: "sunrisepremiumautos.lnd/vitrine", title: "A vitrine · Sunrise Premium Autos", text: "Banshee azul vitrine Key Cloner Clone Key Capital Autos Harwood Portland GTA III Capital Offense" }] : [])],
  render(path) {
    const head = `<header class="te-sp-head"><span class="te-sp-logo">SUNRISE<b>PREMIUM AUTOS</b></span><nav>${A("sunrisepremiumautos.lnd", "Showroom")}${T.has("e042_1") ? A("sunrisepremiumautos.lnd/vitrine", "A vitrine") : `<span class="te-sp-dim">A vitrine</span>`}</nav></header>`;
    if (path[0] === "vitrine") {
      if (!T.has("e042_1")) return page({ title: "Sunrise Premium Autos", cls: "te-sp-page", html: `<div class="te-sp">${head}<section class="te-sp-box">${locked("Diga primeiro qual carro está na vitrine.")}</section>${foot("te-sp-foot", S.banshee)}</div>` });
      return page({ title: "A vitrine · Sunrise Premium Autos", cls: "te-sp-page", html: `<div class="te-sp">${head}
        <section class="te-sp-hero te-sp-blue"><p class="te-sp-kick">Só este conta</p><h1>Bravado Banshee</h1><p>Azul. Atrás do vidro. Esperando alguém com a chave certa.</p></section>
        <section class="te-sp-box"><h2>A chave</h2><p>Você precisa do <b>Key Cloner</b>, que o Randy entrega no capítulo 3, na missão <b>Clonin' Keys, Makin' GS</b>. Chegue na porta do motorista do Banshee e escolha <b>Clone Key</b>.</p>
        <h2>A saída</h2><p>Acelere para a frente e atravesse a <b>vitrine</b>. O troféu demora um pouco: ele aparece quando você já está mais adiante na rua. Qualquer outro carro do salão não serve, segundo a PowerPyx.</p>
        <p class="te-sp-note">Por que um Banshee azul? Em GTA III, o Banshee ficava no showroom da <b>Capital Autos</b>, em Harwood, Portland (RockstarINTEL). A PowerPyx chama isto de referência ao Banshee de GTA III. O nome do troféu brinca com a Capital Autos.</p>
        <p>${pin("Banshee azul: Key Cloner (cap. 3), Clone Key, sair pela vitrine e seguir rua abaixo")}</p>
        ${gate({ key: "e042_2", cls: "te-sp-gate", q: "Que troféu apareceu quando você já estava na rua?", ans: ["Capital Offense"], ph: "Nome do troféu", btn: "Confirmar", err: "Não é esse. Só o Banshee azul conta." })}
        ${T.has("e042_2") ? `<p class="te-sp-ok">Capital Offense: “Smash your way out of a vehicle showroom in classic style.” Do lado do VCIA, os ${A("spottersvc.lnd", "spotters")} têm outra saída não programada para você.</p>` : ""}</section>
        ${foot("te-sp-foot", S.banshee)}</div>` });
    }
    if (path.length) return null;
    const ok = T.has("e042_1");
    return page({ title: "Sunrise Premium Autos · Southside", cls: "te-sp-page", html: `<div class="te-sp">${head}
      <section class="te-sp-hero"><p class="te-sp-kick">Southside · Vice City</p><h1>O showroom<br>perto do aeroporto.</h1><p>Vidro do chão ao teto, carros de exposição e um vizinho de porta que vende coisa ilegal.</p>${mapA("Sunrise Premium Autos", "📍 Como chegar", "te-sp-map")}</section>
      <section class="te-sp-box"><h2>Onde fica</h2><p>Em <b>Southside</b>, perto do <b>VCIA</b> (o aeroporto internacional), ao lado de uma loja de itens ilegais, segundo a RockstarINTEL. A PowerPyx só diz “no sul de Vice City”.</p>
      <h2>Em destaque na vitrine</h2>${ok ? `<p class="te-sp-ok">Um <b>Bravado Banshee azul</b>. ${A("sunrisepremiumautos.lnd/vitrine", "Ver a vitrine →")}</p>` : `<div class="te-sp-car" aria-hidden="true"><span>?</span></div><p>Tem um carro azul exposto atrás do vidro. Quem passa por ali reconhece o modelo de outros GTA.</p>
      ${gate({ key: "e042_1", cls: "te-sp-gate", q: "Qual é o modelo do carro azul da vitrine?", ans: ["Banshee", "Bravado Banshee"], ph: "Modelo", btn: "Ver detalhes", err: "Não é esse. Passe na frente do showroom e olhe o carro azul." })}`}</section>
      ${foot("te-sp-foot", S.banshee)}</div>` });
  },
});

/* ======================================================================
   SPOTTERS VC · spottersvc.lnd — diário de observação de aviões do VCIA
   ====================================================================== */
site("spottersvc.lnd", {
  name: "Spotters VC",
  fav: { bg: "#111", fg: "#ffd400", t: "✈", font: "'Barlow Condensed',sans-serif" },
  pages: () => [{ url: "spottersvc.lnd", title: "Spotters VC · diário de pátio do VCIA", text: "VCIA aeroporto internacional Vice City aviões spotters avião ponte de embarque decolagem Catch Me If You Can unscheduled departure" },
    { url: "spottersvc.lnd/e3-e4", title: "Portões E3/E4 · Spotters VC", text: "portões E3 E4 avião de passageiros ponte de embarque roubar avião decolar 1 km Catch Me If You Can" }],
  render(path) {
    T.add("e041_v", false);
    const head = `<header class="te-sv-head"><span class="te-sv-logo">SPOTTERS<b>VC</b></span><span class="te-sv-sub">diário de pátio · VCIA</span><nav>${A("spottersvc.lnd", "Painel")}${A("spottersvc.lnd/e3-e4", "E3/E4")}</nav></header>`;
    const board = (rows) => `<table class="te-sv-board"><thead><tr><th>Portão</th><th>Status</th><th>Obs.</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td class="${r[2] || ""}">${r[1]}</td><td>${r[3] || ""}</td></tr>`).join("")}</tbody></table>`;
    if (path[0] === "e3-e4") {
      const done = T.has("e041_1");
      return page({ title: "Portões E3/E4 · Spotters VC", cls: "te-sv-page", html: `<div class="te-sv">${head}
        ${board([["E3", done ? "PARTIU" : "EMBARQUE", done ? "te-sv-gone" : "te-sv-blink", "ponte de embarque"], ["E4", "EMBARQUE", "te-sv-blink", "ponte de embarque"], ["PÁTIO", "NÃO CONTA", "te-sv-red", "aviões estacionados"]])}
        <section class="te-sv-box"><h1>Partida não programada</h1><ol>
        <li>Passe com um carro por uma das <b>cercas do pátio</b>. Dá para ir também pelo terminal, mas é mais lento.</li>
        <li>Ao lado da ponte de embarque dos portões <b>E3/E4</b> tem uma <b>escada</b> que leva direto para dentro do avião.</li>
        <li>Suba até a <b>cabine</b> e dê <b>ré</b> com o avião até a pista.</li>
        <li>Decole e voe <b>1 km (0,6 milha)</b> para longe do aeroporto. O troféu demora a aparecer.</li></ol>
        <p>${pin("VCIA: avião da ponte de embarque E3/E4; escada ao lado; ré até a pista; voar 1 km")} ${mapA("VCIA Control Tower", "📍 VCIA no mapa", "te-sv-map")}</p>
        ${gate({ key: "e041_1", cls: "te-sv-gate", q: "Que troféu apareceu durante o voo?", ans: ["Catch Me If You Can"], ph: "Nome do troféu", btn: "Registrar decolagem", err: "Não é esse. Voe mais longe do aeroporto e espere." })}
        ${done ? `<p class="te-sv-ok">Registrado: “Make an unscheduled departure at VCIA.” Da próxima vez que passar por Southside, olhe a ${A("sunrisepremiumautos.lnd", "vitrine da Sunrise Premium Autos")}.</p>` : ""}</section>
        ${foot("te-sv-foot", S.vcia)}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Spotters VC · diário de pátio", cls: "te-sv-page", html: `<div class="te-sv">${head}
      ${board([["E3", "EMBARQUE", "te-sv-blink", "jato na ponte"], ["E4", "EMBARQUE", "te-sv-blink", "jato na ponte"], ["PÁTIO", "ESTACIONADOS", "", "não contam"]])}
      <section class="te-sv-box"><h1>O troféu que ninguém anuncia</h1><p>Tem uma conquista com a descrição <b>“Make an unscheduled departure at VCIA”</b>. Traduzindo: sair com um avião de passageiros sem ninguém pedir.</p>
      <p>Os dois guias concordam no essencial: só vale um <b>jato grande encostado numa ponte de embarque</b> de um portão de partida. Os que estão parados no pátio <b>não contam</b>.</p>
      <p>${A("spottersvc.lnd/e3-e4", "Os portões mais fáceis →")}</p></section>
      ${foot("te-sv-foot", S.vcia)}</div>` });
  },
});

/* ======================================================================
   CLUBE DE PESCA DE LEONIDA · pescaleonida.lnd
   ====================================================================== */
site("pescaleonida.lnd", {
  name: "Clube de Pesca de Leonida",
  fav: { bg: "#1f3b2d", fg: "#f2c14e", t: "🎣", font: "Fraunces,serif" },
  pages: () => [{ url: "pescaleonida.lnd", title: "Clube de Pesca de Leonida", text: "pesca pescaria clube vara isca barco âncora Key Lento Gambit Bay peixe fishing" },
    { url: "pescaleonida.lnd/cal", title: "O desafio do Cal · Clube de Pesca", text: "Cal desafio pescaria Jason Gambit Bay Catch A Bigger Fish peixe maior Small Saltwater Lure Anchor Baited My Tackle Focus Feng Shui" }],
  render(path) {
    const head = `<header class="te-pc-head"><span class="te-pc-logo"><i>Clube de Pesca</i> de Leonida</span><nav>${A("pescaleonida.lnd", "Mural")}${A("pescaleonida.lnd/cal", "O desafio do Cal")}</nav></header>`;
    if (path[0] === "cal") {
      T.add("e043_v", false);
      const ok = T.has("e043_1");
      return page({ title: "O desafio do Cal · Clube de Pesca", cls: "te-pc-page", html: `<div class="te-pc">${head}
        <article class="te-pc-art"><p class="te-pc-kick">Gambit Bay · Mariana County</p><h1>O desafio do Cal</h1>
        <p>Depois da missão <b>Feng Shui (Meet Cal)</b>, no capítulo 1, o Cal manda mensagem para o Jason: ele acha que pesca melhor. O ponto, com <b>ícone roxo</b>, fica em <b>Gambit Bay</b>, a oeste de Key Lento.</p>
        <p><b>Barco:</b> o barco do Jason some depois do capítulo 1. Pegue um nas docas perto do <b>Rusty Anchor</b>, que costumam ter barcos de pesca.</p>
        <p>${mapA("Gambit Bay", "📍 Gambit Bay", "te-pc-map")} ${mapA("The Rusty Anchor", "📍 Rusty Anchor", "te-pc-map")} ${mapA("Cal's House", "📍 Casa do Cal", "te-pc-map")}</p>
        <p>A mensagem do Cal diz qual peixe ele quer. Os sócios só abrem a ficha técnica para quem leu a mensagem.</p>
        ${gate({ key: "e043_1", cls: "te-pc-gate", q: "Qual peixe o Cal pede?", ans: ["stoplight parrotfish", "peixe-papagaio stoplight", "peixe papagaio", "parrotfish"], ph: "Espécie", btn: "Abrir a ficha", err: "Não é esse. Leia a mensagem do Cal de novo." })}
        ${ok ? `<div class="te-pc-card"><h2>Ficha: stoplight parrotfish</h2><ul>
          <li><b>Peso:</b> mais de <b>2 lb</b>.</li>
          <li><b>Parar o barco:</b> abra o menu do veículo e escolha <b>Anchor</b>.</li>
          <li><b>Vara:</b> no slot inferior direito da roda de armas.</li>
          <li><b>Isca:</b> a básica, <b>Small Saltwater Lure</b>.</li>
          <li><b>Entrega:</b> com o peixe na mão, aperte X (ou A) para mandar para o Cal.</li></ul>
          <p><b>Prêmio:</b> aumento de <b>Focus</b> e o troféu <b>Baited My Tackle</b> (“Beat Cal in a fishing challenge”).</p>
          <p class="te-pc-note">Num comentário, o autor do guia da PowerPyx diz que a missão some por um tempo durante a história, volta depois e pode ser feita depois do fim.</p>
          <p>${pin("Desafio do Cal: stoplight parrotfish > 2 lb, Small Saltwater Lure, Anchor; enviar com X/A")}</p></div>` : ""}
        </article>${foot("te-pc-foot", S.cal)}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Clube de Pesca de Leonida", cls: "te-pc-page", html: `<div class="te-pc">${head}
      <section class="te-pc-hero"><h1>Quem pesca<br>não mente.</h1><p>Ou mente pouco. Mural dos sócios, só com o que dá para conferir no jogo.</p></section>
      <div class="te-pc-wall">
      <article class="te-pc-note-c">${A("pescaleonida.lnd/cal", "<h2>Desafio aberto: o Cal</h2>")}<p>O Cal, de Key Lento, desafiou o Jason. Um peixe específico, um peso mínimo. Leia antes de sair com o barco.</p></article>
      <article class="te-pc-note-c"><h2>Saindo de Key Lento?</h2><p>Quem leva equipamento de mergulho no barco aproveita e passa nos naufrágios do Kenton. A ${A("islanddreams.lnd", "Island Dreams")} fica na mesma ilha.</p></article>
      </div>${foot("te-pc-foot", S.cal)}</div>` });
  },
});

/* ======================================================================
   RESPIRA, LEONIDA · respiraleonida.lnd — blog calmo de meditação
   ====================================================================== */
const SPOTS = [
  ["Smooth Sand", "Mariana County", "num banco de areia pequeno na costa oeste de Capri", ""],
  ["Swamp", "Kelly County", "num píer de madeira junto a uma torre de observação, no meio do Buckskin Swamp", "Buckskin Swamp"],
  ["Worn Stone", "Kelly County", "na margem do Emerald River, no Camp Moonflower", "Emerald River"],
  ["Red Rocks", "Kelly County", "onde os trilhos do trem cruzam a estrada, no Manifest Canyon", "Manifest Canyon"],
  ["Water Wheel", "Lummox County", "na roda-d'água de uma fábrica de papel em ruínas, num rio do sul de Moreau", ""],
  ["Jutting Cliff", "Lummox County", "numa torre sobre uma mina no Mount Kalaga National Park", "Mount Kalaga National Park Visitor Center"],
  ["Waterfall", "Lummox County", "a noroeste do Tallaloko, de frente para uma cachoeira num rio que corre para leste", ""],
  ["Seaside", "Leonard County", "numa pedra na praia a leste de Waning Sands", ""],
];
site("respiraleonida.lnd", {
  name: "Respira, Leonida",
  fav: { bg: "#f4ede1", fg: "#7a8b6f", t: "◯", font: "'Poiret One',serif" },
  pages: () => [{ url: "respiraleonida.lnd", title: "Respira, Leonida · dez lugares para parar", text: "meditação meditar pontos de meditação Lucia Jason varanda Learn to Meditate Together Capri Buckskin Swamp Emerald River Manifest Canyon Moreau Kalaga Tallaloko Waning Sands meditation spots" },
    { url: "respiraleonida.lnd/topo", title: "O último lugar · Respira, Leonida", text: "Mount Kalaga topo pico círculo de pedras último ponto de meditação Positive Mental Attitude 18 meditações" }],
  render(path) {
    const head = `<header class="te-rl-head"><span class="te-rl-logo">respira, <i>leonida</i></span><nav>${A("respiraleonida.lnd", "os lugares")}${A("respiraleonida.lnd/topo", "o último")}</nav></header>`;
    const named = T.has("e044_1");
    if (path[0] === "topo") {
      const body = !named ? locked("Esta página abre quando você me disser o nome do primeiro lugar (o banco de areia).")
        : `<p>Depois que todos os outros estão feitos, aparece um aviso e um <b>ícone roxo novo</b> no mapa. Ele leva ao <b>pico do Mount Kalaga</b>, ao <b>círculo de pedras</b>. É uma meditação só, a de número 18.</p>
          <p>${mapA("Mount Kalaga", "📍 Mount Kalaga", "te-rl-map")}</p>
          <p>O aviso traz o nome do lugar. Eu demorei a acreditar que alguém tinha escolhido um nome tão literal.</p>
          ${gate({ key: "e044_2", cls: "te-rl-gate", q: "Qual é o nome do último lugar?", ans: ["Ascent Mountain"], ph: "Nome do lugar", btn: "Respirar", err: "Não é esse. Termine os outros e leia o aviso que aparece." })}
          ${T.has("e044_2") ? `<p class="te-rl-ok">Ascent Mountain. Fechar tudo dá <b>Positive Mental Attitude</b> (“Meditate at every spot across Leonida”). Para os 100% a PowerPyx diz que bastam <b>15 das 18</b>.</p>` : ""}`;
      return page({ title: "O último lugar · Respira, Leonida", cls: "te-rl-page", html: `<div class="te-rl">${head}<article class="te-rl-post"><p class="te-rl-date">29 de novembro de 2026</p><h1>O último lugar</h1>${body}</article>${foot("te-rl-foot", S.med)}</div>` });
    }
    if (path.length) return null;
    const list = SPOTS.map(([n, c, w, mp], i) => `<li><span class="te-rl-num">${i + 2}</span><div><b>${named ? esc(n) : i === 0 ? "????" : "…"}</b> <small>${esc(c)}</small><p>${esc(w)}</p>${mp ? mapA(mp, "📍 mapa", "te-rl-map") : ""}</div></li>`).join("");
    return page({ title: "Respira, Leonida", cls: "te-rl-page", html: `<div class="te-rl">${head}
      <article class="te-rl-post"><p class="te-rl-date">24 de novembro de 2026</p><h1>Dez lugares para parar</h1>
      <p>Entre um golpe e outro, Leonida tem lugares onde dá para sentar e não fazer nada. O jogo conta <b>18 meditações em 10 lugares</b>. Os pontos aparecem como <b>ícones roxos</b> quando você chega perto.</p>
      <h2>Como começa</h2><p>No capítulo 1, a Lucia diz que vai meditar e vai para a <b>varanda</b> da casa do Jason. Se você a seguir e aceitar, ela ensina. Se recusar, no capítulo 2 aparece um ponto chamado <b>Learn to Meditate Together</b>, que libera os outros.</p>
      <p class="te-rl-warn">Os guias divergem. A PowerPyx diz que a meditação da varanda <b>não</b> é necessária para o troféu. O GTABase marca como “possivelmente perdível” e manda aceitar. O KeenGamer diz que não está confirmado e recomenda fazer. Na dúvida, aceite.</p>
      <h2>Dois por lugar</h2><p>Os dois ficam jogáveis depois de <b>Coffee Break</b>, no capítulo 2. Cada lugar vale <b>duas</b>: uma com o Jason e outra com a Lucia. Acompanhe em <b>Progresso &gt; Coleções &gt; Exploração &gt; Meditações</b>.</p>
      <h2>Os lugares</h2><p>O lugar 1 é a varanda da casa do Jason, só no capítulo 1. Dos outros, escrevi onde ficam, mas não o nome que o jogo dá a eles. Quero que você descubra lá.</p>
      <ol class="te-rl-list">${list}</ol>
      ${gate({ key: "e044_1", cls: "te-rl-gate", q: "Que nome o jogo dá ao lugar do banco de areia, a oeste de Capri?", ans: ["Smooth Sand"], ph: "Nome do lugar", btn: "Respirar", err: "Não é esse. Vá até o banco de areia e leia o nome." })}
      ${named ? `<p class="te-rl-ok">Isso. Agora os nomes estão na lista. Falta o décimo, ${A("respiraleonida.lnd/topo", "o último lugar →")}</p>${pin("Meditações: 9 lugares + o último no topo do Mount Kalaga, que só aparece no fim")}` : ""}
      </article>${foot("te-rl-foot", S.med)}</div>` });
  },
});

/* ======================================================================
   TRINITY APARTMENTS · trinityapts.lnd — mural dos moradores
   ====================================================================== */
site("trinityapts.lnd", {
  name: "Trinity Apartments · mural",
  fav: { bg: "#c69c6d", fg: "#7a0000", t: "T", font: "'Courier New',monospace" },
  pages: () => [{ url: "trinityapts.lnd", title: "Trinity Apartments · mural dos moradores", text: "Trinity Apartments mural moradores Washington Island Vice Beach barco cais Lure Predator Slice of Life Dexter Morgan Trinity Killer escada em caracol" },
    { url: "trinityapts.lnd/telhado", title: "O telhado · Trinity Apartments", text: "telhado caixa de ferramentas laranja faca fita corda seringa algemas kit Dexter" }],
  render(path) {
    const head = `<header class="te-tr-head"><h1>TRINITY APARTMENTS</h1><p>Mural dos moradores · Washington Island · Vice Beach</p><nav>${A("trinityapts.lnd", "Mural")}${A("trinityapts.lnd/telhado", "Telhado")}</nav></header>`;
    const note = (who, body, cls = "") => `<article class="te-tr-note ${cls}"><div>${body}</div><p class="te-tr-who">— ${esc(who)}</p></article>`;
    if (path[0] === "telhado") {
      const ok = T.has("e046_2");
      const body = !T.has("e046_1") ? note("administração", locked("Recados do telhado só para quem já olhou o barco do cais."))
        : note("apto do 3º andar", `<p>Alguém sabe por que tem uma <b>escada na lateral</b> que dá no telhado? Subi. Tem coisa arrumada no chão lá em cima, e uma <b>caixa de ferramentas laranja</b>. Abri a caixa e tinha dinheiro.</p>${gate({ key: "e046_2", cls: "te-tr-gate", q: "Quanto dinheiro tinha na caixa de ferramentas laranja?", ans: ["68", "$68", "US$ 68", "68 dolares"], ph: "Valor", btn: "Pregar no mural", err: "Não é isso. Suba pela escada da lateral e abra a caixa." })}`)
          + (ok ? note("zelador", `<p>US$ 68. O que estava no chão, segundo quem viu antes:</p><ul><li><b>Dexerto:</b> faca, fita, corda e seringa.</li><li><b>Insider Gaming:</b> seringa, faca, corda, algemas “e outros itens do Dexter”.</li></ul><p>Um kit de assassino que lembra o de Dexter Morgan. O nome do prédio lembra o <b>Trinity Killer</b>. A Rockstar <b>não confirmou</b> nada.</p><p class="te-tr-small">Valor da caixa: só a Insider Gaming cita. Vale conferir.</p>`, "te-tr-red")
            + note("apto 2-B", `<p>Vou sair um pouco deste prédio. Alguém sabe de um bar com vista em Ocean Beach? Dizem que o terraço do ${A("oceanviewhotel.lnd", "Ocean View Hotel")} tem história.</p>`) : "");
      return page({ title: "O telhado · Trinity Apartments", cls: "te-tr-page", html: `<div class="te-tr">${head}<div class="te-tr-board">${body}</div>${foot("te-tr-foot", S.trin)}</div>` });
    }
    if (path.length) return null;
    const boat = T.has("e046_1");
    return page({ title: "Trinity Apartments · mural", cls: "te-tr-page", html: `<div class="te-tr">${head}
      <div class="te-tr-board">
      ${note("administração", `<p><b>Acesso:</b> a escada em caracol é o caminho mais óbvio para os andares. Piscina no lado norte, água a oeste.</p>`, "te-tr-yel")}
      ${note("vizinho do 2º andar", `<p>A unidade do <b>canto noroeste do 2º andar</b> está sempre trancada. Dá para chegar até a porta, mas não dá para entrar. Nunca vi o morador.</p>`)}
      ${note("apto 1-A", `<p>De quem é o <b>barco</b> parado no cais aqui em frente? Parece aquele barco da série, o <i>Slice of Life</i>. Alguém leu o modelo?</p>${boat ? "" : gate({ key: "e046_1", cls: "te-tr-gate", q: "Qual é o modelo do barco no cais?", ans: ["Lure Predator", "Lure Predator L35P", "L35P"], ph: "Modelo", btn: "Pregar no mural", err: "Não é esse. Vá ao cais e veja o nome do barco." })}`)}
      ${boat ? note("apto 1-A", `<p><b>Lure Predator L35P</b>. A Dexerto diz que imita o <i>Slice of Life</i>, mas sem o nome. E dá para roubar e sair com ele. Agora olhem o ${A("trinityapts.lnd/telhado", "recado do telhado →")}</p>`, "te-tr-red") : ""}
      ${note("administração", `<p>Nosso prédio não tem marcador no mapa de fãs. A Insider Gaming diz: Vice Beach, a leste de Vice City, em Washington Island.</p>`)}
      </div>${foot("te-tr-foot", S.trin)}</div>` });
  },
});

/* ======================================================================
   OCEAN VIEW HOTEL · oceanviewhotel.lnd — hotel de Ocean Beach
   ====================================================================== */
site("oceanviewhotel.lnd", {
  name: "Ocean View Hotel",
  fav: { bg: "#ff7eb6", fg: "#0b4f6c", t: "O", font: "'Playfair Display',serif" },
  pages: () => [{ url: "oceanviewhotel.lnd", title: "Ocean View Hotel · Ocean Beach, Vice Beach", text: "Ocean View Hotel Ocean Beach Vice Beach bar terraço rooftop bar coquetel vista Tommy Vercetti Vice City In The Beginning" },
    { url: "oceanviewhotel.lnd/terraco", title: "Rooftop Bar · Ocean View Hotel", text: "Ocean View Rooftop Bar terraço coquetel Apple Martini Snowbird vista praia In The Beginning troféu" }],
  render(path) {
    const head = `<header class="te-ov-head"><span class="te-ov-logo">Ocean View</span><span class="te-ov-sub">HOTEL · OCEAN BEACH</span><nav>${A("oceanviewhotel.lnd", "O hotel")}${A("oceanviewhotel.lnd/terraco", "Rooftop Bar")}</nav></header>`;
    if (path[0] === "terraco") {
      const body = !T.has("e048_1") ? locked("O terraço é só para quem achou a porta certa. Volte à página do hotel.")
        : `<p>Peça o coquetel no balcão do terraço. Quase todos os guias citam o mesmo drinque, e a Game Rant diz que custa US$ 10.</p>
          ${gate({ key: "e048_2", cls: "te-ov-gate", q: "Qual coquetel os guias mandam pedir no terraço?", ans: ["Apple Martini", "Snowbird"], ph: "Nome do drinque", btn: "Brindar", err: "Não é esse. Olhe o cardápio do bar do terraço." })}
          ${T.has("e048_2") ? `<p>Dê um gole (R1 ou RB) com a <b>praia</b> à vista. A Game Rant diz que o troféu aparece no primeiro gole: <b>In The Beginning…</b> (“Enjoy a cocktail with a view on Ocean Beach”). Vale com Jason ou Lucia.</p>
            <p class="te-ov-warn">Onde ficar: a PowerPyx diz em pé junto ao bar; a Game Rant diz na varanda, olhando a praia; o GTA6BUGS cita guias que mandam sentar de costas para a praia. Sobre o drinque, o GTA6BUGS diz que a PlayStationTrophies cita um <b>Snowbird</b>, os outros citam o Apple Martini.</p>
            <p class="te-ov-hist">Por que “In the Beginning…”? Era o nome da primeira missão de <i>GTA Vice City</i>, que termina com Tommy Vercetti no Ocean View Hotel, o primeiro esconderijo dele.</p>` : ""}`;
      return page({ title: "Rooftop Bar · Ocean View Hotel", cls: "te-ov-page", html: `<div class="te-ov">${head}<section class="te-ov-sun"><h1>Rooftop Bar</h1></section><section class="te-ov-box">${body}</section>${foot("te-ov-foot", S.ovh)}</div>` });
    }
    if (path.length) return null;
    const ok = T.has("e048_1");
    return page({ title: "Ocean View Hotel · Ocean Beach", cls: "te-ov-page", html: `<div class="te-ov">${head}
      <section class="te-ov-sun"><p class="te-ov-kick">Ocean Beach · Vice Beach</p><h1>De volta ao começo.</h1><p>O hotel de frente para o mar, onde muita história de Vice City começou.</p>${mapA("Ocean View Hotel", "📍 Como chegar", "te-ov-map")}</section>
      <section class="te-ov-box"><h2>Dois bares, só um conta</h2><p>O hotel tem um bar na <b>piscina</b> e outro no <b>terraço</b>. Os guias falam do terraço; o da piscina não serve para a conquista do coquetel com vista.</p>
      <p>Para subir, passe a piscina e procure a <b>porta com placa</b> que leva ao elevador. O GTA6BUGS cita um guia que manda usar a entrada da direita para evitar os dois seguranças da entrada principal.</p>
      ${ok ? `<p class="te-ov-ok">Rooftop Access. ${A("oceanviewhotel.lnd/terraco", "Subir ao terraço →")}</p>` : gate({ key: "e048_1", cls: "te-ov-gate", q: "O que diz a placa da porta depois da piscina?", ans: ["Rooftop Access", "rooftop"], ph: "Texto da placa", btn: "Chamar o elevador", err: "Não é essa. Passe a piscina e leia a placa da porta." })}
      <p class="te-ov-small">A placa “rooftop access” só aparece no GTA6BUGS. A Game Rant diz apenas para entrar e pegar o elevador até o terraço.</p></section>
      ${foot("te-ov-foot", S.ovh)}</div>` });
  },
});

/* ======================================================================
   PAYDAY LOANS · paydayloans.lnd — financeira de esquina
   ====================================================================== */
site("paydayloans.lnd", {
  name: "Payday Loans",
  fav: { bg: "#00a651", fg: "#fff200", t: "$", font: "Anton,sans-serif" },
  pages: () => [{ url: "paydayloans.lnd", title: "Payday Loans · lojas em Vice City", text: "Payday Loans financeira empréstimo Southside Little Cuba Rockridge loja assalto" },
    { url: "paydayloans.lnd/little-cuba", title: "Payday Loans Little Cuba", text: "Payday Loans Little Cuba Lucia assalto prólogo segunda vez Staff Only gavetas Bad Luck I Guess Credit Check Raul" }],
  render(path) {
    const head = `<header class="te-pl-head"><span class="te-pl-logo">PAYDAY<b>LOANS</b></span><nav>${A("paydayloans.lnd", "Lojas")}${A("paydayloans.lnd/little-cuba", "Little Cuba")}</nav></header>`;
    if (path[0] === "little-cuba") {
      const a = T.has("e049_1"), b = T.has("e049_2");
      return page({ title: "Payday Loans Little Cuba", cls: "te-pl-page", html: `<div class="te-pl">${head}
        <section class="te-pl-hero"><h1>LITTLE CUBA</h1><p>Unidade de Vice City</p>${mapA("Little Cuba Visitors Center", "📍 Little Cuba (bairro)", "te-pl-map")}</section>
        <section class="te-pl-box"><h2>Aviso aos clientes</h2><p>Esta unidade já sofreu uma tentativa de assalto (é a loja do prólogo, segundo a PowerPyx).</p></section>
        <section class="te-pl-box te-pl-ooc"><h2>Na LeoNet: a segunda vez</h2>
        <p>Depois de <b>Credit Check (Meet Raul's Crew)</b>, no capítulo 3, os assaltos a Payday Loans ficam liberados (a missão também dá o <b>Dye Pack Jammer</b>, para lavar notas marcadas). Volte como <b>Lucia, sozinha</b>.</p>
        <ol><li>Aponte a arma para o caixa e derrube os seguranças.</li><li>Atravesse a <b>porta dos fundos</b>. A Insider Gaming avisa para não usar a Snap Gun nela.</li></ol>
        ${a ? `<ol start="3"><li>Esvazie as <b>três gavetas</b> de dinheiro.</li><li>Fuja <b>a pé</b>. Fugir de carro <b>não conta</b>. O troféu só aparece quando a polícia perde você e você está bem longe.</li></ol>${pin("Payday Loans Little Cuba: Lucia sozinha, 3 gavetas, fugir a pé")}`
          : gate({ key: "e049_1", cls: "te-pl-gate", q: "O que está escrito na porta para o fundo da loja?", ans: ["Staff Only"], ph: "Placa da porta", btn: "Entrar", err: "Não é isso. Olhe a porta atrás do balcão." })}
        ${a && !b ? gate({ key: "e049_2", cls: "te-pl-gate", q: "Qual troféu apareceu quando a polícia perdeu você?", ans: ["Bad Luck, I Guess", "Bad Luck I Guess"], ph: "Nome do troféu", btn: "Confirmar", err: "Não é esse. Fuja a pé e espere." }) : ""}
        ${b ? `<p class="te-pl-ok"><b>Bad Luck, I Guess</b>: “Second time's the charm.” Raio cai, sim, duas vezes.</p>` : ""}</section>
        ${foot("te-pl-foot", S.pay)}</div>` });
    }
    if (path.length) return null;
    return page({ title: "Payday Loans · Vice City", cls: "te-pl-page", html: `<div class="te-pl">${head}
      <section class="te-pl-hero"><h1>DINHEIRO<br>NA HORA.</h1><p>Lojas em Vice City.</p></section>
      <section class="te-pl-box"><h2>Nossas lojas</h2><ul class="te-pl-stores"><li><b>Southside</b></li><li>${A("paydayloans.lnd/little-cuba", "<b>Little Cuba</b>")} <small>aviso aos clientes</small></li><li><b>Rockridge</b></li></ul>
      <p class="te-pl-small">Lista conforme o guia de Payday Loans da PowerPyx, que também cita lojas de outras marcas (Quick Buck, Payline Loans 247, Cash Flow).</p></section>
      ${foot("te-pl-foot", S.pay)}</div>` });
  },
});

/* entradas no diretório da LeoBusca */
U.dir.push({ url: "islanddreams.lnd", name: "Island Dreams", desc: "A loja do Kenton em Key Lento: naufrágios e tesouros." });
}
