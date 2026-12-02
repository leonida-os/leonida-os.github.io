/* Leoogle · Perto de você: boatos da região, o que conferir no jogo e o andamento de cada mistério.
   Dados (regiões e chamadas sem spoiler) em local-data.js → window.LEO_LOCAL_DATA */
{
  const K = window.LEO_TRAILKIT; const { esc, A, X, T, MYST } = K;
  const D = () => window.LEO_LOCAL_DATA || { regions: {}, mysteries: {} };
  const RG = () => window.LEO?.regions || [];
  const rOf = (id) => RG().find((r) => r.id === id);
  const get = (k, d) => { try { const v = localStorage.getItem("leo:" + k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const inRegion = (name) => MYST.filter((m) => { const x = D().mysteries[m.id]; return x && (x.region === name || (x.also || []).includes(name)); });
  const statewide = () => MYST.filter((m) => D().mysteries[m.id]?.region === "Leonida");
  const host = (u) => u.split("/")[0];
  const fv = (h) => { const s = window.LEO_UTIL?.fav; return s ? s(h, "fv lb-fv") : ""; };
  const siteName = (h) => window.LEO_UTIL?.siteName?.(h) || h;
  const state = (m) => { const d = m.keys.filter((k) => T.has(k)).length; return d === m.keys.length ? ["done", "Resolvido"] : d ? ["going", `Em andamento · ${d}/${m.keys.length}`] : ["new", "Ainda não lido"]; };

  function row(m) {
    const x = D().mysteries[m.id] || {}, url = T.next(m.id), h = host(url), [c, lbl] = state(m);
    return `<li class="lb-r lgl-r">${A(url, `<div class="lb-src">${fv(h)}<span class="lb-cr"><b>${esc(siteName(h))}</b><span>${esc(url.split("?")[0].split("/").join(" › "))}</span></span></div><h3>${esc(m.name)}</h3>`)}
      <p>${x.place ? `<b>${esc(x.place)}</b> · ` : ""}${esc(x.teaser || "")}</p><span class="lgl-st ${c}">${lbl}</span>${window.LEO_UPD?.isNew(m.id) ? `<span class="lgl-st nw">Novo esta semana</span>` : ""}</li>`;
  }
  function todo(list) {
    const at = get("gateAt", {}), q = get("gateQ", {}), out = [];
    for (const m of list) { const k = m.keys.find((x) => !T.has(x)); if (k && q[k] && at[k]) out.push({ m, q: q[k], at: at[k] }); }
    return out;
  }

  window.LEO_LOCAL_PAGE = (rid, lbLogo, lbForm) => {
    if (rid && (window.LEO?.regions || []).some((r) => r.id === rid)) window.LEO_HERE?.set(rid);
    const r = rOf(rid);
    const chips = `<nav class="lgl-chips" aria-label="Regiões">${RG().map((x) => A("leoogle.lnd/local/" + x.id, esc(x.name), x.id === rid ? "on" : "")).join("")}</nav>`;
    const head = `<header class="lb-rh">${A("leoogle.lnd", lbLogo(true), "lb-home-l")}${lbForm(r ? "o que está rolando em " + r.name : "")}</header>${chips}`;
    const wrap = (title, body) => ({ title: title + " · Leoogle", cls: "lb-page", html: `<div class="lb lb-res lgl">${head}<div class="lb-body">${body}</div><footer class="lb-foot"><span>Leonida</span><span>${A("leonidapedia.lnd/ajuda", "Como investigar")} · ${A("leonidapedia.lnd/fontes", "Fontes")}</span></footer></div>`,
      after(page) { page.querySelector("[data-lgl-map]")?.addEventListener("click", () => window.OS?.open("map", rid)); } });
    if (!r) return wrap("Perto de você", `<p class="lb-count">Onde seu personagem está agora? Escolha a região acima para ver os boatos de lá.</p>`);
    const info = D().regions[r.name] || {}, list = inRegion(r.name), all = [...list, ...statewide()];
    const order = (a) => a.sort((p, q) => ({ going: 0, new: 1, done: 2 })[state(p)[0]] - ({ going: 0, new: 1, done: 2 })[state(q)[0]]);
    const td = todo(all);
    const card = `<aside class="lb-kp lgl-kp"><div class="lb-kp-b"><p class="lgl-kick">Notícias locais</p><h2>${esc(r.name)}</h2><p class="lb-kp-s">“${esc(r.tag)}”</p>${info.intro ? `<p>${esc(info.intro).replace(/\b([a-z0-9-]+\.lnd(?:\/[a-z0-9\/-]*[a-z0-9])?)/g, (u) => A(u, u))}</p>` : ""}${info.ask ? `<p class="lgl-ask">${esc(info.ask)}</p>` : ""}
      <p><button type="button" class="lb-pl-b" data-lgl-map>Abrir ${esc(r.name)} no mapa</button></p>${(info.src || []).length ? `<p class="lb-kp-src">Fontes: ${info.src.map(([n, u]) => X(u, esc(n))).join(" · ")}</p>` : ""}</div></aside>`;
    const tdHtml = td.length ? `<section class="lb-box lgl-todo"><h3>Para conferir no jogo · ${td.length}</h3><p class="lgl-hint">Perguntas que você já viu e que só se respondem olhando o lugar. Passou por lá? Abra e responda.</p><ol>${td.map((t) => `<li><span>${esc(t.q)}</span><small>${esc(t.m.name)}</small>${A(t.at, "Responder →", "lb-pl-b")}</li>`).join("")}</ol></section>` : "";
    const body = `<p class="lb-count">${list.length} boato${list.length === 1 ? "" : "s"} em ${esc(r.name)}${statewide().length ? ` e ${statewide().length} que correm por toda Leonida` : ""}</p>
      <div class="lb-cols"><div class="lb-main">${tdHtml}
      <h2 class="lgl-h">Boatos por aqui</h2><ol class="lb-list">${order(list).map(row).join("") || `<li class="lb-count">Nada correndo por aqui ainda.</li>`}</ol>
      ${statewide().length ? `<h2 class="lgl-h">Por toda Leonida</h2><ol class="lb-list">${order(statewide()).map(row).join("")}</ol>` : ""}</div>${card}</div>`;
    return wrap(`Boatos em ${r.name}`, body);
  };
  window.LEO_LOCAL_PAGES = () => RG().map((r) => ({ url: "leoogle.lnd/local/" + r.id, title: `O que está rolando em ${r.name} · boatos e notícias locais`,
    text: `${r.name} perto de mim aqui boatos rumores mistérios notícias locais lanchonete o que fazer investigar ${inRegion(r.name).map((m) => m.name + " " + (D().mysteries[m.id]?.place || "") + " " + (D().mysteries[m.id]?.teaser || "")).join(" ")}` }));
}

/* Hoje em Leonida + notificações: sorteia do conteúdo com fonte que já existe (boatos, números do mapa, personagens) */
{
  const HIDE = new Set(["tomas-caminos", "niko-bellic", "jimmy-de-santa"]);
  const fmt = (n) => Number(n).toLocaleString("pt-BR");
  const pools = () => {
    const D = window.LEO_LOCAL_DATA || { mysteries: {} }, P = window.LEO_POIS || { nums: [] }, L = window.LEO || { regions: [] };
    const rg = (k) => L.regions.find((r) => r.id === k || r.name === k);
    return {
      rumor: Object.values(D.mysteries).filter((m) => m.teaser && m.region).map((m) => ({ from: "Leoogle · Perto de você", head: m.place.charAt(0).toUpperCase() + m.place.slice(1), text: m.teaser, rid: rg(m.region)?.id, where: rg(m.region)?.name || m.region, arg: "leoogle.lnd/local/" + (rg(m.region)?.id || "") })),
      num: (P.nums || []).map(([n, t]) => ({ from: "Leoogle Maps", head: fmt(n) + " " + t, text: "Veja onde fica cada um no Leoogle Maps.", arg: "leoogle.lnd/maps" })),
      person: ((window.LEO_CAST || {}).people || []).filter((p) => !HIDE.has(p.id) && p.role && p.bio).map((p) => ({ from: "Leonidapedia", head: p.name, text: p.role, arg: "leonidapedia.lnd/personagens/" + p.id })),
    };
  };
  const at = (a, n) => a.length ? a[((n % a.length) + a.length) % a.length] : null;
  const dayN = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  window.LEO_TODAY = () => { const p = pools(), d = dayN(); return { rumor: at(p.rumor, d * 7), num: at(p.num, d * 3), person: at(p.person, d * 11) }; };
  window.LEO_BUZZ = (k = 3) => {
    const p = pools(), r = (a) => a[Math.floor(Math.random() * a.length)];
    const here = window.LEO_HERE?.get(), near = p.rumor.filter((x) => x.rid === here);
    const out = [r(near.length ? near : p.rumor), r(p.num), r(p.person), r(near.length > 1 ? near : p.rumor)].filter(Boolean);
    let gate = 0; try { gate = Object.keys(JSON.parse(localStorage.getItem("leo:gateQ") || "{}")).length; } catch { /* */ }
    if (gate) out.splice(1, 0, { from: "Notas", head: "Para conferir no jogo", text: `Você anotou ${gate} pergunta${gate > 1 ? "s" : ""} para responder quando passar pelo lugar.`, arg: "leoogle.lnd/local", app: "notes" });
    const u = window.LEO_UPD?.latest(); if (u && Date.now() - new Date(u.d + "T12:00:00") < 7 * 864e5) out.unshift({ from: "LeoNet", head: "Novidades da semana", text: u.t, arg: "leoogle.lnd/novidades" });
    return out.slice(0, k);
  };
}
