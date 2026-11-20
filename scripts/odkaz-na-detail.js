// Názvy a cesty v kartách pocházejí z autorských dat webu.
export function odkazNaDetail(url, text, trida = "") {
  if (url === "#") {
    return `<button type="button" class="${trida}" onclick="alert('Detailní stránka zatím neexistuje.')">${text}</button>`;
  }
  return `<a href="${url}" class="${trida}">${text}</a>`;
}
