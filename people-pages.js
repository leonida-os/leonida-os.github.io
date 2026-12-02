/* Leonidapedia · todos os personagens (window.LEO_CAST): uma página por personagem e a lista completa por grupo.
   Substitui o antigo app Pessoas. Carregar depois de data4.js. */
{
const P = window.LEO_PEDIA, L = window.LEO, CAST = window.LEO_CAST;
if (P && L && CAST) {
const { reg, lk, spoil } = P, esc = window.esc;
const p = (...xs) => `<p>${xs.join(" ")}</p>`;
const MAIN = new Set(L.people.map((x) => x.id));
const people = CAST.people.filter((x) => !MAIN.has(x.id));
const byId = Object.fromEntries(people.map((x) => [x.id, x]));
const CI = (id) => (window.LEO_CAST_IMG || {})[id];
/* personagens-surpresa: existir já é spoiler */
const SURPRISE = new Set(["tomas-caminos", "niko-bellic", "jimmy-de-santa"]);
const GROUPS = ["Família e próximos", "Contatos e missões", "Atividades paralelas", "Antagonistas", "Estranhos e figuras locais", "Polícia e governo", "Mídia e música", "Outros"];
const urls = (src) => (src || []).map(([n, u]) => { if (P.REFT && typeof P.REFT === "object" && !P.REFT[u]) P.REFT[u] = n; return u; });
const name = (id) => (byId[id] ? byId[id].name : L.people.find((x) => x.id === id)?.name) || id;
const hue = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const initials = (n) => n.replace(/["“”(][^"“”)]*["“”)]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

people.forEach((x) => reg("personagens/" + x.id, { title: x.name, cats: ["Personagens de GTA VI", x.group], text: [x.role, x.bio, x.actor, x.where, x.group].filter(Boolean).join(" ") }, ({ r }) => {
  const R = () => r(urls(x.src));
  const mysts = (x.lcf || []).map((id) => { const m = window.LEO_TRAIL?.myst?.(id); return m ? `<a data-href="${esc(window.LEO_TRAIL.url(id))}" href="#">${esc(m.name)}</a>` : ""; }).filter(Boolean);
  return {
    title: x.name, sub: "personagem de Grand Theft Auto VI",
    ib: { title: esc(x.name), color: `hsl(${hue(x.id)} 45% 30%)`, img: CI(x.id) ? `<img class="ppl-photo" src="media/cast/${x.id}.webp" alt="${esc(x.name)}" width="${CI(x.id)[1]}" height="${CI(x.id)[2]}" loading="lazy" decoding="async">` : `<div class="pd-ib-svg ppl-ini" style="--h:${hue(x.id)}">${esc(initials(x.name))}</div>`, cap: CI(x.id) ? `© Rockstar Games · imagem via <a href="${esc(CI(x.id)[0])}" target="_blank" rel="noopener noreferrer" class="xlink">GTA Wiki</a>` : "",
      rows: [["Papel", esc(x.role)], ["Grupo", esc(x.group)], x.where ? ["Onde", esc(x.where)] : null, x.chapter ? ["Aparece", esc(x.chapter)] : null, x.actor ? ["Interpretação", esc(x.actor)] : null].filter(Boolean) },
    lead: SURPRISE.has(x.id) ? spoil("quem é este personagem", p(`<b>${esc(x.name)}</b>: ${esc(x.bio)}${R()}`)) : p(`<b>${esc(x.name)}</b>: ${esc(x.bio)}${R()}`) + (x.single ? p(`<i>Só uma fonte confirma este verbete até agora.</i>`) : ""),
    secs: [
      x.spoiler ? { h: "Papel na história", html: spoil(`o destino de ${esc(x.name)}`, p(esc(x.spoiler) + R())) } : null,
      (x.related || []).length ? { h: "Ligações", html: `<ul>${x.related.map((id) => `<li>${lk("personagens/" + id, esc(name(id)))}</li>`).join("")}</ul>` } : null,
      mysts.length ? { h: "Mistérios ligados", html: p(`Este personagem aparece em: ${mysts.join(", ")}.`) } : null,
    ].filter(Boolean),
    see: ["personagens", "elenco"],
  };
}));

/* lista completa por grupo: substitui a antiga lista de secundários (sem conteúdo repetido) */
const listHtml = () => GROUPS.map((g) => { const xs = people.filter((x) => x.group === g && !SURPRISE.has(x.id)).sort((a, b) => a.name.localeCompare(b.name)); return xs.length ? `<h2 id="g-${g.replace(/\W+/g, "-")}">${esc(g)} · ${xs.length}</h2><ul class="ppl-all">${xs.map((x) => `<li>${CI(x.id) ? `<img class="ppl-th" src="media/cast/${x.id}.webp" alt="" loading="lazy" decoding="async">` : `<span class="ppl-th ppl-ini" style="--h:${hue(x.id)}">${esc(initials(x.name))}</span>`}${lk("personagens/" + x.id, `<b>${esc(x.name)}</b>`)}<small>${esc(x.role)}${x.where ? " · " + esc(x.where) : ""}</small></li>`).join("")}</ul>` : ""; }).join("") + spoil("personagens-surpresa da história", `<ul class="ppl-all">${people.filter((x) => SURPRISE.has(x.id)).map((x) => `<li>${CI(x.id) ? `<img class="ppl-th" src="media/cast/${x.id}.webp" alt="" loading="lazy" decoding="async">` : `<span class="ppl-th ppl-ini" style="--h:${hue(x.id)}">${esc(initials(x.name))}</span>`}${lk("personagens/" + x.id, `<b>${esc(x.name)}</b>`)}<small>${esc(x.role)}</small></li>`).join("")}</ul>`);
const prev = P.ART.personagens?.fn;
reg("personagens", { title: "Personagens de GTA VI", cats: ["Personagens de GTA VI"], text: "personagens protagonistas pessoas contatos quem é " + people.map((x) => x.name + " " + x.role).join(" ") }, (ctx) => {
  const a = prev ? prev(ctx) : { title: "Personagens de GTA VI", secs: [] };
  const secs = (a.secs || []).filter((s) => s && s.h !== "Outros personagens");
  secs.push({ h: `Todos os personagens · ${people.length + L.people.length}`, html: p(`Além dos oito principais, estes são os personagens com fonte publicada. Detalhes da trama ficam escondidos em cada página.`) + listHtml() });
  return { ...a, secs };
});
reg("personagens-secundarios", { title: "Personagens secundários de GTA VI", cats: ["Personagens de GTA VI"], text: "" }, () => ({
  title: "Personagens secundários de GTA VI", sub: "redirecionamento",
  lead: p(`A lista de personagens secundários agora fica em ${lk("personagens", "Personagens de GTA VI")}, separada por grupo, com uma página para cada um.`),
  secs: [], see: ["personagens", "elenco"],
}));
}
}
