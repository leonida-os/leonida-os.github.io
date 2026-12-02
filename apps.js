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

/* ---------- Mapa ---------- */
const SPOTS = {
  "mount-kalaga": { x: 300, y: 120, rx: 210, ry: 62 },
  "port-gellhorn": { x: 160, y: 305, rx: 95, ry: 60 },
  ambrosia: { x: 355, y: 360, rx: 95, ry: 62 },
  grassrivers: { x: 420, y: 580, rx: 72, ry: 74 },
  "vice-city": { x: 534, y: 560, rx: 40, ry: 90 },
  "leonida-keys": { x: 390, y: 760, rx: 140, ry: 26 },
};
const LAND = "M48 52 C200 44 420 48 566 52 C574 120 566 170 580 240 C592 320 588 400 574 470 C562 540 552 600 534 660 C522 700 500 726 474 730 C446 732 428 712 414 684 C404 662 392 640 380 612 C370 590 352 566 340 540 C326 512 300 490 280 466 C256 438 222 420 196 392 C170 366 130 340 104 306 C80 276 58 244 52 200 C48 160 50 100 48 52 Z";
R.map = (body) => {
  const counts = {}; C.cases.forEach((c) => { const r = L.regions.find((x) => x.name === c.region); if (r) counts[r.id] = (counts[r.id] || 0) + 1; });
  let keys = ""; for (let i = 0; i < 14; i++) { const t = i / 13; keys += `<ellipse cx="${470 - t * 190}" cy="${742 + Math.sin(t * 3) * 18}" rx="${10 - t * 3}" ry="4" fill="#e9dcb8" stroke="#b9a77c"/>`; }
  body.innerHTML = `<div class="map"><div class="map-stage"><svg viewBox="0 0 640 820" role="img" aria-label="Mapa esquemático de Leonida">
    <defs><pattern id="sea" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11c5-4 6 4 11 0s6 4 11 0" stroke="#2a6f8f" stroke-width="1" fill="none" opacity=".5"/></pattern><linearGradient id="landg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6b4c"/><stop offset=".55" stop-color="#6e8a4e"/><stop offset="1" stop-color="#5d7b45"/></linearGradient></defs>
    <rect width="640" height="820" fill="#123b52"/><rect width="640" height="820" fill="url(#sea)"/>
    <path d="${LAND}" fill="#0c2a3a" transform="translate(6 8)"/><path d="${LAND}" fill="url(#landg)" stroke="#e9dcb8" stroke-width="3"/>
    <ellipse cx="398" cy="430" rx="34" ry="28" fill="#2f86a8" stroke="#bfe6f2" stroke-width="2"/><text x="398" y="476" class="mlbl sm">Lake Leonida</text>
    ${keys}
    <path d="M110 90 l26 -30 l26 30z M150 96 l30 -36 l30 36z M200 92 l24 -28 l24 28z" fill="#2c4a37"/>
    ${L.regions.map((r) => { const s = SPOTS[r.id]; return `<g class="mreg" data-r="${r.id}" tabindex="0" role="button" aria-label="${esc(r.name)}"><ellipse cx="${s.x}" cy="${s.y}" rx="${s.rx}" ry="${s.ry}"/><text x="${s.x}" y="${s.y + 4}" class="mlbl">${esc(r.name.toUpperCase())}</text>${counts[r.id] ? `<g transform="translate(${s.x + Math.min(s.rx - 10, 60)} ${s.y - Math.min(s.ry - 8, 30)})"><circle r="12" fill="#ff3d7f"/><text y="4" class="mcnt">${counts[r.id]}</text></g>` : ""}</g>`; }).join("")}
    <g transform="translate(590 760)"><circle r="22" fill="#0b0716" opacity=".6"/><path d="M0 -16 L6 0 L0 -4 L-6 0Z" fill="#ff3d7f"/><text y="16" class="mlbl sm">N</text></g>
  </svg><p class="map-note">Mapa esquemático, sem escala. Posições aproximadas a partir do material oficial e de relatos da imprensa. Os números indicam investigações documentadas.</p></div>
  <aside class="map-side" aria-live="polite"></aside></div>`;
  const side = body.querySelector(".map-side");
  const show = (id) => {
    const r = L.regions.find((x) => x.id === id);
    body.querySelectorAll(".mreg").forEach((g) => g.classList.toggle("on", g.dataset.r === id));
    if (!r) { side.innerHTML = `<h2 class="apph">Leonida</h2><p class="sub">Toque numa região do mapa.</p><div class="list">${L.regions.map((x) => `<button class="map-row" data-r="${x.id}"><span>${art().scene(x.id, 120, 70)}</span><b>${x.name}<small>${esc(x.tag)}</small></b></button>`).join("")}</div>`; return; }
    side.innerHTML = `<button class="btn map-back" data-r="">← Todas as regiões</button><div class="map-art">${art().scene(r.id, 400, 200)}</div><h2 class="apph">${r.name}</h2><p class="map-tag">${esc(r.tag)} <span class="chip off">Lema oficial</span></p><p>${esc(r.desc)}</p><p class="sub">Inspiração: ${esc(r.inspo)} · Condado: ${esc(r.county)}</p><div class="map-places">${r.places.map(([n, d]) => `<div><b>${esc(n)}</b><span>${esc(d)}</span></div>`).join("")}</div><div class="map-acts"><button class="btn hot" data-go="leonidapedia.lnd/regioes/${r.id}">Leonidapedia</button><button class="btn" data-go="visitleonida.lnd/${r.id}">Turismo</button>${counts[r.id] ? `<button class="btn" data-go="unknownfrequency.lnd/regiao/${r.id}">${counts[r.id]} investigações</button>` : ""}</div>`;
  };
  body.addEventListener("click", (e) => { const g = e.target.closest("[data-r]"); if (g) show(g.dataset.r); const go = e.target.closest("[data-go]"); if (go) OS().browse(go.dataset.go); });
  body.addEventListener("keydown", (e) => { const g = e.target.closest(".mreg"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); show(g.dataset.r); } });
  show(null);
  return { go: (id) => show(id) };
};

