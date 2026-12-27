# Ověření fotogalerie — 27. 12. 2026

## Filtr pod ikonou

V Chromiu při rozměrech 390 × 844 px začínala první fotka 170 px od horního okraje. Ikona sdílela řádek s nadpisem. Klepnutí otevřelo spodní panel. Při dotykové emulaci 844 × 390 px šlo posouvat seznam akcí i zavřít panel klepnutím mimo něj.

První nadpis zůstal uprostřed a ikona vpravo u okraje řady náhledů. Na počítači se pravý okraj nabídky zarovnal s pravým okrajem ikony. Po sjednocení vzhledu s webem se při šířkách 320, 390 a 1440 px v obou motivech zobrazilo písmo Times New Roman a šedá tlačítka se zaoblením 5 px. Stránka vodorovně nepřetékala. Vysunutí mobilního panelu trvalo 120 ms.

Opětovné kliknutí na ikonu na počítači, křížek, Escape i kliknutí mimo nabídku ji zavřely bez použití rozpracovaných změn. Při zúžení a opětovném rozšíření okna se rozpracovaný výběr zachoval.

## Sdílení výběru v adrese

Po zrušení všech voleb nešlo potvrdit prázdný výběr. Po potvrzení Ozvěn stínů 2 se v adrese objevilo `?akce=OS2`, galerie zobrazila 29 snímků a u ikony číslo 1. Po přidání Za linií se adresa změnila na `?akce=ZL&akce=OS2` a zobrazilo se 33 snímků a číslo 2.

Zpět a Vpřed obnovily fotky i zaškrtnuté volby bez nového načtení stránky. Stejný výběr fungoval po obnovení i přímém otevření odkazu. Zavření bez potvrzení adresu nezměnilo a opakované potvrzení stejného výběru nepřidalo záznam do historie. Volba všech akcí odstranila parametry `akce` a zachovala ostatní parametry i část za `#`.

Opakované a neznámé kódy nepřidaly fotky navíc. Samotný neznámý kód zobrazil všech 57 fotek. Na detailu Přes hřebeny zůstalo i s `?akce=OS2` pět původních snímků.

## Původní rozbalený filtr před úpravou

Na místním HTTP serveru při šířkách 320 a 1440 px v obou motivech se po otevření galerie zobrazilo pět zaškrtnutých alb v pořadí Za linií (4), Přes hřebeny (5), Ozvěny stínů 2 (29), Ozvěny stínů 1 (18) a Hraniční tvrz (1). První tři náhledy měly `loading="eager"`. Po posunutí na konec stránky bylo načteno všech 57 fotek bez vodorovného přetékání.

Po zrušení všech voleb a potvrzení tlačítkem „Filtrovat“ se objevila výzva k výběru. Samotné Za linií zobrazilo 4 snímky, s Přes hřebeny 9 a po obnovení všech akcí opět 57. Při výběru Za linií a Hraniční tvrze přešla v Chromiu 161 šipka z poslední zvětšené fotky prvního alba rovnou na snímek z druhého. Klávesa Escape zavřela okno a fokus se vrátil na původní odkaz.

Na detailu Za linií se z katalogu načetlo původních osm snímků Per6 až Per13 ve stejném pořadí, se stejnými popisy a odkazy. Přes hřebeny zachovalo pět fotek, obě Ozvěny stínů 17 a 29. Přes HTTP se podařilo načíst a dekódovat i všech 62 dvojic náhledů a originálů včetně pěti neveřejných záznamů. Rozměry náhledů souhlasily s katalogem.

# Ověření oprav rozhraní — 10. 11. 2026

## Změny

