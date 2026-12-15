# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Wat dit is

**Chief Story** — de website van Joost Marsman, sinds 9 december 2026 een visitekaartje voor interim- en projectwerk (16 tot 32 uur per week). Eén homepage plus `/reviews`, gebouwd met Astro. Geen database, geen CMS, geen server, geen formulier.

Eerdere versies staan in de geschiedenis. De versie met aanbod, prijzen (De Route) en web3forms-formulier is commit `a7d7a1c`. Daarvóór: `git show f2fbe62:src/content/pages/methode.md` (de oude zes pagina's).

## Merk — `brand/` is de bron

Sinds 9 november 2026 staat het merk in `brand/`: brand book (`README.md`), tokens (`tokens.json`), logo's, fonts en regels per bouwsteen. **Elke vormgevingskeuze volgt `brand/`.** Lees `brand/README.md` voordat je iets aan de vormgeving verandert.

- Kleuren, letters, afstanden: wijzig ze in `brand/tokens.json`. `scripts/tokens.mjs` maakt daar vóór elke `dev` en `build` `src/styles/tokens.css` van (niet in git). De oude namen (`--bg`, `--text`, `--accent`…) in `BaseLayout.astro` verwijzen naar die tokens.
- Het logo is `src/components/Lockup.astro` (teken + woordmerk, H1). Het woordmerk staat nooit los van het teken en altijd op één regel.
- Het teken los is `src/components/Wig.astro`: boven citaten en als favicon.
- De diagonaal in de hero is één `linear-gradient` op 109,5° (de lijn staat op 70,5°). Op de site ligt alleen de hoek vast.
- Het Design System op claude.ai is een weergave van `brand/`, geen tweede bron.

## Stack

- **Astro 6** — statische site generator, geen adapters
- **TypeScript** — strict mode
- **Node** — minimaal 22.12, vastgelegd in `.nvmrc`
- **GitHub** — `JoostMars/chiefstory-website`, publiek, alleen `main`
- **Cloudflare Pages** — bouwt en publiceert automatisch

## Lokaal draaien

```bash
npm run dev        # dev server op http://localhost:4321
npm run build      # productie build naar dist/
npm run preview    # preview de productie build
```

Joost start de dev server zelf in de terminal van VS Code. Achtergrondprocessen vanuit een Claude-sessie blijven niet betrouwbaar draaien.

## Projectstructuur

```
src/
  pages/index.astro          # de homepage; markup, CSS, script voor het vervagen van de ruis
  pages/404.astro            # "Slecht verhaal." — eigen copy, niet uit home.md
  pages/reviews.astro        # volledige reviews als accordeon; leest `reviews` uit home.md
  components/Nav.astro       # zwarte sticky header: logo + Werk + Contact
  components/Footer.astro    # zwart contactblok (#contact: Mail me, LinkedIn, cv) + footerregel
  components/Lockup.astro    # logo; prop `negatief` voor op zwart
  components/Wig.astro       # het teken los
  layouts/BaseLayout.astro   # html-huls, kleurvariabelen, fonts, meta, .wrap
  lib/tekst.ts               # inline(): [tekst](url), **vet**, *cursief*; regels(): \n wordt <br>
  lib/beeld.ts               # zoekt een bestandsnaam uit home.md op in src/assets
  content/pages/home.md      # ALLE copy
  content.config.ts          # schema dat home.md valideert bij elke build
  assets/joost.jpg, joost2.jpg   # portretten (hero-polaroid, Spotify-polaroid)
  assets/werk/               # beelden bij de werkblokken
  assets/logos/              # *-wit.png voor de logorij, *-zwart.png voor /reviews
public/
  _redirects                 # /aanbod → /#werk, /contact → /#contact
  joost-marsman-cv.pdf       # de cv-download (moet bestaan, anders 404)
  favicon.*
```

## Cv

De bron van `public/joost-marsman-cv.pdf` staat in `cv/`: `cv.html` (opmaak, A4, max. twee pagina's), `cv-tekst.md` (Joosts tekst), fonts en de polaroidfoto. Na een wijziging: `python3 cv/maak-pdf.py` (Playwright/Chromium), dan pdf en bron samen committen. Vacaturespecifieke versie: `<body class="rol">` en het blok "Voor deze rol" invullen; dat vervangt de twee openingszinnen van het profiel, zodat het cv twee pagina's blijft. Daarnaast: `ervaring` toont het blok "Uitgelicht" (Ecclesia, SAOZ) en strakt het ritme aan, `kort` laat de bedtime-stories-zin weg. Een variant maken zonder het bestand te wijzigen: `python3 cv/maak-pdf.py cv/cv.html <doel.pdf> --variant "ervaring kort"` (zo is de Reveal-versie van december 2026 gemaakt). Vacaturespecifieke pdf's horen niet in deze publieke repo. Tekst niet wijzigen zonder Joost.

## LinkedIn-beeld

`templates/linkedin/`: sliders en losse kaarten (1080 × 1350) uit een JSON-bestand, alleen copy. `node templates/linkedin/maak.cjs <post.json>` maakt PNG's en een pdf in `templates/linkedin/uit/` (niet in git). Koppen in Inter Tight met het teken vóór het eerste woord: een bewuste afwijking van `brand/README.md` (Joost, 15 december 2026). Uitleg: `templates/linkedin/README.md`. Hoort niet bij de site: Astro bouwt deze map niet mee.

## Vindbaarheid

- `astro.config.mjs` heeft `site: 'https://www.chiefstory.nl'`; daarop draaien canonical, deelbeeld en schema.
- `BaseLayout.astro` zet per pagina canonical, Open Graph-tags (deelkaartje op LinkedIn, WhatsApp, Slack) en gestructureerde gegevens (Person, Organization, WebSite). `geenIndex` (404) zet `noindex`.
- `public/deelbeeld.png` (1200 × 630): naam, rol, polaroid, wig. Na een wijziging: LinkedIn Post Inspector om de cache te verversen.
- `src/pages/sitemap.xml.ts` maakt `/sitemap.xml`; voeg daar nieuwe pagina's toe (met slash aan het eind, zoals Cloudflare ze serveert). `public/robots.txt` verwijst ernaar.
- Google Search Console en Cloudflare Web Analytics stelt Joost zelf in (zijn accounts).

## Content bewerken

Alle tekst staat in de **YAML-frontmatter** van `src/content/pages/home.md` — niet in de markdown-body, die is leeg. Bovenaan staat een commentaarblok met bewerkinstructies voor Joost. **Dat blok moet blijven staan.**

| Sleutel | Sectie |
|---|---|
| `meta` | Paginatitel en meta-omschrijving |
| `hero` | Zwart: label, kop "Van ruis naar signaal?", drie regels lead, polaroid (`polaroid_image`, `polaroid_caption` in handschrift) |
| `ruis` | Vijf klantzinnen die bij scrollen vervagen (`cursief: true` per zin mag), dan het signaal: Pauls citaat, naam, en de rode reviewster naar `/reviews` |
| `werk` | "Werk waar ik trots op ben": accordeon (`<details name="werk">`, alles standaard dicht). Per item naam, tag, beeld (`werk/…`), ruis, signaal, rollen, optioneel resultaat (één zin, of een lijst voor opsommingstekens) |
| `over` | Zwart: "Een goed verhaal verdient een podium" (`\n` in de kop mag), twee alinea's, polaroid met podiumfoto (Spotify) en notitie, LinkedIn |
| `logos` | "Ik werkte ook voor": witte logo's met de rol in handschrift (`\n` voor een regelafbreking) |
| `contact` | Zwart contactblok in `Footer.astro`: kop, e-mail, cv-link, credits |
| `reviews` | Alleen voor `/reviews`: kop, lead, en per opdrachtgever quote, `full`, `functie` (staat bij de naam; anders `company`), `company` (ook alt-tekst van het logo), logo (`logo_groot: true` voor een smal logo) |

Links in de copy: `[tekst](https://…)` opent in een nieuw tabblad. Het schema in `content.config.ts` controleert elke sleutel; een tikfout geeft een fout met `home.md` als locatie.

## Beeld

Foto's en logo's staan in `src/assets/`, niet in `public/`, zodat Astro ze schaalt en naar WebP omzet. In `home.md` staat alleen het pad binnen assets (`werk/barentsz.jpg`); `lib/beeld.ts` zoekt het bestand op en noemt de beschikbare bestanden als de naam niet klopt. Afbeeldingen met vaste verhouding hebben `height: auto` nodig, anders winnen de width/height-attributen.

## Typografie — twee families plus het woordmerk

- **DM Serif Display rechtop**: koppen, primaire knop, prijzen — de stem van Chief Story.
- **DM Serif Display cursief**: citaten van één zin — de stem van de ander.
- **DM Sans**: lopende tekst, labels, ghost-knop, volledige reviews.
- **Inter Tight 600**: het woordmerk in de lockup, en (sinds 9 december 2026) de namen van opdrachtgevers in de werklijst; bij hover wisselen die naar DM Serif Display cursief. Verder nergens.
- **Reenie Beanie**: alleen handschrift (polaroids, rollen onder de logo's, notitie). Zie `brand/README.md`.
- Fraunces is op 9 november 2026 verwijderd.

### Eén regel die je moet kennen

**DM Serif Display heeft maar één snede (400).** Vraag nergens om `font-weight: 600` of `700` op een kop, het logo, een knop of een prijs: browsers verzinnen het vet dan zelf, en Safari tekent daarbij elke letter dubbel. Dat oogt als een schaduw achter de tekst.

`font-synthesis-weight: none` in `BaseLayout.astro` blokkeert dat nu. DM Sans heeft wél echte gewichten; vet in de lopende tekst mag gewoon.

**Op telefoons (tot 640px) is de basismaat 19px** in plaats van 16px: `html { font-size: 118.75% }` in `BaseLayout.astro`. Alle maten staan in rem, dus koppen, tekst, knoppen, labels en de zijmarge schalen daarmee in één keer mee. Wil Joost mobiel groter of kleiner, dan is dat de enige knop; niet per element gaan sleutelen.

## Beweging

- Eén bewegingstaal: `--ease-uit` (expo-out, `cubic-bezier(0.19, 1, 0.22, 1)`) voor hovers en onthullingen, 1 tot 1,6 s; `--ease-inuit` voor dichtgaan. Beide in `BaseLayout.astro`. Geen verende curves meer.
- `src/lib/accordeon.ts` laat de `<details>`-blokken (werk, reviews) soepel open- en dichtschuiven; bij 'beweging beperken' doet het niets.
- Venster-effect: een geopend werkblok opent het beeld als kader (`clip-path` + schaal) en schuift de tekst omhoog.
- Zacht scrollen: `src/lib/zacht-scrollen.ts` (Lenis), **alleen** op apparaten met muis of trackpad (`hover: hover` en `pointer: fine`) en niet bij 'beweging beperken'. Op telefoons scrolt de browser zelf. Ankerlinks (#werk, #over, #contact) lopen daar via Lenis; `accordeon.ts` scrolt via `window.__lenis` als die bestaat. Uitzetten: de import in `BaseLayout.astro` weghalen.
- Binnenkomen: `src/lib/onthullen.ts` met de lijst selectors onderaan `BaseLayout.astro`. Koppen (h1–h3) schuiven onder een `clip-path`-masker omhoog, de rest komt zacht omhoog en in beeld. Gebruikt de CSS-eigenschap `translate`, niet `transform` (die is van de parallax en de hovers). Een element uitzetten: uit de lijst halen.
- Tempo sinds 14 december 2026: accordeon 1,1 s open en 0,7 s dicht, venster-effect 1,6 s, hovers rond 1 s.

## Kleur

Bijna wit, antraciet en zwart als achtergrond (hero, over, logo's, contact, header), plus één rood (`#C8401E`): het teken, de wig in de hero, labels en de reviewster. De ster is een bewuste uitzondering; zie `brand/README.md`.

## Contact

Er is geen formulier meer (web3forms is op 9 december 2026 verwijderd). Contact loopt via `mailto:` naar `joostmarsman@me.com`, LinkedIn en de cv-download. `joost@chiefstory.nl` wordt voorlopig **niet** geactiveerd.

## Deployment — werkt

Push naar `main` → Cloudflare Pages bouwt → binnen ongeveer twee minuten live. Geen handmatige stap.

| | |
|---|---|
| Live | `https://www.chiefstory.nl` |
| Zonder www | `chiefstory.nl` stuurt door naar www (bij NextBuzz geregeld) |
| Bouwadres | `chiefstory-website.pages.dev` |
| Bouwinstelling | preset Astro · `npm run build` · output `dist` |

**DNS ligt bij NextBuzz, niet bij Cloudflare.** Alleen het CNAME voor `www` wijst naar Cloudflare. De MX-, SPF-, DKIM- en DMARC-records staan daar en dragen Joosts mail: **niet aankomen**. Wil je ooit `chiefstory.nl` zonder www rechtstreeks op Cloudflare, dan moet de hele zone verhuizen — en dan moeten die vier records handmatig mee.

Lovable hostte de vorige site en wordt opgezegd. Netlify is verwijderd.

## Werkwijze

- **Commit direct naar `main`**, geen feature branches
- **Push meteen mee.** Blijft een commit lokaal hangen terwijl Joost op GitHub bewerkt, dan lopen de takken uiteen — dat is op 7 augustus 2026 gebeurd
- Joost bewerkt lokaal in VS Code, niet via de GitHub-webinterface
- Bij vormgevingskeuzes: bouw de varianten, maak er schermafdrukken van en laat ze zien. Niet over hexcodes praten
- Controleer wat je beweert in de browser, niet in de CSS. Twee fouten zijn zo ontstaan: een hover-regel die stil niet aansloeg, en het namaakvet dat alleen in Safari zichtbaar was
