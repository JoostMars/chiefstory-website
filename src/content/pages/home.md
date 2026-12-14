---
# ✏️ COPY BEWERKEN — YAML TIPS
#
# TEKST AANPASSEN:
#   Vervang de tekst tussen de aanhalingstekens. Laat de aanhalingstekens staan.
#   ✅ goed:  heading: "Nieuwe tekst hier"
#   ❌ fout:  heading: "Nieuwe tekst hier    ← sluitend " vergeten
#
# AANHALINGSTEKENS IN TEKST:
#   Gebruik een apostrof (') in plaats van aanhalingstekens ("):
#   ✅ goed:  body: "Dat is 't probleem"
#   ❌ fout:  body: "Dat is "het" probleem"   ← breekt de YAML
#   Gekrulde aanhalingstekens (“ ”) mogen wel.
#
# LIJSTJES (regels met een streepje):
#   Elke regel begint met twee spaties en een streepje:
#   ✅ goed:
#     - "Eerste item"
#     - "Tweede item"
#   ❌ fout:
#     - "Eerste item"    ← streepje of spaties vergeten op volgende regel
#     "Tweede item"
#
# REGELAFBREKING IN TEKST:
#   Gebruik \n voor een harde regelafbreking:
#   ✅ goed:  h1: "Regel één\nRegel twee"
#
# LINK OF VET IN LOPENDE TEKST (alleen waar de toelichting dat zegt):
#   [Adformatie](https://www.adformatie.nl/...)   → een link
#   **vet**                                       → vet
#
# INSPRINGING:
#   Gebruik altijd spaties, nooit tabs. De inspringing moet kloppen.

# De titel verschijnt in het browsertabblad en als kop in Google.
# De omschrijving is de grijze tekst eronder in de zoekresultaten.
meta:
  title: "Joost Marsman · merkstrateeg en creative director"
  description: "Chief Story | Joost Marsman zorgt dat organisaties hun positionering en verhaal scherp krijgen en beter vertellen in merk, marketing, sales en AI."

# Het zwarte blok bovenaan. Elke regel van 'lead' begint op een nieuwe regel.
hero:
  label: "Joost Marsman · merkstrateeg en creative director"
  h1: "Van ruis\nnaar signaal?"
  lead:
    - "25 jaar merkstrategie, positionering en creatie."
    - "Nu beschikbaar voor interim en projecten."
  # De polaroid die over de rand valt en naar 'Ik over mij' springt.
  polaroid_image: "joost.jpg"
  polaroid_caption: "Hello there"

# Vijf zinnen ruis (klein, grijs, vervagen bij scrollen) en daaronder het signaal.
# 'cursief: true' zet een ruiszin schuin.
ruis:
  quotes:
    - text: "“We zijn niet meer het bedrijf van drie jaar geleden.”"
    - text: "“Sales, marketing en directie vertellen elk een ander verhaal.”"
      cursief: true
    - text: "“Onze mensen weten niet waar ons bedrijf voor staat.”"
    - text: "“We klinken precies hetzelfde als de concurrentie.”"
    - text: "“Na de pitch knikte iedereen, maar niemand kon het navertellen.”"
      cursief: true
  signal: "Wil je van idee naar heldere communicatiestrategie, dan bel je Joost."
  signal_name: "Paul Jansen, Ecclesia Risk & Benefits"
  # De rode ster eronder; linkt naar /reviews.
  button: "Lees meer reviews!"

