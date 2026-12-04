import { data } from "./kalendar-data.js";
import { nazevKarty, odkazNaDetail } from "../odkaz-na-detail.js";

document.querySelector(".kalendar-akci2").innerHTML = data
  .map((event, index) => {
    const dates = event.datum
      .map((date) => `<p class="datum-left">${date}</p>`)
      .join("");
    const organizers = event.organizatori
      .map((name) =>
        name === "Již brzy"
          ? `<p class="organizatori-text">${name}</p>`
          : `<button class="organizatori-text" popovertarget="${name}">${name}</button>`,
      )
      .join("");
    const place =
      typeof event.misto === "string" ? event.misto : event.misto?.misto;
    const mapUrl = event.misto?.mapyLink;
    const placeId = `misto-${index}`;

    return `
    <div class="akce-container">
      <div class="akce-popis">
        ${nazevKarty(event.link, event.nazev)}
        <div class="datumy">
          <p class="datum-right">Datum :</p>
          <div class="moznost">${dates}</div>
        </div>
        ${
          place
            ? `
          <div class="misto">
            <p class="datum-right">Místo :</p>
            ${
              mapUrl
                ? `<button class="datum-left misto-btn" popovertarget="${placeId}">${place}</button>
                 <div class="popover" popover id="${placeId}">
                   <button type="button" class="zavrit-popover" popovertarget="${placeId}" popovertargetaction="hide" aria-label="Zavřít mapu" autofocus></button>
                   <h2>Místo</h2>
                   <div class="popover-obsah">
                     <p>${place}</p>
                     <iframe class="mini-map" src="${mapUrl}" title="Mapa místa ${place}" loading="lazy"></iframe>
                     ${odkazNaDetail(event.link, `Více info na stránce ${event.nazev}`)}
                   </div>
                 </div>`
                : `<p class="datum-left">${place}</p>`
            }
          </div>`
            : ""
        }
        <div class="organizatori">
          <p class="organizatori-text">Organizátoři :</p>
          ${organizers}
        </div>
      </div>
      <div class="akce-img">
        <img class="akce-obrazek" src="${event.obrazek}" alt="${event.nazev}"
          ${event.obrazek.endsWith("/questionmark.png") ? 'data-name="questionmark"' : ""}>
      </div>
    </div>`;
  })
  .join("");