- Profily používají společný styl v css/sdilene/obecne-sdilene.css, pozadí --bg-accent-clr a text --text-clr. Šířka je nejvýše 600 px a jinak dostupná šířka minus okraje. Dlouhý obsah se posouvá, fotografie je omezena velikostí okna. Oprava platí pro všechny stránky s organizator-popover.
- Archiv má sedm akcí. Doplněný Návrat mocného má krátkou anotaci odvozenou ze stávajícího detailu a tematický otazník. Menu nově obsahuje Přes hřebeny; množina jeho sedmi akcí odpovídá archivu.
- Osm původních fotek Za linií má odkazy na JPEG originály a používá existující lightbox. HTML obsahuje data-gallery, odkazy .foto-link a rezervaci poměru stran 4:3. Stávající katalog galerie ani usedOnSite se nemění. Nepoužitý Kvidův popover a import jeho komponenty byly z této stránky odstraněné.
- questionmark-light.png má skutečný alfa kanál místo namalované šachovnice. Tmavá varianta questionmark.png již skutečnou průhlednost měla a zůstala zachovaná. Otazník v sekci Vaše nápady na Přes hřebeny se nyní také přepíná podle motivu.

## Skutečně provedené kontroly

Místní HTTP náhled: http://127.0.0.1:8777/. Prohlížeč Chrome. Původní server na portu 8766 zobrazoval starý obsah, proto se výsledky opravené verze ověřovaly až na novém serveru z explicitně určené složky repozitáře.

- Kalendář, archiv, návody a Přes hřebeny zkontrolovány při šířkách 320 a 1440 px v obou motivech; bez vodorovného přetékání. Všechny tematické otazníky načetly správnou variantu.
- Kvidův profil při šířce 320 px měl šířku 273 px (prostor zúžený také systémovým posuvníkem), při 1440 px měl 600 px; bez vodorovného přetékání uvnitř profilu. Světlý motiv: černý text a rgb(235,235,235) pozadí. Tmavý motiv: bílý text a rgb(26,26,26) pozadí. Při šířce 390 px měl profil 358 px a byl ověřen i snímkem.
- Profil na vnořené stránce Z popelu kalicha otevřen v obou motivech; stejný společný styl a zachovaná volba motivu při navigaci. Escape profil zavřel.
- Menu otevřeno klávesnicí, podnabídka obsahuje všech sedm akcí. Otevřené menu zachovalo stav při změně šířky. Odkaz Přes hřebeny skutečně otevřel správný detail s pěti fotkami.
- Archiv vykreslil sedm karet a dvě tematické zástupné ikony. Nový odkaz Návrat mocného skutečně otevřel odpovídající detail.
- Všech osm fotek Za linií otevřeno v lightboxu: Per6.jpg až Per13.jpg, všechny se dekódovaly v šířce 1600 px. Šipka vpravo přešla z Per6 na Per7; Shift+Tab z prvního tlačítka přešel na poslední, Escape zavřel dialog a vrátil fokus na původní odkaz. Obnovilo se také posouvání stránky. Na stránce je právě jeden lightbox.
- Po závěrečném odstranění nepoužité komponenty znovu ověřeno otevření fotky Za linií, mapa a původní galerie Přes hřebeny (stále 5 fotek, první originál Per9.jpg).
- Mapa v kalendáři a mapa na Za linií se otevřely; mapa na Za linií se také zavřela. V zachycené konzoli nejsou chyby.
- Obě PNG varianty mají alfa kanál s rozsahem 0–255 a průhledným rohovým pixelem; světlý výsledek byl zkontrolován také přímo v kalendáři, bez šachovnice.
- node --check scripts/generace-menu.js a git diff --check prošly. Cíle nových odkazů a všech osm náhledů/originálů existují.

Změny jsou místní, nic nebylo publikováno. LALOK byl podle zadání vynechán. Fyzické přejetí prstem, Safari a Firefox nebyly ověřovány. Nevznikla sada testů ani nová závislost projektu. Cizí úprava AGENTS.md zůstala zachovaná.

## Úprava obrázku

Výstup je uložený v assets/Ikony-img/questionmark-light.png. Použit vestavěný imagegen, režim background-extraction. Zadání: odstranit pouze namalovanou šedobílou šachovnici včetně prostoru uvnitř obrysu a kolečka, zachovat černý obrys otazníku a vyrobit skutečnou průhlednost bez nového pozadí, stínů nebo dalších prvků. Originální výstup nástroje zůstal zachovaný mimo repozitář; v projektu je finální PNG včetně alfa kanálu.