# De opklapbare blokken. In 'signaal' wordt [tekst](url) een link.
werk:
  label: "Werk waar ik trots op ben"
  items:
    - name: "MaatschapWij"
      tag: "Team lead, content & community"
      image: "werk/maatschapwij.jpg"
      ruis: "Als we op onze schermen kijken, zien we klimaatverandering, groeiende ongelijkheid, polarisatie en een failliet economisch systeem. En hoe meer slecht nieuws over ons wordt uitgestort, hoe machtelozer we ons voelen. Hoe draaien we dat om?"
      signaal: "de uitdagingen zijn overal, maar positieve verandering ook. Met een team van 6 tot 8 bevlogen collega’s bouwden we [MaatschapWij](https://maatschapwij.nu/); hét inspiratieplatform voor een groen, gezond en verbonden Nederland. Om te laten zien dat je nooit te klein bent om impact te maken. Dat het wél kan. En dat het al gebeurt. Elke dag."
      rol_label: "Mijn rollen:"
      rollen: "team lead, creative director, copywriter (2016-2021)"
      resultaat:
        - "Een platform dat al 10 jaar impact maakt"
        - "62K volgers op social media"
        - "10K nieuwsbrief abonnees"
        - "een community van positieve changemakers"
    - name: "Barentsz"
      tag: "Merkstrategie, creative direction & copywriting"
      image: "werk/barentsz.jpg"
      ruis: "Barentsz heeft een unieke visie op duurzame houtbouw en opereert anders dan traditionele partijen. Door de grens tussen architect, bouwer en ontwikkelaar weg te halen bouwen ze slimmer, sneller en duurzamer. Maar als niemand anders zo denkt en werkt, hoe overtuig je ze dan?"
      signaal: "we bouwden een merk waar bijna niemand aan merkdenken doet: [Barentsz Ontdekkingshuizen](https://barentsz.nl/). Van positionering, identiteit en tone of voice tot content en online marketing, en jarenlang als strategisch-creatief klankbord van de directie."
      rol_label: "Mijn rollen:"
      rollen: "klankbord directie, merkstrateeg, creative director, copywriter (2015-2025)"
      resultaat: "een herkenbaar en sterk merk in de wereld van duurzame houtbouw. 40+ particuliere huizen gerealiseerd, en een succesvolle zakelijke propositie voor projectmatige bouw."
    - name: "KRAGD Notarissen"
      tag: "Merkstrategie, copy & content"
      image: "werk/kragd.jpg"
      ruis: "elk notariskantoor wil het liefst zoveel mogelijk aktes passeren in zo weinig mogelijk uren. Toch? KRAGD niet. Maar een notaris voor wie die akte slechts het alibi is om aan tafel te komen, is zeker niet voor iedereen. Hoe zorg je dat de juiste opdrachtgevers én kandidaten je weten te vinden?"
      signaal: "[KRAGD Notarissen](https://kragd.nl/) kiest radicaal voor ondernemingen en ondernemende mensen. Vanuit een glasheldere visie: als notaris kun je maximaal van waarde zijn wanneer je de vraag achter de vraag kunt achterhalen en beantwoorden. Dat geeft ondernemende mensen de vrijheid om het beste uit zichzelf te halen. De akte is het sluitstuk."
      rol_label: "Mijn rol:"
      rollen: "klankbord directie, merkstrateeg, copywriter (2021- heden)"
      resultaat: "een onderscheidende positionering waardoor de juiste opdrachtgevers én nieuwe collega’s KRAGD steeds makkelijker weten te vinden. Kies en word gekozen."
    - name: "Thirteen Barrels"
      tag: "Creatie & realisatie"
      image: "werk/thirteen-barrels.jpg"
      ruis: "SAAM restaurant is fine dining met een uniek verhaal dat draait om meer dan lekker eten alleen. Genieten van de goede dingen des levens kan hand in hand gaan met goed doen voor elkaar en de planeet. Maar hoe geef je dat gedachtegoed mee aan je gasten?"
      signaal: "een art-heavy magazine over eten, wijn en ondernemen dat op niets anders lijkt. Verhalen, interviews, kunst en fotografie, en elke editie rond een eigen thema. Alleen voor gasten. Snel [een tafel reserveren](https://www.saamrestaurant.nl/) dus."
      rol_label: "Mijn rollen:"
      rollen: "creatief concept, creative direction en redactie (2020-2027)"
      resultaat: "SAAM restaurant draagt haar visie op fine dining op een creatieve manier uit. Gasten verlaten het restaurant met een unieke ‘conversation starter’ om dat verhaal door te vertellen."

