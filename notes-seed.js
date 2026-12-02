/* Notas que já vêm no laptop (deixadas pelo Cal e pelo dono anterior). Só fatos com fonte no próprio sistema:
   rádio (gta.wiki via Leonidapedia), números e serviços (Leoogle Maps), lemas (site oficial), boatos (Leoogle · Perto de você).
   Sem spoiler. Funções: montadas na hora, com os dados já carregados. */
window.LEO_NOTES_SEED = () => {
  const P = window.LEO_POIS || { nums: [], cats: {} }, D = window.LEO_LOCAL_DATA || { mysteries: {} }, L = window.LEO || { regions: [] };
  const fmt = (n) => Number(n).toLocaleString("pt-BR");
  const pick = ["marb", "farol", "a-ovni", "c001", "kirk", "b012", "c014", "e-trinity"].map((id) => D.mysteries[id]).filter(Boolean);
  /* contagens saem da lista de pontos do Leoogle Maps (map-pois.js) */
  const count = (k) => (P.list || []).filter((x) => x[0] === k).length;
  const svc = (k, label, unit) => { const n = count(k), tip = P.cats[k]?.[4] || ""; return `- ${label}: ${n ? n + (unit ? " " + unit : "") + "." : "veja no mapa."}${tip ? " " + tip : ""}`; };
  return [
    { id: "s-leiame", f: "laptop", pin: true, t: "LEIA-ME (Cal)", b: `Se você está lendo isso, o laptop é seu agora. Eu só ativei o sistema e passei fita na câmera. De nada.

Regras da casa:
- Nunca aceite atualização automática.
- Tudo começa no Leoogle (leoogle.lnd). Toque em "Perto de você" e escolha onde você está.
- Site pediu algo que só dá pra ver no lugar? Aperte "Anotar" e a pergunta vem parar aqui nas Notas.
- Atalhos de teclado: Ajustes › Atalhos de teclado (ou leonidapedia.lnd/ajuda).
- Mapa é no leoogle.lnd/maps. Troféus no clubeplatina.lnd.

E se tudo na internet fosse verdade? Pensa nisso.` },
    { id: "s-radio", f: "laptop", t: "Rádios (e as escondidas)", b: `Tem estação que não aparece no dial até você fazer por merecer. A lista inteira, com as escondidas e como liberar cada uma: leonidapedia.lnd/radio` },
    { id: "s-boatos", f: "laptop", t: "Coisas que ouvi no balcão", b: `Anotei pra conferir um dia. Ninguém me contou o final de nada, então sem spoiler.

${pick.map((m) => `• ${m.place}: ${m.teaser}`).join("\n\n")}

Pra puxar o fio: leoogle.lnd/local` },
    { id: "s-servicos", f: "laptop", t: "Onde resolver a vida", b: `${svc("ammunation", "Ammu-Nation", "lojas")}
${svc("paynspray", "Pay 'n' Spray", "")} Pintar o carro ajuda a despistar a polícia.
${svc("modshop", "Oficinas", "")} Cada uma é especializada num tipo de veículo.
- Roupas: lojas da mesma marca têm o mesmo estoque. Basta visitar uma de cada marca.

A lista completa, com a área de cada uma, está no Leoogle Maps › Explorar Leonida (leoogle.lnd/maps).` },
    { id: "s-numeros", f: "laptop", t: "Leonida em números (pra ganhar discussão no bar)", b: `${(P.nums || []).map(([n, t]) => `${fmt(n)} ${t}`).join("\n")}

Fonte: guias citados no Leoogle Maps.` },
    { id: "s-lemas", f: "laptop", t: "Lemas das regiões", b: `${(L.regions || []).map((r) => `${r.name}: "${r.tag}"`).join("\n")}

E o estado inteiro se vende como "The Goodtime State", com o Macca: um jacaré cor-de-rosa de óculos escuros. Ele tem até desenho animado na WEAZEL, o Macca & Friends, com um caranguejo senhorio e o Chunkee, o peixe-boi.` },
    { id: "s-wifi", f: "laptop", t: "Wi-Fi", b: `Rede: a do vizinho
Senha: o Cal disse que é melhor eu não saber.` },
  ];
};
