// Názvy a cesty v kartách pocházejí z autorských dat webu.
export function odkazNaDetail(url, text, trida = "") {
  if (!url || url === "#") return "";
  return `<a href="${url}" class="${trida}">${text}</a>`;
}

export function nazevKarty(url, nazev) {
  return (
    odkazNaDetail(url, nazev, "akce-tlacitko") ||
    `<div class="pripravovany-detail"><strong>${nazev}</strong><br><small>Detail se připravuje</small></div>`
  );
}
