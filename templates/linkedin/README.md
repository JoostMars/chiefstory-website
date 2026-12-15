# LinkedIn-beeld

Vaste templates voor carrousels en losse kaarten, 1080 × 1350 (staand, 4:5). Tekst erin, beeld eruit.
Kleuren, letters en de diagonaal komen uit `brand/tokens.json`, het logo uit `brand/logo/`. De regels uit `brand/README.md` liggen vast in de opmaak.

```bash
node templates/linkedin/maak.cjs templates/linkedin/voorbeelden/carrousel-framing.json
```

Uitvoer in `templates/linkedin/uit/<slug>/` (niet in git): per slide een PNG, en bij meer dan één slide een pdf. Die pdf upload je op LinkedIn als document; dat wordt de carrousel. Eén slide is een losse kaart (alleen PNG).

Nodig: Node en Playwright met Chromium (`npm i -g playwright && npx playwright install chromium`).

## Een post is een JSON-bestand

```json
{
  "slug": "naam-van-de-post",
  "thema": "licht",
  "slides": [
    { "type": "cover", "label": "Framing", "kop": "Zelfde gehakt. Ander verhaal." }
  ]
}
```

`thema`: `licht` (standaard) of `donker` (antraciet; daar is alleen het teken rood, het label wordt grijs).
In elke tekst mag `*cursief*`, `**vet**` (alleen in lopende tekst) en `\n` voor een nieuwe regel.
Per slide mag `"diagonaal": true/false` en `"logo": true/false` de standaard overschrijven.

## Slidetypen

| Type | Velden | Waarvoor |
|---|---|---|
| `cover` | `label`, `kop`, `tekst` | Openingsslide. Diagonaal en logo. |
| `tekst` | `label`, `kop`, `tekst` (één alinea of een lijst) | Uitleg. |
| `stelling` | `label`, `kop`, `tekst` | Eén zin, groot. Joosts eigen stem: rechtop, zonder wig. |
| `citaat` | `citaat`, `naam`, `organisatie`, `label` | Echte uitspraak van een ander, met de hangende wig. Eén zin, letterlijk. |
| `ruis-signaal` | `ruis` (3 tot 5 zinnen), `signaal`, `naam`, `organisatie` | Vóór/Na. |
| `frame` | `label`, `kop`, `a` en `b` (elk `label`, `tekst`), `tekst` | Framing: hetzelfde feit, twee keer anders gezegd. |
| `getal` | `label`, `getal`, `tekst`, `bron` | Eén cijfer. Alleen controleerbaar, met bron. |
| `stappen` | `label`, `kop`, `stappen` (elk `kop`, `tekst`) | 3 tot 5 tips of vragen. |
| `beeld` | `label`, `kop`, `vorm`, `tekst` | Illustratie. `vorm: "ruis"` (streepjes en één lijn in de hoek van de wig; `zaad` geeft een andere verdeling) of `vorm: "balk"` met `delen` (elk `naam`, `tekst`, `deel`, `accent`), bv. de drie akten. |
| `slot` | `label`, `kop`, `tekst` | Laatste slide. Diagonaal en logo. |

## Regels die het script bewaakt

- Rood is alleen het teken en het label.
- Eén wigpaar per vlak: op een slide met een hangende wig staat geen logo.
- Cursieve serif is de stem van een ander. Eigen stellingen staan rechtop.
- Past de tekst niet, dan meldt het script welke slide te vol is. Inkorten, niet verkleinen.

## Regels die het script niet kan bewaken

- Citaten zijn echt en letterlijk, met toestemming van de spreker. Nooit verzonnen.
- Cijfers en voorbeelden zijn controleerbaar; noem de bron op de slide.
- De tekst in `voorbeelden/` is vulling om de vorm te tonen, geen goedgekeurde copy.

Een nieuw slidetype: een functie in `typen` (`maak.cjs`) en de opmaak in `stijl.css`.
