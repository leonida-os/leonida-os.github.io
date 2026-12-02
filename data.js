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
    { id: "grassrivers", name: "Grassrivers", tag: "Welcome to the Wetlands", tagPt: "Bem-vindo às terras alagadas", county: "Mariana", inspo: "Everglades", conf: "OFFICIAL", src: [OIL, WK("grassrivers"), GW("Grassrivers")],
      desc: "O território selvagem de pântano de Leonida, descrito pela Rockstar como a joia indomável da coroa do estado. Os jacarés são a atração mais famosa, mas o texto oficial avisa que há predadores bem mais perigosos.",
      places: [["Mangues", "Canais estreitos e água parada.", "OFFICIAL"], ["Passeios de aerobarco", "Imagem recorrente da região.", "REPORTED"], ["Fauna", "O jogo cataloga 255 animais no total.", "REPORTED"]] },
    { id: "port-gellhorn", name: "Port Gellhorn", tag: "Live Hard", tagPt: "Viva no limite", county: "Kelly", inspo: "Costa do Golfo / “Forgotten Coast”", conf: "OFFICIAL", src: [OIL, WK("port-gellhorn"), GI6],
      desc: "A costa esquecida de Leonida. Um antigo destino de férias de motéis baratos, atrações fechadas e centros comerciais vazios, movido, nas palavras oficiais, a cerveja de malte, analgésicos e energético de posto de estrada.",
      places: [["Starlet Motel", "Visto em imagens oficiais.", "REPORTED"], ["Delights", "Casa noturna local.", "REPORTED"], ["Wild Hog Point", "Hangar citado em guias.", "GUIDE"]] },
    { id: "ambrosia", name: "Ambrosia", tag: "Keeping Leonida Sweet", tagPt: "Mantendo Leonida doce", county: "Kelly", inspo: "Clewiston, FL (refinaria de açúcar)", conf: "OFFICIAL", src: [OIL, WK("ambrosia"), GW("Allied_Crystal_Sugar_Refinery")],
      desc: "O coração industrial do estado, de valores à moda antiga. A refinaria de açúcar Allied Crystal fornece os empregos; a gangue de motoqueiros local fornece quase todo o resto.",
      places: [["Allied Crystal", "Refinaria de açúcar e maior empregadora.", "OFFICIAL"], ["Buckskin", "Localidade do condado de Kelly.", "REPORTED"]] },
    { id: "mount-kalaga", name: "Mount Kalaga", tag: "Wild, Wild Country", tagPt: "Terra selvagem", county: "Lummox", inspo: "Montanhas da Geórgia e da Carolina do Norte", conf: "OFFICIAL", src: [OIL, WK("mount-kalaga"), GI6, GW("Mount_Kalaga_National_Park")],
      desc: "Parque nacional na divisa norte do estado. Caça, pesca e trilhas off-road de primeira, segundo o texto oficial.",
      places: [["Mount Kalaga Park", "Parque nacional.", "OFFICIAL"], ["Rio Kalaga", "Área de caça citada em guias.", "GUIDE"]] },
  ],
  /* Fonte única dos condados. towns: localidades principais (gta.wiki/Leonida); places: outros nomes de área do mapa da
     comunidade (GTADB) que caem no condado; offMap: localidades sem área própria nesse mapa; inspo: só quando há fonte. Leonidapedia e mapa derivam daqui. */
  counties: [
    { name: "Vice-Dale", towns: ["Vice City", "Vice Beach", "Hamlet"], inspo: "Miami-Dade", places: ["Port Vice City", "Vice City International Airport", "Catalan Key", "Gloriana Key", "Tequesta", "Peregrine Bay", "Rialto Islands", "Starfish Island"], src: [GW("Leonida"), WIKI] },
    { name: "Kelly", towns: ["Ambrosia", "Port Gellhorn", "Buckskin"], inspo: "", places: ["Emerald Springs", "Gellhorn International Raceway", "Wild Hog Point"], src: [GW("Leonida"), WIKI] },
    { name: "Leonard", towns: ["Belville", "Waning Sands"], inspo: "", places: ["Little Hardin Island"], src: [GW("Leonida"), WIKI] },
    { name: "Lummox", towns: ["Bonanza", "Grayson", "Millport", "Moreau"], inspo: "", places: [], offMap: ["Bonanza"], src: [GW("Leonida"), WIKI] },
    { name: "Mariana", towns: ["Capri", "Key Lento", "Watson Bay", "Southwind"], inspo: "", places: ["Maroon Key", "Goose Key"], src: [GW("Leonida"), WIKI] },
  ],
  people: [
    { id: "lucia", name: "Lucia Caminos", role: "Protagonista", quote: "Lucia's father taught her to fight as soon as she could walk.", bio: "Saiu da prisão decidida a fazer as coisas direito desta vez.", voice: "Manni L. Perez", hue: 330, conf: "OFFICIAL", src: [OIL, WIKI], status: "Em liberdade" },
    { id: "jason", name: "Jason Duval", role: "Protagonista", quote: "Jason wants an easy life, but things just keep getting harder.", bio: "Veterano do Exército que trabalha para traficantes nas Keys.", voice: "Dylan Rourke", hue: 200, conf: "OFFICIAL", src: [OIL, WIKI], status: "Domicílio em Key Lento" },
    { id: "cal", name: "Cal Hampton", role: "Amigo de Jason", quote: "What if everything on the internet was true?", bio: "Amigo de Jason que vive com o ouvido no rádio da Guarda Costeira.", voice: "Bobby Moynihan", hue: 160, conf: "OFFICIAL", src: [OIL, WIKI], status: "Raramente sai de casa" },
    { id: "boobie", name: "Boobie Ike", role: "Empresário de Vice City", quote: "It's all about heart.", bio: "Lenda local que transformou o dinheiro das ruas num império.", voice: "Mike Forbs", hue: 45, conf: "OFFICIAL", src: [OIL, GW("Boobie_Ike")], status: "Proprietário" },
    { id: "drequan", name: "Dre'Quan Priest", role: "Produtor musical", quote: "", bio: "Ex-traficante que comanda a Only Raw Records com Boobie.", voice: "Naiqui Macabroad", hue: 280, conf: "OFFICIAL", src: [OIL, WIKI], status: "Only Raw Records" },
    { id: "dimez", name: "Real Dimez", role: "Dupla de rap (Bae-Luxe e Roxy)", quote: "Viral videos. Viral hooks.", bio: "Dupla de rap que sobe na base do vídeo viral.", voice: "", hue: 300, conf: "OFFICIAL", src: [OIL], status: "Em turnê pelas redes" },
    { id: "raul", name: "Raul Bautista", role: "Assaltante de bancos", quote: "Experience counts.", bio: "Ladrão de bancos que recruta talentos para golpes arriscados.", voice: "Manny Pérez", hue: 15, conf: "OFFICIAL", src: [OIL, WIKI], status: "Paradeiro desconhecido" },
    { id: "brian", name: "Brian Heder", role: "Traficante veterano das Keys", quote: "Nothing better than a Mudslide at sunset.", bio: "Mantém um estaleiro nas Keys com a esposa, Lori.", voice: "Stephen Root", hue: 95, conf: "OFFICIAL", src: [OIL, WIKI], status: "Estaleiro nas Keys" },
  ],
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
  inspirations: [["Leonida", "Flórida"], ["Vice City", "Miami"], ["Ocean Beach", "Miami Beach / Ocean Drive"], ["Little Cuba", "Little Havana"], ["PortViceCity", "PortMiami"], ["Leonida Keys", "Florida Keys"], ["Key Lento", "Key Largo"], ["Grassrivers", "Everglades"], ["Port Gellhorn", "“Forgotten Coast” do Golfo"], ["Ambrosia / Allied Crystal", "Clewiston e a U.S. Sugar"], ["Mount Kalaga", "Montanhas do sul dos Apalaches"]],
};

/* inspirações dos condados vêm de LEO.counties */
LEO.inspirations.splice(2, 0, ...LEO.counties.filter((c) => c.inspo).map((c) => [c.name, c.inspo]));
LEO.news = []; LEO.clout = []; LEO.lockNotes = [];

}
