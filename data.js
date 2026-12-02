/* Acervo factual do LEO OS. Pesquisa de 1 de dezembro de 2026.
   conf: OFFICIAL (Rockstar), REPORTED (imprensa / wiki de fãs sobre o jogo lançado), RUMOR. */
{
const R = "https://www.rockstargames.com/VI";
const OIL = "https://www.rockstargames.com/VI/only-in-leonida";
const WIKI = "https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI";
const GI6 = "https://gameinformer.com/2025/05/06/rockstar-shows-off-six-major-areas-of-vice-city-in-grand-theft-auto-vi";
const WK = (s) => "https://wikily.gg/gta-6/" + s;
const GW = (s) => "https://gta.wiki/w/" + s;
const PYX = "https://www.powerpyx.com/gta-6-collectible-guide/";
const PYX100 = "https://www.powerpyx.com/gta-6-100-completion-checklist-guide/";
const BEE = "https://beebom.com/all-gta-6-phone-apps/";
const AE = "https://www.autoevolution.com/news/here-s-why-you-won-t-get-any-websites-in-gta-6-278648.html";
const TRL = "https://www.techradar.com/gaming/grand-theft-auto-6-leak-seemingly-reveals-parodies-of-real-life-websites-and-apps-with-names-like-rydeme-and-what-up";
const GTAB = "https://www.gtaboom.com/GTA_6_Brands";
const GBASE = "https://www.gtabase.com/articles/gta-6/how-gta-6-s-leonida-compares-to-real-life-florida-locations";
const AJ = "https://www.aljazeera.com/news/2026/11/19/grand-theft-auto-vi-launches-to-rave-reviews-after-13-year-wait";
const GIR = "https://gameinformer.com/review/grand-theft-auto-vi/outrageous-fortune";
const PRICE = ["https://gameinformer.com/2026/06/24/grand-theft-auto-vi-price-and-ultimate-edition-revealed-physical-version-will-not", "https://www.tomsguide.com/gaming/gta-6s-ultimate-edition-is-the-real-full-game-and-the-rumors-of-it-costing-usd100-were-true-after-all"];

window.LEO = {
  sources: { R, OIL, WIKI, PYX, PYX100 },
  release: [
    ["Lançamento", "19 de novembro de 2026", "OFFICIAL", R],
    ["Plataformas", "PlayStation 5 e Xbox Series X|S", "OFFICIAL", R],
    ["PC", "Sem versão anunciada; a imprensa especula o 1º trimestre de 2027", "RUMOR", WIKI],
    ["Desenvolvedora", "Rockstar North (com os demais estúdios Rockstar)", "REPORTED", WIKI],
    ["Preço nos EUA", "US$ 79,99 (Standard) · US$ 99,99 (Ultimate)", "REPORTED", PRICE],
    ["Taxa de quadros", "30 fps em todos os consoles", "REPORTED", WIKI],
    ["Campanha", "5 capítulos, 93 missões de história, vários finais", "REPORTED", WIKI],
    ["Duração", "Cerca de 60 horas na história principal (estimativa da imprensa)", "REPORTED", WIKI],
    ["Mapa", "Estimativas divergem: ~1,7× o mapa de GTA V (GTABase) ou ~175 km² (Wikipedia)", "REPORTED", [GBASE, WIKI]],
    ["Recepção", "Metacritic em torno de 99; Game Informer 10/10", "REPORTED", [AJ, GIR]],
    ["Vendas", "32,5 milhões em pré-venda e US$ 3,79 bi nas primeiras 24 h", "REPORTED", WIKI],
    ["Trilha original", "Justice, com música adicional de Overmono", "REPORTED", WIKI],
  ],
  timeline: [
    { date: "2023-12-04", title: "Trailer 1", text: "Publicado um dia antes do previsto, depois de um vazamento. Embalado por “Love Is a Long Road”, de Tom Petty. Apresenta Lucia e Vice City.", conf: "REPORTED", src: ["https://www.nme.com/guides/gta-6-trailer-song-tom-petty-love-is-a-long-road-3553811", WIKI] },
    { date: "2025-05-02", title: "Primeiro adiamento", text: "A janela original de 2025 passa para 26 de maio de 2026.", conf: "REPORTED", src: WIKI },
    { date: "2025-05-06", title: "Trailer 2 e “Only in Leonida”", text: "Trailer com “Hot Together”, das Pointer Sisters. A Rockstar abre a seção de personagens e lugares no site oficial, com as seis regiões.", conf: "OFFICIAL", src: [OIL, "https://www.nme.com/news/gaming-news/what-song-grand-theft-auto-6-trailer-2-3860654", GI6] },
    { date: "2025-11-06", title: "Novo adiamento", text: "A data final passa a ser 19 de novembro de 2026.", conf: "REPORTED", src: "https://www.gamesradar.com/games/grand-theft-auto/gta-6-delayed-6-more-months-as-rockstar-commits-to-november-2026-and-says-sorry" },
    { date: "2026-06-24", title: "Preço e edições", text: "Standard por US$ 79,99 e Ultimate por US$ 99,99. Pacote Vintage Vice City como bônus de compra antecipada.", conf: "REPORTED", src: PRICE },
    { date: "2026-08-27", title: "“An Extended Look”", text: "Apresentação de cerca de 27 minutos, exibida primeiro na Netflix e horas depois no YouTube.", conf: "REPORTED", src: WIKI },
    { date: "2026-10-15", title: "Trailer de lançamento", text: "Embalado por Justice. Os artistas creditados variam entre as fontes.", conf: "RUMOR", src: "https://godisageek.com/2026/10/gta-6-launch-trailer-justice-ps5/" },
    { date: "2026-11-12", title: "Pré-download", text: "Download antecipado liberado nos consoles.", conf: "REPORTED", src: "https://www.fox10tv.com/2026/10/16/gta-6-locks-nov-19-release-date-after-delays/" },
    { date: "2026-11-19", title: "Lançamento", text: "GTA VI chega ao PS5 e ao Xbox Series X|S com recepção quase unânime.", conf: "OFFICIAL", src: [R, AJ] },
    { date: "2026-11-20", title: "GTA VI: The Album", text: "Álbum com 34 faixas; edição deluxe com mais 23 sai em 23/11. A trilha original está prevista para 11/12.", conf: "REPORTED", src: WIKI },
  ],
  regions: [
    { id: "vice-city", name: "Vice City", tag: "Everything in Excess", tagPt: "Tudo em excesso", county: "Vice-Dale", inspo: "Miami", conf: "OFFICIAL", src: [OIL, GI6, WK("vice-city")],
      desc: "A cidade grande de Leonida e, segundo o material oficial, ainda a capital do sol e da diversão nos EUA. A Rockstar resume como “glamour, correria e ganância” numa só cidade. Hotéis art déco em tons pastel em Ocean Beach, panaderías em Little Cuba, o porto dos cruzeiros e o mercado de pulgas de Tisha-Wocka.",
      places: [["Ocean Beach", "Orla art déco, areia branca.", "OFFICIAL"], ["Little Cuba", "Panaderías e vida de rua.", "OFFICIAL"], ["Tisha-Wocka", "Mercado de pulgas citado pela Rockstar.", "OFFICIAL"], ["PortViceCity", "“Capital mundial dos cruzeiros”.", "REPORTED"], ["Downtown", "Sahara Arena, casa do Vice City Narcos.", "REPORTED"], ["Rockridge", "Fleeca Field, do Vice City Mambas.", "REPORTED"], ["Crosstown", "Onde fãs situam o Jack of Hearts, de Boobie.", "REPORTED"], ["VCI Airport", "Aeroporto internacional da cidade.", "REPORTED"], ["Catalan Bay", "Ilhas Catalan Key e Gloriana Key.", "REPORTED"], ["Southside", "Bairro ao sul do centro.", "REPORTED"]],
      districts: "Balsero, Bayside, Crosstown, Downtown, La Perle, Little Cuba, Peacock Bay, Rockridge, Salton, Southside, Stockyard, Tequesta, Tisha-Wocka, Vice Decor District" },
    { id: "leonida-keys", name: "Leonida Keys", tag: "Gateway to Paradise", tagPt: "Portal do paraíso", county: "Mariana", inspo: "Florida Keys", conf: "OFFICIAL", src: [OIL, WK("leonida-keys")],
      desc: "Uma cadeia de ilhas tropicais onde a vida é fácil, à beira de águas perigosas. É onde Jason trabalha para traficantes e onde Brian mantém seu estaleiro. Segundo guias, o capítulo 1 começa na casa de Jason em Key Lento.",
      places: [["Key Lento", "Inspirada em Key Largo. Casa de Jason no capítulo 1.", "REPORTED"], ["Estaleiro de Brian", "Brian's Boat Works & Marine.", "REPORTED"], ["The Rusty Anchor", "Bar de beira d’água.", "REPORTED"], ["Watson Bay", "Comunidade das Keys.", "REPORTED"], ["Capri e Southwind", "Outras localidades do condado de Mariana.", "REPORTED"], ["Maroon, Corsair e Abismo Key", "Ilhas nomeadas pelos guias.", "REPORTED"]] },
    { id: "grassrivers", name: "Grassrivers", tag: "Welcome to the Wetlands", tagPt: "Bem-vindo às terras alagadas", county: "—", inspo: "Everglades", conf: "OFFICIAL", src: [OIL, WK("grassrivers")],
      desc: "O território selvagem de pântano de Leonida, descrito pela Rockstar como a joia indomável da coroa do estado. Os jacarés são a atração mais famosa, mas o texto oficial avisa que há predadores bem mais perigosos.",
      places: [["Mangues", "Canais estreitos e água parada.", "OFFICIAL"], ["Passeios de aerobarco", "Imagem recorrente da região.", "REPORTED"], ["Fauna", "O jogo cataloga 255 animais no total.", "REPORTED"]] },
    { id: "port-gellhorn", name: "Port Gellhorn", tag: "Live Hard", tagPt: "Viva no limite", county: "Kelly", inspo: "Costa do Golfo / “Forgotten Coast”", conf: "OFFICIAL", src: [OIL, WK("port-gellhorn"), GI6],
      desc: "A costa esquecida de Leonida. Um antigo destino de férias de motéis baratos, atrações fechadas e centros comerciais vazios, movido, nas palavras oficiais, a cerveja de malte, analgésicos e energético de posto de estrada.",
      places: [["Starlet Motel", "Visto em imagens oficiais.", "REPORTED"], ["Delights", "Casa noturna local.", "REPORTED"], ["Wild Hog Point", "Hangar citado em guias.", "GUIDE"]] },
    { id: "ambrosia", name: "Ambrosia", tag: "Keeping Leonida Sweet", tagPt: "Mantendo Leonida doce", county: "Kelly", inspo: "Clewiston, FL (refinaria de açúcar)", conf: "OFFICIAL", src: [OIL, WK("ambrosia"), GW("Allied_Crystal_Sugar_Refinery")],
      desc: "O coração industrial do estado, de valores à moda antiga. A refinaria de açúcar Allied Crystal fornece os empregos; a gangue de motoqueiros local fornece quase todo o resto.",
      places: [["Allied Crystal", "Refinaria de açúcar e maior empregadora.", "OFFICIAL"], ["Buckskin", "Localidade do condado de Kelly.", "REPORTED"]] },
    { id: "mount-kalaga", name: "Mount Kalaga", tag: "Wild, Wild Country", tagPt: "Terra selvagem", county: "—", inspo: "Montanhas da Geórgia e da Carolina do Norte", conf: "OFFICIAL", src: [OIL, WK("mount-kalaga"), GI6],
      desc: "Parque nacional na divisa norte do estado. Caça, pesca e trilhas off-road de primeira, segundo o texto oficial.",
      places: [["Mount Kalaga Park", "Parque nacional.", "OFFICIAL"], ["Rio Kalaga", "Área de caça citada em guias.", "GUIDE"]] },
  ],
  counties: [
    ["Vice-Dale", "Vice City, Vice Beach, Hamlet"], ["Kelly", "Ambrosia, Port Gellhorn, Buckskin"], ["Leonard", "Belville, Waning Sands"], ["Lummox", "Bonanza, Grayson, Millport"], ["Mariana", "Capri, Key Lento, Watson Bay, Southwind"],
  ],
  people: [
    { id: "lucia", name: "Lucia Caminos", role: "Protagonista", quote: "Lucia's father taught her to fight as soon as she could walk.", bio: "Saiu da Penitenciária de Leonida decidida a ter uma vida melhor. A mãe sonhava com uma boa vida em Liberty City. Primeira protagonista mulher da série principal desde o GTA de 1997, segundo a imprensa.", voice: "Manni L. Perez", hue: 330, conf: "OFFICIAL", src: [OIL, WIKI], status: "Em liberdade" },
    { id: "jason", name: "Jason Duval", role: "Protagonista", quote: "Jason wants an easy life, but things just keep getting harder.", bio: "Veterano do Exército que trabalha para traficantes nas Keys. Parceiro de Lucia.", voice: "Dylan Rourke", hue: 200, conf: "OFFICIAL", src: [OIL, WIKI], status: "Domicílio em Key Lento" },
    { id: "cal", name: "Cal Hampton", role: "Amigo de Jason", quote: "What if everything on the internet was true?", bio: "Associado de Brian. Passa o tempo em casa ouvindo as comunicações da Guarda Costeira.", voice: "Bobby Moynihan", hue: 160, conf: "OFFICIAL", src: [OIL, WIKI], status: "Raramente sai de casa" },
    { id: "boobie", name: "Boobie Ike", role: "Empresário de Vice City", quote: "It's all about heart.", bio: "Lenda local com um império de imóveis, um clube de strip (Jack of Hearts) e um estúdio de gravação.", voice: "Mike Forbs", hue: 45, conf: "OFFICIAL", src: [OIL, GW("Boobie_Ike")], status: "Proprietário" },
    { id: "drequan", name: "Dre'Quan Priest", role: "Produtor musical", quote: "", bio: "Ex-traficante tentando entrar no mundo da música. Comanda a Only Raw Records ao lado de Boobie.", voice: "Naiqui Macabroad", hue: 280, conf: "OFFICIAL", src: [OIL, WIKI], status: "Only Raw Records" },
    { id: "dimez", name: "Real Dimez", role: "Dupla de rap (Bae-Luxe e Roxy)", quote: "Viral videos. Viral hooks.", bio: "Amigas de longa data contratadas pela Only Raw Records. A ascensão delas acontece pelos vídeos virais.", voice: "", hue: 300, conf: "OFFICIAL", src: [OIL], status: "Em turnê pelas redes" },
    { id: "raul", name: "Raul Bautista", role: "Assaltante de bancos", quote: "Experience counts.", bio: "Ladrão de bancos experiente que recruta talentos para golpes arriscados.", voice: "Manny Pérez", hue: 15, conf: "OFFICIAL", src: [OIL, WIKI], status: "Paradeiro desconhecido" },
    { id: "brian", name: "Brian Heder", role: "Traficante veterano das Keys", quote: "Nothing better than a Mudslide at sunset.", bio: "Mantém um estaleiro nas Keys com a terceira esposa, Lori.", voice: "Stephen Root", hue: 95, conf: "OFFICIAL", src: [OIL, WIKI], status: "Estaleiro nas Keys" },
  ],
  minorPeople: [["Lori", "Esposa de Brian", "OFFICIAL"], ["DWNPLY", "Rapper local", "OFFICIAL"], ["Kenton", "Dos tesouros submersos", "REPORTED"], ["Bret", "Caçadas e cartões de alvo", "REPORTED"], ["Moses e Randy", "Encomendas de veículos", "REPORTED"], ["Elenco adicional", "Wikipedia lista outros nomes do elenco; ainda não conferidos em outra fonte", "RUMOR"]],
  stations: [
    ["Cocoteo FM", "Latina", "El Martillo, La Gata", "OFFICIAL"], ["Back Country Radio", "Country", "Delta Dawne e Mud Dog Mike num aerobarco", "OFFICIAL"], ["AfroBank FM", "Africana", "Burna, Palmsy", "OFFICIAL"], ["The Chamber 106.6", "—", "", "OFFICIAL"], ["Flash FM", "Pop", "Robyn, Alex Consani", "OFFICIAL"], ["Dirty South Classics", "Rap sulista", "Trick Daddy, Trina", "OFFICIAL"],
    ["Emotion 98.3", "Soft rock", "Doug Van Dyke", "REPORTED"], ["Honey FM", "R&B", "Chilli, T-Boz", "REPORTED"], ["Gloriana Blues Radio", "Blues", "Buddy Guy, Keith Richards", "REPORTED"], ["Stockyard FM", "—", "PinkPantheress, The Dare", "REPORTED"], ["Radio On-U", "Dub", "Adrian Sherwood", "REPORTED"], ["Symphony FM", "Clássica", "Yuja", "REPORTED"], ["CircoLoco Records Radio", "Dance", "", "REPORTED"], ["V-Rock", "Rock", "", "REPORTED"], ["Vice City FM", "—", "", "REPORTED"], ["Vice City Rap Radio", "Rap", "", "REPORTED"], ["Kaleidoscope FM", "—", "", "REPORTED"], ["La Ola", "—", "", "REPORTED"], ["Leonida Jazz Radio", "Jazz", "", "REPORTED"], ["WorldWide FM", "—", "", "REPORTED"], ["The Wipe", "Talk", "", "REPORTED"], ["WKTT Talk Radio", "Talk", "", "REPORTED"],
  ],
  apps: [
    ["Snapmatic", "Feed social principal; a ascensão das Real Dimez passa por ele.", "REPORTED", WIKI], ["WAiNK", "Escaneia carros e marcos; 108 registros no guia de 100%.", "REPORTED", [BEE, PYX]], ["RydeMe", "Corridas e deslocamento rápido.", "REPORTED", BEE], ["BuckMe", "Banco.", "REPORTED", BEE], ["Scooter Bros", "Entrega do seu veículo.", "REPORTED", BEE], ["Mensagens, clima, notícias, fitness", "Apps de rotina do celular.", "REPORTED", BEE],
  ],
  noBrowser: { text: "Segundo relato publicado no dia do lançamento, GTA VI não tem sites navegáveis no celular: a Rockstar teria considerado que não eram necessários. É exatamente o vazio que o LEO OS ocupa.", conf: "REPORTED", src: AE },
  brands: [
    ["Bebidas", "Pißwasser, eCola, Sprunk, Barracho, Logger, Nogo Vodka, Richard's Whiskey, Thirst Trap", "REPORTED", GTAB],
    ["Lojas e lugares", "Arrow, Uncle Jack's Liquor, We Have Shoes, GoPostal, Delights, Ammu-Nation, Frank's Waffles, Kingpin Bowling, Avery Pawn, Sinfrontera National Bank", "REPORTED", [GTAB, PYX]],
    ["Moda", "Stock 305, Ferruccio Tucci, Lobon", "REPORTED", GTAB],
    ["Música", "Only Raw Records, de Boobie e Dre'Quan", "OFFICIAL", OIL],
    ["Veículos", "Vapid, Bravado, Benefactor, Grotti, Declassé, Truffade; 557 veículos, 277 modelos-base", "REPORTED", PYX],
    ["Times", "Vice City Narcos, Vice City Mambas, Flamingos, Manatees", "REPORTED", [GW("Vice_City_(HD_Universe)"), PYX]],
  ],
  collect: [["Veículos", 557], ["Animais", 255], ["Armas", 196], ["Flamingos de cocaína", 125], ["Arte de rua Ahol", 112], ["Registros WAiNK", 108], ["Acrobacias", 397], ["Cartas colecionáveis", 480], ["Descobertas subaquáticas", 33], ["Meditações", 18], ["Espécies de peixe", 35], ["Corridas", 40]],
  gameplay: [
    ["Dois protagonistas", "Alterne entre Jason e Lucia. Há um sistema de relacionamento entre os dois.", "REPORTED", WIKI],
    ["Perfil criminal e calor", "Reputação acompanha o que você faz; a polícia procura pela descrição e pelo veículo.", "REPORTED", WIKI],
    ["Armas", "Dois armamentos principais e duas armas secundárias por vez; mira com câmera lenta.", "REPORTED", [WIKI, GIR]],
    ["Corpo", "Ganho de peso e cansaço afetam os personagens.", "REPORTED", WIKI],
    ["Atividades", "Pesca, caça, golfe, basquete, sinuca, corridas, drones, mergulho, fliperama, academia, dança.", "REPORTED", [PYX, GIR]],
    ["Assaltos", "22 bancos, 72 lojas de conveniência, 20 joalherias, 15 casas de penhor e mais.", "REPORTED", PYX100],
    ["Gangues", "9 gangues e 39 operações.", "REPORTED", PYX100],
    ["Pós-história", "61 códigos liberados depois da campanha.", "REPORTED", PYX100],
  ],
  inspirations: [["Leonida", "Flórida"], ["Vice City", "Miami"], ["Vice-Dale", "Miami-Dade"], ["Ocean Beach", "Miami Beach / Ocean Drive"], ["Little Cuba", "Little Havana"], ["PortViceCity", "PortMiami"], ["Leonida Keys", "Florida Keys"], ["Key Lento", "Key Largo"], ["Grassrivers", "Everglades"], ["Port Gellhorn", "“Forgotten Coast” do Golfo"], ["Ambrosia / Allied Crystal", "Clewiston e a U.S. Sugar"], ["Mount Kalaga", "Montanhas do sul dos Apalaches"]],
};

/* ---------- conteúdo satírico original (dentro do universo) ---------- */
const H = (id, section, title, dek, body, basis, src, img) => ({ id, section, title, dek, body, basis, src, img, url: "viceherald.lnd/" + id });
LEO.news = [
  H("estado-vira-assunto", "Cidade", "Leonida vira assunto no mundo inteiro e moradores perguntam por quê", "Estrangeiros chegam esperando glamour. Encontram glamour, umidade e um jacaré na piscina do condomínio.",
    ["Desde 19 de novembro, Leonida não sai das conversas. O fenômeno pegou a prefeitura de Vice City de surpresa: o secretário de Turismo disse ao Herald que a cidade “sempre foi exatamente assim” e que não entende a comoção.",
     "Os números impressionam até quem mora aqui. Analistas de fora falam em dezenas de milhões de pessoas visitando o estado em poucos dias. Na Ocean Beach, um vendedor de água de coco afirma ter visto o mesmo turista atravessar a avenida correndo pelo menos quarenta vezes.",
     "A Associação de Moradores de Little Cuba pede apenas que os visitantes respeitem a fila da panadería. “Pode roubar carro, mas fila é fila”, declarou a presidente da entidade."],
    "GTA VI foi lançado em 19/11/2026 com vendas recordes.", [WIKI, AJ], "motel.jpg"),
  H("allied-crystal-recorde", "Economia", "Allied Crystal bate recorde e Ambrosia comemora com fila no posto", "A refinaria segue como maior empregadora do interior. A gangue de motoqueiros segue como maior fornecedora de todo o resto.",
    ["A refinaria de açúcar Allied Crystal anunciou mais um trimestre de produção recorde. Em nota, a diretoria agradeceu aos trabalhadores, ao clima e “à ausência de fiscalização ambiental digna do nome”.",
     "No centro de Ambrosia, o clima é de festa contida. Um morador explicou que a cidade tem valores à moda antiga: “Aqui a gente trabalha, vai à igreja e não pergunta de onde vem o dinheiro do vizinho”.",
     "Procurado, o clube de motoqueiros local respondeu que não comenta assuntos econômicos, mas mandou avisar que a rodovia continua sendo deles aos sábados."],
    "Texto oficial: Allied Crystal dá os empregos; a gangue local, quase todo o resto.", [OIL, WK("ambrosia")]),
  H("gellhorn-starlet", "Turismo", "Port Gellhorn tenta reconquistar veranistas: “A piscina está vazia de propósito”", "Motéis, atrações fechadas e shoppings vazios formam o que a prefeitura chama de “charme autêntico”.",
    ["A Câmara de Comércio de Port Gellhorn lançou nova campanha para trazer de volta os turistas que, nos anos 80, lotavam a costa. O slogan aprovado, “Viva no limite”, venceu a alternativa “Pelo menos não é pior”.",
     "No Starlet Motel, a gerência garante que todos os quartos têm ar-condicionado, desde que o hóspede defina ar-condicionado de forma flexível.",
     "Comerciantes pedem aos visitantes que tragam o próprio energético de posto. Segundo a Câmara, o estoque local é consumido inteiro pelos moradores antes do almoço."],
    "Texto oficial: “a costa esquecida”, de motéis baratos e atrações fechadas.", [OIL, WK("port-gellhorn")], "recorte.jpg"),
  H("grassrivers-predadores", "Natureza", "Guarda-parques lembram: o jacaré não é o bicho mais perigoso de Grassrivers", "A recomendação oficial é desconfiar de tudo o que se move nos mangues, incluindo outros turistas.",
    ["O serviço de parques de Grassrivers publicou nova cartilha para visitantes. O primeiro item é simples: não abrace os jacarés. O segundo é mais vago: “há predadores bem mais perigosos”. A cartilha não especifica quais.",
     "Questionado, um guia de aerobarco olhou demoradamente para o horizonte antes de responder que “depende da noite”.",
     "O Herald tentou ouvir os jacarés, que não se manifestaram."],
    "Texto oficial: os jacarés são a atração mais famosa, mas há predadores mais perigosos.", [OIL, WK("grassrivers")], "brejo.jpg"),
  H("portvicecity-cruzeiros", "Economia", "PortViceCity confirma título de capital mundial dos cruzeiros", "Navios do tamanho de bairros atracam toda manhã. Os bairros de verdade aguardam o mesmo investimento.",
    ["O porto de Vice City voltou a reivindicar o título de capital mundial dos cruzeiros. Os navios, cada um com mais piscinas que a Zona Norte inteira, despejam milhares de visitantes por dia nas lojas de lembrança do centro.",
     "A autoridade portuária celebrou o resultado com uma queima de fogos que, segundo vizinhos, durou mais que o recesso parlamentar."],
    "Guias descrevem PortViceCity como “capital mundial dos cruzeiros”.", WK("vice-city")),
  H("dupla-viral", "Cultura", "Dupla de rap de Vice City soma milhões de visualizações; vizinhos somam reclamações", "Clipes gravados no celular viralizam antes de o refrão terminar.",
    ["A ascensão de uma dupla de rap local, contratada pela Only Raw Records, virou estudo de caso em agências de publicidade. “Vídeo viral, refrão viral”, resume uma executiva que pediu para não ser identificada.",
     "No prédio onde os clipes são gravados, o síndico instalou uma placa pedindo silêncio depois das 22h. A placa já tem 2 milhões de visualizações."],
    "Real Dimez, da Only Raw Records: “Viral videos. Viral hooks.”", OIL),
  H("kalaga-caca", "Esporte", "Abre a temporada em Mount Kalaga; ursos não foram consultados", "Caçadores, pescadores e jipeiros disputam as mesmas trilhas do parque.",
    ["O Parque Nacional de Mount Kalaga abriu a temporada com recorde de licenças emitidas. A administração lembra que as trilhas off-road são de mão dupla, embora poucos motoristas pareçam saber disso.",
     "Um grupo de pescadores reclamou que os peixes do rio Kalaga “estão mais espertos este ano”. A guarda-florestal respondeu que os pescadores estão menos."],
    "Texto oficial: caça, pesca e trilhas off-road no norte do estado.", [OIL, GI6], "costa.jpg"),
  H("keys-estaleiro", "Polícia", "Keys: estaleiro familiar nega tudo, inclusive perguntas que ninguém fez", "Fiscalização da costa diz que só queria saber o horário de funcionamento.",
    ["Um estaleiro tradicional das Leonida Keys recebeu a visita de rotina da fiscalização costeira na última semana. Segundo o relatório, o proprietário negou envolvimento em quatro atividades diferentes antes que o fiscal tivesse tempo de se apresentar.",
     "O dono, que gosta de um drinque cremoso ao pôr do sol, afirmou ao Herald que o barco estacionado nos fundos “sempre esteve lá” e “sempre foi desse tamanho”."],
    "Brian Heder mantém um estaleiro nas Keys; “Nothing better than a Mudslide at sunset.”", OIL),
];
LEO.clout = [
  ["ocean.b.queen", "Marisol ☀", "terceira vez essa semana que um cara de cueca passa correndo na frente do meu stories. Ocean Beach não decepciona", "11 min", 330, "Ocean Beach, 7h da manhã. Um homem de cueca corre atrás de um patinete.", 18400],
  ["gatorwatch_lnd", "Gator Watch Leonida", "LEMBRETE: jacaré na piscina não é atração do condomínio. Não alimente. Não faça live. Ok, faça live, mas de longe.", "24 min", 140, "Jacaré tomando sol numa piscina de condomínio em Vice City", 92100],
  ["cal_listens", "a frequência", "ouvindo a guarda costeira de novo. alguém sabe o que é “pacote molhado” no código deles? pergunta pra um amigo", "41 min", 170, "", 312],
  ["kalaga.outdoors", "Kalaga Outdoors", "Trilha 6 fechada por excesso de lama. Trilha 7 fechada por excesso de gente que ignorou a trilha 6.", "1 h", 100, "", 2300],
  ["gellhorn.forever", "Port Gellhorn Raiz", "o neon do motel voltou a acender!!! só a letra M mas já é alguma coisa", "2 h", 15, "Letreiro de motel com apenas o M aceso à noite", 5700],
  ["little.cuba.bakery", "Panadería La Esquina", "Pastelitos de guava saindo agora. Fila começa na porta e termina em Ambrosia.", "2 h", 40, "", 8800],
  ["vicecity.traffic", "Trânsito VC", "Acidente na ponte de Catalan Bay. Motorista alega que a culpa foi do flamingo.", "3 h", 200, "Carro esportivo atravessado na ponte, flamingo de plástico no capô", 44100],
  ["keylento.realtor", "Imóveis das Keys", "Casa pé na areia, vista pro mar, garagem pra barco. Vizinhança tranquila (não pergunte sobre os vizinhos).", "5 h", 180, "", 410],
  ["allied.proud", "Orgulho Allied", "40 anos de refinaria! obrigado Ambrosia por adoçar a vida de Leonida 🍬", "6 h", 50, "", 1200],
  ["swamp.tours.ray", "Ray do Aerobarco", "passeio das 18h confirmado. traga repelente, colete e um testamento atualizado", "8 h", 95, "Aerobarco em alta velocidade num canal entre mangues", 6900],
];
LEO.lockNotes = [
  { app: "browser", from: "Vice Herald", text: LEO.news[0].title, when: "agora" },
  { app: "browser", from: "Clout · Gator Watch Leonida", text: "LEMBRETE: jacaré na piscina não é atração do condomínio.", when: "24 min" },
  { app: "radio", from: "Rádio LEO", text: "Sunset 88.7 está no ar. A umidade também.", when: "1 h" },
];
}
