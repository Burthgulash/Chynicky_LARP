# Zdroje a licence ikon

Stav ověření 1. prosince 2026. Tento přehled zachycuje doložené zdroje, podmínky a nevyjasněný původ jednotlivých obrázků.

## Google Material Symbols

- `assets/Ikony-img/close.svg` používá přesnou SVG křivku Google Material Symbols Outlined Close. [Původní SVG](https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/close/default/24px.svg)
- `assets/Ikony-img/favicon.svg` používá přesnou SVG křivku Google Material Symbols Outlined Swords. Projekt nastavuje barvu výplně na `#999999`. [Původní SVG](https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/swords/default/24px.svg)
- `assets/Ikony-img/mapicka-misto.svg` a shodný vložený SVG symbol v tlačítkách mapy na stránkách Za linií, Přes hřebeny, Návrat mocného a Z popelu kalicha pocházejí z Google Material Symbols Outlined Distance. Git uchovává původní jméno exportu `distance_24dp_999999_FILL0_wght400_GRAD0_opsz24.svg`. Aktuální export používá stejný tvar a část příkazů má jinak zapsanou. [Aktuální SVG od Googlu](https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/distance/default/24px.svg)
- Google uvádí pro ikony licenci [Apache License 2.0](https://github.com/google/material-design-icons/blob/master/LICENSE). Její kopie je v [Apache-2.0.txt](Apache-2.0.txt). Při distribuci je třeba přiložit text licence, zachovat příslušná oznámení a u změněných souborů uvést, že byly změněny.

## Font Awesome

- Šipka podnabídky v `scripts/generace-menu.js` má přesnou SVG křivku ikony Caret Down od Fonticons, Inc. Projekt ikonu vykresluje přímo v SVG a podle stavu mění její směr pomocí CSS. [Původní SVG Font Awesome Free 7](https://github.com/FortAwesome/Font-Awesome/blob/7.x/svgs/solid/caret-down.svg) · [Oficiální licence Font Awesome Free](https://fontawesome.com/license/free)
- Licence CC BY 4.0 vyžaduje odpovídající uvedení autora, odkazu na licenci a informace o úpravách. [Stažený text CC BY 4.0](CC-BY-4.0.txt) · [Oficiální znění](https://creativecommons.org/licenses/by/4.0/legalcode)

## Flaticon

| Soubory v `assets/Ikony-img/` | Zdroj a doklad shody |
| --- | --- |
| `jidlo-icon.webp`, `jidlo-icon-light.webp` | Restaurant, ID 685352, **Magnific** (dříve Freepik). Lens našel původní položku a maska kresby místní tmavé varianty se po převodu na shodné rozměry přesně shodla s katalogovým PNG. [Původní položka](https://www.flaticon.com/free-icon/restaurant_685352) · [Katalogové PNG](https://cdn-icons-png.flaticon.com/512/685/685352.png) · [Přejmenování Freepiku](https://www.magnific.com/freepik) |
| `popis-akce.png`, `popis-akce-light.png` | Edit, ID 1159633, **Kiranshastry**. Výsledek Lens má stejnou geometrii rámečku i tužky. Při srovnání masek kresby na 96 × 96 px vyšel přibližně čtyřprocentní rozdíl. Místní soubor má jinou velikost a mírně odlišné okraje tahů. [Původní položka](https://www.flaticon.com/free-icon/edit_1159633) · [Katalogové PNG](https://cdn-icons-png.flaticon.com/512/1159/1159633.png) |

Patičky několika detailů uvádějí Prettycons, Bercahicon, Vectors tank, Mayor icons, Kiranshastry a Freepic. Jména odpovídají profilům [Prettycons](https://www.flaticon.com/authors/prettycons), [Berkahicon](https://www.flaticon.com/authors/berkahicon), [Vectors Tank](https://www.flaticon.com/authors/vectors-tank), [Mayor Icons](https://www.flaticon.com/authors/mayor-icons) a [Kiranshastry](https://www.flaticon.com/authors/kiranshastry). „Bercahicon“ je pravděpodobně překlep, nikoliv potvrzené přiřazení konkrétního souboru. Profil Freepic a vazba ke konkrétním ikonám nebyly ověřeny.

U bezplatných ikon vyžaduje Flaticon viditelné uvedení autora a zdroje na webu. Podmínky omezují další distribuci a prodej samotných ikon. Rozsah oprávnění závisí na licenci získané při stažení. Přímé stažení společného PDF vrátilo HTTP 403. [Oficiální licenční certifikát](https://www.flaticon.com/license/license.pdf) · [Podmínky Flaticon](https://www.flaticon.com/legal)

## Vexels / Vector Open Stock

- `assets/Ikony-img/8d765905f010dba07042aec3cc8ba777-decorative-ornamented-divider.png` a `assets/Ikony-img/Odrazka-decorative.png` odpovídají stejné položce Vexels, Decorative Ornamented Divider, ID 130042. Reverzní vyhledávání Google Lens podle veřejné kopie obou obrázků našlo tuto položku a náhled má stejnou kresbu. Vexels uvádí značku Vector Open Stock a samostatného autora na stránce nepíše. [Původní položka](https://www.vexels.com/png-svg/preview/130042/decorative-ornamented-divider)
- Vexels uvádí Vector Open Stock mezi vlastními značkami. U bezplatné grafiky požaduje atribuci Vexels a zakazuje použití v šablonách a zboží. Historie projektu dokládá nahrání obrázků, ale neobsahuje doklad o konkrétní získané licenci nebo účtu. [Stažený výňatek pro bezplatnou grafiku](Vexels-Free-Graphics.txt) · [Oficiální podmínky Vexels](https://www.vexels.com/terms-and-conditions/)

## Výsledky hledání dalších rastrových souborů

Názvy bez cesty označují soubory v `assets/Ikony-img/`. Světlé a tmavé varianty jsou v jednom řádku, protože zachovávají kresbu. Při porovnání kandidátů byly použity PNG z katalogu Flaticon. Tabulka uvádí i vyloučené kandidáty, aby se stejné motivy nemusely znovu prověřovat.

| Soubory | Výsledek |
| --- | --- |
| `bagpack.png`, `bagpack-light.png` | Vzor místního batohu má dvě svislé přezky a roli na obou stranách. Zkoušené ikony [Freepik](https://www.flaticon.com/free-icon/backpack_546735), [Mayor Icons](https://www.flaticon.com/free-icon/backpack_9145963) a [smalllikeart](https://www.flaticon.com/free-icon/backpack_1496145) mají jiný tvar a rozmístění kapes. Přesná shoda chybí. |
| `cena.png`, `cena-light.png` | Lens našel podobné obrázky peněz. Zkoušené ikony mají jiné rozložení bankovek a mincí. [Nejbližší výsledek Lens](https://cdn-icons-png.flaticon.com/512/12035/12035462.png) |
| `hodiny.png`, `hodiny-light.png` | Nejbližší přesýpací hodiny z Lens mají jinou základnu a jiný tvar písku ve spodní komoře. [Porovnaný výsledek](https://www.flaticon.com/free-icon/hourglass_1067582) |
| `pin.png`, `pin-light.png` | Nejbližší varianta z Lens má menší kruhový otvor a ostrý hrot. Místní špendlík má širší otvor a oblý hrot. [Porovnané katalogové PNG](https://cdn-icons-png.flaticon.com/512/1237/1237707.png) |
| `questionmark.png`, `questionmark-light.png` | Lens z obou verzí vrátil generické obrysové otazníky, například [Question mark alternate](https://en.wikipedia.org/wiki/Question_mark). Přesnou shodu se nepodařilo potvrdit. Dokumentace zachycuje [místní odstranění šachovnicového pozadí u světlé varianty](../ui-opravy-overeni.md). |
| `warrior-transparent.png`, `warrior-transparent-light.png` | Jde o profil bojovníka s hřebenem na přilbě. Kredity u Ozvěn stínů 2 uvádějí několik jmen, ale dohledané položky se nepodařilo přiřadit ke kresbě. |
| `worker.png`, `worker-light.png` | Místní kresba ukazuje ramena, vázanku a čelní pohled pod helmou. V obraze z Lens se liší obrys a vnitřní detaily. [Porovnaný výsledek Technician with Helmet](https://www.flaticon.com/free-icon/technician-with-helmet_78952) |
| `Mesic-icon.webp`, `slunce-icon.webp` | Lens našel historizující tváře v katalozích Dreamstime, Adobe Stock, Vecteezy a VectorStock. Výsledky zobrazují podobné motivy s jinou kresbou. Git dokládá převod původních PNG na WebP. |
| `assets/Nav.panel/tri mece final final.png`, `assets/Nav.panel/tri mece final final-light.png` | Lens našel šablony a jiné obrysy mečů. Obrazová shoda pro trojici mečů se neobjevila. |

První pokusy o reverzní vyhledávání některých ikon zastavila stránka Googlu pro ověření provozu. Při dalším pokusu s kontrastními variantami většina výsledků vedla k podobným kresbám z různých katalogů. U souborů bez přesného přiřazení nepřebírej licenci z podobného výsledku. Pro potvrzení těchto souborů je potřeba přesná obrazová shoda, původní stránka stažení nebo doklad o získané licenci.

Tento soubor je evidence zdrojů. Současné uvedení autorů na webu nebylo v rámci této dokumentace měněno ani ověřeno jako dostatečné pro jednotlivé licence.
