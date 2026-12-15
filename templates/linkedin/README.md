# LinkedIn-beeld

Vaste templates voor sliders en losse kaarten, 1080 × 1350 (staand, 4:5). Alleen copy: tekst erin, beeld eruit.
Kleuren en letters komen uit `brand/tokens.json`.

```bash
node templates/linkedin/maak.cjs templates/linkedin/voorbeelden/slider-schrijftips.json
```

Uitvoer in `templates/linkedin/uit/<slug>/` (niet in git): per slide een PNG, en bij meer dan één slide een pdf. Die pdf upload je op LinkedIn als document; dat wordt de slider. Eén slide is een losse kaart (alleen PNG).

Nodig: Node en Playwright met Chromium (`npm i -g playwright && npx playwright install chromium`).

## Een post is een JSON-bestand

```json
{
  "slug": "schrijftips",
  "slides": [
    "**Denk eerst.** Bepaal wat je wilt zeggen. Schrijf dat als eerste op.",
    "**Schrap de aanloop.** ‘Ik wil graag even zeggen dat’ kan weg."
  ]
}
```

Een slide is één regel: het vette begin wordt de kop, de rest de tekst. Een regel zonder vet begin wordt een stelling (alleen een grote kop).
`"thema": "donker"` zet alles op antraciet. `\n` geeft een nieuwe regel.

Wie meer wil sturen, schrijft een slide als object:

| Type | Velden | Waarvoor |
|---|---|---|
| `tekst` | `kop`, `tekst` (één alinea of een lijst) | De standaard. |
| `stelling` | `kop`, `tekst` | Eén zin, extra groot. |
| `citaat` | `citaat`, `naam`, `organisatie` | Echte uitspraak van een ander, in cursieve schreef. Eén zin, letterlijk. |

Per slide mag `"diagonaal": true` het grijze vlak in de hoek van de wig toevoegen.

## Vorm (keuzes van Joost, 15 december 2026)

- Geen illustraties, geen bovenkopjes, geen naam of functie onderin.
- Koppen in de letter van het logo (Inter Tight 600), tekst in DM Sans.
- Het teken staat altijd vóór het eerste woord, in de maten van de lockup: even hoog als de kapitalen, 0,22 × de lettergrootte ervoor.
- Groot genoeg voor een telefoon: kop 128 px, tekst 66 px. Past de tekst niet, dan meldt het script welke slide te vol is. Inkorten, niet verkleinen.
- Dit is een vastgelegde uitzondering in `brand/README.md`: elders is Inter Tight alleen het woordmerk en hangt het teken alleen bij citaten van anderen.
- `voorbeelden/slider-schrijftips.json` is de goedgekeurde standaard (Joost, 15 december 2026). Nieuwe sliders volgen die vorm.

## Wat het script niet kan bewaken

- Citaten zijn echt en letterlijk, met toestemming van de spreker.
- Cijfers en voorbeelden zijn controleerbaar.

Een nieuw slidetype: een functie in `typen` (`maak.cjs`) en de opmaak in `stijl.css`.