/* ---------- Pessoas ---------- */
R.people = (body, win) => {
  body.innerHTML = `<div class="ppl"><div class="ppl-list"><h2 class="apph">Pessoas</h2><p class="sub">Apresentadas pela Rockstar em “Only in Leonida”.</p>${L.people.map((p) => `<button data-p="${p.id}"><span class="ppl-av">${art().avatar(p, 60, 60)}</span><b>${esc(p.name)}<small>${esc(p.role)}</small></b></button>`).join("")}</div><div class="ppl-card"></div></div>`;
  const card = body.querySelector(".ppl-card"), root = body.querySelector(".ppl");
  const show = (id) => {
    const p = L.people.find((x) => x.id === id) || L.people[0];
    body.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("on", b.dataset.p === p.id));
    card.innerHTML = `<button class="btn ppl-back">← Pessoas</button><div class="ppl-hero">${art().avatar(p, 300, 220)}</div><h2 class="apph">${esc(p.name)}</h2><p class="sub">${esc(p.role)}</p>${p.quote ? `<blockquote>“${esc(p.quote)}”</blockquote>` : ""}<p>${esc(p.bio)}</p>${p.voice ? `<p class="sub">Voz: ${esc(p.voice)} <span class="chip rep">Imprensa</span></p>` : ""}<div class="map-acts"><button class="btn hot" data-go="leonidapedia.lnd/personagens/${p.id}">Leonidapedia</button><button class="btn" data-go="records.gov.lnd/${p.id}">Registro estadual</button></div><p class="ppl-note">Silhueta ilustrativa; nenhuma arte oficial é usada.</p>`;
    root.classList.add("detail");
  };
  body.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) show(b.dataset.p); if (e.target.closest(".ppl-back")) root.classList.remove("detail"); const go = e.target.closest("[data-go]"); if (go) OS().browse(go.dataset.go); });
  show(L.people[0].id); root.classList.remove("detail");
  return { back: () => { if (root.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { root.classList.remove("detail"); return true; } return false; } };
};

