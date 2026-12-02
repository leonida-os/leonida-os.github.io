/* Imagens oficiais de GTA VI (Rockstar Games), usadas em projeto de fã sem fins lucrativos,
   conforme a política da Rockstar para material dos jogos. Arquivos em media/, redimensionados. */
{
const OIL = "https://www.rockstargames.com/VI/only-in-leonida";
const GAL = "https://www.rockstargames.com/VI/launch-gallery";
const POLICY = "https://support.rockstargames.com/articles/115009494848/Policy-on-posting-copyrighted-Rockstar-Games-material";
const p = (id, page, pos, alt) => [id, { src: `media/people/${id}.jpg`, page, pos, alt }];
const r = (id, page, pos, alt) => [id, { src: `media/regions/${id}.jpg`, page, pos, alt }];
const g = (n, page, caption_pt) => ({ src: `media/gallery/${String(n).padStart(2, "0")}.jpg`, page, caption_pt });
const M = {
  credit: "© Rockstar Games",
  policy: POLICY,
  people: Object.fromEntries([
    p("lucia", GAL, "24% 32%", "Lucia Caminos apontando uma pistola"),
    p("jason", OIL, "46% 22%", "Jason Duval ao volante de um carro"),
    p("cal", OIL, "52% 18%", "Cal Hampton numa boia de flamingo na piscina"),
    p("boobie", OIL, "52% 30%", "Boobie Ike segurando um copo, num clube"),
    p("drequan", OIL, "56% 4%", "Dre'Quan Priest numa festa"),
    p("dimez", OIL, "42% 24%", "A dupla Real Dimez num estúdio"),
    p("raul", OIL, "58% 28%", "Raul Bautista ao telefone"),
    p("brian", OIL, "52% 22%", "Brian Heder na janela de uma picape"),
  ]),
  regions: Object.fromEntries([
    r("vice-city", GAL, "50% 55%", "Marina e horizonte de Vice City"),
    r("leonida-keys", OIL, "50% 50%", "Hidroavião sobre as ilhas das Leonida Keys"),
    r("grassrivers", OIL, "50% 60%", "Casas de palafita à beira d'água em Grassrivers"),
    r("port-gellhorn", OIL, "35% 50%", "Starlet Motel em Port Gellhorn ao anoitecer"),
    r("ambrosia", OIL, "50% 50%", "Motociclistas numa avenida de Ambrosia"),
    r("mount-kalaga", OIL, "50% 55%", "Caiaque num rio perto de uma ponte de ferro, em Mount Kalaga"),
  ]),
  /* Papéis de parede oficiais para Ajustes: [chave, nome, arquivo]. */
  walls: [
    ["of-vc", "Vice City", "media/walls/vc.jpg"],
    ["of-sign", "Letreiro", "media/walls/sign.jpg"],
    ["of-keys", "Keys", "media/walls/keys.jpg"],
    ["of-motel", "Starlet", "media/walls/motel.jpg"],
    ["of-ambrosia", "Ambrosia", "media/walls/ambrosia.jpg"],
    ["of-grass", "Grassrivers", "media/walls/grass.jpg"],
  ],
  gallery: [
    g(1, OIL, "Letreiro de Vice City ao entardecer, com um avião passando"),
    g(2, GAL, "Jason e Lucia mascarados, de armas em punho, num assalto"),
    g(3, OIL, "Vice City vista do alto num dia de sol"),
    g(4, GAL, "Jason, de arma na mão, e Lucia junto a um carro"),
    g(5, GAL, "Piscina de um resort de Vice City vista de cima"),
    g(6, OIL, "Mergulho entre corais e tartarugas nas Leonida Keys"),
    g(7, OIL, "Picapes e um helicóptero cruzando os alagados de Grassrivers"),
    g(8, GAL, "Posto de gasolina com letreiro de néon, à noite"),
    g(9, OIL, "Pôr do sol em Ambrosia, com torres de energia no horizonte"),
    g(10, OIL, "O clube Delights, em Port Gellhorn, à noite"),
    g(11, OIL, "Cânion e rodovia no Mount Kalaga National Park"),
    g(12, OIL, "Rua de Vice City com murais e um carro antigo"),
    g(13, OIL, "Lanchas e festa no mar das Leonida Keys"),
    g(14, OIL, "Vice City à noite, com a roda-gigante ao fundo"),
    g(15, GAL, "Fim de tarde sob uma árvore, com a cidade ao longe"),
    g(16, GAL, "Horizonte de Vice City iluminado à noite"),
  ],
};
/* <img> pronto para qualquer container; devolve "" se não houver mídia. */
M.img = (kind, id, opt = {}) => {
  const m = M[kind] && M[kind][id];
  if (!m) return "";
  const e = window.esc;
  const alt = opt.alt || m.alt || id;
  return `<img class="md-img${opt.cls ? " " + e(opt.cls) : ""}" src="${e(m.src)}" alt="${e(alt)}" title="${e(alt)} · ${e(M.credit)}" loading="lazy" decoding="async"${opt.w ? ` width="${+opt.w}" height="${+opt.h}"` : ""} style="object-position:${e(opt.pos || m.pos || "50% 50%")}">`;
};
/* Legenda de crédito com link para a página de origem. */
M.creditLine = (m) => m ? `<span class="md-credit">${window.esc(M.credit)} · <a href="${window.esc(m.page)}" target="_blank" rel="noopener noreferrer" class="xlink">fonte oficial</a></span>` : "";
window.LEO_MEDIA = M;
}
