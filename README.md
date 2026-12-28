# Chýnické LARP akce

Informační web pro naše LARPy: termíny akcí, informace pro hráče, příběhy a fotky. LARP je hra, ve které účastníci naživo hrají své postavy.

Web tvoří obyčejné HTML, CSS a JavaScript, bez frameworku, backendu nebo buildu. Obsah upravíš přímo v souborech. Kořenový `index.html` přesměruje návštěvníka na hlavní stránku `kalendar-akci/index.html`.

[Otevřít web na GitHub Pages](https://burthgulash.github.io/Chynicky_LARP/kalendar-akci/index.html)

## První spuštění

1. Otevři složku repozitáře v editoru.
2. Spusť nad ní libovolný statický HTTP server, například rozšíření **Live Server ve VS Code**. Nic není potřeba instalovat přes npm ani sestavovat.
3. Na adrese svého serveru otevři `kalendar-akci/index.html`. Po úpravách stránku obnov, pokud to server nedělá automaticky.

HTML neotvírej dvojklikem jako `file://`, protože web používá JavaScriptové moduly. Interní odkazy zůstávají na adrese místního serveru. Kalendář, archiv a návody načítají písmo Roboto z místních souborů WOFF2 v [assets/fonts/roboto](assets/fonts/roboto/), kde je i jeho licence. Mapy a externí dokumenty potřebují internet. Místní server má vlastní uloženou volbu světlého či tmavého motivu, oddělenou od produkce.

## Který soubor upravit

| Co chceš změnit                                    | Kde začít                                                                                                                                                   |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Termín, název, místo nebo obrázek akce v kalendáři | `scripts/kalendar/kalendar-data.js`                                                                                                                         |
| Vzhled karet kalendáře, archivu a návodů           | `css/kalendar-akci.css`; HTML kalendáře tvoří `scripts/kalendar/generace-kalendare.js`                                                                      |
| Text konkrétní akce, pravidla, přihlášení          | Příslušné HTML v `Odehrane LARPy/` nebo `za-linii/`                                                                                                         |
| Seznam odehraných akcí                             | `Odehrane LARPy/Odehrane LARPy.html` — karty jsou ručně v HTML                                                                                              |
| O nás nebo příběhy                                 | `O nas/O nás.html`, `pribehy/pribehy.html`                                                                                                                  |
| Odkazy a položky společného menu                   | `scripts/generace-menu.js`                                                                                                                                  |
| Nadpis jedné stránky                               | Atributy jejího `<site-header>`                                                                                                                             |
| Společná hlavička a boční menu                     | `components/site-header.js`, `scripts/generace-menu.js`, `css/sdilene/menu/menu.css`                                                                        |
| Barvy a přepínání motivu                           | `css/sdilene/obecne-sdilene.css`, `scripts/light-modV2.js`                                                                                                  |
| Profily organizátorů v rozbalovacích oknech        | `components/organizator-popovers.js`                                                                                                                        |
| Seznam návodů                                      | `scripts/navody/navody-hlavni-data.js` — zatím rozpracované                                                                                                 |
| Katalog fotek, filtr a galerie na detailech akcí   | `scripts/galerie/foto-galerie-data.js`, `scripts/galerie/foto-galerie.js`; vzhled a lightbox: `css/sdilene/obrazky.css`, `scripts/galerie/foto-lightbox.js` |
| Obrázky a ikony                                    | `assets/`                                                                                                                                                   |

Rozdělení stylů a důvody jejich umístění popisuje [přehled CSS složek](css/css.md).

## Běžné úpravy

- **Akce:** pořadí karet určuje pořadí v `kalendar-data.js`. Archiv a detaily upravuj zvlášť v HTML; změna kalendáře je automaticky neupraví. U místa s mapou patří do `mapyLink` adresa `src` z kódu pro vložení mapy na Mapy.com.
- **Aktuální kalendář:** bez JavaScriptu zobrazí vysvětlení a odkaz na archiv. Se zapnutým JavaScriptem obsahuje Poslední ortel a vedle něj zástupnou kartu „Již brzy“ s otazníkem. Z Popelu Kalicha i Za linií už proběhly. Kalendář má v menu pouze hlavní odkaz bez podnabídky. Dokud je v poli `link` hodnota `#`, karta ukáže pod názvem „Detail se připravuje“. Totéž platí pro návody. Po doplnění cesty začne název odkazovat na detail a u akce s mapou se odkaz objeví i pod mapou.
- **Příběhy:** vyprávění v detailech akcí i na stránce Příběhy rozděl do odstavců `<p>`. Pro delší pasáž použij obal `.pribeh-text`, který drží čitelnou délku řádku. Nadpisy slouží pro názvy částí stránky.
- **Archiv:** stránka Odehrané LARPy obsahuje sedm karet včetně Návratu mocného, Z popelu kalicha a Za linií. Na detailech těchto tří akcí je u původního přihlášení text „Akce již proběhla.“ Stejných sedm akcí je v podnabídce archivu, včetně Přes hřebeny. Karty Návratu mocného a Za linií zatím používají otazník s `data-name="questionmark"`, který se přepíná podle motivu.
- **Organizátoři:** jméno v datech musí přesně odpovídat profilu v `organizator-popovers.js` a prvku `<organizator-popover name="…">` na stránce. Při prvním otevření profilu se stáhne WebP náhled široký 400 px ze složky `assets/O nás-img/nahledy/`. Na stránce O nás jsou v `srcset` náhled i původní portrét, aby prohlížeč mohl zvolit rozlišení podle velikosti karty a displeje. Vzhled oken určuje společný `obecne-sdilene.css`; pozadí i text přebírají barvy aktuálního motivu. Okno má nejvýše 600 px a na telefonu ponechá okraje, dlouhý obsah lze posouvat. Profil i mapu zavřeš křížkem v pravém horním rohu okna. V obou oknech funguje i Escape a klepnutí mimo okno. Ikona Close z Google Material Symbols je uložená v `assets/Ikony-img/close.svg`. [Licence ikony](assets/Ikony-img/close-LICENSE.txt)
- **Nová stránka:** vyjdi například z `pribehy/pribehy.html`, uprav obsah, nadpis a cesty. V HTML načti nejprve `components/site-header.js`, potom `scripts/obecny.js` a nakonec `scripts/light-modV2.js` jako modul. Tento modul motivu sám importuje `scripts/generace-menu.js`. Po přechodu klávesnicí z menu do obsahu se panel zavře. Při procházení odkazů klávesami Tab a Shift+Tab zůstává vybraný odkaz pod pevnou hlavičkou. Odkaz do menu nebo kalendáře se přidává ručně; zapojení hlavičky popisují [samostatné poznámky](docs/header-layout-notes.md).
- **[Fotogalerie](foto-galerie/foto-galerie.html)** je poslední odkaz v hlavním menu, hned za Odehranými LARPy. Rovnou zobrazí všechny zveřejněné snímky od nejnovější akce po nejstarší. Ikona vpravo od prvního nadpisu otevře na telefonu panel odspodu a na počítači nabídku zarovnanou k pravému okraji ikony. Zaškrtni jedno nebo více alb a potvrď výběr tlačítkem „Zobrazit fotky“. Číslo na tlačítku ukazuje počet snímků, číslo u ikony počet vybraných alb. Volba „Všechny akce“ nemění výběr „Fotky chaty a okolí“. Ty jsou ve filtru nahoře a v galerii na konci. Křížek, Escape nebo klepnutí mimo panel zavřou filtr bez použití změn.
- **Sdílení výběru** funguje zkopírováním adresy po potvrzení filtru. Například [Za linií a Ozvěny stínů 2](foto-galerie/foto-galerie.html?akce=ZL&akce=OS2) používají pro každé album jeden parametr `akce`. Zpět a Vpřed v prohlížeči přepínají mezi potvrzenými výběry. Výběr všech alb včetně chaty parametr odstraní. Galerie ignoruje neznámé kódy a opakované hodnoty. Pokud nerozpozná žádný kód, zobrazí všechna veřejná alba. Kódy už zveřejněných alb neměň, aby starší odkazy dál fungovaly.
- **Nové album** přidej do pole `alba` v [foto-galerie-data.js](scripts/galerie/foto-galerie-data.js) na správné místo podle data konání. Nejnovější akce patří na začátek. Z názvů a pořadí se sestaví filtr i nadpisy. Prázdná akce má ve filtru nulu a jde vybrat až po zveřejnění první fotky.
- **Fotografii** ulož do `assets/` a do `fotoGalerieZdroje` přidej záznam s kódem alba v `akce`. Cesty `src` a `original` jsou vůči `assets/`. Pro zobrazení široké 300 px připrav WebP náhled široký 600 px. Doplň jeho skutečné rozměry a stručný popis do `alt`. Zvětšení převezme stejný popis a otevře původní soubor. Hodnota `usedOnSite: false` ponechá fotku jen v katalogu.
- **Detail akce** s `data-gallery` a `data-akce` běžně ukáže veřejné fotky příslušného alba. Volitelné pole `detaily` u fotky určí vlastní seznam detailů. Prázdné pole ponechá snímek jen v přehledu. Fotky ubytování Per9 až Per13 mají `detaily: ["ZL", "PER"]`, takže je najdeš na obou detailech a ve společné galerii jen jednou v albu „Fotky chaty a okolí“ (`CHATA`). Na stránce načti pouze `foto-galerie.js`. Ten vykreslí náhledy a načte `foto-lightbox.js`, který vytvoří okno pro zvětšení.
- **Přednačítání v galerii:** nejprve se načte otevřená fotografie. Při dotykovém ovládání bez možnosti najetí kurzorem galerie připraví jeden další originál ve směru procházení. Po prvním otevření je to následující fotka. Rozhoduje hlavní způsob ovládání, takže pravidlo funguje i na telefonu otočeném na šířku. Na počítači s myší galerie připraví až tři originály na každou stranu.
- **Cesty:** relativní odkazy v HTML a kartách kalendáře či návodů vycházejí z HTML stránky, importy z JS souboru a `url(...)` z CSS souboru. Nové vlastní odkazy piš relativně a počítej s vnořenými složkami, diakritikou i velikostí písmen. Před přesunem nebo smazáním souboru vyhledej všechna použití.
- **Ikony motivu:** označ je atributem `data-name="název"`, bez společného ID. Při výměně ověř běžnou i světlou variantu `-light` v `assets/Ikony-img/`. Kalendář a návody označují otazník podle obrázku `questionmark.png`, nezávisle na textu karty. Obě varianty otazníku mají skutečný alfa kanál bez namalované šachovnice.

`LALOK/` obsahuje samostatné žertovné stránky, na které vedou odkazy z akcí. Nejde o vzor společné hlavičky. Katalog galerie je určený pro fotografie alb. Profilové portréty, ikony a ilustrace do něj nepatří. Data a HTML podnadpisů jsou autorský obsah repozitáře. Cizí nebo uživatelský vstup vyžaduje bezpečné vložení, protože renderery používají `innerHTML`.

## Co zlepšit a zjednodušit dál

Následující body jsou rozpracovaný obsah a známé nedostatky, nikoli hotové opravy:

- Doplnit skutečné údaje a detaily návodů; zatím používají „Zatím neuvedeno“ a odkaz `#`. `mista-akci/mista-akci.html` je prázdný soubor.

## Kontrola změn

Automatizované testy v repozitáři nejsou. Pro změněný JavaScript můžeš s volitelným Node.js 22+ použít `node --check cesta/k/souboru.js`; ověří jen syntaxi. Diff zkontroluj pomocí `git diff --check`.

Na místním serveru vyzkoušej změněnou stránku v úzkém i širokém okně a v obou motivech. U společných úprav zkontroluj také kalendář a vnořený detail akce. Podle zásahu ověř menu a klávesnici, přechod mezi stránkami, karty, mapy, profily nebo galerii a zvětšování fotek. Zkontroluj cíle odkazů, načtení obrázků a chyby v konzoli. V předání rozlišuj skutečně provedené kontroly od neověřených částí.

## Další dokumentace a publikování

- [Rozdělení CSS složek a souborů](css/css.md)
- [Podrobnosti společné hlavičky a menu](docs/header-layout-notes.md)
- [Měření komprese fotografií](docs/webp-compression.md)
- [Sloučení PR #49 a porovnání s produkcí](docs/pr-49-merge-overeni.md)
- [Ověření oprav profilů, archivu, fotografií a ikon](docs/ui-opravy-overeni.md)
- [Pokyny pro práci v repozitáři a pro AI](AGENTS.md)

Web je určený pro GitHub Pages pod `/Chynicky_LARP/` a publikuje přímo soubory bez buildu. Zdrojovou větev a složku ověř v **Settings → Pages**; vlastní nasazovací workflow tu není. Před publikováním zkontroluj hlavně cesty z vnořených stránek.

[LICENSE](LICENSE) obsahuje CC0 1.0 Universal. U převzatých ikon zachovej uvedené autory a licenční poznámky v HTML a skriptech.
