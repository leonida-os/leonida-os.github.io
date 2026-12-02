{
const esc = window.esc;
const R = (window.APP_RENDER = window.APP_RENDER || {});
const L = window.LEO, C = window.LEO_CASES || { cases: [], targets: [] };
const st = {
  get(k, d) { try { const v = localStorage.getItem("leo:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("leo:" + k, JSON.stringify(v)); } catch { /* */ } },
};
const art = () => window.LEO_ART;
const OS = () => window.OS;

/* ---------- Pessoas ---------- */
R.people = (body, win) => {
  body.innerHTML = `<div class="ppl"><div class="ppl-list"><h2 class="apph">Pessoas</h2><p class="sub">Apresentadas pela Rockstar em “Only in Leonida”.${window.LEO_MEDIA ? " Retratos oficiais © Rockstar Games." : ""}</p>${L.people.map((p) => `<button data-p="${p.id}"><span class="ppl-av">${art().avatar(p, 60, 60)}</span><b>${esc(p.name)}<small>${esc(p.role)}</small></b></button>`).join("")}</div><div class="ppl-card"></div></div>`;
  const card = body.querySelector(".ppl-card"), root = body.querySelector(".ppl");
  const show = (id) => {
    const p = L.people.find((x) => x.id === id) || L.people[0];
    body.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("on", b.dataset.p === p.id));
    const md = window.LEO_MEDIA?.people?.[p.id];
    card.innerHTML = `<button class="btn ppl-back">← Pessoas</button><div class="ppl-hero${md ? " md-ppl-hero" : ""}">${art().avatar(p, 640, 360)}</div>${md ? `<p class="md-ppl-cred">${esc(md.alt)}. ${window.LEO_MEDIA.creditLine(md)}</p>` : ""}<h2 class="apph">${esc(p.name)}</h2><p class="sub">${esc(p.role)}</p>${p.quote ? `<blockquote>“${esc(p.quote)}”</blockquote>` : ""}<p>${esc(p.bio)}</p>${p.voice ? `<p class="sub">Voz: ${esc(p.voice)} <span class="chip rep">Imprensa</span></p>` : ""}<div class="map-acts"><button class="btn hot" data-go="leonidapedia.lnd/personagens/${p.id}">Leonidapedia</button></div>${md ? "" : `<p class="ppl-note">Silhueta ilustrativa.</p>`}`;
    root.classList.add("detail");
  };
  body.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) show(b.dataset.p); if (e.target.closest(".ppl-back")) root.classList.remove("detail"); const go = e.target.closest("[data-go]"); if (go) OS().browse(go.dataset.go); });
  show(L.people[0].id); root.classList.remove("detail");
  return { back: () => { if (root.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { root.classList.remove("detail"); return true; } return false; } };
};

/* ---------- Notas ---------- */
/* Notas: as suas e as que já vieram no laptop (notes-seed.js). Busca, fixar no topo e endereços .lnd clicáveis. */
const OLD_N1 = "Coisas para ver:\n- Pôr do sol em Ocean Beach";
R.notes = (body) => {
  let notes = st.get("notes", null);
  const gone = new Set(st.get("notesGone", []));
  if (!notes) notes = [];
  notes = notes.filter((n) => !(n.id === "n1" && (n.b || "").startsWith(OLD_N1)));
  const seed = (window.LEO_NOTES_SEED?.() || []);
  for (const x of seed.slice().reverse()) if (!gone.has(x.id) && !notes.some((n) => n.id === x.id)) notes.unshift({ ...x, d: Date.now() });
  let sel = notes[0]?.id, F = "all", Q = "";
  body.innerHTML = `<div class="nt"><div class="nt-list"><div class="nt-h"><h2 class="apph">Notas</h2><button class="btn" data-new aria-label="Nova nota">${window.ICON.plus}</button></div>
    <input class="nt-q" type="search" placeholder="Buscar nas notas" aria-label="Buscar nas notas" autocomplete="off">
    <div class="nt-f" role="group" aria-label="Filtro">${[["all", "Todas"], ["mine", "Minhas"], ["laptop", "Do laptop"], ["pin", "Fixadas"]].map(([k, t]) => `<button data-f="${k}" class="${k === "all" ? "on" : ""}">${t}</button>`).join("")}</div>
    <div class="nt-items"></div></div>
    <div class="nt-ed"><div class="nt-tools"><button class="btn nt-back">← Notas</button><span class="sub" data-saved></span><span class="nt-sp"></span><button class="btn" data-pin aria-label="Fixar no topo" title="Fixar no topo">☆</button><button class="btn" data-del aria-label="Apagar nota">${window.ICON.trash}</button></div>
    <input id="nt-title" class="nt-t" aria-label="Título" placeholder="Título"><p class="nt-from" hidden></p><textarea id="nt-body" class="nt-b" aria-label="Texto da nota" placeholder="Escreva aqui…"></textarea><div class="nt-links" hidden></div></div></div>`;
  const $ = (q) => body.querySelector(q), root = $(".nt");
  const save = () => { st.set("notes", notes); $("[data-saved]").textContent = "Salvo neste aparelho"; };
  save(); $("[data-saved]").textContent = "";
  const norm = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const shown = () => notes.filter((n) => (F === "all" || (F === "mine" && n.f !== "laptop") || (F === "laptop" && n.f === "laptop") || (F === "pin" && n.pin)) && (!Q || norm(n.t + " " + n.b).includes(Q))).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0));
  const list = () => { const xs = shown(); $(".nt-items").innerHTML = xs.map((n) => `<button data-n="${n.id}" class="${n.id === sel ? "on" : ""}${n.f === "laptop" ? " lap" : ""}"><b>${n.pin ? "📌 " : ""}${esc(n.t || "Sem título")}</b><small>${n.f === "laptop" ? "veio no laptop" : new Date(n.d).toLocaleDateString("pt-BR")} · ${esc((n.b || "").split("\n").find((l) => l.trim()) || "").slice(0, 44)}</small></button>`).join("") || `<p class="empty">${Q ? "Nada com essa busca." : "Nenhuma nota aqui."}</p>`; };
  const links = (n) => { const us = [...new Set(((n?.b || "") + " " + (n?.t || "")).match(/\b[a-z0-9-]+\.lnd(?:\/[\w\-\/]*)?/gi) || [])]; const el = $(".nt-links"); el.hidden = !us.length; el.innerHTML = us.length ? "<span>Abrir:</span>" + us.map((u) => `<button data-go="${esc(u)}">${esc(u)}</button>`).join("") : ""; };
  const open = (id) => { sel = id; const n = notes.find((x) => x.id === id); $("#nt-title").value = n?.t || ""; $("#nt-body").value = n?.b || ""; $(".nt-ed").hidden = !n; const fr = $(".nt-from"); fr.hidden = n?.f !== "laptop"; fr.textContent = "Esta nota já estava no laptop quando ele chegou até você."; $("[data-pin]").textContent = n?.pin ? "★" : "☆"; $("[data-pin]").classList.toggle("on", !!n?.pin); links(n); list(); };
  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]"); if (b) { open(b.dataset.n); root.classList.add("detail"); }
    const fb = e.target.closest("[data-f]"); if (fb) { F = fb.dataset.f; body.querySelectorAll("[data-f]").forEach((x) => x.classList.toggle("on", x === fb)); list(); }
    if (e.target.closest("[data-new]")) { const n = { id: "n" + Date.now(), t: "", b: "", d: Date.now() }; notes.unshift(n); save(); open(n.id); root.classList.add("detail"); $("#nt-title").focus(); }
    if (e.target.closest("[data-pin]")) { const n = notes.find((x) => x.id === sel); if (n) { n.pin = !n.pin; save(); open(n.id); } }
    const go = e.target.closest(".nt-links [data-go]"); if (go) window.OS.browse(go.dataset.go);
    const del = e.target.closest("[data-del]");
    if (del) { if (del.dataset.sure) { const n = notes.find((x) => x.id === sel); if (n?.f === "laptop") { gone.add(n.id); st.set("notesGone", [...gone]); } notes = notes.filter((x) => x.id !== sel); save(); open(shown()[0]?.id); root.classList.remove("detail"); delete del.dataset.sure; del.innerHTML = window.ICON.trash; } else { del.dataset.sure = 1; del.textContent = "Apagar?"; setTimeout(() => { delete del.dataset.sure; del.innerHTML = window.ICON.trash; }, 2500); } }
    if (e.target.closest(".nt-back")) root.classList.remove("detail");
  });
  $(".nt-q").addEventListener("input", (e) => { Q = norm(e.target.value.trim()); list(); });
  const edit = () => { const n = notes.find((x) => x.id === sel); if (!n) return; n.t = $("#nt-title").value; n.b = $("#nt-body").value; n.d = Date.now(); save(); list(); links(n); };
  $("#nt-title").addEventListener("input", edit); $("#nt-body").addEventListener("input", edit);
  open(sel);
  return { create: () => body.querySelector("[data-new]").click(), back: () => { if (root.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { root.classList.remove("detail"); return true; } return false; } };
};