# Het zwarte blok 'Ik over mij'. In 'body' wordt [tekst](url) een link.
over:
  label: "Ik over mij"
  heading: "Een goed verhaal verdient een podium"
  body:
    - "Al 25 jaar zorg ik dat mensen en merken hun verhaal beter vertellen, van directietafel tot website, van startups tot multinationals en van CEO's tot artiesten. Ik heb solo gewerkt, teams aangestuurd en mijn eigen bureau geleid. Er is veel veranderd sinds ik begon, maar sommige dingen blijven hetzelfde. Een bedrijf zonder verhaal is nog altijd zielloos en een verhaal zonder systeem zinloos. Daarom help ik je niet alleen het signaal te vinden, maar ook het te versterken."
    - "En bij dat laatste is wél iets veranderd. AI kan je helpen je verhaal sneller, slimmer en consistenter te vertellen. Het schrijven, denken, oordelen en kiezen blijft mensenwerk. Sinds 2022 werk ik elke dag met AI en help ik mijn opdrachtgevers er systematisch mee te werken. Ik weet wat de machine kan ... en wat niet. Daarover schrijf ik onder meer in [Adformatie](https://www.adformatie.nl/communicatie/artificial-intelligence/we-kunnen-steeds-meer-met-ai-maar-begrijpen-steeds-minder)."
  # De tweede polaroid linkt naar de playlist met liedjes voor anderen.
  polaroid_image: "joost-podium.jpg"
  note: "Deze schreef\nik ook"
  spotify: "https://open.spotify.com/playlist/0MHIZMoMTXr9OPp10T20aX"
  linkedin: "https://www.linkedin.com/in/joost-marsman-4684b1"

# De logo's op zwart. 'logo' is een bestand in src/assets/logos/ (wit op transparant).
# 'role' staat er in handschrift onder; \n is een nieuwe regel.
logos:
  label: "Ik werkte ook voor"
  items:
    - name: "Koninklijk Nederlands Genootschap voor Fysiotherapie"
      logo: "kngf-wit.png"
      width: 250
      role: "ledenwerving- &\nactivatiecampagnes"
    - name: "Medimo"
      logo: "medimo-wit.png"
      height: 56
      role: "Branding &\ncontentmarketing"
    - name: "Ecclesia Risk & Benefits"
      logo: "ecclesia-wit.png"
      height: 76
      role: "Communicatiestrategie &\ncontentcreatie"
    - name: "Vereniging Eigen Huis"
      logo: "veh-wit.png"
      width: 240
      role: "Merkpositionering &\ncorporate copy"

# Het contactblok, op de homepage en op /reviews.
contact:
  heading: "Mail me"
  email: "joostmarsman@me.com"
  cv: "/joost-marsman-cv.pdf"
  cv_label: "Download cv"
  linkedin_label: "LinkedIn"
  credits:
    - "Photo’s by Tony Docekal & Hans-Peter van Velthoven"
    - "Website by Claude & me"

