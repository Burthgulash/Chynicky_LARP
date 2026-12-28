import { alba, fotoGalerieData } from "./foto-galerie-data.js";
import { hideLightbox } from "./foto-lightbox.js";

const galerie = document.querySelector("[data-gallery]");
const verejneFotky = fotoGalerieData.filter((foto) => foto.usedOnSite);

// Data i popisky jsou autorský obsah tohoto repozitáře.
function nahledy(fotky, zacatek = 0) {
  return fotky
    .map(
      (foto, index) => `
        <a class="foto-link" href="${foto.original}" style="aspect-ratio: ${foto.width} / ${foto.height}">
            <img class="per-foto-obrazek" src="${foto.src}" alt="${foto.alt}"
                width="${foto.width}" height="${foto.height}"
                loading="${zacatek + index < 3 ? "eager" : "lazy"}" decoding="async">
        </a>
    `,
    )
    .join("");
}

function zobrazitAlba(vybranaAlba) {
  hideLightbox();
  let pocet = 0;
  galerie.innerHTML =
    vybranaAlba
      .map(({ nazev, fotky }) => {
        const obsah = nahledy(fotky, pocet);
        pocet += fotky.length;
        return `<section>
      <h2>${nazev}</h2>
      <div class="per-foto">${obsah}</div>
    </section>`;
      })
      .join("") || '<p role="status">Zatím tu nejsou žádné fotografie.</p>';
}

galerie.addEventListener(
  "load",
  (event) => {
    if (event.target.matches(".per-foto-obrazek")) {
      event.target.classList.add("is-loaded");
    }
  },
  true,
);

galerie.addEventListener(
  "error",
  (event) => {
    if (event.target.matches(".per-foto-obrazek")) {
      // Při chybě zobraz alt a ponech funkční odkaz na originál.
      event.target.classList.add("is-loaded");
    }
  },
  true,
);

const detail = galerie.dataset.akce;
if (detail) {
  const fotky = verejneFotky.filter((foto) =>
    (foto.detaily ?? [foto.akce]).includes(detail),
  );
  galerie.innerHTML = nahledy(fotky);
} else {
  const ovladani = document.querySelector(".filtr");
  const tlacitko = document.getElementById("otevrit-filtr");
  const odznak = tlacitko.querySelector("span");
  const panel = document.getElementById("filtr-fotek");
  const filtr = panel.querySelector("form");
  const volby = document.getElementById("filtr-akci");
  const vsechny = document.getElementById("vsechny-akce");
  const potvrdit = document.getElementById("filtrovat-fotky");
  const mobil = matchMedia(
    "(max-width: 640px), (pointer: coarse) and (max-height: 520px)",
  );
  const nabidka = alba.map(({ akce, nazev }) => ({
    akce,
    nazev,
    fotky: verejneFotky.filter((foto) => foto.akce === akce),
  }));
  const verejnaAlba = nabidka.filter((album) => album.fotky.length);

  volby.innerHTML = nabidka
    .map(
      ({ akce, nazev, fotky }) =>
        `<label><input type="checkbox" name="akce" value="${akce}" ${fotky.length ? "checked" : "disabled"}>
          ${nazev}<span>${fotky.length}</span></label>`,
    )
    .join("");
  const chata = volby.querySelector('input[value="CHATA"]');
  vsechny.closest("label").before(chata.closest("label"));
  const polickaAkci = volby.querySelectorAll("input:enabled");
  const policka = filtr.querySelectorAll('input[name="akce"]:enabled');

  function vybranaAlba() {
    const kody = new FormData(filtr).getAll("akce");
    return verejnaAlba.filter(({ akce }) => kody.includes(akce));
  }

  function aktualizovatVyber() {
    const vyber = vybranaAlba();
    const pocetAkci = volby.querySelectorAll("input:checked").length;
    vsechny.checked = pocetAkci === polickaAkci.length;
    vsechny.indeterminate = pocetAkci > 0 && !vsechny.checked;
    const pocet = vyber.reduce(
      (soucet, album) => soucet + album.fotky.length,
      0,
    );
    potvrdit.disabled = pocet === 0;
    potvrdit.textContent = pocet
      ? `Zobrazit fotky (${pocet})`
      : "Vyberte alespoň jednu akci";
  }

  function otevritPanel() {
    if (mobil.matches) panel.showModal();
    else panel.show();
    tlacitko.setAttribute("aria-expanded", "true");
  }

  tlacitko.addEventListener("click", () => {
    if (panel.open) return panel.close();
    // Po zavření bez potvrzení se obnoví naposledy použitý výběr.
    filtr.reset();
    aktualizovatVyber();
    otevritPanel();
  });
  panel
    .querySelector(".zavrit-popover")
    .addEventListener("click", () => panel.close());
  panel.addEventListener("close", () => {
    tlacitko.setAttribute("aria-expanded", String(panel.open));
  });
  mobil.addEventListener("change", () => {
    if (!panel.open) return;
    panel.close();
    otevritPanel();
  });
  // Kliknutí na pozadí modálního dialogu má jako cíl samotný dialog.
  document.addEventListener("click", (event) => {
    if (
      panel.open &&
      (event.target === panel || !ovladani.contains(event.target))
    )
      panel.close();
  });
  document.addEventListener("focusin", (event) => {
    if (panel.open && !ovladani.contains(event.target)) panel.close();
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobil.matches) panel.close();
  });

  filtr.addEventListener("change", (event) => {
    if (event.target === vsechny) {
      for (const policko of polickaAkci) policko.checked = vsechny.checked;
    }
    aktualizovatVyber();
  });

  function nacistVyberZAdresy() {
    const kody = new URLSearchParams(location.search).getAll("akce");
    const shody = verejnaAlba.filter(({ akce }) => kody.includes(akce));
    const vyber = shody.length ? shody : verejnaAlba;
    for (const policko of policka) {
      policko.defaultChecked = !shody.length || kody.includes(policko.value);
    }
    filtr.reset();
    aktualizovatVyber();
    odznak.hidden = vyber.length === policka.length;
    odznak.textContent = vyber.length;
    tlacitko.setAttribute(
      "aria-label",
      odznak.hidden
        ? "Filtrovat podle akce"
        : `Filtrovat podle akce, vybráno ${vyber.length} z ${policka.length}`,
    );
    panel.close();
    zobrazitAlba(vyber);
  }

  filtr.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = new URL(location.href);
    url.searchParams.delete("akce");
    const vyber = vybranaAlba();
    if (vyber.length !== policka.length) {
      for (const album of vyber) url.searchParams.append("akce", album.akce);
    }
    if (url.href === location.href) return panel.close();
    history.pushState(null, "", url);
    nacistVyberZAdresy();
  });
  window.addEventListener("popstate", nacistVyberZAdresy);
  ovladani.hidden = verejnaAlba.length === 0;
  nacistVyberZAdresy();
}
galerie.setAttribute("aria-busy", "false");
