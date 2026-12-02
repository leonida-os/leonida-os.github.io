/* Trilha, lote A: sobrenatural, fenômenos e conspirações.
   Autores (apelidos do fórum, boletim, comunidade de sobrevivencialistas) são personagens fictícios.
   Pistas, lugares, códigos, recompensas e troféus vêm dos guias listados no rodapé de cada página. */
{
const K = window.LEO_TRAILKIT;
const { esc, A, X, U, site, T, srcList, FICTION, THREADS, USERS, POSTS, ADS, DIVES, mapA, pin, gate, locked, page, post, addMyst } = K;

/* ---------------- fontes ---------------- */
const S = {
  ufo: [["GTABase: UFO Abduction", "https://www.gtabase.com/gta-6/strangers/ufo-abduction"], ["KeenGamer: Alien Dreams", "https://www.keengamer.com/articles/guides/gta-6-alien-dreams-walkthrough-ufo-abduction/"]],
  eggs: [["GTABase: mapa de easter eggs (comunitário)", "https://www.gtabase.com/gta-6/map/?feature=easter-eggs"]],
  russo: [["GTA6BUGS: Brainwashing Program", "https://gta6bugs.com/easter-eggs/brainwashing-program-president-bunker-kill-russo"], ["gta6.house: brainwashing / President Russo", "https://gta6.house/guides/gta-6-brainwashing-easter-egg-president-russo"]],
  satan: [["Dexerto: Satan easter egg", "https://www.dexerto.com/wikis/gta-6/easter-eggs/satan-easter-egg/"], ["GTABase: mapa de easter eggs (#123 Satan)", "https://www.gtabase.com/gta-6/map/?feature=easter-eggs"]],
  ever: [["GTABase: Tallaloko Knife", "https://www.gtabase.com/gta-6/weapons/tallaloko-knife"], ["gta6.house: Evergreen Cabin", "https://gta6.house/guides/gta-6-evergreen-cabin-code-tallaloko-knife"], ["U7BUY: Four Horsemen Mystery", "https://www.u7buy.com/blog/gta-6-four-horsemen-mystery/"]],
  fred: [["GTABase: Retest Freddie's Defenses", "https://www.gtabase.com/gta-6/strangers/retest-freddies-defenses"], ["PowerPyx: Retest Freddie's Defenses", "https://www.powerpyx.com/gta-6-retest-freddies-defenses-walkthrough/"], ["PowerPyx: todas as Strangers & Freaks", "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"]],
  met: [["GTABase: mapa de meteoritos (comunitário)", "https://www.gtabase.com/gta-6/map/?feature=meteorite"], ["PowerPyx: Kenton Rees", "https://www.powerpyx.com/gta-6-kenton-rees-character/"], ["gta6.house: Evergreen Cabin (cofre da instalação)", "https://gta6.house/guides/gta-6-evergreen-cabin-code-tallaloko-knife"], ["GTABase: mapa de easter eggs (baleia)", "https://www.gtabase.com/gta-6/map/?feature=easter-eggs"]],
  kyle: [["PowerPyx: Check Out McKittrick Farm", "https://www.powerpyx.com/gta-6-check-out-mckittrick-farm-walkthrough/"], ["GTABase: Check Out McKittrick Farm", "https://www.gtabase.com/gta-6/strangers/check-out-mckittrick-farm"], ["PowerPyx: Collect Chemicals for Kyle", "https://www.powerpyx.com/gta-6-collect-chemicals-for-kyle-walkthrough/"], ["PowerPyx: Buddy? (Check on Kyle)", "https://www.powerpyx.com/gta-6-buddy-check-on-kyle-walkthrough/"]],
  scarlet: [["GTABase: Scarlet Sun", "https://www.gtabase.com/gta-6/strangers/scarlet-sun"], ["PowerPyx: todas as Strangers & Freaks", "https://www.powerpyx.com/gta-6-all-strangers-freaks-side-missions/"]],
  ovo: [["GTABase: mapa de easter eggs (#57 Bird Nest on the Mast)", "https://www.gtabase.com/gta-6/map/?feature=easter-eggs"], ["IBTimes UK", "https://www.ibtimes.co.uk/gta-6-player-discovers-literal-easter-egg-leonida-1833342"]],
};

/* ---------------- mistérios ---------------- */
addMyst({ id: "a-ovni", lcf: ["LCF-002"], name: "O carro do pisca-alerta", short: "OVNI", start: "vigiliadoceu.lnd/kelly", keys: {
  a002_1: ["Uma trilha de roupas leva do carro abandonado até a luz no mato.", "vigiliadoceu.lnd/kelly"],
  a002_2: ["No sonho, a garrafa de leite da sala da esquerda vai para a máquina da direita.", "vigiliadoceu.lnd/sonho"],
  a002_3: ["Dentro da máquina da instalação havia um alienígena. Ele voltou para casa.", "leonidaoculta.lnd/t/torre-sul"] } });
addMyst({ id: "a-russo", lcf: ["LCF-007"], name: "A cadeira diante da TV", short: "Lavagem cerebral", start: "leonidaoculta.lnd/t/russo-loop", keys: {
  a007_1: ["A porta à direita da recepção abre com 090607.", "apagaramtudo.lnd/cadeira"],
  a007_2: ["Ao lado da TV, ao acordar: a pistola Brainwasher 1922.", "apagaramtudo.lnd/ciclo"] } });
addMyst({ id: "a-inferno", lcf: ["LCF-008"], name: "Os Círculos do Inferno", short: "Inferno", start: "leonidaoculta.lnd/t/hellhole", keys: {
  a008_1: ["A casa da Gellhorn Avenue tem “Welcome to the Hell hole” pintado na frente.", "leonidaoculta.lnd/t/hellhole"],
  a008_2: ["Quem derrota Satã sai com a espingarda Hellspawn Comshot 12.", "apagaramtudo.lnd/inferno"] } });
addMyst({ id: "a-cavalos", lcf: ["LCF-009"], name: "Os quatro cavalos de Tallaloko", short: "Evergreen Cabin", start: "leonidaoculta.lnd/t/evergreen", keys: {
  a009_1: ["Um dos e-mails, no escritório da Poppers em Watson Bay, é de Marcus Fielding.", "leonidaoculta.lnd/t/evergreen"],
  a009_2: ["A porta de cima da Evergreen Cabin abre com 7304.", "apagaramtudo.lnd/cavaleiros"] } });
addMyst({ id: "a-bunker", lcf: ["LCF-013"], name: "O bunker do fim do mundo", short: "Bunker", start: "leonidaoculta.lnd/t/complexo", keys: {
  a013_1: ["Quem fala no interfone do bunker é o Freddie.", "preparadosleonida.lnd/freddie"],
  a013_2: ["A TV do bunker anuncia um furacão. Agora há furacões em Leonida.", "preparadosleonida.lnd/freddie/retorno"] } });
addMyst({ id: "a-meteoros", lcf: ["LCF-020"], name: "Pedras que caíram do céu", short: "Meteoritos", start: "vigiliadoceu.lnd/meteoritos", keys: {
  a020_1: ["A baleia encalhada de Capri estoura e tem um meteorito dentro.", "vigiliadoceu.lnd/meteoritos"],
  a020_2: ["Em Gloriana Key, um fragmento fica atrás do Kraken, debaixo d'água.", "mergulholeonida.lnd"] } });
addMyst({ id: "a-morangos", lcf: ["LCF-023"], name: "Morangos mutantes", short: "Fazenda McKittrick", start: "classificadosvc.lnd", keys: {
  a023_1: ["A van de químicos do Kyle é guardada pela gangue Final Chapter.", "leonidaoculta.lnd/t/morangos"],
  a023_2: ["Quem paga pelo Kyle é a Mutandis.", "apagaramtudo.lnd/mutandis"] } });
addMyst({ id: "a-vidente", lcf: ["LCF-030"], name: "A vidente de Grayson", short: "Scarlet Sun", start: "thirdeyeyouga.lnd", keys: {
  a030_1: ["Scarlet Sun diz que um anjo da guarda olha por cima do seu ombro.", "thirdeyeyouga.lnd"],
  a030_2: ["Depois do ritual, Scarlet manda mensagem dizendo que você não é real.", "leonidaoculta.lnd/t/scarlet"] } });
addMyst({ id: "a-ninho", lcf: ["LCF-047"], name: "Um ovo de Páscoa literal", short: "Ninho no mastro", start: "leonidaoculta.lnd/t/ninho", keys: {
  a047_1: ["No alto do mastro de Hamlet há um ninho com ovos.", "leonidaoculta.lnd/t/ninho"] } });

/* ---------------- usuários do fórum ---------------- */
Object.assign(USERS, {
  ceu_de_kelly: ["#283593", "Membro", 156, "Port Gellhorn"],
  fita_cassete: ["#ad1457", "Membro", 402, "Little Cuba"],
  metal_na_veia: ["#212121", "Membro", 66, "Port Gellhorn"],
  lago_frio: ["#33691e", "Membro", 233, "Lummox County"],
  roca_kc: ["#f57f17", "Novato", 12, "Kelly County"],
  cetica_de_grayson: ["#8e24aa", "Membro", 98, "Grayson"],
  sobe_mastro: ["#00695c", "Novato", 7, "Hamlet"],
  sirene_norte: ["#bf360c", "Membro", 310, "Leonard County"],
});
const act = (...x) => `<p class="lof-act">${x.filter(Boolean).join(" ")}</p>`;
const hid = (h) => `<p class="lof-hidden">${h}</p>`;

/* ======================================================================
   FÓRUM · leonidaoculta.lnd
   ====================================================================== */
THREADS["torre-sul"] = {
  t: "Sonhei com uma torre. Ela existe, ao sul de Hamlet", board: "Fenômenos", by: "ceu_de_kelly", n: 4, src: S.ufo,
  k: "OVNI UFO alien alienígena sonho torre instalação Hamlet Southpoint Airfield Shoeless Keys painel leite máquina The Truth Is Out There abdução",
  html: () => post("ceu_de_kelly", "28 nov 2026, 02:12", `<p>Quem leu o ${A("vigiliadoceu.lnd/sonho", "boletim do sonho")} sabe: no globo aparece um <b>prédio cercado ao lado de uma torre grande</b>. Eu achei o lugar.</p>
      <p>Os guias não batem no endereço: um diz que fica <b>ao norte de Key Lento</b>, à esquerda no fim da ponte de <b>Shoeless Keys</b> indo para Hamlet, no pântano. Outro diz <b>ao sul de Hamlet</b>, perto do <b>Southpoint Airfield</b>, a oeste da estrada. É a mesma região.</p>`,
      act(mapA("Shoeless Keys", "📍 Shoeless Keys"), mapA("Southpoint Airfield", "📍 Southpoint Airfield"), pin("Instalação do sonho: prédio cercado com torre, entre Shoeless Keys e Southpoint Airfield")))
    + post("fita_cassete", "28 nov 2026, 02:40", `<p>Ninguém vigia. Dá para arrombar o portão com o carro, ou seguir a cerca até a antena quebrada, subir na torrezinha e passar pelo duto. Lá dentro, <b>escada escura à esquerda</b>, lanterna ligada. No pé da escada, o <b>teclado com o código do sonho</b>. Depois, elevador para o subsolo.</p>
      <p>No subsolo tem uma <b>fita</b> na mesa, ouçam. E aí é o mesmo painel do sonho: as quatro luzes azuis, a alavanca, o leite da esquerda para a direita. A sala do meio machuca.</p>`)
    + (T.has("a002_3") ? post("ceu_de_kelly", "28 nov 2026, 04:05", `<p>Fiz. A máquina liga e abre.</p>
      <details class="trl-sp"><summary>Contém spoilers: o final</summary><p>Lá dentro há um <b>alienígena desacordado</b>. Pegue no colo: o alarme toca e <b>não dá para usar a lanterna</b> carregando ele. Um guia fala em gás enchendo o prédio. Siga as luzes verdes até o elevador e a escada.</p>
      <p>Do lado de fora o OVNI espera e leva o alien de volta. Aí chegam <b>homens em SUVs escuras</b> mandando você parar. O OVNI volta, os lasers destroem os carros, e ele vai embora para sempre.</p>
      <p><b>Recompensa:</b> aumento permanente de <b>vida máxima, fôlego e Foco</b>. O KeenGamer diz que só ganha o protagonista que terminou a missão (se os dois estiverem no local, os dois ganham). Nada de arma de raio ou disco voador.</p>
      <p><b>Troféu:</b> <i>The Truth Is Out There</i> (bronze, oculto). O GTABase diz que sai ao concluir a missão; o KeenGamer diz que sai já na abdução da primeira noite.</p></details>`)
      : gate({ key: "a002_3", q: "O que estava dentro da máquina, no subsolo?", ans: ["Um alienígena", "alienigena", "alien", "extraterrestre", "et"], ph: "O que você viu", btn: "Responder", err: "Não. Volte ao painel e leve o leite de novo." }) + hid("1 resposta oculta. Ela aparece quando você disser o que havia na máquina.")),
};

THREADS["russo-loop"] = {
  t: "Uma cadeira, uma TV ligada e um corredor que não acaba (bunker do presidente)", board: "Conspirações", by: "fita_cassete", n: 3, src: S.russo,
  k: "lavagem cerebral brainwashing President Russo presidente bunker IAA Black Site cadeira TV corredor telefone vermelho relógio recepção passado futuro Foco",
  html: () => post("fita_cassete", "26 nov 2026, 23:30", `<p>Quem já abriu os <b>dois bunkers do presidente Russo</b> (o de Sharktooth Island e o <b>IAA Black Site</b>) viu que tem uma <b>cadeira diante de uma TV ligada</b> no segundo. Sentei. Acordei em primeira pessoa, num corredor que só anda para a frente.</p>
      <p>Se a tela estiver apagada, aperte o outro botão do console onde você abriu as portas da frente. E <b>salve antes</b>: um guia avisa que isso só acontece uma vez.</p>`,
      act(mapA("Sharktooth Island", "📍 Sharktooth Island (primeiro bunker)"), pin("Russo: sentar na cadeira diante da TV no IAA Black Site; salvar antes")))
    + post("sirene_norte", "27 nov 2026, 00:02", `<p>Os guias não concordam nem onde fica esse Black Site: Grassrivers, North Mariana County, Tola Bay, Big Pine(s)… Quem tem razão é o mapa do seu jogo.</p>`)
    + post("fita_cassete", "27 nov 2026, 00:45", `<p>A Vigia Noturna escreveu o passo a passo da primeira parte: ${A("apagaramtudo.lnd/cadeira", "Apagaram Tudo: a cadeira")}. Leiam antes de sentar.</p>`),
};

THREADS.hellhole = {
  t: "Casa com placa “nada acolhedora” no norte de Port Gellhorn", board: "Assombrações", by: "metal_na_veia", n: 3, src: S.satan,
  k: "Satã Satan inferno Circles of Hell Círculos do Inferno Port Gellhorn Gellhorn Avenue Draper Bay garagem metal madrugada Beelzebub Dave van fogueira trono",
  html: () => post("metal_na_veia", "29 nov 2026, 01:13", `<p>Na <b>Gellhorn Avenue</b>, perto de Draper Bay, no norte de Port Gellhorn (logo ao norte do esconderijo da Kolt &amp; Associates), tem uma casa de esquina com uma frase pintada na frente. De madrugada a garagem fica <b>vermelha</b> e toca <b>metal</b> lá dentro.</p>
      <p>Só funciona do <b>capítulo 2</b> em diante, entre <b>meia-noite e 4h</b>. Se a garagem estiver fechada, a festa não começou: saia e volte mais tarde.</p>`,
      act(pin("Port Gellhorn norte, Gellhorn Avenue perto de Draper Bay: casa de esquina, 0h–4h, capítulo 2")))
    + (T.has("a008_1") ? post("lago_frio", "29 nov 2026, 02:20", `<p>Isso. Os dois da garagem são <b>Beelzebub</b> e <b>Dave</b>. Vá <b>sozinho</b>, com Jason ou Lucia. Quando perguntarem da música, responda <b>“It's Good”</b>.</p>
      <p>A van deles para na frente: entre na <b>parte de trás</b>. No acampamento no mato, ao lado de um <b>trono entalhado</b>, olhe para a <b>fogueira</b>. Você acorda em outro lugar, com uma espingarda na mão.</p>
      <p>Um mapa comunitário resume diferente: fala em “beber com os motoqueiros” e “entrar no portal”. Os detalhes da Dexerto são os de cima.</p>`, act(pin("Hell hole: Beelzebub e Dave; responder “It's Good”; entrar na van; olhar a fogueira ao lado do trono")))
      + post("metal_na_veia", "29 nov 2026, 02:51", `<p>O resto (e o chefe) está no ${A("apagaramtudo.lnd/inferno", "Apagaram Tudo")}. Eu não vou contar aqui.</p>`)
      : gate({ key: "a008_1", q: "O que está pintado na frente da casa?", ans: ["Welcome to the Hell hole", "hell hole", "hellhole"], ph: "A frase, em inglês", btn: "Responder", err: "Não é isso. Passe na frente da casa e leia de novo." }) + hid("2 respostas ocultas. Elas aparecem para quem leu a frase da fachada.")),
};

THREADS.evergreen = {
  t: "Porta com teclado no andar de cima da Evergreen Cabin", board: "Lugares abandonados", by: "lago_frio", n: 4, src: S.ever,
  k: "Evergreen Cabin cabana Lake Tallaloko Lakeside Resort porta trancada teclado código e-mail Poppers Watson Bay BURG Zanda Burg Marcus Fielding cavalos estátuas Tallaloko Knife",
  html: () => post("lago_frio", "27 nov 2026, 20:05", `<p>Na margem oeste do <b>Lake Tallaloko</b> tem a <b>Evergreen Cabin</b>. Subi a escada de madeira: no topo, uma <b>porta trancada com teclado</b>. Chutei número à toa e nada.</p>`,
      act(mapA("Lake Tallaloko", "📍 Lake Tallaloko"), pin("Evergreen Cabin: margem oeste do Lake Tallaloko, porta com teclado no andar de cima")))
    + post("fita_cassete", "27 nov 2026, 20:40", `<p>Dizem que a porta não abre nem com o código certo se você não tiver <b>fotografado dois e-mails</b> com o celular (um guia também pede o capítulo 2 concluído). São estes:</p>
      <ul><li><b>Instalação submersa da BURG:</b> a sudoeste da base militar, pare perto da <b>boia amarela</b> e mergulhe por baixo da plataforma. Laptop lá dentro, e-mail de <b>Zanda Burg</b>. Precisa de roupa de mergulho (o Kenton vende).</li>
      <li><b>Poppers Convenience, em Watson Bay:</b> pela porta dos fundos, área <i>Employees Only</i>, computador do escritório. Esse eu não vou dizer de quem é.</li></ul>`,
      act(pin("Evergreen: fotografar o e-mail na instalação BURG (boia amarela) e o da Poppers em Watson Bay (fundos)")))
    + (T.has("a009_1") ? post("lago_frio", "28 nov 2026, 00:18", `<p>Marcus Fielding, isso. Com as duas fotos, falta o número. Quem decifrou foi a Vigia Noturna: ${A("apagaramtudo.lnd/cavaleiros", "Apagaram Tudo: os quatro cavalos")}.</p>`)
      : gate({ key: "a009_1", q: "De quem é o e-mail no computador do escritório da Poppers?", ans: ["Marcus Fielding", "Fielding"], ph: "Nome do remetente", btn: "Responder", err: "Não é esse nome. Vá aos fundos da Poppers em Watson Bay." }) + hid("1 resposta oculta.")),
};

THREADS.complexo = {
  t: "Complexo cercado ao norte do Lake Leonida: minas e drones", board: "Lugares proibidos", by: "sirene_norte", n: 3, src: S.fred,
  k: "bunker fim do mundo sobrevivencialista prepper Freddie complexo cerca verde Lake Leonida Leonard County minas drones túnel contêiner carregadeira furacão",
  html: () => post("sirene_norte", "25 nov 2026, 18:22", `<p>Ao norte do <b>Lake Leonida</b>, em North Leonard County, tem um complexo com <b>cerca verde</b> e defesa automática. Não tem marcador, ninguém te chama. Você só invade.</p>
      <p>Pisei numa coisa que apitou com uma luzinha vermelha e voltei correndo.</p>`, act(mapA("Lake Leonida", "📍 Lake Leonida"), pin("Complexo cercado ao norte do Lake Leonida (North Leonard County)")))
    + post("roca_kc", "25 nov 2026, 19:01", `<p>São <b>minas de proximidade</b>. O pessoal dos ${A("preparadosleonida.lnd/freddie", "Preparados")} entrou e escreveu o caminho. Eles chamam o dono de “colega”.</p>`),
};

THREADS.morangos = {
  t: "Trabalhei de piloto na fazenda McKittrick e agora…", board: "Fenômenos", by: "roca_kc", n: 4, src: S.kyle,
  k: "Kyle McKittrick fazenda morangos mutantes avião agrícola pulverizar químicos van Final Chapter Leonard County Strangers & Freaks",
  html: () => post("roca_kc", "26 nov 2026, 14:10", `<p>Li o panfleto na parede do ${A("classificadosvc.lnd", "Starlet Motel")} e fui. Na pista de pouso, um pouco a leste do motel, o <b>Kyle</b> pousa o avião agrícola. Machucou a mão e quer que alguém pulverize a plantação.</p>
      <p>Decola em linha reta pela pista e puxa o analógico. Na roda de armas, lado esquerdo, tem <b>Spray Chemicals</b>. O Kyle vai de carro até o campo certo, que fica marcado no mapa. Pousa e estaciona onde achou o avião. Ganhei <b>US$ 400</b> e ele entrou nos contatos.</p>`, act(mapA("McKittrick Farm", "📍 McKittrick Farm"), mapA("Starlet Motel", "📍 Starlet Motel")))
    + post("roca_kc", "27 nov 2026, 22:35", `<p>Um tempo depois ele mandou mensagem: buscar uma <b>van branca de químicos</b> num complexo em <b>Leonard County</b> (a mulher do portão deixa entrar). A van fica no fundo. Os caras que guardam pedem <b>US$ 5.000</b>. Se recusar ou pechinchar demais, eles atiram.</p>
      <p>Depois de pegar a van: saia dela perto do portão para ele abrir, e deixe outro carro parado no vão. Leve até o <b>celeiro</b> da fazenda. A gangue vem atrás e você ganha 2 estrelas.</p>`)
    + (T.has("a023_1") ? post("fita_cassete", "27 nov 2026, 23:10", `<p>Final Chapter, isso. No fim o Kyle paga <b>US$ 1.000</b> e oferece um <b>morango mutante</b>. Pode recusar. O guia diz que ele <b>aumenta todos os atributos por um tempo</b>, sem efeito negativo, e que dá para voltar e comer mais na fazenda.</p>
      <p>A terceira parte demora a chegar (o autor do PowerPyx só recebeu no meio do capítulo 3). Eu juntei tudo ${A("apagaramtudo.lnd/mutandis", "no blog da Vigia")}.</p>`)
      : gate({ key: "a023_1", q: "Que gangue guarda a van de químicos?", ans: ["Final Chapter", "The Final Chapter"], ph: "Nome da gangue", btn: "Responder", err: "Não. Veja o nome quando eles cobrarem os US$ 5.000." }) + hid("2 respostas ocultas.")),
};

THREADS.scarlet = {
  t: "A médium de Grayson me mandou uma mensagem esquisita", board: "Fenômenos", by: "cetica_de_grayson", n: 3, src: S.scarlet,
  k: "Scarlet Sun médium vidente aura ritual anjo da guarda Grayson Third Eye Youga mensagem caixa postal quarta parede",
  html: () => post("cetica_de_grayson", "29 nov 2026, 17:44", `<p>Fiz a leitura de aura da ${A("thirdeyeyouga.lnd", "Scarlet Sun")} só de curiosidade. Dias depois chegou a mensagem dela. Voltei <b>sozinha</b> (dá com Jason ou com Lucia), aceitei o <b>ritual gratuito</b> e sentei na cadeira. Ela começou a entoar…</p>`)
    + (T.has("a030_1") ? post("ceu_de_kelly", "29 nov 2026, 18:20", `<p>Ela vai procurar o tal anjo. Quando “encontra”, não olha para o seu personagem: olha <b>direto para a câmera</b>. O anjo que ela vê é <b>quem está jogando</b>. Ela grita para aquilo sair da cabeça dela e vai embora de van.</p>`)
      + (T.has("a030_2") ? post("cetica_de_grayson", "29 nov 2026, 19:02", `<p>Isso. Ela diz que viu olhos por cima do meu ombro e que eu não sou real. Liguei: <b>caixa postal</b>. Não tem recompensa, só uns <b>US$ 30</b> no pote de gorjetas se quiser pegar antes de sair.</p><p>O GTABase e o PowerPyx listam a Scarlet entre as Strangers &amp; Freaks, e o GTABase diz que a missão não dá troféu. Nenhum dos dois confirma se ela conta para o troféu <i>Strangers &amp; Freaks</i>.</p>`)
        : gate({ key: "a030_2", q: "O que a Scarlet diz sobre você na mensagem em pânico?", ans: ["Que você não é real", "nao e real", "voce nao e real", "not real", "you arent real", "youre not real"], ph: "O que ela escreveu", btn: "Responder", err: "Não foi isso. Leia a mensagem dela de novo." }))
      : hid("2 respostas ocultas. Elas aparecem para quem já fez a primeira leitura de aura.")),
};

THREADS.ninho = {
  t: "Subi o mastro de Hamlet inteiro. Sete minutos de escada", board: "Easter eggs", by: "sobe_mastro", n: 2, src: S.ovo,
  k: "ovo de páscoa easter egg literal ninho mastro antena torre Hamlet escalada ovos coloridos influenciador para-brisa",
  html: () => post("sobe_mastro", "30 nov 2026, 16:30", `<p>O mapa comunitário do GTABase marca em <b>Hamlet</b> um mastro com uma coisa lá no alto. Subi até o fim. Um jogador que achou primeiro (num vídeo de 18 de novembro) diz que leva uns <b>sete minutos</b> de escada.</p>
      <p>Lá em cima tem um <b>influenciador</b> à toa, dá até para conversar. E tem outra coisa.</p>`, act(mapA('"Welcome to Hamlet" Sign', "📍 Hamlet"), pin("Hamlet: mastro alto, subir até o topo (cerca de 7 minutos de escada)")))
    + (T.has("a047_1") ? post("ceu_de_kelly", "30 nov 2026, 17:05", `<p>Um ninho com ovos coloridos: um <i>easter egg</i> no sentido literal. Você pega um ovo, mas <b>não fica com ele</b>, só pode jogar. Joga lá de cima: segundo a IBTimes, uma cena curta mostra o ovo acertando o <b>para-brisa</b> de um carro que passava. O prêmio é a piada.</p>
      <p>A IBTimes ressalva que a localização exata da torre não foi confirmada em material oficial. A posição vem do mapa comunitário.</p>`)
      : gate({ key: "a047_1", q: "O que há no topo do mastro?", ans: ["Um ninho", "ninho", "nest", "ninho de passaro", "bird nest", "ovos", "ovo", "egg"], ph: "O que você viu", btn: "Responder", err: "Não. Suba até o fim e olhe de novo." })),
};

/* ======================================================================
   BLOG · apagaramtudo.lnd
   ====================================================================== */
const nxt = (h) => `<p class="apz-next">${h}</p>`;
const apAct = (...x) => `<p class="apz-act">${x.filter(Boolean).join(" ")}</p>`;
POSTS.cadeira = { t: "A cadeira diante da TV", d: "27 de novembro de 2026", need: null, src: S.russo,
  k: "lavagem cerebral brainwashing President Russo presidente IAA Black Site cadeira TV relógio recepção passado futuro telefone vermelho camas dormitório teclado",
  body: () => `<p>Eu sempre disse que o presidente Russo não morreu do jeito que contaram. Agora tem uma cadeira que prova que <i>alguém</i> queria apagar isso da cabeça das pessoas.</p>
    <p><b>Antes:</b> abra os dois bunkers do presidente. O programa fica trancado até lá. No segundo, o <b>IAA Black Site</b>, aperte o segundo botão do console para abrir uma porta perto da escotilha, siga o corredor pela esquerda e sente na <b>cadeira diante do monitor aceso</b>.</p>
    <ol><li>Você acorda no <b>passado</b>, em primeira pessoa. Siga as placas de saída de volta à sala onde acordou e atenda o <b>telefone vermelho</b>.</li>
    <li>Vá à <b>recepção</b>, pule o balcão e use o <b>relógio</b>. Ele leva ao <b>futuro arruinado</b> (e traz de volta).</li>
    <li>No futuro, entre pela janela quebrada da porta <b>Office</b>, à esquerda. Atenda o telefone vermelho.</li>
    <li>No dormitório arruinado, olhe as <b>três camas</b>: cada uma tem um número.</li>
    <li>Volte ao passado pelo relógio e use o <b>teclado à direita da recepção</b>.</li></ol>
    <p>Os guias divergem sobre de onde vem a ordem: um diz que dá para ler nas camas, outro que o telefonema entrega os algarismos.</p>
    ${apAct(pin("Russo: no futuro, ver os números das 3 camas do dormitório; no passado, teclado à direita da recepção"))}
    ${gate({ key: "a007_1", cls: "apz-gate", q: "Qual combinação abriu a porta à direita da recepção?", ans: ["090607"], ph: "6 dígitos", btn: "Conferir", err: "Não abriu. Olhe as camas de novo." })}
    ${T.has("a007_1") ? nxt(`Abriu. A segunda parte: ${A("apagaramtudo.lnd/ciclo", "Quebrar o ciclo →")}`) : ""}` };
POSTS.ciclo = { t: "Quebrar o ciclo", d: "28 de novembro de 2026", need: "a007_1", src: S.russo, lockMsg: "Post protegido. Diga a combinação da porta da recepção no post anterior.",
  k: "Russo terminal President Russo 0612 Find the Source Break the Cycle portas vermelhas pistola Foco permanente Brainwasher",
  body: () => `<p>Atrás da porta tem mais um telefone vermelho e um computador.</p>
    <ol><li>Login: <b>President Russo 0612</b>. Escolha <b>Find the Source</b>. Um guia chama essa opção de <i>Find the Truth</i>, outro lista também <i>Open Your Eyes</i> antes dela.</li>
    <li>Atenda o telefone vermelho do laboratório que abriu.</li>
    <li>Vá ao futuro pelo relógio. No laboratório arruinado, examine a <b>foto da parede</b> e aproxime até a tela ficar vermelha. Olhe para baixo e pegue a pistola.</li>
    <li>Volte ao passado, vá ao computador e escolha <b>Break the Cycle</b>. As <b>portas vermelhas</b> da recepção se abrem.</li></ol>
    <details class="trl-sp"><summary>Contém spoilers: o fim do ciclo</summary><p>Depois das portas vermelhas, o presidente Russo corre pelo corredor. Ferir não basta: tem que ser um tiro fatal, na cabeça ou no coração (o Foco ajuda a mirar). Se ele escapar, o final falha. Então você acorda no bunker.</p>
    <p><b>Recompensa:</b> aumento <b>permanente de Foco</b> (nenhum guia diz quanto) e a pistola que fica ao lado da TV. Alguns jogadores relatam também uma tatuagem.</p></details>
    ${apAct(pin("Russo 2: login President Russo 0612; Find the Source; foto no futuro; Break the Cycle; portas vermelhas"))}
    ${gate({ key: "a007_2", cls: "apz-gate", q: "Ao acordar, que pistola está ao lado da TV?", ans: ["Brainwasher 1922", "Brainwasher"], ph: "Nome da arma", btn: "Conferir", err: "Não é essa. Olhe ao lado da TV." })}
    ${T.has("a007_2") ? nxt(`Lavaram a sua cabeça e você saiu com uma arma. Eu continuo achando que tem mais coisa enterrada em Leonida: ${A("leonidaoculta.lnd/t/hellhole", "e no norte de Port Gellhorn, literalmente →")}`) : ""}` };
POSTS.inferno = { t: "Eu fui ao inferno e voltei com uma espingarda", d: "29 de novembro de 2026", need: "a008_1", src: S.satan, lockMsg: "Post protegido. Diga o que está pintado na fachada da casa (veja no Leonida Oculta).",
  k: "Satã Satan inferno Círculos do Inferno Circles of Hell chefe demônios portas verdes cabras vida máxima tatuagem espingarda Hellspawn",
  body: () => `<p>O pessoal do ${A("leonidaoculta.lnd/t/hellhole", "fórum")} parou na fogueira. Eu continuei.</p>
    <p>Depois de olhar o fogo, você acorda no <b>Inferno</b> segurando uma espingarda. Abra caminho entre os demônios e siga pelas <b>portas verdes</b> até a arena de <b>Satã</b>.</p>
    <p>Ele joga lacaios que explodem e <b>bodes pretos</b>. A dica que me salvou: <b>só atire quando a barra de vida dele ficar vermelha</b>. Antes disso é munição jogada fora. Se morrer, dá para recomeçar pelo trono do acampamento, sem voltar à garagem.</p>
    <details class="trl-sp"><summary>Contém spoilers: as recompensas</summary><ul><li>Aumento <b>permanente da vida máxima</b></li><li>Tatuagem <b>Circles of Hell Skull</b>, em qualquer estúdio</li><li>Camiseta <b>Circles of Hell</b></li><li>A espingarda que você usou na luta</li></ul><p>A Dexerto não cita troféu.</p></details>
    ${apAct(pin("Satã: portas verdes até a arena; só atirar quando a barra dele ficar vermelha"))}
    ${gate({ key: "a008_2", cls: "apz-gate", q: "Com que espingarda você voltou?", ans: ["Hellspawn Comshot 12", "Hellspawn"], ph: "Nome da arma", btn: "Conferir", err: "Não é essa. Confira o nome na roda de armas." })}` };
POSTS.cavaleiros = { t: "Os quatro cavalos e a porta de Tallaloko", d: "28 de novembro de 2026", need: "a009_1", src: S.ever, lockMsg: "Post protegido. Diga de quem é o e-mail da Poppers (veja no Leonida Oculta).",
  k: "Evergreen Cabin quatro cavalos cavaleiros estátuas monumentos WAiNK símbolos Blanco Memorial Dalton Island sino anfiteatro Tallaloko Monument of Leonidan Supremacy código Tallaloko Knife",
  body: () => `<p>Fotografou os dois e-mails? Então o código está espalhado por Leonida, em <b>quatro estátuas de cavalo</b>. Escaneie cada uma com o app <b>WAiNK</b>: aparece um símbolo, e cada símbolo vale um algarismo. Na ordem:</p>
    <ol><li><b>“The Desire That Guides Us”</b>: Blanco Memorial, em Salton Memorial Island.</li>
    <li><b>“The Entrance to Heavenly Harmony”</b>: a grande entrada de Dalton Island.</li>
    <li><b>“The Bell That Honors the Dead”</b>: o sino do anfiteatro de Tallaloko.</li>
    <li><b>“The Stallion Feared by All”</b>: o Monument of Leonidan Supremacy, a noroeste de Manifest Canyon.</li></ol>
    ${apAct(mapA("The Monument of Leonidan Supremacy", "📍 Monument of Leonidan Supremacy", "apz-map"), mapA("Lake Tallaloko", "📍 Lake Tallaloko", "apz-map"), pin("Evergreen: 4 estátuas de cavalo, escanear com WAiNK; cada símbolo é um algarismo"))}
    <p>Um guia diz que o código é igual para todo mundo, então visitar as estátuas é opcional. Mas eu quis ver.</p>
    ${gate({ key: "a009_2", cls: "apz-gate", q: "Que código abriu a porta da Evergreen Cabin?", ans: ["7304"], ph: "4 dígitos", btn: "Conferir", err: "A porta não abriu. Você fotografou os dois e-mails?" })}
    ${T.has("a009_2") ? `<details class="trl-sp"><summary>Contém spoilers: o quarto</summary><p>Atrás da porta há um <b>quarto de ritual</b> com um círculo de invocação, um cofre de joias e a <b>Tallaloko Knife</b>, lâmina única com cabo ornamentado e gravuras ocultistas.</p>
      <p>Valor das joias: o GTABase fala em <b>mais de US$ 7.000</b>; outros dois guias dizem cerca de <b>US$ 67.200</b>. Elas viram dinheiro num receptador (um guia recomenda o Yasmani).</p></details>
      ${nxt(`O cofre da instalação submersa da BURG tem outra coisa caída do céu: ${A("vigiliadoceu.lnd/meteoritos", "Vigília do Céu: meteoritos →")}`)}` : ""}` };
POSTS.mutandis = { t: "Mutandis, morangos e um amigo chamado Kyle", d: "30 de novembro de 2026", need: "a023_1", src: S.kyle, lockMsg: "Post protegido. Diga que gangue guardava a van de químicos (veja no Leonida Oculta).",
  k: "Kyle McKittrick Mutandis traje hazmat polícia fazenda cercada mutante celeiro Buddy Check on Kyle BuckMe Strangers & Freaks",
  body: () => `<p>Químicos de uma gangue, um fazendeiro com a mão machucada, morangos que deixam você mais forte. Eu disse que isso ia acabar mal.</p>
    <p>A última mensagem do Kyle demora (o guia do PowerPyx só recebeu no meio do capítulo 3). Quando chega, a <b>fazenda McKittrick está cercada pela polícia</b>. A missão se chama <b>Buddy? (Check on Kyle)</b>.</p>
    ${apAct(mapA("McKittrick Farm", "📍 McKittrick Farm", "apz-map"))}
    <details class="trl-sp"><summary>Contém spoilers: os dois finais</summary>
    <p><b>Final 1, esperar:</b> não fale com o chefe de polícia, esconda-se perto da fazenda. O Kyle sai do celeiro <b>mutante</b> e mata os policiais. Fique fora da vista deles. Depois ele senta perto do celeiro: dá para conversar e escolher se dá um abraço (custa vida, mas não mata com a vida cheia). Ele pula para longe e some. Sem pagamento.</p>
    <p><b>Final 2, ficar do lado da polícia:</b> escolha “Kyle's Friend” e depois “I'm fine”. Siga o agente da empresa, vista o <b>traje hazmat</b> e mate o Kyle antes que ele mate os policiais. O agente paga <b>US$ 5.000</b> pelo BuckMe. Não tente carregar o corpo: você morre esmagado.</p>
    <p>Os dois finais contam para o troféu <b>Strangers &amp; Freaks</b> (prata).</p></details>
    ${gate({ key: "a023_2", cls: "apz-gate", q: "De que empresa é o agente que paga pelo Kyle?", ans: ["Mutandis"], ph: "Nome da empresa", btn: "Conferir", err: "Não é essa. Veja o nome no traje ou na mensagem do BuckMe." })}` };

/* ======================================================================
   CLASSIFICADOS · classificadosvc.lnd (panfleto real do jogo)
   ====================================================================== */
ADS.push(() => ({ cat: "Empregos", t: "Procura-se PILOTO na fazenda McKittrick", big: 1, src: S.kyle,
  k: "piloto emprego fazenda McKittrick Kyle avião agrícola Starlet Motel Kelly County panfleto",
  b: `Panfleto de um trabalho de piloto na <b>fazenda McKittrick</b>: passe lá e procure o <b>Kyle</b>. No jogo ele fica na parede do lado de fora da recepção do <b>Starlet Motel</b>, em Kelly County (capítulo 2). Ler o panfleto marca a missão no mapa.`,
  act: `${mapA("Starlet Motel", "📍 Starlet Motel")} ${A("leonidaoculta.lnd/t/morangos", "Quem já foi conta →", "cvc-l")}` }));

/* ======================================================================
   CLUBE DE MERGULHO · mergulholeonida.lnd
   ====================================================================== */
DIVES.push(() => `<article class="mgl-c ta-dive"><h3>Fragmentos nas instalações submersas</h3>
  <p>O mapa comunitário marca meteoritos em volta (e dentro) de várias instalações submersas: Southwind, Key Lento, Draper Island, Millport. Na <b>Underwater Facility 1</b>, em Southwind, há um fragmento <b>dentro do cofre</b>.</p>
  <p class="mgl-warn">O código do cofre diverge: o GTABase diz <b>80085</b>; dois guias da Evergreen Cabin dizem <b>880585</b> para o cofre da instalação da BURG. Pode ser a mesma, pode não ser. Teste os dois.</p>
  <p>Em <b>Gloriana Key</b>, debaixo d'água, tem um fragmento escondido atrás de uma escultura submersa. Leve o detector de metais.</p>
  ${T.has("a020_2") ? `<p class="mgl-ok">Mergulho registrado: atrás do Kraken. Mais pedras: ${A("leonidaoculta.lnd/t/pedras", "fórum")} · ${A("mergulholeonida.lnd/selkie", "Selkie Hole")}.</p>` : gate({ key: "a020_2", cls: "ta-mgate", q: "Atrás de que escultura fica o fragmento de Gloriana Key?", ans: ["Kraken", "o Kraken"], ph: "Nome da escultura", btn: "Registrar", err: "Não. Mergulhe e olhe a escultura de perto." })}
  <p class="mgl-tag">Mar · detector · ${A("vigiliadoceu.lnd/meteoritos", "Vigília do Céu")}</p></article>`);

/* ======================================================================
   VIGÍLIA DO CÉU · vigiliadoceu.lnd — boletim de observadores de OVNI
   ====================================================================== */
const vgFoot = (src) => `<footer class="ta-vg-foot"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(src)}<p>Boletim independente · sem patrocínio · distribuído de mão em mão desde 1997</p></footer>`;
const vgHead = () => `<header class="ta-vg-head"><a class="ta-vg-logo" data-href="vigiliadoceu.lnd" href="#"><span class="ta-vg-eye" aria-hidden="true">✦</span><span><b>VIGÍLIA DO CÉU</b><small>boletim dos observadores de Leonida</small></span></a>
  <nav>${A("vigiliadoceu.lnd", "Boletins")}${A("vigiliadoceu.lnd/kelly", "Nº 41")}${A("vigiliadoceu.lnd/sonho", "Nº 42")}${A("vigiliadoceu.lnd/meteoritos", "Especial")}</nav></header>`;
const vgPage = (title, body, src) => page({ title: title + " · Vigília do Céu", cls: "ta-vg-page", html: `<div class="ta-vg">${vgHead()}${body}${vgFoot(src)}</div>` });
const issue = (n, date, h) => `<p class="ta-vg-kick">${typeof n === "number" ? "Boletim nº " + n : n} · ${date}</p><h1 class="ta-vg-h">${h}</h1>`;
site("vigiliadoceu.lnd", {
  name: "Vigília do Céu",
  fav: { bg: "#0b1030", fg: "#7cffb2", t: "✦", font: "Orbitron,sans-serif" },
  pages: () => [
    { url: "vigiliadoceu.lnd", title: "Vigília do Céu · boletim dos observadores de OVNI de Leonida", text: "OVNI UFO disco voador alien alienígena avistamento céu noturno abdução boletim observadores meteorito Spaceship House" },
    { url: "vigiliadoceu.lnd/kelly", title: "Boletim nº 41: o carro do pisca-alerta em Kelly County · Vigília do Céu", text: "OVNI UFO abdução carro abandonado pisca-alerta portas abertas estrada de terra Kelly County Starlet Motel mulher luz azul noite The Truth Is Out There" },
    ...(T.has("a002_1") ? [{ url: "vigiliadoceu.lnd/sonho", title: "Boletim nº 42: o sonho · Vigília do Céu", text: "sonho alien OVNI ovos globo teclado painel luzes azuis leite máquina abdução" }] : []),
    { url: "vigiliadoceu.lnd/meteoritos", title: "Especial: pedras que caíram do céu · Vigília do Céu", text: "meteorito meteoritos fragmentos pedras caíram do céu brilham à noite baleia encalhada Capri Kraken detector de metais Kenton Mount Kalaga" },
  ],
  render(path) {
    const p = path[0] || "";
    if (p === "kelly") return vgPage("Nº 41: o carro do pisca-alerta", `<article class="ta-vg-art">${issue(41, "26 nov 2026", "O carro do pisca-alerta")}
      <p class="ta-vg-lead">Um carro parado numa estrada de terra, portas abertas, pisca-alerta ligado. Até aí, uma pane explica tudo.</p>
      <h2>Quando e onde</h2>
      <ul><li>Do <b>capítulo 2</b> em diante, de <b>noite</b>, com Jason ou Lucia, <b>sem o parceiro no carro</b>.</li>
      <li>O GTABase manda rodar depois das <b>22h</b> pelas estradas de terra escuras de Kelly County (mata do centro de Gellhorn, estradas a leste de Port Gellhorn). O KeenGamer diz <b>depois das 2h</b>, nas estradas de terra a <b>noroeste do Starlet Motel</b>.</li>
      <li>Não aparece toda noite e não tem marcador. Se não achar, adiante o tempo e volte.</li>
      <li>Sinal de que está perto: o <b>rádio falha</b> e fica mudo. Com o <b>Foco</b>, o carro “falha” na imagem e solta ondas de ruído.</li></ul>
      <p class="ta-vg-act">${mapA("Starlet Motel", "📍 Starlet Motel", "ta-vg-map")} ${pin("OVNI: noite, cap. 2, sozinho; estradas de terra de Kelly County / NO do Starlet Motel; carro com portas abertas e pisca-alerta")}</p>
      <h2>O que fazer</h2>
      <p>Desça e siga o que ficou espalhado pelo caminho (geralmente na direção dos faróis). Lanterna ajuda. Quando a trilha acabar, apague a lanterna e ande na direção da <b>luz azul e branca</b> entre as árvores.</p>
      <p>Um leitor nos contou um atalho que o GTABase também registra: um homem chamado <b>Bud</b>, gritando para o céu em cima do carro numa praia do sul de Kelly County. O jogador mandou ele ir dormir, foi para o mato na mesma noite e achou o carro.</p>
      ${gate({ key: "a002_1", cls: "ta-vg-gate", q: "O que estava espalhado no caminho entre o carro e a luz?", ans: ["Roupas", "roupa", "clothes", "clothing", "as roupas dela"], ph: "Uma palavra", btn: "Enviar relato", err: "Não bate com os outros relatos. Volte com o Foco ligado." })}
      ${T.has("a002_1") ? `<section class="ta-vg-ok"><h2>Relato confirmado</h2><p>Roupas, isso. Debaixo da luz há uma <b>mulher</b> flutuando no feixe, até cair no chão. Ofereça ajuda: o GTABase diz que ela ataca primeiro e você precisa empurrar. Depois ela pede que você <b>busque o carro dela</b>.</p>
        <details class="trl-sp"><summary>Contém spoilers: a volta ao carro</summary><p>Quando você chega ao carro, o OVNI volta e leva <b>você</b>. Você acorda de dia, no mesmo lugar, dias depois, e o parceiro liga preocupado.</p><p>O KeenGamer diz que o troféu <b>The Truth Is Out There</b> sai aqui; o GTABase diz que sai só no fim da história.</p></details>
        <p class="ta-vg-next">A história não acaba aí. Durma. ${A("vigiliadoceu.lnd/sonho", "Boletim nº 42: o sonho →")}</p></section>` : ""}</article>`, S.ufo);
    if (p === "sonho") {
      if (!T.has("a002_1")) return vgPage("Nº 42", `<article class="ta-vg-art">${issue(42, "27 nov 2026", "O sonho")}${locked("Boletim só para quem confirmou o relato do nº 41.")}<p>${A("vigiliadoceu.lnd/kelly", "← Boletim nº 41")}</p></article>`, S.ufo);
      return vgPage("Nº 42: o sonho", `<article class="ta-vg-art">${issue(42, "27 nov 2026", "O sonho")}
        <p class="ta-vg-lead">Quem foi levado precisa dormir. Só o mesmo protagonista sonha.</p>
        <p>Volte a um esconderijo com <b>o mesmo personagem abduzido</b> e durma. Se acordar normal, jogue um pouco e durma de novo, até o sonho começar. Você acorda numa sala branca.</p>
        <ol class="ta-vg-steps"><li><b>Sala dos ovos:</b> agachado o tempo todo, devagar. Ovos azuis estão chocando, amarelos vão rachar. Encostou, um tentáculo te pega e você volta ao começo.</li>
        <li><b>O globo:</b> no lugar da Terra aparece Leonida. Olhe o <b>prédio cercado ao lado de uma torre grande</b>. É aí que tudo termina.</li>
        <li><b>O teclado:</b> acima dele há grupos de traços de luz. Conte cada grupo, da esquerda para a direita: cada contagem é um algarismo. Um guia diz que o código <b>muda de jogo para jogo</b>; o IGN publicou 2314 e outro jogador 2431. <b>Anote o seu.</b></li>
        <li><b>O painel:</b> quatro luzes, cada botão muda a própria luz e a da esquerda. Meta: todas <b>azuis</b>, aí a alavanca libera três portas. As sequências publicadas divergem: o GTABase usa <b>3, 2, 4, 4, 3, 2, 2, 1</b>, o KeenGamer <b>4, 3, 4, 3, 1</b> (botões numerados da esquerda para a direita).</li>
        <li><b>Três portas:</b> fuja da do <b>meio</b>, ela machuca. Na da <b>esquerda</b> há uma mesa. Leve o que está nela até a <b>máquina da direita</b>.</li></ol>
        <p class="ta-vg-act">${pin("Sonho: contar os traços acima do teclado (código muda); luzes todas azuis; mesa da esquerda → máquina da direita; evitar a porta do meio")}</p>
        ${gate({ key: "a002_2", cls: "ta-vg-gate", q: "O que você levou da mesa da esquerda para a máquina da direita?", ans: ["Leite", "garrafa de leite", "milk", "bottle of milk"], ph: "O objeto", btn: "Enviar relato", err: "Não. Volte ao sonho e olhe a mesa." })}
        ${T.has("a002_2") ? `<p class="ta-vg-next">Você acorda e conta ao parceiro sobre o prédio da torre. Ele existe. ${A("leonidaoculta.lnd/t/torre-sul", "Leonida Oculta: a torre ao sul de Hamlet →")}</p>` : ""}</article>`, S.ufo);
    }
    if (p === "meteoritos") return vgPage("Especial: pedras que caíram do céu", `<article class="ta-vg-art">${issue("Edição especial", "1 dez 2026", "Pedras que caíram do céu")}
      <p class="ta-vg-lead">Nem tudo que cai do céu é nave. Os fragmentos de meteorito <b>brilham no escuro</b>: saia à noite.</p>
      <p>O mapa comunitário do GTABase lista <b>154</b> pontos (alguns com vários fragmentos). Eles aparecem debaixo de árvores mortas, entre pedras, em ilhas remotas, ao lado de carcaças de bichos na praia, em sítios de mergulho e nos túneis do ${A("mergulholeonida.lnd/selkie", "Selkie Hole")}. Para os submersos, roupa de mergulho e <b>detector de metais</b>. Se um não aparecer, o mapa sugere ir para longe, salvar, recarregar e voltar.</p>
      <h2>Os mais estranhos do mapa</h2>
      <ul><li><b>Mount Kalaga:</b> um fragmento <b>cai</b> num acampamento de turistas.</li>
      <li><b>Key Lento:</b> num assento da fuselagem do jato da <b>Fatal Incursion</b>, afundado.</li>
      <li><b>Capri:</b> cinco fragmentos em volta de um naufrágio.</li>
      <li><b>Waning Sands:</b> na piscina dos fundos.</li>
      <li><b>Emerald Springs:</b> um em cima do telhado de uma casa. À noite é mais fácil.</li>
      <li><b>Capri, na praia:</b> uma coisa enorme encalhada. Chegue perto com cuidado.</li></ul>
      <p class="ta-vg-act">${mapA("Mount Kalaga", "📍 Mount Kalaga", "ta-vg-map")} ${mapA("Fatal Incursion Plaque", "📍 Fatal Incursion", "ta-vg-map")} ${mapA("Cave|Emerald Springs", "📍 Selkie Hole", "ta-vg-map")} ${pin("Meteoritos: brilham à noite; 154 pontos no mapa do GTABase; detector para os submersos")}</p>
      ${gate({ key: "a020_1", cls: "ta-vg-gate", q: "O que está encalhado na praia de Capri e estoura quando você chega perto?", ans: ["Uma baleia", "baleia", "baleia encalhada", "whale", "beached whale"], ph: "O que era", btn: "Enviar relato", err: "Não. Vá à praia de Capri e chegue perto." })}
      ${T.has("a020_1") ? `<section class="ta-vg-ok"><p>Uma <b>baleia</b>. Ela estoura e espalha de tudo, até uma cadeira de rodas e pacotes de cocaína, segundo o mapa. O meteorito fica na poça de sangue.</p>
        <p><b>Quem compra?</b> O perfil do Kenton no PowerPyx diz que ele compra <b>meteoritos e dobrões</b>. Um guia da Evergreen Cabin fala em <b>loja de penhores</b>. O mapa do GTABase não diz. Nenhuma fonte cita troféu.</p>
        <p class="ta-vg-next">Os mergulhadores acharam um debaixo d'água que vale a viagem: ${A("mergulholeonida.lnd", "Clube de Mergulho →")}</p></section>` : ""}
      <p class="ta-vg-small">Já viu pedras que brilham? O ${A("leonidaoculta.lnd/t/pedras", "fórum Leonida Oculta")} também está nessa.</p></article>`, S.met);
    if (path.length) return null;
    const card = (url, n, t, d, lock) => `<article class="ta-vg-card${lock ? " ta-vg-lock" : ""}"><p class="ta-vg-kick">${n}</p><h2>${lock ? esc(t) : A(url, esc(t))}</h2><p>${d}</p></article>`;
    return vgPage("Boletins", `<section class="ta-vg-hero"><p class="ta-vg-kick">Observe. Anote. Confira.</p><h1 class="ta-vg-h">O céu de Leonida não está vazio.</h1><p>Um boletim feito por quem fica acordado olhando para cima. Só publicamos relato que alguém conferiu no jogo.</p></section>
      <div class="ta-vg-grid">
      ${card("vigiliadoceu.lnd/kelly", "Boletim nº 41", "O carro do pisca-alerta", "Kelly County, estradas de terra, de madrugada. Portas abertas e ninguém dentro.")}
      ${card("vigiliadoceu.lnd/sonho", "Boletim nº 42", T.has("a002_1") ? "O sonho" : "████ █████", T.has("a002_1") ? "Quem foi levado sonha com uma torre." : "Liberado para quem confirmar o nº 41.", !T.has("a002_1"))}
      ${card("vigiliadoceu.lnd/meteoritos", "Especial", "Pedras que caíram do céu", "154 pontos de meteorito no mapa comunitário. E uma baleia.")}
      </div>
      <section class="ta-vg-mini"><h2>Avistamentos menores</h2><ul>
      <li><b>Spaceship House, Ambrosia:</b> suba ao telhado <b>à noite</b> e sente na cadeira. ${mapA("Spaceship House", "📍 mapa", "ta-vg-map")}</li>
      <li><b>Ambrosia:</b> dá para assistir a um vídeo gravado no celular de um ciclista sendo abduzido.</li>
      <li><b>Ambrosia:</b> um cachorro fantasiado de alien, escaneável no WAiNK.</li>
      <li><b>Hamlet:</b> tem gente subindo um mastro altíssimo para ver o céu de perto. ${A("leonidaoculta.lnd/t/ninho", "Veja o que acharam lá em cima")}.</li>
      <li><b>Crosstown:</b> a Dexerto diz que abrir o cofre do ${A("marbellehotel.lnd", "Hotel Marbelle")} também pode dar o troféu <i>The Truth Is Out There</i>.</li></ul></section>`, [...S.ufo, ...S.eggs, ...S.met.slice(0, 1)]);
  },
});

/* ======================================================================
   PREPARADOS · preparadosleonida.lnd — rede de sobrevivencialistas
   ====================================================================== */
const prHead = () => `<header class="ta-pr-head"><div class="ta-pr-logo"><span aria-hidden="true">⚠</span><b>PREPARADOS</b><small>rede de sobrevivencialistas de Leonida</small></div><nav>${A("preparadosleonida.lnd", "Base")}${A("preparadosleonida.lnd/freddie", "Relatório 1")}${A("preparadosleonida.lnd/freddie/retorno", "Relatório 2")}</nav></header><div class="ta-pr-tape" aria-hidden="true"></div>`;
const prPage = (title, body) => page({ title: title + " · Preparados", cls: "ta-pr-page", html: `<div class="ta-pr">${prHead()}${body}<footer class="ta-pr-foot"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(S.fred)}</footer></div>` });
site("preparadosleonida.lnd", {
  name: "Preparados",
  fav: { bg: "#3b3f1e", fg: "#ff9100", t: "⚠", font: "'Black Ops One',sans-serif" },
  pages: () => [
    { url: "preparadosleonida.lnd", title: "Preparados · rede de sobrevivencialistas de Leonida", text: "sobrevivencialista prepper fim do mundo bunker apocalipse furacão Freddie podcast complexo" },
    { url: "preparadosleonida.lnd/freddie", title: "Relatório 1: o bunker do Freddie no Lake Leonida · Preparados", text: "Freddie bunker complexo Lake Leonida Leonard County carregadeira contêiner túnel minas drones interfone invasão prepper" },
    ...(T.has("a013_1") ? [{ url: "preparadosleonida.lnd/freddie/retorno", title: "Relatório 2: Retest Freddie's Defenses · Preparados", text: "Freddie caixa d'água drones bunker tour podcast furacão alerta TV ficar sair Strangers & Freaks" }] : []),
  ],
  render(path) {
    if (path[0] === "freddie" && path[1] === "retorno") {
      if (!T.has("a013_1")) return prPage("Relatório 2", `<section class="ta-pr-doc">${locked("Relatório restrito. Confirme no relatório 1 quem atende o interfone.")}</section>`);
      return prPage("Relatório 2", `<section class="ta-pr-doc"><p class="ta-pr-stamp">RELATÓRIO 2 · SEGUNDA ENTRADA</p><h1>Retest Freddie's Defenses</h1>
        <p>Alguns dias de jogo depois da primeira invasão, chega <b>mensagem do Freddie</b> e aparece o marcador no complexo. Ele quer testar as defesas novas. Leve <b>arma automática</b>: são muitos drones.</p>
        <ol class="ta-pr-list"><li>O túnel foi <b>selado</b>. Suba na <b>caixa d'água do canto nordeste</b> até o primeiro nível e pule no telhado do prédio de baixo.</li>
        <li>As minas continuam lá. Desvie ou atire.</li>
        <li>Drones em duas ondas: <b>dois, depois três</b>. O Foco ajuda a mirar.</li>
        <li>Interaja com a porta do bunker e leve o “choque”.</li>
        <li>O Freddie sai e te leva para um <b>tour</b> pelo bunker “à prova de apocalipse”. Oferece bebida e deixa você responder a um ouvinte do <b>podcast</b> dele.</li></ol>
        <p>Aí a TV mostra um alerta e o Freddie tranca o bunker.</p>
        <p class="ta-pr-act">${pin("Freddie 2: caixa d'água NE → telhado; drones 2+3; porta do bunker; tour; alerta na TV")}</p>
        ${gate({ key: "a013_2", cls: "ta-pr-gate", q: "O que o alerta na TV do bunker anuncia?", ans: ["Um furacão", "furacao", "hurricane", "alerta de furacao", "hurricane warning"], ph: "O alerta", btn: "Registrar", err: "Negativo. Olhe a TV do bunker de novo." })}
        ${T.has("a013_2") ? `<details class="trl-sp" open><summary>Contém spoilers: ficar ou sair</summary><p>As duas escolhas concluem a missão e o Freddie manda o pagamento.</p><ul><li><b>Sair</b> (o GTABase recomenda): você vê o primeiro furacão do jogo na hora.</li><li><b>Ficar:</b> você espera a tempestade lá dentro. Depois o parceiro liga irritado porque você sumiu, e o relacionamento sofre.</li></ul>
          <p><b>Recompensa:</b> o GTABase diz <b>US$ 5.000</b>, o PowerPyx diz <b>US$ 10.000</b>. E o principal: <b>furacões passam a fazer parte do clima de Leonida</b>.</p>
          <p><b>Troféu:</b> segundo o PowerPyx, a linha do Freddie conta para <b>Strangers &amp; Freaks</b> (prata, 8 linhas de estranhos). Capítulo: o GTABase lista como capítulo 1, o PowerPyx como “qualquer capítulo”.</p></details>
          <p class="ta-pr-next">Furacão, bunker, fim do mundo… O pessoal do ${A("leonidaoculta.lnd", "Leonida Oculta")} acha que tem coisa pior lá em cima: ${A("vigiliadoceu.lnd", "Vigília do Céu →")}</p>` : ""}</section>`);
    }
    if (path[0] === "freddie" && !path[1]) return prPage("Relatório 1", `<section class="ta-pr-doc"><p class="ta-pr-stamp">RELATÓRIO 1 · INVASÃO NÃO MARCADA</p><h1>O complexo do Lake Leonida</h1>
      <p>Um colega nosso, sobrevivencialista e podcaster, transformou o terreno dele num <b>teste para invasores</b>. Fica ao norte do <b>Lake Leonida</b>, North Leonard County: cerca verde, defesa automática. A primeira entrada não é missão e pode ser feita a qualquer momento.</p>
      <ol class="ta-pr-list"><li><b>Lado leste:</b> contêineres e máquinas de obra. Entre na <b>carregadeira</b> e empurre o contêiner do chão (o GTABase diz que é laranja) para revelar uma <b>escada</b>.</li>
      <li>Siga o <b>túnel</b> e saia dentro da cerca.</li>
      <li><b>Minas de proximidade:</b> difíceis de ver, mas têm luzinha vermelha e apitam. Com o Foco você enxerga. Contorne ou atire de longe.</li>
      <li>Perto do bunker, uma voz no <b>interfone</b> avisa e <b>dois drones explosivos</b> sobem do telhado. Derrube.</li>
      <li>Fale com o dono pelo interfone do bunker. Ele promete chamar de novo quando as defesas melhorarem.</li></ol>
      <p class="ta-pr-act">${mapA("Lake Leonida", "📍 Lake Leonida", "ta-pr-map")} ${pin("Complexo ao norte do Lake Leonida: carregadeira empurra o contêiner do lado leste; túnel; minas (Foco); 2 drones; interfone")}</p>
      ${gate({ key: "a013_1", cls: "ta-pr-gate", q: "Como se chama o dono que fala com você pelo interfone?", ans: ["Freddie"], ph: "Nome", btn: "Registrar", err: "Negativo. Escute o interfone de novo." })}
      ${T.has("a013_1") ? `<p class="ta-pr-next">Freddie, confirmado. Espere a mensagem dele. ${A("preparadosleonida.lnd/freddie/retorno", "Relatório 2 →")}</p>` : ""}</section>`);
    if (path.length) return null;
    return prPage("Base", `<section class="ta-pr-hero"><h1>Quando acontecer, você vai estar pronto?</h1><p>Uma rede de gente que estoca, treina e vigia. Aqui só entram relatórios conferidos em campo.</p></section>
      <div class="ta-pr-grid"><article class="ta-pr-card">${A("preparadosleonida.lnd/freddie", "<h2>Relatório 1: o complexo do Lake Leonida</h2>")}<p>Minas, drones, um túnel escondido. E um colega que testa as próprias defesas em quem invade.</p></article>
      <article class="ta-pr-card${T.has("a013_1") ? "" : " ta-pr-x"}">${T.has("a013_1") ? A("preparadosleonida.lnd/freddie/retorno", "<h2>Relatório 2: a segunda entrada</h2>") : "<h2>Relatório 2: restrito</h2>"}<p>${T.has("a013_1") ? "O que o bunker guarda para o fim do mundo." : "Libera quando o relatório 1 for confirmado."}</p></article>
      <article class="ta-pr-card"><h2>Do outro lado do estado</h2><p>Bunkers que não são nossos: ${A("leonidaoculta.lnd/t/russo-loop", "os do presidente Russo")}.</p></article></div>`);
  },
});

/* ======================================================================
   THIRD EYE YOUGA · thirdeyeyouga.lnd — a barraca da Scarlet Sun
   ====================================================================== */
site("thirdeyeyouga.lnd", {
  name: "Third Eye Youga",
  fav: { bg: "#5b2a86", fg: "#ffd6f5", t: "☼", font: "Pacifico,cursive" },
  pages: () => [{ url: "thirdeyeyouga.lnd", title: "Scarlet Sun · Aura Reading & Cleansing · Third Eye Youga", text: "Scarlet Sun médium vidente aura leitura de aura Aura Reading Cleansing ritual anjo da guarda Grayson Millport Steel Drop Third Eye Youga" }],
  render(path) {
    if (path.length) return null;
    const foot = `<footer class="ta-te-foot"><p>${esc(FICTION)}</p><p>Fontes desta página:</p>${srcList(S.scarlet)}</footer>`;
    if (T.has("a030_2")) return page({ title: "Caixa postal · Third Eye Youga", cls: "ta-te-page ta-te-off", html: `<div class="ta-te"><section class="ta-te-dead"><p class="ta-te-glitch" aria-hidden="true">☼ ☼ ☼</p><h1>Este número está na caixa postal.</h1><p>A barraca foi desmontada. A van partiu.</p><p class="ta-te-eyes">ela disse que viu olhos por cima do seu ombro.</p><p>${A("leonidaoculta.lnd/perfil", "Minhas descobertas")} · ${A("leonidaoculta.lnd/t/scarlet", "o tópico no fórum")}</p></section>${foot}</div>` });
    return page({ title: "Scarlet Sun · Aura Reading & Cleansing", cls: "ta-te-page", html: `<div class="ta-te">
      <header class="ta-te-head"><span class="ta-te-sun" aria-hidden="true"></span><h1>Scarlet Sun</h1><p class="ta-te-sign">Aura Reading &amp; Cleansing</p><p class="ta-te-sub">psychic communicator &amp; friend of all the angels</p></header>
      <section class="ta-te-box"><h2>Onde me encontrar</h2>
      <p>Procure o <b>guarda-sol de arco-íris</b> e a <b>placa roxa</b> no estacionamento da estrada principal de <b>Grayson</b>, Lummox County. Às vezes em <b>Millport</b> ou na praia perto do bar <b>The Steel Drop</b>. A van <b>Third Eye Youga</b> fica estacionada por perto.</p>
      <p class="ta-te-small">No jogo não há ícone no mapa. Capítulo 2 em diante segundo o GTABase (o PowerPyx lista como “qualquer capítulo”), com Jason ou Lucia.</p>
      <p class="ta-te-act">${mapA("Grayson Train Station", "📍 Grayson", "ta-te-map")} ${mapA("The Steel Drop", "📍 The Steel Drop", "ta-te-map")} ${pin("Scarlet Sun: guarda-sol de arco-íris e placa roxa no estacionamento da estrada principal de Grayson")}</p></section>
      <section class="ta-te-box"><h2>Sua primeira leitura</h2><p>Sente-se, deixe a análise de energia acontecer. Tem um pote de gorjetas na mesa. No fim eu conto quem está cuidando de você, e mando mensagem quando a sua aura se estabilizar.</p>
      ${T.has("a030_1") ? `<div class="ta-te-ok"><p>Seu <b>anjo da guarda</b> está por perto. Espere alguns dias de jogo pela minha mensagem e volte <b>sozinho</b> à barraca. O <b>ritual</b> é gratuito: é só sentar na cadeira.</p><p>${A("leonidaoculta.lnd/t/scarlet", "Quem já fez o ritual conta no fórum →")}</p></div>`
        : gate({ key: "a030_1", cls: "ta-te-gate", q: "Depois da leitura, quem a Scarlet diz que está olhando por cima do seu ombro?", ans: ["Um anjo da guarda", "anjo da guarda", "anjo", "guardian angel", "angel"], ph: "Quem é", btn: "Confirmar leitura", err: "A energia não bate. Faça a leitura na barraca." })}</section>
      ${foot}</div>` });
  },
});

/* entradas na LeoBusca */
U.dir.push({ url: "vigiliadoceu.lnd", name: "Vigília do Céu", desc: "Boletim dos observadores de OVNI de Leonida." });
}
