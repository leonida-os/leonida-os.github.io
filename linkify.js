/* Linkifica a Leonidapedia: nomes de lugares viram link que abre o Leoogle Maps; nomes de artigos viram link interno.
   Como na Wikipédia, só a primeira menção de cada nome no artigo vira link. Monta o índice uma vez, sob demanda. */
{
  /* o que dá para entrar: categorias de loja (guias citados no Leoogle Maps) e lugares marcados "entrável" pelo GTADB */
  const CAT = { ammunation: "in", clothes: "in", barber: "in", tattoo: "in", modshop: "car", paynspray: "car" };
  const TXT = { in: ["🚪", "Dá para entrar"], car: ["🚗", "Entra de carro"], no: ["", "Interior não confirmado"] };
  window.LEO_INTER = {
    of: (o) => (o.cat && CAT[o.cat]) || (o.enter ? "in" : "no"),
    chip: (k) => `<span class="inter inter-${k}" title="${TXT[k][1]}">${TXT[k][0] ? TXT[k][0] + " " : ""}${TXT[k][1]}</span>`,
    txt: TXT,
  };
  let IDX = null;
  const STOP = new Set(["Leonida", "Vice", "Main", "Park", "Beach", "Bridge", "Hotel", "Motel", "Bar", "Club", "Grill", "Diner", "Station", "Marina", "Church", "Bank", "Gym", "Pier", "Mall", "Store", "Shop", "Market", "School", "Tower", "House", "Garage", "Plaza", "Square", "Center", "Office", "Library", "Airport", "Hospital", "Police", "Theater", "Lake", "River", "Island", "Bay", "Key", "Keys", "City", "County", "Downtown", "Gas", "Car", "Cars", "Pool", "Spa", "Stadium", "Burger Shot"]);
  function build() {
    const m = new Map(); /* nome → {href} ou {map:[x,y]} */
    const add = (n, v) => { n = String(n || "").trim(); if (n.length < 5 || STOP.has(n) || /^\d/.test(n) || m.has(n)) return; m.set(n, v); };
    /* artigos da enciclopédia */
    const ART = window.LEO_ART || {};
    for (const [k, a] of Object.entries(ART)) if (a && a.title && k) add(a.title, { href: "leonidapedia.lnd/" + k });
    /* regiões → mapa da região */
    for (const r of (window.LEO?.regions || [])) m.set(r.name, { href: "leoogle.lnd/maps?r=" + r.id });
    /* lojas e serviços catalogados */
    for (const p of (window.LEO_POIS?.list || [])) if (p[4] != null) add(p[1], { map: [p[4], p[5]], k: window.LEO_INTER.of({ cat: p[0] }) });
    /* lugares do mapa de fãs e bairros (centro dos pontos de cada bairro) */
    const hood = new Map();
    for (const p of (window.LEO_PLACES || [])) {
      add(p[0], { map: [p[3], p[4]], k: p[6] ? "in" : "no" });
      if (p[1]) { const h = hood.get(p[1]) || [0, 0, 0]; h[0] += p[3]; h[1] += p[4]; h[2]++; hood.set(p[1], h); }
    }
    for (const [n, h] of hood) if (h[2] >= 2) add(n, { map: [Math.round(h[0] / h[2]), Math.round(h[1] / h[2])] });
    const names = [...m.keys()].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    IDX = { m, re: new RegExp("(^|[^\\p{L}\\p{N}])(" + names.join("|") + ")(?![\\p{L}\\p{N}])", "gu") };
  }
  window.LEO_LINKIFY = (root, selfKey) => {
    if (!root) return;
    if (!IDX) build();
    const selfTitle = window.LEO_ART?.[selfKey]?.title, used = new Set([selfTitle]);
    root.querySelectorAll("a").forEach((a) => used.add(a.textContent.trim()));
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (t) => t.parentElement.closest("a,button,h1,h2,h3,code,summary,.pd-ib-h,.pd-refs,.pd-sp,script,style,input,textarea") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const t of nodes) {
      const s = t.nodeValue; if (s.length < 5) continue;
      IDX.re.lastIndex = 0; let mt, last = 0, frag = null;
      while ((mt = IDX.re.exec(s))) {
        const name = mt[2], v = IDX.m.get(name); if (!v || used.has(name)) continue;
        used.add(name); frag = frag || document.createDocumentFragment();
        const start = mt.index + mt[1].length;
        frag.append(s.slice(last, start));
        const a = document.createElement("a");
        if (v.href) { a.dataset.href = v.href; a.href = "#"; a.className = "pd-auto"; }
        else { a.dataset.map = v.map.join(","); a.dataset.label = name; a.setAttribute("role", "link"); a.tabIndex = 0; a.className = "pd-auto pd-place" + (v.k === "in" ? " pd-in" : v.k === "car" ? " pd-car" : ""); a.title = (window.LEO_INTER.txt[v.k || "no"][1]) + " · abrir no Leoogle Maps"; }
        a.textContent = name; frag.append(a); last = start + name.length;
      }
      if (frag) { frag.append(s.slice(last)); t.replaceWith(frag); }
    }
    if (root.querySelector(".pd-place") && !root.querySelector(".pd-legend")) { const p = document.createElement("p"); p.className = "pd-legend"; p.innerHTML = `<span class="pd-lg-m">⌖ lugar: abre no mapa</span> <span class="pd-lg-i">🚪 dá para entrar</span> <span class="pd-lg-c">🚗 entra de carro</span> <span>sem ícone: interior não confirmado</span>`; root.appendChild(p); }
  };
}
