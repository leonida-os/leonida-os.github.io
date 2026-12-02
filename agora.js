/* Agora · agora.lnd: o painel para deixar aberto enquanto joga.
   Não guarda nem repete dado nenhum: só conta o que falta perto de você e leva até a fonte
   (Leoogle Maps para pontos e lojas, Leoogle local para boatos, Clube Platina para o 100%). */
{
  const { A } = window.LEO_UTIL, esc = window.esc;
  const regions = () => window.LEO?.regions || [];
  const pend = (key, x, y, rid, v) => window.LEO_PENDING(key, x, y, rid, v);
  const visited = () => { try { return new Set(JSON.parse(localStorage.getItem("leo:poiv") || "[]")); } catch { return new Set(); } };
  const row = (href, ic, color, name, n, of, k) => `<li>${A(href, `${k && window.LEO_PIN?.(k) ? `<img class="ag-pin" src="${window.LEO_PIN(k)}" alt="" width="26" height="30">` : `<span class="ag-ic" style="--c:${color}">${ic}</span>`}<b>${esc(name)}</b><span class="ag-n">${n}<small> de ${of}</small></span>`)}</li>`;
  window.LEO_SITE("agora.lnd", {
    name: "Agora",
    fav: { bg: "#0f766e", fg: "#fff", t: "◎", font: "Archivo,sans-serif" },
    pages: () => [{ url: "agora.lnd", title: "Agora: o que fazer onde você está", text: "agora perto de mim o que falta colecionáveis lojas não visitadas região painel jogo" }],
    render(path, q) {
      if (q.get("r")) window.LEO_HERE.set(q.get("r"));
      const here = window.LEO_HERE.get(), reg = regions().find((r) => r.id === here);
      const chips = `<nav class="ag-chips" aria-label="Onde você está">${regions().map((r) => A("agora.lnd?r=" + r.id, esc(r.name), r.id === here ? "on" : "")).join("")}</nav>`;
      if (!reg) return { title: "Agora", cls: "ag-page", html: `<div class="ag"><h1>Onde você está no jogo?</h1><p class="ag-sub">Escolha a região e eu mostro o que ainda falta por lá.</p>${chips}</div>` };
      const v = visited(), P = window.LEO_POIS || { list: [], cats: {} };
      const shops = {}; for (const p of P.list) if (window.LEO_REGOF(p[4], p[5]) === here) { const s = (shops[p[0]] = shops[p[0]] || [0, 0]); s[1]++; if (pend(p[0] + ":" + p[1], p[4], p[5], here, v)) s[0]++; }
      const shopRows = Object.entries(shops).filter(([, s]) => s[0]).sort((a, b) => b[1][0] - a[1][0]).map(([k, s]) => { const c = P.cats[k] || [k, "#888", "•"]; return row(`leoogle.lnd/maps?poi=${k}&r=${here}&pend=1`, c[2], c[1], c[0], s[0], s[1], k); }).join("");
      const cases = (window.LEO_CASES?.cases || []).filter((c) => c.region === reg.name).length;
      return { title: "Agora · " + reg.name, cls: "ag-page", html: `<div class="ag">
        <header class="ag-head"><p class="ag-k">Você está em</p><h1>${esc(reg.name)}</h1>${chips}</header>
        <section><h2>Para pegar por aqui</h2><ul class="ag-list" data-agcol><li class="ag-wait">Contando…</li></ul></section>
        <section><h2>Lojas que você ainda não visitou</h2>${shopRows ? `<ul class="ag-list">${shopRows}</ul>` : `<p class="ag-sub">Você já passou em todas as lojas catalogadas desta região.</p>`}</section>
        <section><h2>Boatos e mistérios</h2><ul class="ag-list"><li>${A("leoogle.lnd/local/" + here, `<span class="ag-ic" style="--c:#7c3aed">?</span><b>O que corre em ${esc(reg.name)}</b><span class="ag-n">${cases}<small> mistério${cases === 1 ? "" : "s"}</small></span>`)}</li></ul></section>
        <section><h2>Seu 100%</h2><ul class="ag-list"><li>${A("clubeplatina.lnd/metas", `<span class="ag-ic" style="--c:#b45309">★</span><b>Metas e contadores no Clube Platina</b>`)}</li></ul></section>
        <p class="ag-foot">Marque o que pegar no Leoogle Maps: esta página só conta. Colecionáveis: ${esc(window.LEO_COLLECT?.src?.[0] || "")}, CC BY 4.0.</p></div>`,
        async after(page) {
          const ul = page.querySelector("[data-agcol]"), CO = window.LEO_COLLECT; if (!ul || !CO) return;
          const out = await Promise.all(CO.kinds.map(async ([k, nm, , ic, cl]) => { const rows = await window.LEO_COLLOAD(k); let left = 0, all = 0; for (const r of rows) if (window.LEO_REGOF(r[0], r[1]) === here) { all++; if (pend("c:" + k + ":" + r[5], r[0], r[1], here, v)) left++; } return [k, nm, ic, cl, left, all]; }));
          if (!ul.isConnected) return;
          const html = out.filter((o) => o[4]).sort((a, b) => b[4] - a[4]).map(([k, nm, ic, cl, left, all]) => row(`leoogle.lnd/maps?col=${k}&r=${here}&pend=1`, ic, cl, nm, left, all, k)).join("");
          ul.innerHTML = html || `<li class="ag-wait">Nada pendente nesta região. Bonito.</li>`;
        } };
    },
  });
}
