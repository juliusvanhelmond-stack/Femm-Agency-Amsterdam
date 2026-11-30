# FEMM Agency: redesign-demo, notities

Onafhankelijke redesign-demo door JUNE Studio voor FEMM Agency (creatief full-service evenementenbureau, Amsterdam).
Niet de officiële website, niet gepubliceerd op femmagency.nl, `noindex` op elke pagina (meta, `robots.txt`, `X-Robots-Tag` in `vercel.json`).
Geen tracking, geen analytics, geen cookies, geen backend. Opgesteld op 27 november 2026.

## 0. Huidige versie: rebuild “Alles komt samen” (30 november 2026)

Gebouwd volgens de briefing *FEMM Agency: Alles komt samen*. De secties 1 tot en met 11 hieronder beschrijven eerdere rondes en zijn historie; waar ze botsen met deze sectie geldt deze sectie.

**Belofte:** *Alles komt samen. Jij bent erbij. FEMM houdt de regie.*

**Eén gebaar door de hele site.** Op elke scène staat dezelfde knop: **Kijk achter de schermen** of **Terug naar het moment**.

- **Gedeelde stand.** Eén keuze geldt voor alle scènes en pagina's (`src/lib/perspective.tsx`). Iedereen begint bij het moment.
- **Hetzelfde kader.** Beide standen gebruiken hetzelfde kader met vaste beeldverhouding (`src/components/Scene.tsx`). Kop, kader en scrollpositie blijven staan. Beide teksten staan in dezelfde gridcel, zodat de onderschrift-hoogte niet verspringt.
- **Overgang per apparaat.** Op desktop opent de regielaag als een gordijn vanuit het midden: één `clip-path`-overgang van 900 ms. Op mobiel staat de knop boven een stil beeld en is er een korte crossfade van 280 ms. Bij verminderde beweging wisselen de standen direct.
- **Toegankelijkheid.** Een echte `<button>` met `aria-pressed`, `aria-controls` en zichtbare focus. Werkt met Enter, Spatie en touch.
- **Regietekst** is gewone HTML met `aria-live`.
- **Zonder JavaScript** toont een `<noscript>`-basis in `index.html` de kerninhoud en het contact.

**Homepage: vijf scènes, één spanningsboog.**

| Scène | Moment | Achter de schermen |
| --- | --- | --- |
| **Binnenkomen**: “Alles komt samen.” met Bekijk het werk, Vertel je idee en direct telefoon en mail | Groot eventbeeld (gelicentieerd sfeerbeeld, gelabeld, buiten de case) | Tafeldetail; “Een ruimte vol gasten begint met keuzes over ontvangst, routing en timing.” |
| **De productie wordt zichtbaar**: “Twee locaties. Eén bruiloft.” | Locatiefoto Olofs Kapel | “Van kapel naar museum”: Olofs Kapel en Het Scheepvaartmuseum naast elkaar, met de bevestigde complexiteit. Er wordt geen route, timing of interventie geclaimd. |
| **Andere ruimte, zelfde handschrift**: “Tien jaar Miss Elegance.” (harde cut naar licht) | Typografische scène met bevestigde feiten | Typografische scène “Meedenken. Creatieve invulling. Korte lijnen.” (als parafrase gelabeld) |
| **De mens achter de regie**: “Dit is Mirjam.” | Vak voor het portret (**ontbreekt**, zichtbaar gelabeld) | Concept · Volledige productie · Tijdelijke ondersteuning |
| **Het volgende moment**: “Wat wil jij dat je gasten bijblijft?” | Het kader uit de opening met de eerste zin van de bezoeker live erin | Wat er daarna gebeurt: kennismaking, concept, regie |

- **Testimonials** staan bij hun case, letterlijk en met naam.
- **Uit de hoofdroute verwijderd:** de fictieve klok, de kaart, de logomuur en gastenlijst, de moodboard-wizard, de reviewcarrousel en de polaroids. De partnerlogo's zijn helemaal niet meer zichtbaar: de rol per naam is niet bevestigd en de briefing vraagt om rollen te controleren. De bestanden staan nog in `public/logos/`.

**Routes**

- **Werk.** Overzicht met filter, plus cases volgens **De vraag → Wat FEMM deed → Wat de opdrachtgever teruggeeft**. Alleen onderbouwde onderdelen staan erin; omvang en locatie verschijnen alleen als ze bevestigd zijn. Hetzelfde schakelgebaar staat op de cover.
- **Expertise.**
  - Bovenaan staan de drie manieren van instappen: concept, volledige productie, tijdelijke ondersteuning.
  - Daarna de vier werelden: publiek, zakelijk, bruiloften, privé.
  - Eventmarketing staat erbij als expertise die meeloopt van uitnodiging tot campagne en ook los inzetbaar is.