# De pagina /reviews. De eerste review staat open, de rest klapt open als je erop klikt.
# 'quote' is de zin die groot en cursief staat; 'full' de volledige tekst.
# 'logo' is een bestand in src/assets/logos/ (zwart op transparant).
# Een *woord* tussen sterretjes in 'full' wordt cursief.
reviews:
  page_title: "Wat opdrachtgevers zeggen"
  page_label: "Reviews"
  page_heading: "Wat zeggen\nopdrachtgevers?"
  page_lead: "Hoe het is om met mij te werken? Dat laat ik graag aan de ervaringsdeskundigen over."
  # Alleen voor Google en het browsertabblad; staat niet op de pagina zelf.
  page_description: "Vier opdrachtgevers over werken met Chief Story: positionering, merkverhaal en een systeem dat het verhaal elke dag vertelt."
  items:
    - name: "Paul Jansen"
      functie: "director business development Ecclesia Risk & Benefits"
      company: "Ecclesia Risk & Benefits"
      logo: "ecclesia-zwart.png"
      quote: "Wil je van idee naar heldere communicatiestrategie, dan bel je Joost."
      full:
        - "“Als vakspecialist word je blind voor de simpele vraag: hoe vertaal je wat je doet naar communicatie die mensen begrijpen? Wij lieten een buitenstaander naar onze wereld kijken. Joost stelde de juiste, soms onverwachte vragen die een ander licht op de zaken wierpen. Vervolgens vertaalde hij dat in een heldere boodschap die een groot publiek begreep en aansprak.”"
        - "“Wat hij voor ons deed: onze positionering aanscherpen en moeilijke financiële zaken omzetten in communicatie die uitnodigt tot het gesprek. Wil je van idee naar heldere communicatiestrategie, dan bel je Joost. Bel je niet, dan mis je in elk geval de kans om eens heel anders naar je business te kijken.”"
    - name: "Richard Verbeek"
      functie: "partner KRAGD Notarissen"
      company: "KRAGD Notarissen"
      logo: "kragd-zwart.png"
      quote: "Een concurrent zou ik nooit naar hem doorverwijzen."
      full:
        - "“Joost probeert eerst je bedrijf en wat jou anders maakt heel goed te begrijpen, stelt nieuwsgierige vragen en komt dan met heldere ideeën om de ziel van je organisatie in woord en beeld te vangen. Het leidde tot een scherper verhaal, een nieuwe website en een opgefrist logo. Maar het belangrijkste gebeurde erna: we zijn zelfbewuster naar KRAGD gaan kijken en dat veel meer gaan uitdragen.”"
        - "“We opereren nu met meer zelfvertrouwen en maken duidelijkere keuzes in wat we wel en niet doen. We zijn trotser op wat we doen, en dat trekt nieuwe klanten én collega's aan. Een concurrent zou ik nooit naar hem doorverwijzen. Dat zegt denk ik alles.”"
    - name: "Johan Geleijns"
      functie: "algemeen directeur SAOZ"
      company: "SAOZ advies in onroerende zaken"
      logo: "saoz-zwart.png"
      quote: "We weten nog steeds met nieuwe invalshoeken ons verhaal te vertellen."
      full:
        - "“Joost kan als geen ander de kernboodschappen uit gesprekken halen, actief meepraten over de strategie en meedenken over de positionering van je bedrijf. De samenwerking begon met het schrijven van onze blogposts en nieuwsbrieven en groeide uit tot een totaalpakket, van contentmarketing tot positionering en strategie, en soms zelfs bijna sales.”"
        - "“We zijn samen zo'n tien jaar geleden begonnen met het claimen van autoriteit. Dat is ruimschoots gelukt. En we weten nog steeds met nieuwe invalshoeken ons verhaal te vertellen. Joost denkt inmiddels ook mee over AI oplossingen voor onze werkzaamheden.”"
    - name: "Derk Jan Wentink"
      functie: "co-founder Barentsz Ontdekkingshuizen"
      company: "Barentsz Ontdekkingshuizen"
      logo: "barentsz-zwart.png"
      logo_groot: true
      quote: "Joost wist dat we daar moesten staan. En het bleek een goede zet."
      full:
        - "“We hebben Joost ingeschakeld toen Barentsz net begon, voor de vragen die ertoe doen: wat is Barentsz, welk probleem lossen we op en welk verhaal vertellen we daarover? Kortom: de positionering. Met Soul Kitchen verzorgde hij jarenlang de branding, communicatie en contentmarketing. Gaandeweg werd zijn rol vooral die van klankbord. Periodiek herijken van waar we mee bezig zijn, wie onze doelgroep is, hoe we herkenbaar blijven als de markt verandert.”"
        - "“Merkdenken is in de bouwwereld ongebruikelijk. Daarmee onderscheiden we ons, en de markt herkent dat. Onze deelname aan Provada was bijvoorbeeld een stap die we zelf niet zo snel hadden gezet. Joost wist dat we daar moesten staan. En het bleek een goede zet.”"
---