/* ---------- Rádio (música sintetizada) ---------- */
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const STATIONS = [
  { id: "sunset", name: "Sunset 88.7", genre: "Synthwave da orla", bpm: 100, grad: "linear-gradient(135deg,#ff3d7f,#ffc861)", prog: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], style: "synth",
    dj: ["Você está ouvindo Sunset 88.7, a rádio que toca enquanto você ignora o trânsito na ponte.", "Previsão: 31 graus, umidade de piscina. Fique hidratado, fique bronzeado, fique em silêncio.", "Este bloco é oferecido pela GatorGuard Seguros. Água não incluída.", "Pedido de ouvinte de Ocean Beach: “toca qualquer coisa, só não para”."] },
  { id: "swamp", name: "Swamp Static 101.3", genre: "Lo-fi de mangue", bpm: 74, grad: "linear-gradient(135deg,#19c9b6,#2d4a3a)", prog: [[62, 65, 69, 72], [55, 59, 62, 65], [60, 64, 67, 71], [57, 60, 64, 67]], style: "lofi",
    dj: ["Swamp Static. Batidas lentas para estudar, pescar ou esperar o aerobarco.", "Os jacarés não sabem que estão sendo ouvidos. Ou sabem.", "Patrocínio: Raspa & Lamenta. Alguém tem que ganhar."] },
  { id: "bayfront", name: "Bayfront 94.1", genre: "Latina de Little Cuba", bpm: 112, grad: "linear-gradient(135deg,#ff9a3c,#c2307a)", prog: [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]], style: "latin",
    dj: ["¡Bayfront 94.1! Direto de uma panadería com fila até Ambrosia.", "Se você está parado na Calle, abaixe o vidro e aumente o volume.", "Oferecimento: CondoQuest. Viva acima de tudo."] },
];
const TRACKS = ["Neon na Maré", "Ponte de Catalan", "Motel Sem Letreiro", "Duas da Manhã em Ocean Beach", "Açúcar Queimado", "Mangue Elétrico", "Flamingo de Plástico", "Última Balsa para as Keys"];
const ARTISTS = ["Os Flamingos Elétricos", "Maré Baixa", "Dupla Umidade", "Coral do Aerobarco", "DJ Furacão", "Lua sobre Gellhorn"];
let radio = null;
function radioEngine(stn, vol) {
  const c = window.ac(); if (!c) return null;
  const out = c.createGain(); out.gain.value = vol;
  const an = c.createAnalyser(); an.fftSize = 64;
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = stn.style === "lofi" ? 2200 : 7000;
  out.connect(lp).connect(an).connect(c.destination);
  const nb = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const tone = (type, f, t, dur, g, det = 0) => { const o = c.createOscillator(), v = c.createGain(); o.type = type; o.frequency.value = f; o.detune.value = det; v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + 0.01); v.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(v).connect(out); o.start(t); o.stop(t + dur + 0.05); };
  const noise = (t, dur, g, hp = 6000) => { const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(); s.buffer = nb; f.type = "highpass"; f.frequency.value = hp; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(v).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02); };
  const kick = (t, g = 0.5) => { const o = c.createOscillator(), v = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.25); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(v).connect(out); o.start(t); o.stop(t + 0.32); };
  const spb = 60 / stn.bpm / 4; let step = 0, next = c.currentTime + 0.08;
  const play = (s, t) => {
    const ch = stn.prog[Math.floor(s / 16) % stn.prog.length], i = s % 16;
    if (stn.style === "synth") {
      if (i === 0) ch.forEach((n) => { tone("sawtooth", mtof(n), t, spb * 16, 0.025, -8); tone("sawtooth", mtof(n), t, spb * 16, 0.025, 8); });
      if (i % 2 === 0) tone("sawtooth", mtof(ch[0] - 24), t, spb * 1.6, 0.09);
      tone("square", mtof(ch[i % ch.length] + (i % 8 < 4 ? 12 : 24)), t, spb * 0.9, 0.018);
      if (i % 4 === 0) kick(t); if (i === 4 || i === 12) noise(t, 0.18, 0.18, 1800); if (i % 2 === 1) noise(t, 0.04, 0.05);
    } else if (stn.style === "lofi") {
      const sw = i % 2 ? spb * 0.18 : 0;
      if (i === 0 || i === 8) ch.forEach((n, k) => tone("triangle", mtof(n), t + k * 0.012, spb * 8, 0.035, (Math.random() - 0.5) * 14));
      if (i === 0 || i === 10) kick(t, 0.45); if (i === 4 || i === 12) noise(t + sw, 0.12, 0.1, 2500); if (i % 2 === 0) noise(t + sw, 0.03, 0.03, 7000);
      if (i === 0 || i === 7) tone("sine", mtof(ch[0] - 24), t, spb * 5, 0.14);
      if (i === 6 || i === 14) tone("sine", mtof(ch[(i / 2) % ch.length] + 12), t + sw, spb * 3, 0.03);
      noise(t, spb, 0.004, 3000);
    } else {
      if ([0, 3, 6, 10, 12].includes(i)) tone("sine", 2400, t, 0.05, 0.05);
      if ([3, 6, 11, 14].includes(i)) tone("triangle", mtof(ch[[3, 6].includes(i) ? 0 : 2] - 24), t, spb * 2.5, 0.13);
      if (i % 2 === 0) tone("sine", mtof(ch[(i / 2) % ch.length] + 12), t, spb * 1.2, 0.05); if (i % 4 === 3) tone("sine", mtof(ch[1] + 24), t, spb, 0.03);
      if ([7, 8, 15].includes(i)) tone("sine", i === 15 ? 330 : 220, t, 0.12, 0.12); if (i === 0 || i === 8) kick(t, 0.3); noise(t, 0.03, 0.03, 8000);
    }
  };
  const timer = setInterval(() => { while (next < c.currentTime + 0.15) { play(step, next); next += spb; step++; } }, 25);
  return { an, set: (v) => (out.gain.value = v), stop: () => { clearInterval(timer); out.gain.setTargetAtTime(0, c.currentTime, 0.05); setTimeout(() => out.disconnect(), 300); } };
}
R.radio = (body) => {
  let cur = 0, vol = st.get("vol", 0.6), raf = 0, djT = 0;
  body.innerHTML = `<div class="rd"><div class="rd-face"><div class="rd-dial"><span data-freq></span><small data-genre></small></div><canvas class="rd-viz" aria-hidden="true"></canvas><p class="rd-now" data-now>Rádio desligado</p><p class="rd-dj" data-dj>Escolha uma estação e aperte o play.</p><div class="rd-ctl"><button class="rd-b" data-k="prev" aria-label="Estação anterior">${window.ICON.back}</button><button class="rd-b big" data-k="play" aria-label="Tocar">${window.ICON.play}</button><button class="rd-b" data-k="next" aria-label="Próxima estação">${window.ICON.fwd}</button></div><label class="rd-vol">Volume <input type="range" min="0" max="1" step="0.05" value="${vol}" data-vol></label></div><div class="rd-list">${STATIONS.map((s, i) => `<button data-s="${i}"><i style="background:${s.grad}"></i><b>${s.name}<small>${s.genre}</small></b></button>`).join("")}</div><p class="rd-note">Música original gerada em tempo real no seu aparelho. As estações reais de Leonida estão na ${`<button class="lnk" data-go="leonidapedia.lnd/radio">Leonidapedia</button>`}.</p></div>`;
  const $ = (s) => body.querySelector(s); const cv = $(".rd-viz"), g = cv.getContext("2d");
  const ui = () => { const s = STATIONS[cur]; $(".rd-face").style.background = s.grad; $("[data-freq]").textContent = s.name; $("[data-genre]").textContent = s.genre; body.querySelectorAll("[data-s]").forEach((b) => b.classList.toggle("on", +b.dataset.s === cur)); $('[data-k="play"]').innerHTML = radio ? window.ICON.pause : window.ICON.play; };
  const track = () => `Agora: “${TRACKS[Math.floor(Math.random() * TRACKS.length)]}” · ${ARTISTS[Math.floor(Math.random() * ARTISTS.length)]}`;
  const draw = () => { raf = requestAnimationFrame(draw); const W = (cv.width = cv.clientWidth * 2), H = (cv.height = cv.clientHeight * 2); g.clearRect(0, 0, W, H); if (!radio) return; const a = new Uint8Array(radio.an.frequencyBinCount); radio.an.getByteFrequencyData(a); const n = 24, bw = W / n; for (let i = 0; i < n; i++) { const h = (a[i] / 255) * H; g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(i * bw + 2, H - h, bw - 4, h); } };
  const start = () => { stop(false); radio = radioEngine(STATIONS[cur], vol); if (!radio) { OS().toast("Áudio indisponível neste navegador"); return; } $("[data-now]").textContent = track(); let k = 0; const s = STATIONS[cur]; $("[data-dj]").textContent = s.dj[0]; clearInterval(djT); djT = setInterval(() => { k++; $("[data-dj]").textContent = s.dj[k % s.dj.length]; if (k % 3 === 0) $("[data-now]").textContent = track(); }, 9000); ui(); };
  const stop = (redraw = true) => { if (radio) { radio.stop(); radio = null; } clearInterval(djT); if (redraw) { $("[data-now]").textContent = "Rádio desligado"; ui(); } };
  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"), s = e.target.closest("[data-s]"), go = e.target.closest("[data-go]");
    if (go) OS().browse(go.dataset.go);
    if (s) { cur = +s.dataset.s; start(); }
    if (!b) return;
    if (b.dataset.k === "play") radio ? stop() : start();
    if (b.dataset.k === "next") { cur = (cur + 1) % STATIONS.length; radio ? start() : ui(); }
    if (b.dataset.k === "prev") { cur = (cur + STATIONS.length - 1) % STATIONS.length; radio ? start() : ui(); }
  });
  $("[data-vol]").addEventListener("input", (e) => { vol = +e.target.value; st.set("vol", vol); radio?.set(vol); });
  ui(); draw();
  return { destroy: () => { stop(false); cancelAnimationFrame(raf); } };
};