- **Over FEMM.** Mirjam, de werkwijze (Inspiratie, Creatie, Organisatie) en het netwerk.
- **Contact.**
  - Velden: eventtype, naam en e-mail verplicht; datum en aantal gasten optioneel; de zin van de homepage komt mee via `?idee=`.
  - De actie heet **Open als e-mail**: er is geen backend en er wordt niets verzonden. De status zegt dat ook letterlijk.
  - Mailen en bellen kan ook direct.

**Art direction**

- **Kleur.** Opening in inktblauw #0A0026, tekst gebroken wit en één warm lichtaccent (#F2C46D) voor acties en regie.
- **Typografie.** Koppen in Raleway 500, de display-sans van FEMM zelf. Tekst in Newsreader.
- **Beeld.** Alleen de hero-afbeelding laadt met hoge prioriteit. Alle kaders hebben vaste verhoudingen tegen verspringen.

**Checks (uitgevoerd)**

- `tsc`, `eslint` en `vite build` zijn groen.
- **Screenshots** (`qa/shoot.cjs`): 10 routes op 375, 390, 768, 1280 en 1440 px zonder overflow, consolefouten of kapotte beelden.
- **Functioneel** (`qa/interact.cjs`): **28/28 geslaagd**:
  - het eerste scherm toont wie FEMM is, wat ze doet en hoe je contact opneemt;
  - knop op elke scène, start bij het moment;
  - toetsenbord (Enter en Spatie), `aria-pressed` en gedeelde stand;
  - scrollpositie, kader en paginahoogte stabiel bij wisselen;
  - de zin gaat naar contact en verschijnt daar;
  - formulier: drie verplichte velden, focus naar de eerste fout, eerlijke status;
  - werkfilter, casestructuur en terugnavigatie;
  - 17 interne links;
  - een geblokkeerde hero-afbeelding geeft CLS 0,001 en de tekst blijft leesbaar;
  - één afbeelding met hoge prioriteit;
  - telefoon: knop boven het stille beeld, tap, menu en Escape;
  - verminderde beweging: 0s overgang.

**Ontbrekende assets per scène** (eigen materiaal van FEMM, met toestemming):

| Scène | Gewenst onderwerp | Formaat |
| --- | --- | --- |
| Binnenkomen, moment | Eigen eventfoto: gasten op het moment dat de ruimte tot leven komt | Liggend 16:9, min. 2400 px breed |
| Binnenkomen, regie | Zelfde standpunt of verwant detail tijdens de opbouw (ontvangst, tafelschikking) | Zelfde uitsnede als het moment |
| Bruiloft Janneke & Boudewijn | Ceremonie in Olofs Kapel en avond in Het Scheepvaartmuseum, plus een productiedetail. Toestemming van het bruidspaar nodig | 21:9 of 16:9, min. 2400 px, en 4:3 voor details |
| Tien jaar Miss Elegance | Feestbeeld en een productiedetail. Toestemming van Esther nodig | 4:5, min. 1600 px |
| Dit is Mirjam | Echt portret; voor de regiestand Mirjam aan het werk op locatie | 4:5, min. 1600 px, natuurlijk licht |
| Werk, zakelijk en publiek | Eerste publiek productievoorbeeld zodra rol en beeld bevestigd zijn | 16:10 en 4:5 |
| Merk | Vectorlogo (SVG) van FEMM | SVG |

## 1. Gekozen richting

Drie richtingen onderzocht:

1. **Cinematic backstage / spotlight**: donker, filmisch, licht als hoofdrolspeler.
2. **Bold Amsterdam editorial**: grote typografie, grachten, namen en plekken van de stad.
3. **Refined hospitality & human connection**: rustig, licht, tafels, gastvrijheid.

**Gekozen: 1 als hoofdtaal**, met de typografische durf van 2 en de lichte, rustige secties van 3 als tegenwicht. Zo spreekt de site een festivalproducent, een zakelijke beslisser en een bruidspaar aan zonder alleen nightlife te zijn.

Art direction via de skill *design-taste-frontend* (tasteskill v2). Gedeelde richting: **“The sentence is the layout”** (seed 1113818283, sector agency, `--keep palette,type`). Het idee:

> Op deze site wordt **het gevoel waar FEMM om draait** de **beeldstrook midden in de zin**: “Events die je ▭ voelt.” Het beeld staat op de plek van het woord.

