/* LeoLinks · leolinks.lnd: diretório de todos os sites da LeoNet, no estilo dos portais antigos.
   Os sites que são pistas de mistério ficam ocultos até você chegar neles pelas pistas (contam pelo histórico do navegador). */
{
  const { A, fav, siteName, st } = window.LEO_UTIL;
  /* sites abertos ao público, por seção: [endereço, descrição] */
  const OPEN = [
    ["Comece por aqui", [
      ["leoogle.lnd", "O buscador da LeoNet. Diga onde você está e veja o que corre por lá."],
      ["leoogle.lnd/maps", "Leoogle Maps: lojas, serviços, colecionáveis e os lugares dos mistérios."],
      ["leonidapedia.lnd", "A enciclopédia de Leonida: personagens, lugares, rádios e veículos."],
      ["leonidaoculta.lnd", "O fórum de mistérios do estado. Viu, conferiu, postou."],
      ["clubeplatina.lnd", "Clube Platina: troféus, contadores e o caminho até os 100%."],
    ]],
    ["Notícias e comunidade", [
      ["diariodeleonida.lnd", "O jornal do estado, com as manchetes que ninguém quer ler no café."],
      ["libertyledger.lnd", "Liberty Ledger: as notícias de Leonida vistas de longe."],
      ["mangrovemonitor.lnd", "Mangrove Monitor: o que acontece nos pântanos e no interior."],
      ["hurricam.lnd", "HurriCam: câmeras ao vivo e alerta de furacão."],
      ["gatorpages.lnd", "Gator Pages: páginas pessoais grátis desde 2003. 5 MB de espaço!!!"],
      ["casos.lnd", "Mistérios da LeoNet: a lista de casos abertos."],
    ]],
    ["Turismo e serviços", [
      ["visitevicecity.lnd", "Visite Vice City: onde ficar, comer e se divertir."],
      ["estadia.lnd", "Estadia: hotéis, motéis e esconderijos para alugar."],
      ["ammunation.lnd", "Ammu-Nation: todas as lojas, cada uma com sua peça exclusiva."],
      ["xero.lnd", "Xero Gas: postos pelo estado inteiro."],
      ["fleeca.lnd", "Fleeca: agências e caixas eletrônicos."],
      ["beanmachine.lnd", "Bean Machine: café para quem dorme pouco."],
    ]],
    ["Este laptop", [
      ["wavelength.lnd/historico", "Histórico do navegador Wavelength."],
      ["about.lnd", "Sobre o LEO OS: o que é isto e de onde vêm os dados."],
    ]],
  ];
  const NM = { "leoogle.lnd/maps": "Leoogle Maps", "libertyledger.lnd": "Liberty Ledger", "mangrovemonitor.lnd": "Mangrove Monitor", "hurricam.lnd": "HurriCam", "gatorpages.lnd": "Gator Pages", "casos.lnd": "Mistérios da LeoNet", "wavelength.lnd/historico": "Histórico", "about.lnd": "Sobre o LEO OS" };
  window.LEO_PUBLIC = OPEN.flatMap(([, l]) => l.map(([u]) => [u, NM[u] || siteName(u.split("/")[0]) || u])).filter(([u]) => u !== "wavelength.lnd/historico");
  const openSet = new Set(OPEN.flatMap(([, l]) => l.map(([u]) => u.split("/")[0])));
  window.LEO_SITE("leolinks.lnd", {
    name: "LeoLinks",
    fav: { bg: "#ffcc00", fg: "#1a1a6e", t: "LL", font: "Georgia,serif" },
    pages: () => [{ url: "leolinks.lnd", title: "LeoLinks: o diretório da LeoNet", text: "diretório todos os sites lista links portal LeoNet" }],
    render() {
      const all = Object.keys(window.LEO_SITES || {}).filter((h) => h !== "leolinks.lnd");
      const hidden = all.filter((h) => !openSet.has(h)).sort();
      let hist = []; try { hist = st.get("hist", []); } catch { /* */ }
      const seen = new Map(); for (const h of hist) { const host = String(h.u || "").split("/")[0]; if (!seen.has(host)) seen.set(host, h.d); }
      const found = hidden.filter((h) => seen.has(h)), lost = hidden.length - found.length;
      const row = (u, d) => `<li>${fav(u.split("/")[0], "ll-fv")}<div>${A(u, `<b>${window.esc(NM[u] || siteName(u.split("/")[0]) || u)}</b>`)} <span class="ll-u">${window.esc(u)}</span><p>${window.esc(d)}</p></div></li>`;
      const when = (d) => d ? new Date(d).toLocaleDateString("pt-BR", { day: "numeric", month: "short" }) : "";
      return { title: "LeoLinks · o diretório da LeoNet", cls: "ll-page", html: `<div class="ll">
        <header class="ll-head"><div class="ll-logo">Leo<b>Links</b></div><p>O diretório da LeoNet · ${all.length} sites catalogados à mão desde 1998</p></header>
        <nav class="ll-nav">${OPEN.map(([g]) => `<a href="#${g}" data-ll="${g}">${g}</a>`).join(" | ")} | <a href="#achados" data-ll="achados">Achados</a></nav>
        ${OPEN.map(([g, l]) => `<section class="ll-sec" id="ll-${g}"><h2>${g}</h2><ul>${l.map(([u, d]) => row(u, d)).join("")}</ul></section>`).join("")}
        <section class="ll-sec" id="ll-achados"><h2>Achados na investigação <small>${found.length} de ${hidden.length}</small></h2>
          <p class="ll-hint">Tem site que não aparece em diretório nenhum: só se chega puxando o fio de um boato. Os que você já encontrou ficam aqui.</p>
          <ul>${found.map((h) => `<li>${fav(h, "ll-fv")}<div>${A(h, `<b>${window.esc(siteName(h) || h)}</b>`)} <span class="ll-u">${window.esc(h)}</span><p>Encontrado em ${when(seen.get(h))}.</p></div></li>`).join("")}
          ${lost ? `<li class="ll-lost"><span class="ll-fv ll-q">?</span><div><b>${lost} site${lost > 1 ? "s" : ""} escondido${lost > 1 ? "s" : ""}</b><p>Comece pelo ${A("leoogle.lnd", "Leoogle")}, toque na região onde você está e siga os boatos.</p></div></li>` : ""}</ul></section>
        <footer class="ll-foot">LeoLinks não se responsabiliza pelo conteúdo dos sites listados. Melhor visualizado em 800×600.</footer></div>`,
        after(page) { page.querySelectorAll("[data-ll]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); page.querySelector("#ll-" + CSS.escape(a.dataset.ll))?.scrollIntoView({ behavior: "smooth" }); })); } };
    },
  });
}