/* ---------- Notas ---------- */
const SEED = [{ id: "n1", t: "Roteiro em Leonida", b: "Coisas para ver:\n- Pôr do sol em Ocean Beach\n- Panadería em Little Cuba\n- Aerobarco em Grassrivers (levar repelente)\n- Letreiro do Starlet Motel em Port Gellhorn\n- Trilha off-road em Mount Kalaga\n- Mudslide ao pôr do sol nas Keys", d: Date.now() }];
R.notes = (body) => {
  let notes = st.get("notes", SEED), sel = notes[0]?.id;
  body.innerHTML = `<div class="nt"><div class="nt-list"><div class="nt-h"><h2 class="apph">Notas</h2><button class="btn" data-new aria-label="Nova nota">${window.ICON.plus}</button></div><div class="nt-items"></div></div><div class="nt-ed"><div class="nt-tools"><button class="btn nt-back">← Notas</button><span class="sub" data-saved></span><button class="btn" data-del aria-label="Apagar nota">${window.ICON.trash}</button></div><input id="nt-title" class="nt-t" aria-label="Título" placeholder="Título"><textarea id="nt-body" class="nt-b" aria-label="Texto da nota" placeholder="Escreva aqui…"></textarea></div></div>`;
  const $ = (s) => body.querySelector(s), root = $(".nt");
  const save = () => { st.set("notes", notes); $("[data-saved]").textContent = "Salvo neste aparelho"; };
  const list = () => { $(".nt-items").innerHTML = notes.map((n) => `<button data-n="${n.id}" class="${n.id === sel ? "on" : ""}"><b>${esc(n.t || "Sem título")}</b><small>${new Date(n.d).toLocaleDateString("pt-BR")} · ${esc((n.b || "").split("\n")[0].slice(0, 40))}</small></button>`).join("") || `<p class="empty">Nenhuma nota.</p>`; };
  const open = (id) => { sel = id; const n = notes.find((x) => x.id === id); $("#nt-title").value = n?.t || ""; $("#nt-body").value = n?.b || ""; $(".nt-ed").hidden = !n; list(); };
  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]"); if (b) { open(b.dataset.n); root.classList.add("detail"); }
    if (e.target.closest("[data-new]")) { const n = { id: "n" + Date.now(), t: "", b: "", d: Date.now() }; notes.unshift(n); save(); open(n.id); root.classList.add("detail"); $("#nt-title").focus(); }
    const del = e.target.closest("[data-del]");
    if (del) { if (del.dataset.sure) { notes = notes.filter((n) => n.id !== sel); save(); open(notes[0]?.id); root.classList.remove("detail"); delete del.dataset.sure; del.innerHTML = window.ICON.trash; } else { del.dataset.sure = 1; del.textContent = "Apagar?"; setTimeout(() => { delete del.dataset.sure; del.innerHTML = window.ICON.trash; }, 2500); } }
    if (e.target.closest(".nt-back")) root.classList.remove("detail");
  });
  const edit = () => { const n = notes.find((x) => x.id === sel); if (!n) return; n.t = $("#nt-title").value; n.b = $("#nt-body").value; n.d = Date.now(); save(); list(); };
  $("#nt-title").addEventListener("input", edit); $("#nt-body").addEventListener("input", edit);
  open(sel);
  return { create: () => body.querySelector("[data-new]").click(), back: () => { if (root.classList.contains("detail") && matchMedia("(max-width:820px)").matches) { root.classList.remove("detail"); return true; } return false; } };
};

