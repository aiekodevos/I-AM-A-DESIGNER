# EXPO – I AM A DESIGNER: jouw website

Dit is de website naar je Figma-ontwerp (Desktop en Mobile in één responsive site), met een CMS waarmee je teksten kunt aanpassen en beelden in de grijze vakken kunt zetten.

- **SUBMIT** opent je Google Form in een nieuw tabblad.
- **CONTACT** opent een mail naar `i.am.a.designer.externproject@gmail.com`.
- Elke helft (EXPO en OPEN CALL) scrolt apart, zoals in je ontwerp.

---

## 1. Online zetten (gratis, via GitHub Pages)

Je hebt een gratis GitHub-account nodig: https://github.com/signup

1. Maak op GitHub een **nieuwe repository** met de naam `expo-site` (kies *Public*).
2. Klik op **uploading an existing file** en sleep **alle bestanden en mappen uit deze zip** in het venster (ook `admin`, `css`, `js`, `fonts`, `content`, `uploads`). Klik daarna op **Commit changes**.
   - Zorg dat het bestand `index.html` direct in de repository staat en niet in een submap.
   - Het bestand `.nojekyll` is een verborgen bestand. Als het niet meekomt, is dat niet erg.
3. Ga naar **Settings → Pages**. Kies bij *Source* **Deploy from a branch**, daarna branch **main** en map **/ (root)**, en klik op **Save**.
4. Na ongeveer een minuut staat je site op `https://JOUW-GITHUB-NAAM.github.io/expo-site/`.

Wil je een eigen domeinnaam? Dat stel je op dezelfde Pages-instellingenpagina in (*Custom domain*).

> Liever Netlify of Cloudflare Pages? Koppel dan dezelfde GitHub-repository. Er is geen build-stap nodig, de map is de site.

## 2. Het CMS koppelen (eenmalig, 2 minuten)

1. Open in de repository het bestand `admin/config.yml` en klik op het potloodje (bewerken).
2. Verander op de regel `repo:` de tekst **JOUW-GITHUB-NAAM** in je eigen GitHub-gebruikersnaam. Klik op **Commit changes**.
3. Maak een toegangssleutel (token) aan:
   - GitHub → je profielfoto → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
   - Geef hem een naam (bv. *expo cms*) en kies de langst mogelijke geldigheid
   - *Repository access*: **Only select repositories** → kies `expo-site`
   - *Permissions → Repository permissions*: zet **Contents** op **Read and write**
   - Klik op **Generate token** en kopieer de sleutel. Je ziet hem maar één keer, dus bewaar hem veilig.

## 3. Teksten en beelden aanpassen

1. Ga naar `https://JOUW-GITHUB-NAAM.github.io/expo-site/admin/`
2. Kies **Sign In Using Access Token** en plak je sleutel.
3. Klik op **Website → Teksten en beelden**.
4. Pas aan wat je wilt:
   - **Beelden in de grijze vakken**: klik op *Add*, kies *Choose an image* en upload je beeld. Elk beeld vult één vak, van links naar rechts en van boven naar onder. Er zijn altijd minstens 6 vakken. Voeg je er meer dan 6 toe, dan komen er vakken bij. Sleep beelden om de volgorde te wijzigen.
   - **EXPO** en **OPEN CALL**: alle teksten, de genummerde stappen en de disclaimers.
   - **Bestand om te downloaden**: upload hier het bestand achter de link *(Click To Download Content)*. Zolang er geen bestand is, doet die link niets.
   - **Knoppen en links**: het adres van je Google Form en het e-mailadres van CONTACT.
5. Klik rechtsboven op **Save**. Je wijziging staat na ongeveer 1 minuut live.

## 4. Zonder CMS aanpassen

Alle inhoud staat in één bestand: `content/site.json`. Je kunt het in elke teksteditor openen en bewerken. Geüploade beelden komen in de map `uploads`.

## Goed om te weten

- **Lettertype**: je ontwerp gebruikt *Arial Rounded MT Bold*. Staat dat op het toestel van de bezoeker (bij veel Macs en Windows met Office het geval), dan wordt dat gebruikt. Anders valt de site terug op *Varela Round*, dat bij de site zit. Daardoor kan de tekst iets breder uitvallen. Die licentie staat in `fonts/`.
- **A1-posters**: upload beelden liever niet groter dan ongeveer 2000 pixels breed, zodat de site snel blijft.
- **Het CMS** (Sveltia CMS) zit in de map `admin/cms` en is gratis en open source. Het heeft internet nodig om in te loggen en te opslaan.
- Heb je een tweede toegangssleutel nodig of ben je hem kwijt? Maak gewoon een nieuwe aan zoals in stap 2.