- **Hero**: de zin in condensed kapitalen, met een showreel in de plek van één woord. Op desktop opent die strook bij scrollen tot een full-bleed showreel. Op telefoons, bij reduced motion en bij databesparing blijft het een stilstaand beeld met een afspeelknop.
- **Signature, Backstage → spotlight**: een lege, donkere zaal (Olofs Kapel, grijs en gedimd). Een lichtcirkel opent naar een volle avond. De ring verwijst naar de drie ringen in het FEMM-kroontje. Gebouwd met CSS `clip-path`, transforms en opacity, gestuurd door één `requestAnimationFrame` per scroll. Geen scrolljacking: de pagina scrollt native langs een sticky podium.
- **Het levende element, “Begin je draaiboek”**: de eventbriefing schrijft live de eerste pagina van je draaiboek (Inspiratie, Creatie, Organisatie, *the day after*) met jouw keuzes.
- **Werkwijze**: de drie echte fasen als traplijnen die oplopen, met een lichtlijn die meetekent bij het scrollen.
- **Quote spread**: één citaat uit een review over de hele breedte, in het spotlight-geel.
- **Footer**: de naam FEMM groot en onderaan afgesneden.

Redraws: geen. Bewuste afwijkingen van de skill-sheet:

- De **navigatiebalk** blijft, omdat de brief er een vraagt.
- **Violet** is toegestaan (`--allow violet`), want #0A0026 is de echte merkgrond van FEMM.
- **Genummerde hoofdstukken** (gevraagd in de brief) zijn vervangen door volgorde in woorden en een echte `<ol>`. De skill verbiedt 01/02/03, en de fasenamen dragen de volgorde al.

## 2. Huisstijl

| Rol | Waarde | Herkomst |
| --- | --- | --- |
| Grond (midnight) | `#0A0026` | **Gemeten** als achtergrond van femmagency.nl |
| Lila | `#A9A1C6` | **Gemeten** uit het officiële logo (FEMM-kroontje, “Event management & marketing”) |
| Night (vlakstap) | `#160B3A` | Toegevoegd: één toonstap boven de grond |
| Stone (licht) | `#F1EFEC` | Toegevoegd: koel-neutrale lichte editorial grond |
| Paper | `#E4E1EA` | Toegevoegd: lila-getinte toonstap |
| Spotlight (accent) | `#F2C46D` | Toegevoegd: warm podium- en kaarslicht, alleen voor acties en één citaatband |

Het voorgestelde palet uit de brief (berry, champagne) is na onderzoek **niet** gebruikt. FEMM heeft een eigen, herkenbare midnight-plus-lila-identiteit, en het warme spotlight-geel sluit aan op het materiaal (podiumlicht, kaarsen, lichtsnoeren).

- **Typografie**: *Archivo* (variabel, breedte-as; display in condensed, UI in normaal) en *Newsreader* (lopende tekst en statements). Beide SIL Open Font License, lokaal geladen via Fontsource, alleen `woff2` per unicode-range.
- **Tokens**: CSS custom properties in `src/styles/index.css` (kleur, vijf typestappen, spacing, motion), gekoppeld in `tailwind.config.ts`.
- **Logo**: het officiële FEMM-logo, ongewijzigd (getrimd raster van femmagency.nl, 348×109 px). **Een vectorversie ontbreekt**; die is nodig voor een scherpe weergave op retina.
- **Grafisch motief**: de drie ringen uit het kroontje, als vlakke SVG (`Rings.tsx`). Het is een motief en geen vervanging van het logo.

## 3. Bronnen

Gecontroleerd op 27 november 2026:

- `femmagency.nl/` en `/femm-agency/`: werkwijze, de acht beloftes en de reviews.
- `/publieksevenementen/`, `/bedrijfsevenementen/`, `/weddingplanner/`, `/prive-evenementen/` en `/marketing/`.
- De sitemap.

**Niet bereikbaar** door een beveiligingscheck van de host:

- `/contact/` en `/privacy-verklaring/`.
- De meeste beeldbestanden.

De check is niet omzeild. Na een paar verzoeken toont de site een “One moment, please…”-pagina.

**Niet gebruikt**:

- De Google-deellink (`share.google/...`): niet geopend.
- Trustoo en Sortlist: niet apart geverifieerd. Er worden geen cijfers van overgenomen.

**Contactgegevens**, geverifieerd op de site (header, footer en structured data):

- +31 6 41 84 42 98
- info@femmagency.nl
- Instagram `femm_agency`, Pinterest `femm_agency` en een Facebook-profiel.

Er is geen kantooradres gevonden en er staat er ook geen op de demo.

**Reviewscore**: weggelaten. Het widget op de site toonde bij controle “5,0 / 20 reviews (9,6)”, terwijl de brief “4,9 / 18” noemt. Het cijfer wisselt, dus het hoort uit een live bron te komen.

