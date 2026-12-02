/* Novidades semanais da LeoNet. A mais recente fica no topo.
   Cada entrada: { d: "AAAA-MM-DD", t: "título", items: ["texto", ...], myst: ["id de mistério novo", ...] }
   Mistérios listados em `myst` ganham a etiqueta "Novo esta semana" por 7 dias. */
window.LEO_UPDATES = [
  { d: "2026-12-02", t: "Uma pintura que não devia estar ali", items: [
    "A turma das Rialto Islands achou uma garagem escondida no prédio mais ao norte das ilhas. Lá dentro, uma pintura de Ayauhtéotl, a figura da máscara de jade amaldiçoada daquela velha história do faroeste com mortos-vivos.",
    "Ninguém sabe quem pendurou. Se passar por lá, olhe com calma e conte no fórum.",
    "No Leoogle Maps, as lojas agora podem ser marcadas como visitadas, e as Ammu-Nation aparecem todas no mapa.",
    "Leoogle Maps ganhou colecionáveis e atividades: pacotes, meteoritos, cartas, tesouros, saltos, pesca e mais de 3 mil pontos para marcar.",
    "Na Leonidapedia, todo lugar citado abre no mapa, com 🚪 quando dá para entrar.",
    "Novo: LeoLinks (leolinks.lnd), o diretório de todos os sites da LeoNet. Os escondidos aparecem conforme você os encontra.",
  ], src: [["KeenGamer · Undead Nightmare easter egg", "https://www.keengamer.com/articles/news/gta-6-players-discover-hidden-undead-nightmare-easter-egg/"]], myst: [] },
  { d: "2026-12-02", t: "A trilha de Justice chega no dia 11", items: [
    "Em 11 de dezembro sai Grand Theft Auto VI: Original Score, a trilha instrumental da dupla francesa Justice (Gaspard Augé e Xavier de Rosnay): 30 faixas em CD, vinil e streaming.",
    "“Pusher”, com Gesaffelstein, já está em todos os serviços de streaming.",
    "Não confunda com Grand Theft Auto VI: The Album, a coletânea de 34 canções originais. “Flower in a Hurricane” está nos dois discos.",
  ], src: [["Rockstar Games · Música de GTA VI", "https://www.rockstargames.com/VI/music"], ["gta.wiki · Original Score", "https://gta.wiki/w/Grand_Theft_Auto_VI:_Original_Score"]], myst: [] },
  { d: "2026-12-02", t: "A LeoNet ganhou o Leoogle", items: [
    "O buscador agora se chama Leoogle. Na página inicial, “Perto de você” mostra os boatos da região onde seu personagem está.",
    "Cada região tem uma lista “Para conferir no jogo” com as perguntas que você já viu por lá, para responder quando passar pelo lugar.",
    "Ajuda nova: como investigar sem estragar a surpresa.",
    "Leoogle Maps: o mapa agora mora no Leoogle, com Ammu-Nation, Pay 'n' Spray, oficinas, lojas, hospitais, postos e atividades.",
    "Clube Platina: o guia de troféus virou o próprio site.",
    "Leonidapedia: 138 personagens, cada um com página, fontes e spoilers escondidos.",
    "Notas: busca, notas fixadas e algumas notas que já vieram no laptop.",
    "Tela cheia por padrão e uma inicialização nova (cortesia do Cal).",
    "Novo endereço: leonida-os.github.io.",
  ], myst: [] },
];
{
  const U = window.LEO_UPDATES;
  const day = (s) => new Date(s + "T12:00:00");
  const fmt = (s) => day(s).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  window.LEO_UPD = {
    latest: () => U[0],
    isNew: (id) => U.some((u) => (u.myst || []).includes(id) && Date.now() - day(u.d) < 7 * 864e5),
    page: (lbLogo, lbForm) => {
      const A = window.LEO_UTIL.A;
      return { title: "Novidades · Leoogle", cls: "lb-page", html: `<div class="lb lb-res lgl"><header class="lb-rh">${A("leoogle.lnd", lbLogo(true), "lb-home-l")}${lbForm("")}</header>
        <div class="lb-body"><h1 class="lgl-h">Novidades da LeoNet</h1><p class="lb-count">Toda semana a LeoNet recebe o que a comunidade descobriu de novo em Leonida, sempre com fonte e sem spoiler.</p>
        ${U.map((u) => `<section class="lb-box lgl-upd"><p class="lgl-kick">${fmt(u.d)}</p><h3>${window.esc(u.t)}</h3><ul>${u.items.map((i) => `<li>${window.esc(i)}</li>`).join("")}</ul>${(u.src || []).length ? `<p class="lgl-kick">Fontes: ${u.src.map(([t, h]) => window.LEO_UTIL.X(h, window.esc(t))).join(" · ")}</p>` : ""}${(u.myst || []).length ? `<p>Mistérios novos: ${u.myst.map((id) => { const m = window.LEO_TRAILKIT.MYST.find((x) => x.id === id); return m ? A(window.LEO_TRAIL.next(id), window.esc(m.name)) : ""; }).filter(Boolean).join(" · ")}</p>` : ""}</section>`).join("")}</div>
        <footer class="lb-foot"><span>Leonida</span><span>${A("leonidapedia.lnd/ajuda", "Como investigar")} · ${A("leonidapedia.lnd/fontes", "Fontes")}</span></footer></div>` };
    },
  };
}