/* ---------- Fotos ---------- */
R.photos = (body) => {
  const items = [["motel.jpg", "Motel de beira de estrada", "Papel de parede original"], ["costa.jpg", "Píer na maré calma", "Papel de parede original"], ["brejo.jpg", "Caderno de campo no brejo", "Papel de parede original"], ["recorte.jpg", "Recepção vazia", "Ilustração original"], ...L.regions.map((r) => [null, r.name, "Cartão-postal ilustrado", r.id])];
  body.innerHTML = `<div class="ph"><h2 class="apph">Fotos</h2><p class="sub">Ilustrações originais geradas para o LEO OS. Não são imagens do jogo.</p><div class="ph-grid">${items.map((it, i) => `<button data-i="${i}">${it[0] ? `<img src="${it[0]}" alt="${esc(it[1])}" loading="lazy">` : art().scene(it[3], 300, 300)}<span>${esc(it[1])}</span></button>`).join("")}</div><div class="ph-box" hidden><button class="ph-x" aria-label="Fechar">${window.ICON.close}</button><button class="ph-nav l" aria-label="Anterior">${window.ICON.back}</button><div class="ph-img"></div><button class="ph-nav r" aria-label="Próxima">${window.ICON.fwd}</button><p class="ph-cap"></p></div></div>`;
  const box = body.querySelector(".ph-box"); let cur = 0;
  const show = (i) => { cur = (i + items.length) % items.length; const it = items[cur]; box.querySelector(".ph-img").innerHTML = it[0] ? `<img src="${it[0]}" alt="${esc(it[1])}">` : art().scene(it[3], 800, 500); box.querySelector(".ph-cap").textContent = `${it[1]} · ${it[2]}`; box.hidden = false; };
  body.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) show(+b.dataset.i); if (e.target.closest(".ph-x")) box.hidden = true; if (e.target.closest(".ph-nav.l")) show(cur - 1); if (e.target.closest(".ph-nav.r")) show(cur + 1); });
  body.addEventListener("keydown", (e) => { if (box.hidden) return; if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); if (e.key === "Escape") { e.stopPropagation(); box.hidden = true; } });
  return { back: () => { if (!box.hidden) { box.hidden = true; return true; } return false; } };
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
R.settings = (body) => {
  const P = window.OS.prefs;
  const render = () => {
    body.innerHTML = `<div class="set"><div class="set-id"><div class="boot-mark sm"><b>LEO</b><span>OS</span></div><p>Versão 6.0 “Mangue” · Palmetto Systems<br><span class="sub">Computação, do jeito de Leonida</span></p></div>
    <h3>Papel de parede</h3><div class="set-walls">${[["dynamic", "Céu ao vivo"], ["motel", "Motel"], ["costa", "Costa"], ["brejo", "Brejo"], ["sunset", "Pôr do sol"]].map(([k, n]) => `<button data-wall="${k}" class="${P.wall === k ? "on" : ""}" aria-label="${n}"><span class="${k === "sunset" ? "sw-sun" : k === "dynamic" ? "sw-dyn" : ""}" style="${k !== "sunset" && k !== "dynamic" ? `background-image:url(${k}.jpg)` : ""}"></span>${n}</button>`).join("")}</div>
    <h3>Sistema</h3><label class="set-row"><span>Sons do sistema</span><input type="checkbox" data-pref="sound" ${P.sound ? "checked" : ""}></label><label class="set-row"><span>Animação de inicialização</span><input type="checkbox" data-pref="boot" ${P.boot ? "checked" : ""}></label>
    <h3>Seus dados</h3><p class="sub">Notas, favoritos, progresso, pistas lidas e posts ficam só neste navegador.</p><button class="btn" data-wipe>Apagar meus dados</button>
    <h3>Sobre</h3><p class="set-legal"><b>Projeto de fã não oficial.</b> Sem afiliação com a Rockstar Games ou a Take-Two Interactive. Grand Theft Auto, GTA VI, Leonida e marcas relacionadas pertencem aos seus donos. Nenhum logotipo, arte ou captura do jogo é usado. Fatos com fonte na Leonidapedia; sátira original nos demais sites.</p><button class="btn hot" data-go="about.lnd">Aviso legal completo</button> <button class="btn" data-go="leonidapedia.lnd/fontes">Fontes</button></div>`;
  };
  body.addEventListener("click", (e) => {
    const w = e.target.closest("[data-wall]"); if (w) { P.wall = w.dataset.wall; window.OS.savePrefs(); window.OS.applyWall(); render(); }
    const go = e.target.closest("[data-go]"); if (go) OS().browse(go.dataset.go);
    const wp = e.target.closest("[data-wipe]"); if (wp) { if (wp.dataset.sure) { try { Object.keys(localStorage).filter((k) => k.startsWith("leo:")).forEach((k) => localStorage.removeItem(k)); } catch { /* */ } OS().toast("Dados apagados. Leonida esqueceu você."); render(); } else { wp.dataset.sure = 1; wp.textContent = "Toque de novo para confirmar"; } }
  });
  body.addEventListener("change", (e) => { const k = e.target.dataset.pref; if (k) { P[k] = e.target.checked; window.OS.savePrefs(); } });
  render();
};
}
