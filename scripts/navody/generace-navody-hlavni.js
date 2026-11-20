import { data } from "./navody-hlavni-data.js";
import { odkazNaDetail } from "../odkaz-na-detail.js";

document.querySelector(".kalendar-akci2").innerHTML = data.map((item) => `
  <div class="akce-container">
    <div class="akce-popis">
      ${odkazNaDetail(item.link, item.nazev, "akce-tlacitko")}
      <div class="datumy">
        <p class="datum-right">Přibližné náklady :</p>
        <div class="moznost">
          <p class="datum-left">${item.naklady}</p>
        </div>
      </div>
      <div class="organizatori">
        <p class="organizatori-text">Doba výroby:</p>
        <p class="organizatori-text">${item.dobaVyroby}</p>
      </div>
    </div>
    <div class="akce-img">
      <img class="akce-obrazek" src="${item.obrazek}" alt="${item.nazev}"
        ${item.obrazek.endsWith("/questionmark.png") ? 'data-name="questionmark"' : ""}>
    </div>
  </div>`).join("");
