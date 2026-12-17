# EXPO – I AM A DESIGNER: jouw website

Website: https://aiekodevos.github.io/I-AM-A-DESIGNER/
Beheer (CMS): https://aiekodevos.github.io/I-AM-A-DESIGNER/admin/

- **SUBMIT** opent je Google Form in een nieuw tabblad.
- **Contact** opent een mail naar `i.am.a.designer.externproject@gmail.com`.
- **Instagram** opent https://www.instagram.com/i.am.a.designer.expo/
- Elke helft (EXPO en OPEN CALL) scrolt apart. De koppen (EXPO, OPEN CALL, Contact, Instagram) zweven zonder witte balk boven de tekst. Scrol je, dan loopt de tekst er onderdoor.
- Tussen de twee kolommen zit een lichte schaduw, op desktop en mobiel, zoals in je Figma-ontwerp.
- Het lettertype is **Arial Rounded MT Bold** (afgerond), overal.
- Op mobiel kun je de bovenste kolom ver genoeg omhoog scrollen, zodat de laatste regel boven de SUBMIT-knop staat.
- *(Click To Download Content)* staat in het midden.

---

## Deze update op GitHub zetten

Je repository `I-AM-A-DESIGNER` staat al online. Je vervangt alleen de bestanden die veranderd zijn:

1. Pak de zip uit en ga naar je repository op GitHub.
2. Klik op **Add file → Upload files**.
3. Sleep deze onderdelen uit de uitgepakte map in het venster:
   - `index.html`
   - de map `fonts`
   - de vier favicon-bestanden: `favicon.svg`, `favicon.png`, `favicon-192.png` en `apple-touch-icon.png` (het roze icoontje `#EA76B4` in het browsertabblad)
   - de map `css`
   - de map `js`
   - de map `content`
   - de map `admin`
4. Klik onderaan op **Commit changes**. Bestanden met dezelfde naam worden vervangen.
5. Wacht 1 à 2 minuten en ververs je site met Ctrl+Shift+R (Mac: Cmd+Shift+R). Het icoontje in het tabblad onthoudt je browser soms lang. Zie je nog het oude kleurtje? Sluit het tabblad en open de site opnieuw.

Goed om te weten:
- **`content/site.json`** bevat je teksten en beelden. Door dit bestand te uploaden zet je alles terug op de teksten uit je ontwerp. Heb je via het CMS dingen aangepast die je wilt houden? Upload dan de map `content` niet. De site werkt ook met je oude bestand. Zet dan in het CMS zelf onder *Koppen bovenaan* het woord Contact en Instagram, en voeg bij *Knoppen en links* je Instagram-adres toe.
- De map `fonts` heb je weer nodig. Het afgeronde reservelettertype staat daarin.
- Je al geüploade beelden in de map `uploads` blijven staan.

## Het lettertype (Arial Rounded MT Bold)

Het afgeronde lettertype uit je ontwerp, *Arial Rounded MT Bold*, staat op Mac, iPhone en iPad, en op Windows met Microsoft Office. Staat het niet op het toestel van een bezoeker, dan gebruikt de site automatisch **Varela Round**. Dat is een gratis afgerond lettertype dat in de map `fonts` zit. Het ziet er bijna hetzelfde uit, maar iets lichter. Wil je het lettertype ooit veranderen, dan staat het bovenaan `css/style.css` bij `--font`.

Upload de map `fonts` dus ook naar GitHub.

## Teksten en beelden aanpassen (CMS)

1. Ga naar `https://aiekodevos.github.io/I-AM-A-DESIGNER/admin/`
2. Kies **Sign In Using Access Token** en plak je sleutel.
3. Klik op **Website → Teksten en beelden**.
4. Pas aan wat je wilt:
   - **Vakken met beelden (OPEN CALL):** elk item is één grijs vak. Klik op **Add** voor een extra vak, of verwijder een item (het prullenbakje) voor minder vakken. Kies bij *Beeld* je afbeelding. Laat je het leeg, dan blijft het vak grijs. Sleep items om de volgorde te veranderen. Het aantal vakken op de site is gelijk aan het aantal items in de lijst.
   - **EXPO** en **OPEN CALL:** alle teksten, de genummerde stappen en de disclaimers.
   - **Bestand om te downloaden:** het bestand achter *(Click To Download Content)*. Zolang er geen bestand is, doet die link niets. De link staat in het midden.
   - **Knoppen en links:** je Google Form, het e-mailadres van Contact en je Instagram-adres.
   - **Koppen bovenaan:** de woorden bovenaan de site.
5. Klik rechtsboven op **Save**. Je wijziging staat na ongeveer 1 minuut live.

## Zonder CMS aanpassen

Alle inhoud staat in `content/site.json`. Je kunt het in elke teksteditor bewerken. Geüploade beelden komen in de map `uploads`.

## Goed om te weten

- **A1-posters**: upload beelden liever niet groter dan ongeveer 2000 pixels breed, zodat de site snel blijft.
- **Het CMS** (Sveltia CMS) zit in de map `admin/cms`. Het is gratis en open source en heeft internet nodig om in te loggen en op te slaan.