/* ---------- 100% ---------- */
R.progress = (body) => {
  const prog = st.get("progress", {});
  const groups = [...new Set(C.targets.map((t) => t.group))];
  const pct = () => { const done = C.targets.filter((t) => (prog[t.id] || 0) >= t.target).length; return [done, Math.round((C.targets.reduce((a, t) => a + Math.min(1, (prog[t.id] || 0) / t.target), 0) / C.targets.length) * 100)]; };
  const render = () => {
    const [done, p] = pct();
    body.innerHTML = `<div class="pg"><div class="pg-top"><div class="pg-ring" style="--p:${p}"><b>${p}%</b></div><div><h2 class="apph">Rumo aos 100%</h2><p class="sub">${done} de ${C.targets.length} metas completas. Metas do guia de 100% da PowerPyx; seu avanço fica salvo neste aparelho.</p></div></div>${groups.map((g) => `<h3 class="pg-g">${esc(g)}</h3><div class="pg-list">${C.targets.filter((t) => t.group === g).map((t) => { const v = prog[t.id] || 0, big = t.target > 1000, ok = v >= t.target; return `<div class="pg-row ${ok ? "ok" : ""}"><div class="pg-l"><b>${esc(t.title)}</b><small>${big ? "US$ " : ""}${v.toLocaleString("pt-BR")} / ${t.target.toLocaleString("pt-BR")}${t.total ? ` · total no jogo ${t.total}` : ""}</small><span class="pg-bar"><i style="width:${Math.min(100, (v / t.target) * 100)}%"></i></span></div><div class="pg-c"><button data-d="${t.id}" data-s="-${big ? 10000 : 1}" aria-label="Diminuir">−</button><button data-d="${t.id}" data-s="${big ? 10000 : 1}" aria-label="Aumentar">+</button><button data-d="${t.id}" data-s="max" aria-label="Marcar completo">✓</button></div></div>`; }).join("")}</div>`).join("")}</div>`;
  };
  body.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (!b) return; const t = C.targets.find((x) => x.id === b.dataset.d); const v = prog[t.id] || 0; prog[t.id] = b.dataset.s === "max" ? (v >= t.target ? 0 : t.target) : Math.max(0, Math.min(t.total || t.target * 10, v + +b.dataset.s)); st.set("progress", prog); const y = body.scrollTop; render(); body.scrollTop = y; window.OS.blip("tick"); });
  render();
};