## 4. Cases en de precieze rol van FEMM

Alle zes cases komen **uitsluitend** uit reviews op femmagency.nl. Elk citaat is letterlijk, behalve waar “parafrase” staat.

| Case | Bron | Rol van FEMM (zoals beschreven) | Bevestigd | Niet bevestigd |
| --- | --- | --- | --- | --- |
| Janneke & Boudewijn, Olofs Kapel en Het Scheepvaartmuseum | Review bruidspaar | Weddingplanner | Locaties; 300 gasten overdag, 200 in de avond; veel wensen en leveranciers | Datum (de bestandsnaam suggereert 13-09-2025), beelden |
| Miss Elegance, 10-jarig jubileum | Review Esther (eigenaar) | Meedenken, concept tot uitvoering | Wax- en laserkliniek, tien jaar, “groot en in stijl” | Locatie, aantal gasten, beelden |
| Oliviana & Ruben, De Vergulden Eenhoorn | Review bruidspaar (Engels) | Weddingplanner, ongeveer een maand vooraf ingehuurd | Locatie, last minute | Datum, beelden |
| Alexandra & Peter, De Singelkerk en Amstel Boat House | Review bruidspaar | Weddingplanner | Locaties | Datum, beelden |
| Coverband en DJ | Review Ruben, Entertainment Agency (leverancier) | Boekte The Rich And Famous en DJ Joost voor een opdrachtgever; overzicht bij uitdagende locatie en strakke planning | Artiesten, uitdagende locatie | Opdrachtgever, type event, locatie |
| Styled shoot Amsterdam | Review Laura Melenhorst | Organisatie en logistiek | Styled shoot in Amsterdam | Datum, makers, beelden. Citaat is een **parafrase** |

- **Namen en plekken.** ADE, SAIL Amsterdam, Melkweg, AFAS Live, Het Concertgebouw, A'DAM Toren, Hoogtij, TAETS, STRAAT, Circa, Amsterdam Reggae Festival, Westweelde, LIEF, NH Hotels, Basecamp Haarlem en DNS Productions staan op femmagency.nl als logo of locatie. **De rol per naam is onbekend.** De demo toont ze alleen als typografische lijst, met de expliciete zin dat de rol per naam nog niet bevestigd is. Er zijn geen partnerlogo's gebruikt en niemand wordt “klant” genoemd.
- **Filters.** Publieksevenementen en privé-evenementen hebben geen filter op `/werk`, omdat er geen case met een bevestigde rol is.

## 5. Beeld en assetmanifest

**Harde regels die zijn nageleefd:**

- Geen AI-beeld.
- Geen stockfoto als bewijs van een FEMM-case.
- Geen portret van Mirjam of van klanten.
- Geen geluid.

Elk beeld met bron, maker, licentie en relatie staat in `src/content/media.ts` (gegenereerd uit `media-src/credits.json`) en op de pagina **/beeldverantwoording**.