/* ---------- Ajustes ---------- */
/* Papéis de parede oficiais (media.js). Se o app.js ainda não os conhece, pinta direto. */
const OFW = () => window.LEO_MEDIA?.walls || [];
const paintOfficial = () => { const w = OFW().find(([k]) => k === window.OS.prefs.wall); if (!w) return; document.querySelectorAll(".wall").forEach((el) => { if (!el.style.backgroundImage) el.style.backgroundImage = `url(${w[2]})`; }); };
window.addEventListener("load", () => setTimeout(() => { try { paintOfficial(); } catch { /* */ } }, 50));
/* Atalhos de teclado: fonte única (Ajustes e a Ajuda da Leonidapedia leem daqui). */
window.LEO_KEYS = [["Ctrl K", "Buscar no LEO OS"], ["Ctrl F", "Procurar na página"], ["Alt T · Alt X", "Nova aba · fechar aba"], ["Alt ⇧ T", "Reabrir aba fechada"], ["Alt L", "Ir para o endereço"], ["Alt &#96;", "Alternar apps"], ["Alt W", "Fechar janela"], ["Alt M · Esc", "Minimizar"], ["Alt ↑", "Maximizar / restaurar"], ["Alt ⇧ ← · Alt ⇧ →", "Encaixar à esquerda / direita"], ["Clique duplo no título", "Maximizar"], ["Arrastar para a borda", "Encaixar janela"]];
/* Passo a passo de instalação: mostra primeiro o do aparelho em uso; o outro fica recolhido */
const scrDiag = () => {
  const pr = (v) => { const d = document.createElement("div"); d.style.cssText = "position:fixed;left:0;top:0;width:1px;visibility:hidden;height:" + v; document.body.append(d); const h = Math.round(d.getBoundingClientRect().height); d.remove(); return h; };
  const vv = window.visualViewport, o = document.querySelector(".os")?.getBoundingClientRect(), dk = document.querySelector(".dock")?.getBoundingClientRect();
  return [`tela ${screen.width}×${screen.height}`, `janela ${innerWidth}×${innerHeight}`, `visual ${vv ? Math.round(vv.height) + " topo " + Math.round(vv.offsetTop) : "-"}`, `html ${document.documentElement.clientHeight}`,
    `svh ${pr("100svh")} dvh ${pr("100dvh")} lvh ${pr("100lvh")}`, `seguro topo ${pr("env(safe-area-inset-top)")} baixo ${pr("env(safe-area-inset-bottom)")}`,
    `os ${o ? Math.round(o.top) + "→" + Math.round(o.bottom) : "-"} dock ${dk ? Math.round(dk.top) + "→" + Math.round(dk.bottom) : "-"}`].join("\n");
};
const installHTML = () => {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  const standalone = window.LEO_INSTALLED;
  const framed = window.top !== window;
  const steps = {
    ios: ["iPhone e iPad (Safari)", ["Abra <b>leonida-os.github.io</b> no <b>Safari</b> (no Chrome do iPhone não funciona).", "Toque em <b>Compartilhar</b> <span class=\"set-ic\">⬆︎</span> na barra de baixo.", "Role a lista e toque em <b>Adicionar à Tela de Início</b>.", "Toque em <b>Adicionar</b>. Abra o LEO OS pelo ícone novo: ele abre em tela cheia, sem barras."]],
    android: ["Android (Chrome)", ["Abra <b>leonida-os.github.io</b> no <b>Chrome</b>.", "Toque no menu <span class=\"set-ic\">⋮</span> no canto de cima.", "Toque em <b>Instalar app</b> (ou <b>Adicionar à tela inicial</b>).", "Confirme. O LEO OS abre pelo ícone, em tela cheia."]],
  };
  const order = android ? ["android", "ios"] : ["ios", "android"];
  const block = (k, open) => `<details class="set-inst"${open ? " open" : ""}><summary>${steps[k][0]}</summary><ol>${steps[k][1].map((t) => `<li>${t}</li>`).join("")}</ol></details>`;
  const status = standalone ? `<p class="set-ok">✓ O LEO OS já está instalado neste aparelho.</p><details class="set-inst"><summary>Medidas da tela (se algo aparecer cortado)</summary><pre class="set-diag">${scrDiag()}</pre></details>`
    : framed ? `<p class="set-note">Para instalar, abra o site público: <b>leonida-os.github.io</b>. Daqui de dentro não dá.</p>`
    : window.LEO_INSTALL ? `<button class="btn hot" data-install>Instalar agora</button>` : "";
  return `<h3 id="set-instalar">Instalar no celular</h3><div class="set-grp set-instg"><p class="set-note">Instalado, o LEO OS abre como app, em tela cheia, ao lado do jogo.</p>${status}${order.map((k, i) => block(k, i === 0 && (ios || android))).join("")}</div>`;
};
R.settings = (body, win, arg) => {
  const P = window.OS.prefs;
  const render = () => {
    body.innerHTML = `<div class="set"><div class="set-id"><div class="boot-mark sm"><b>LEO</b><span>OS</span></div><p>Versão 6.0 “Mangue” · Palmetto Systems<br><span class="sub">Computação, do jeito de Leonida</span></p></div>
    <h3>Papel de parede</h3><div class="set-walls">${[["dynamic", "Céu ao vivo"], ["sunset", "Pôr do sol"]].map(([k, n]) => `<button data-wall="${k}" class="${P.wall === k ? "on" : ""}" aria-label="${n}"><span class="${k === "sunset" ? "sw-sun" : k === "dynamic" ? "sw-dyn" : ""}" style="${k !== "sunset" && k !== "dynamic" ? `background-image:url(${k}.jpg)` : ""}"></span>${n}</button>`).join("")}${OFW().map(([k, n, src]) => `<button data-wall="${k}" data-wsrc="${esc(src)}" class="${P.wall === k ? "on" : ""}" aria-label="${esc(n)} (imagem oficial)"><span style="background-image:url(${esc(src)})"></span>${esc(n)}</button>`).join("")}</div>${OFW().length ? `<p class="sub">As imagens são oficiais © Rockstar Games, em alta resolução.</p>` : ""}
    <h3>Som</h3><div class="set-grp"><label class="set-row"><span>Sons do sistema<small>Efeitos sintetizados ao abrir, fechar, notificar</small></span><input type="checkbox" role="switch" data-pref="sound" ${P.sound ? "checked" : ""}></label><label class="set-row set-vol"><span>Volume</span><input type="range" min="0" max="100" step="1" data-pref="vol" value="${Math.round((P.vol ?? 0.6) * 100)}" style="--v:${Math.round((P.vol ?? 0.6) * 100)}%" aria-label="Volume dos sons" ${P.sound ? "" : "disabled"}></label></div>
    <h3>Sistema</h3><div class="set-grp"><label class="set-row"><span>Não perturbe<small>Avisos vão direto para a central, sem som</small></span><input type="checkbox" role="switch" data-pref="dnd" ${P.dnd ? "checked" : ""}></label><label class="set-row"><span>Reduzir movimento<small>Desliga zoom de janelas e efeitos</small></span><input type="checkbox" role="switch" data-pref="still" ${P.still ? "checked" : ""}></label><label class="set-row"><span>Animação de inicialização</span><input type="checkbox" role="switch" data-pref="boot" ${P.boot ? "checked" : ""}></label><div class="set-row"><span>Posição das janelas<small>Cada app reabre onde você deixou</small></span><button class="btn sm" data-forget>Redefinir</button></div><div class="set-row"><span>Tela de bloqueio</span><button class="btn sm" data-lockos>Bloquear agora</button></div></div>
    ${installHTML()}
    <h3>Atalhos de teclado</h3><div class="set-grp set-keys">${window.LEO_KEYS.map(([k, t]) => `<div class="set-row"><span>${t}</span><kbd>${k}</kbd></div>`).join("")}</div>
    <h3>Seus dados</h3><button class="btn" data-wipe>Apagar meus dados</button>
    <h3>Sobre</h3><p class="set-legal"><b>Projeto de fã não oficial</b>, sem afiliação com a Rockstar Games; direitos, imagens e privacidade estão no aviso legal.</p><button class="btn hot" data-go="about.lnd">Aviso legal completo</button> <button class="btn" data-go="leonidapedia.lnd/fontes">Fontes</button></div>`;
  };
  body.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wall]"); if (w) { P.wall = w.dataset.wall; window.OS.savePrefs(); window.OS.applyWall(); paintOfficial(); render(); }
    const go = e.target.closest("[data-go]"); if (go) OS().browse(go.dataset.go);
    if (e.target.closest("[data-install]") && window.LEO_INSTALL) { window.LEO_INSTALL.prompt(); window.LEO_INSTALL.userChoice?.finally?.(() => { window.LEO_INSTALL = null; render(); }); }
    if (e.target.closest("[data-forget]")) { st.set("winpos", {}); OS().toast("Posições das janelas redefinidas"); }
    if (e.target.closest("[data-lockos]")) { OS().lock?.(); }
    const wp = e.target.closest("[data-wipe]"); if (wp) { if (wp.dataset.sure) { try { Object.keys(localStorage).filter((k) => k.startsWith("leo:")).forEach((k) => localStorage.removeItem(k)); } catch { /* */ } OS().toast("Dados apagados. Leonida esqueceu você."); render(); } else { wp.dataset.sure = 1; wp.textContent = "Toque de novo para confirmar"; } }
  });
  body.addEventListener("change", (e) => { const k = e.target.dataset.pref; if (!k) return; if (k === "vol") { P.vol = +e.target.value / 100; window.OS.savePrefs(); window.OS.blip("toast"); return; } P[k] = e.target.checked; window.OS.savePrefs(); if (k === "sound") { const v = body.querySelector("[data-pref=vol]"); if (v) v.disabled = !P.sound; if (P.sound) window.OS.blip("toast"); } else window.OS.blip("tick"); });
  body.addEventListener("input", (e) => { if (e.target.dataset.pref === "vol") e.target.style.setProperty("--v", e.target.value + "%"); });
  render();
  if (arg === "instalar") setTimeout(() => body.querySelector("#set-instalar")?.scrollIntoView({ block: "start" }), 80);
};
}