| Bestand | Credit | Relatie tot FEMM |
| --- | --- | --- |
| stage-yellow | “Concert Show”, Nainoa Shizuru, CC0, StockSnap | Sfeerbeeld |
| crowd-hearts | “Crowd People”, Anthony Delanoix, CC0, StockSnap | Sfeerbeeld |
| stage-dark | “Music Concert”, Daniel Ebersole, CC0, StockSnap | Sfeerbeeld (niet in gebruik op pagina's) |
| spotlights-haze | “Crowd Audience”, donterase, CC0, StockSnap | Sfeerbeeld |
| wedding-tables-lights | “Wedding reception tables wooden benches”, CC0, rawpixel | Sfeerbeeld |
| table-namecard | “Wedding dining table setup”, CC0, rawpixel | Sfeerbeeld |
| dinner-candles | “Untitled”, CC0, rawpixel | Sfeerbeeld |
| gala-dinner | “RWVI Gala Dinner, Venice 2019 Congress”, Derek Williams, CC BY 4.0, Wikimedia | Sfeerbeeld (Venetië) |
| conference-audience | “2013 - NEXT13 - Audience”, NEXT Conference, CC BY 2.0, Wikimedia | Sfeerbeeld |
| keizersgracht-bridge | “KeizersgrachtReguliersgrachtAmsterdam”, Massimo Catarinella, CC BY-SA 3.0, Wikimedia | Sfeerbeeld Amsterdam |
| canal-night | “Amsterdam Canals”, miketnorton, CC BY 2.0, Wikimedia | Sfeerbeeld Amsterdam |
| scheepvaartmuseum | Persian Dutch Network, CC BY-SA 3.0, Wikimedia | Locatiebeeld (venue uit review); geen eventfoto |
| olofskapel-portal | “Spes Altera Vitae – Sint Olofskapel”, Whythealgarve, CC0, Wikimedia | Locatiebeeld; geen eventfoto |
| olofskapel-interior | “Sint Olofskapel Interior 7132”, Dosseman, CC BY-SA 4.0, Wikimedia | Locatiebeeld; geen eventfoto |
| singelkerk | “DoopgezGemeente Amsterdam Singelkerk”, Gregor Helms, CC BY-SA 3.0, Wikimedia | Locatiebeeld; geen eventfoto |
| vergulden-eenhoorn | “De Vergulden Eenhoorn (Amsterdam 2017)”, Paul Arps, CC BY 2.0, Wikimedia | Gevelsteen van de venue; geen eventfoto |
| amstel-boathouses | “Boat houses @ Amstel Canal”, Guilhem Vellut, CC BY 2.0, Wikimedia | Sfeerbeeld Amstel, **niet** Amstel Boat House |
| concertgebouw-night | Diego Delso, CC BY-SA 4.0, Wikimedia | Locatiebeeld van een getoonde naam; rol onbekend |
| melkweg | “Melkweg en Rabozaal”, DigiDaan, CC BY-SA 4.0, Wikimedia | Idem |
| sail-2015 | “Sail Amsterdam 2015 08”, Prolete, CC0, Wikimedia | Idem; geen FEMM-project |
| adam-toren-eye | “EYE Film Institute A'DAM Toren”, CC0, rawpixel | Idem |
| rings-rose-femm | Van femmagency.nl (bestandsnaam “DaniekAlblas_IndustrialRomance”) | FEMM-beeld; **gebruiksrecht voor de demo en fotografencredit te bevestigen**; projectrelatie onbekend |
| femm-logo | Van femmagency.nl | Officieel logo, ongewijzigd |
| showreel.mp4/.webm | Montage van acht van de stills hierboven (CC0/BY/BY-SA), gemaakt voor deze demo met `scripts/build-media.py` | Sfeermontage; geen FEMM-project; geen audio |

**Share-alike.** CC BY-SA-beelden zijn alleen geschaald en bijgesneden. De montage combineert BY-SA-beelden, dus die montage valt zelf onder CC BY-SA 4.0. Dat staat ook bij de beeldverantwoording.

**Technisch.** Alle beelden zijn lokaal als AVIF en WebP opgeslagen (640/1280/1920 px of de oorspronkelijke breedte), met `width`/`height` en lazy loading onder de vouw. De originelen staan in `media-src/` en zitten niet in git (alleen `credits.json`). Opnieuw ophalen kan via de bronlinks hierboven.

**Ontbrekend, aan te leveren door FEMM:**

- Een echte showreel of eventfoto's met gebruiksrecht. Die vervangen dan de sfeerbeelden, vooral bij de cases.
- Een portret van Mirjam (de “Over”-sectie gebruikt nu het ringmotief als initiaal).
- Een vectorlogo.
- Toestemming om reviewnamen te gebruiken.
- De juiste rol per getoonde naam (ADE, SAIL, …).
- De volledige privacyverklaring. Die was niet bereikbaar; de link verwijst naar het officiële adres.

Kwaliteit: vier StockSnap-beelden zijn maar 960 px breed. Ze worden alleen klein of in de montage gebruikt.

## 6. Techniek

- **Stack.** Vite 6, React 18, TypeScript (strict), Tailwind 3, Motion 12, React Router 6 en Lucide. Dat sluit aan op de bestaande JUNE-stack (Vite in plaats van Next.js, omdat het project al Vite gebruikt). Oorspronkelijk gebouwd in `june-studio-magic/demos/femm-agency`; deze repository bevat alleen de demo.
- **Content** staat in `src/content/` (`site.ts`, `services.ts`, `cases.ts`, `reviews.ts`, `media.ts`). Copy en feiten staan dus niet verspreid in de componenten.
- **Routes:**
  - `/`
  - `/werk` en `/werk/:slug` (6)
  - `/expertise` en `/expertise/:slug` (5)
  - `/over-femm` (met `#werkwijze`)
  - `/contact` (met `#briefing`)
  - `/beeldverantwoording`
  - 404
- **SEO.** Unieke Nederlandse `title` en `description` per route, Open Graph, `EventPlanner` JSON-LD met alleen geverifieerde feiten (naam, telefoon, e-mail, Amsterdam, socials). Overal noindex.
- **Toegankelijkheid:**
  - Skiplink en landmarks, één `h1` per pagina, alt-teksten, en zichtbare focus (2 px spotlight).
  - Het mobiele menu is een `role=dialog` met focus trap, Escape, `inert` op de achtergrond en focus terug naar de knop.
  - De galerij werkt met pijlknoppen, pijltjestoetsen en native swipe.
  - De reviewslider heeft alleen handmatige bediening (geen autoplay) en `aria-live`.
  - De video heeft een pauze/afspeelknop.
  - Alles werkt zonder animatie.
- **Formulier.** Labels, verplicht/optioneel zichtbaar, foutmeldingen bij het veld, focus naar de eerste fout, `autocomplete` en `inputmode`, en Ctrl/Cmd+Enter in het tekstveld. Er wordt **niets verzonden of opgeslagen**: de knop opent een `mailto:` met de briefing als concept. De statusmelding zegt letterlijk “Er is niets via deze website verstuurd.” Er is geen verplichte budgetvraag.
- **Motion-budget**, drie hoofdeffecten:
  1. hero-strook naar full-bleed;
  2. backstage → spotlight;
  3. de galerij en dienstenlijst (beeldwissel op hover en focus).

  Daarnaast staggered entrances (opacity en translate). Alleen `transform`, `opacity` en `clip-path`. `prefers-reduced-motion` schakelt alle reizende beweging uit, de sticky scènes worden statisch en de video speelt niet automatisch. Zware scènes pauzeren of rekenen alleen als ze in beeld zijn.

## 7. Uitgevoerde tests

Alle tests zijn echt uitgevoerd, lokaal tegen `vite preview` met Playwright/Chromium.

- **Build:**
  - `tsc -b` en `vite build`: geslaagd.
  - `eslint .`: 0 fouten.
- **Skill-lint** (`lint.mjs`): 0 FAIL en 0 WARN. Eén bewuste `taste-skill-ignore` op de rules van de echte credits-tabel.
- **Skill-inspector** (`inspect.mjs`, 1440/768/390):
  - Homepage: **0 FAIL**. Er resteren 3 WARN, zie §8.
  - Subpagina's: de resterende FAILs zijn “te weinig foto's”, “geen video” en “weinig beweging” op case-, dienst-, over- en contactpagina's. Die zijn bewust niet opgelost, omdat de enige manier is stockbeeld als bewijs bij cases te zetten. De brief verbiedt dat.
- **Screenshots** (`qa/shoot.cjs`): 10 routes × 375/768/1280/1440 px, met per pagina een check op horizontale overflow, kapotte beelden, consolefouten en -waarschuwingen, mislukte requests en het aantal `h1`. Eindronde: **alle 40 schoon**. Opgeslagen in `qa/screenshots/before/` (ronde 1) en `qa/screenshots/after/` (eindronde). Scrollstaten van de hero en de signature-scène staan in `qa/screenshots/scenes/`.
- **Functioneel** (`qa/interact.cjs`): **28/28 geslaagd**:
  - mobiel menu: dialog, focus, trap, inert, Escape, focus terug, navigatie;
  - showreel: geen autoplay op de telefoon, afspeelknop, muted, autoplay op desktop;
  - filter met URL-state en reload;
  - galerijknoppen en pijltjestoetsen;
  - reviewslider;
  - formulier: 4 fouten, focus, ongeldig e-mailadres, live draaiboek, eerlijke status;
  - 17 interne links;
  - reduced motion: geen autoplay, niet gepind, titel leesbaar.
- **Performance** (`qa/perf.cjs`, lokaal, dus de netwerktijd is niet representatief):
  - Desktop: LCP 0,24 s, CLS 0,017, ca. 2 MB (vooral de showreel).
  - Mobiel, gesimuleerd 4G met 4× CPU-vertraging: LCP 2,4 s, CLS 0,012, ca. 540 kB.

  Dit is geen garantie voor productiescores. Lighthouse is niet gedraaid (niet geïnstalleerd, en niets onbekends geïnstalleerd).

**Niet beschikbaar of niet uitgevoerd:**

- De skill *web-design-guidelines* is niet geïnstalleerd. De Vercel Web Interface Guidelines zijn daarom gelezen via `raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/README.md` en handmatig toegepast.
- Er is geen 21st.dev-MCP geconfigureerd. Alle componenten zijn zelf gebouwd met CSS en Motion; er zijn geen externe componenten of licenties overgenomen.
- Er is niet getest op een echt mobiel toestel, alleen op Chromium-emulatie (touch en viewport). Safari en Firefox zijn niet getest.
- Er is geen screenreader-test gedaan, alleen een structurele controle (rollen, labels, focus).
- Er is geen geautomatiseerde contrastmeting per element gedaan, buiten de inspector.

## 8. Gevonden en opgeloste problemen

1. Lucide-iconen waren 0 px breed in ronde knoppen (flex-shrink). Opgelost met een vaste maat.
2. Horizontale overflow:
   - het citaat op 375 px (te brede woorden per regel);
   - lange woorden in koppen op `/expertise`;
   - de dienstenlijst op 768 px (ontbrekende `min-w-0`).
3. Tailwind-opacitymodifiers (`bg-midnight/80`) werkten niet op CSS-var-kleuren, waardoor scrims ontbraken. Tokens staan nu als RGB-kanalen.
4. Motion `useScroll` gaf in deze opzet een verkeerde voortgang. De signature-scène en de lichtlijn draaien nu op één rAF-lus met CSS-variabelen.
5. De lichtring liep niet gelijk met de rand van de `clip-path`-cirkel. De straal wordt nu omgerekend naar pixels.
6. **Art-director-review ronde 1.** Typografie en merk waren sterk, maar de hero-video besloeg maar 9% van het eerste scherm. Dat voelde niet filmisch. **Substantiële verbetering:** de strook opent op desktop bij scrollen tot een full-bleed showreel, en de pauzeknop staat op de video zelf. Mobiel is bewust statisch.
7. Inspector-FAILs op de homepage:
   - statements boven 36 px;
   - een citaat over drie regels (ingekort tot een letterlijk fragment met beletselteken);
   - koppen die op 768 px over drie regels liepen.
8. Crèmekleur vervangen door een koel-neutrale stone- en lila-toon. Het eyebrow-kruimelpad boven koppen is verplaatst. De kleine tekst gaat van 14 naar 15 px.
9. Op cases zonder foto stond het citaat twee keer. Dat is vervangen door een ring-band met een neutrale tekst.
10. Onder reduced motion verschenen de hero-elementen met vertraging. Die vertraging is verwijderd.

## 9. Resterende beperkingen en verdedigde WARNs

- **Horizontale galerij** (inspector: side-scroll). Gevraagd in de brief. Kaarten lopen bewust buiten de rand en er zijn zichtbare pijlknoppen.
- **Tekst over beeld in de signature-scène** (inspector: pinned-over-picture). Dit is de filmische compositie, met scrim. Het blijft een bewuste keuze.
- **Aantal lettergroottes** (inspector: 16 op de homepage). De opbouw heeft vijf rollen, maar er zitten nog tussenmaten in caseverwijzingen en citaten. Dit kan verder worden opgeschoond.
- **Cases en subpagina's hebben weinig beeld.** Dat lost zich op zodra FEMM eigen fotografie aanlevert.
- **De `gala-dinner`-foto komt uit Venetië.** Hij is in de signature-scène sfeer, geen Amsterdamse locatie.
- **De datuminvoer** volgt de taal van de browser (in de headless test Engels).
- **De showreel is ~1,3 MB en laadt op desktop met `preload=auto`.** Op mobiel laadt hij pas na een tik.

## 10. Ronde 2: sierlijker en persoonlijker (op verzoek)

**Stijl overgenomen van femmagency.nl.** De stylesheets van de huidige site zijn eenmalig opgehaald. Ze tonen:

- Raleway, licht, in hoofdletters met 2px letterspatiëring;
- Aboreto;
- lila #8C7FB5 en violet #8D6DC4;
- knoppen met 35px radius.

**Wat er in de demo is veranderd:**

- **Koppen** zijn nu Raleway 200/300 in plaats van het zware, smalle Archivo. Het display-woord “voelt.” en andere accentwoorden staan in Newsreader cursief, als op een uitnodiging.
- **Labels, navigatie en knoppen** gebruiken FEMM's kapitalen met letterspatiëring. De Engelse kickers (*Selected work*, *What we do*, *How we work*, *What they say*) knipogen naar de menu-items van de huidige site.
- **De citaatband** is lila (#8C7FB5) met een groot cursief citaat.
- **De lichtlijn** in de werkwijze loopt nu in de kantlijn, zodat hij de dunne letters niet meer kruist.
- **Afwijkingen van tasteskill-regels.** Gespatieerde kapitalen, cursieve accentwoorden en één dunne kantlijn zijn bewust toegevoegd, omdat ze bij de huisstijl van FEMM horen en de opdrachtgever erom vroeg. `lint.mjs`/`inspect.mjs` zullen deze punten melden.

**Logo's van samenwerkingen.** De sectie “Samenwerkingen” op de homepage en op /werk is nu een logomuur met 20 tegels.

- **Zes tegels hebben het echte logo**, zoals femmagency.nl het toont: Amsterdam Dance Event, Het Concertgebouw, A'DAM Toren, Westweelde, Amsterdam Reggae Festival en LIEF. De bestanden staan ongewijzigd in `public/logos/` (alleen bijgesneden en naar WebP omgezet). De tegelkleur is de achtergrondkleur van het logo zelf.
- **De andere 14 namen staan als typografische tegel** (Aboreto). Hun logobestanden konden niet worden gedownload, omdat femmagency.nl geautomatiseerde verzoeken blokkeert en die blokkade niet is omzeild. Ook een kopie via het Internet Archive is niet opgehaald.
- **Inwisselen**: zet het bestand in `public/logos/` en vul `logo` en `bg` in bij de naam in `src/content/site.ts`.
- **Rol per naam**: de tekst bij de muur zegt nog steeds dat de rol per naam niet bevestigd is. Er wordt niemand “klant” genoemd. Toestemming van de partners voor het tonen van hun logo is nog te bevestigen.

**Tests na ronde 2:**

- Build en ESLint geslaagd.
- 10 routes × 375/768/1280/1440 zonder overflow, consolefouten of kapotte beelden. Een overflow op 768 px door de bredere Raleway is gevonden en opgelost.
- 28/28 functionele tests geslaagd.

## 11. Ronde 3: één doorlopende dag (op verzoek: minder “AI”, logischer, persoonlijker)

**Diagnose van de vorige versie.** De homepage was een stapel losse blokken zonder verhaal:

- cases stonden er twee keer (redactioneel en in de galerij), citaten drie keer en contact twee keer;
- overal stonden disclaimers;
- generieke slogans;
- een donkere filmhero;
- miniatuurtjes in de tekst die als emoji lazen;
- halflege logotegels.

**Nieuw concept: de homepage is één evenementendag, verteld als FEMM's eigen draaiboek.** De volgorde volgt de echte werkwijze (Inspiratie, Creatie, Organisatie, tot “the day after”). De achtergrond loopt van ochtendlicht naar nacht en weer naar de ochtend erna. De klok in de header loopt per hoofdstuk mee.

| Tijd | Hoofdstuk | Inhoud |
| --- | --- | --- |
| 10:00 | Het idee | Moodboard-collage van polaroids met tape, één daarvan beweegt. Briefje “Geen idee is te gek!” (tekst van femmagency.nl). |
| 11:00 | Kennismaking | Het eerste gesprek (Inspiratie). Mirjam als crew-badge aan een keycord in plaats van een nepportret. Drie typeringen uit echte reviews, met naam. |
| 14:00 | Het moodboard | Interactief (Creatie): kies het soort event en het bord pint zich opnieuw. “Dit wil ik” zet dat type alvast in de briefing. |
| 17:00 | Opbouw | “Hebben we een deal? Dan mag jij loslaten.” (FEMM's eigen woorden). Een draaiboek-checklist die zich afvinkt, daarna gaat het licht aan (de backstage → spotlight-scène). |
| 20:00 | Deuren open | Getekende kaart van Amsterdam (illustratief, niet op schaal) met de vijf locaties uit de reviews. Een pin opent het verhaal als ticket. |
| 23:00 | Speeches | De reviews, één voor één. |
| 01:00 | De gastenlijst | De samenwerkingen als bedrukte gastenlijst, met de zes beschikbare logo's. |
| De dag erna | Jouw idee | De briefing met live draaiboek. |

**Beeld.** Stockbeeld is nu eerlijk ingebed: het hangt als *inspiratie* op het moodboard, zoals in FEMM's eigen Creatie-fase. Er is één duidelijke regel “Inspiratiebeelden, geen FEMM-projecten” in plaats van een disclaimer onder elk beeld. Cases zonder foto tonen geen lege vlakken met ringen meer, maar een papieren kaartje met titel en citaat.

**Opgeruimd.**

- Oude filmhero, intro-statement, dubbele werkgalerij, dienstenlijst, quote-band, e-mailsectie en de dubbele “Klaar voor iets onvergetelijks?”-CTA in de footer.
- Over FEMM gebruikt nu de crew-badge en heeft de werkwijze nog maar één keer.
- Werk toont de kaart onderaan.

**Tests na ronde 3.** Build en ESLint geslaagd. 10 routes × 4 breedtes zonder overflow, consolefouten of kapotte beelden. **33/33** functionele tests geslaagd: moodboard-keuze, voorselectie in de briefing, klok in de header, kaartpin, speeches, galerij, reviews, formulier, menu en reduced motion.

## Starten

```bash

npm install
npm run dev        # http://localhost:5174
npm run build && npm run preview   # productiebuild op http://localhost:4174
node qa/shoot.cjs qa/screenshots/new   # screenshots + checks (preview moet draaien)
node qa/interact.cjs                   # functionele tests
```
