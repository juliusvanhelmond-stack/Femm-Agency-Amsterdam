# FEMM Agency: redesign-demo, notities

Onafhankelijke redesign-demo door JUNE Studio voor FEMM Agency (creatief full-service evenementenbureau, Amsterdam).
Niet de officiële website, niet gepubliceerd op femmagency.nl, `noindex` op elke pagina (meta, `robots.txt`, `X-Robots-Tag` in `vercel.json`).
Geen tracking, geen analytics, geen cookies, geen backend. Opgesteld op 27 november 2026.

## Ronde "dynamisch, geen overkill" (1 december 2026)

Feedback op de rustige ronde: te statisch ("letterlijk wat plaatjes en tekst"); de site moet indruk maken. Teruggebracht,
gedoseerd en in de nieuwe lichte stijl. Cursor-effecten, meebewegende foto's, nummering en drukke cases blijven weg.

- **Kroon-intro** (`CrownIntro.tsx`): eerste bezoek per sessie, 0,75 s, wacht nergens op. Geen sluit-animatie bij
  paginawissels meer; pagina's komen zacht binnen (fade + 8px, 0,45 s).
- **Hero**: kop komt regel voor regel binnen, tekst en knoppen volgen; foto's wisselen met langzame zoom (Ken Burns);
  bij scrollen stapt de foto terug in een afgerond kader en drijft de tekst weg.
- **Kennismaking**: kop licht woord voor woord op tijdens het lezen; foto met lichte diepte (parallax).
- **Signatuurmoment** "Dan gaat het licht aan" (Zoom Parallax, 260vh, native scroll) tussen kennismaking en diensten.
- **Overal**: koppen, kaarten, reviews en afsluiting schuiven gestaffeld binnen (eenmalig); projectfoto's met subtiele
  parallax in hun kader; zachte zoom bij hover; namenband groter.
- **Over FEMM**: werkwijze weer als scrollverhaal met meelopende foto en voortgangslijn, zonder nummers.
- Reduced motion: alles staat stil (stilstaande hero, geen intro, collage als één beeld).

## Ronde "less is more" (1 december 2026)

Briefing: de site was creatief maar te druk, te groot en te donker. Uitgangspunt nu: rust, warmte en een duidelijke
hiërarchie, met de events en de mensen achter FEMM centraal. Het design ondersteunt, het is niet de hoofdact.

- **Design system** (`src/styles/index.css`): lichte, warme ondergronden (ivoor, lila mist, blush, zand) rond het
  FEMM-violet en logolila; donker alleen voor header, hero-overlay en footer. Eén rustige typeschaal
  (h1 34–58px, h2 27–40px, h3 19–22px, body 17px), korte regellengtes, consistente sectiepadding.
  Knoppen compact (44px, zinsopbouw, geen letterspacing): primair (inkt) en een tekstlink met pijl als secundair.
- **Weggehaald**: kroon-intro en paginaovergangen, zwevende foto bij Expertise, "Bekijk de case"-cursor, zoom-parallax,
  stapelkaarten, sticky steps, woord-voor-woord-onthulling, scrollanimaties, parallax in de hero, decoratieve
  "femm"-woordmerk in de footer. Ook `motion`, `gsap` en `lucide-react` (JS: ca. 169 kB → ca. 72 kB gzip).
- **Geen cijfers als designelement**: geen nummering (01–04, fase 1–3, beloftes, instapmanieren), geen tellers of
  kerncijfers; "15+ jaar" en "10-jarig" uitgeschreven. Alleen functionele cijfers blijven (telefoon, aantal gasten
  als feit, beeldbron, formulieropties).
- **Structuur**: Home, Diensten (`/diensten`), dienstpagina's (`/diensten/:slug`), Projecten (`/projecten`),
  casepagina's (`/projecten/:slug`), Over FEMM, Contact. Oude adressen (`/werk`, `/expertise`) sturen door.
- **Homepage**: hero met rustig wisselende foto's (5,5 s, crossfade, kleine pauzeknop, geen balk eronder), korte
  persoonlijke introductie, compact dienstenoverzicht, drie uitgelichte projecten (foto los, tekst eronder),
  namenband "Met trots samengewerkt met", compacte reviews, uitnodigende afsluiting.
- **Reviews**: alleen tekst, naam en sterren. Sterren staan alleen als de echte score per review bekend is
  (`rating` in `src/content/reviews.ts`); die is nog niet per review geverifieerd, dus nu zonder sterren.
- **Nog nodig van FEMM**: authentieke foto's van Mirjam, het team en eigen events (nu sfeer- en locatiebeelden),
  de sterrenscore per review, en echte logo's voor de namenband (nu namen als tekst).
- **Gecontroleerd**: `tsc`, `eslint`, `vite build`; `qa/shoot.cjs` op 390, 820 en 1440 px voor alle routes
  (geen overflow, geen console- of netwerkfouten, één h1 per pagina); scan op zichtbare cijfers en cursor-effecten.

De secties hieronder beschrijven eerdere rondes; wat daar staat over kroon-overgang, zwevende foto, case-label,
21st-componenten en nummering geldt niet meer.

## 0a. Extra beleving: kroon-overgang, zwevende foto, case-label

- **Kroon-overgang** (`src/components/CrownTransition.tsx`). Eerste bezoek per sessie (sessionStorage): donker scherm, een lichtpunt in de vorm van de FEMM-kroon groeit versnellend tot het scherm vrij is (0,75 s, start direct, wacht nergens op). Interne links: de kroon sluit (0,45 s), de route wisselt en scrollt naar boven terwijl het scherm donker is, de kroon opent weer (0,45 s). Cmd/ctrl/shift-klik, nieuwe tabbladen, downloads, externe links, links binnen dezelfde pagina en terug/vooruit blijven zonder overgang. Na elke paginawissel krijgt de h1 de focus. Reduced motion: geen intro, pagina's wisselen direct. De kroon is een vereenvoudigde SVG naar de kroon in het logo, met een dunne gouden rand. Deze opening vervangt de volgspot uit de vorige hero-versie, zodat er niet twee intro's na elkaar spelen.
- **Gedeelde volg-hook** (`src/lib/useFollowPointer.ts`): één requestAnimationFrame-lerp (0,15) met lichte kanteling in de bewegingsrichting. Wordt gebruikt door de zwevende expertise-foto en het case-label.
- **Expertise** (`src/components/ui/hover-image-list.tsx`): op desktop met muis volgt één foto van 320 × 220 de cursor, met max. 3° kanteling en een crossfade per rij. Bij toetsenbordfocus of reduced motion staat de foto vast naast de rij. Op touch en telefoon niets nieuws: daar staat de foto per rij in de lijst.
- **Case-label en zoom** (`src/components/ui/case-cursor.tsx`): op de werkkaarten op home en de rijen op /werk volgt een rond gouden label "Bekijk de case" de muis (veer-effect bij in- en uitklappen). De foto in de kaart zoomt in 1,2 s naar 1,05; op /werk zoomt de voorbeeldfoto naast de lijst. De hele kaart is klikbaar, de toetsenbordroute blijft de link "Lees de case" en bij focus krijgt de kaart een gouden rand. Reduced motion: geen zoom, vast label rechtsboven. Op /werk (lichte achtergrond) blijft de focusrand donker, omdat goud op gebroken wit te weinig contrast heeft.
- **Getest** (`qa/extras.cjs`, 20 controles): intro bij eerste bezoek en niet na herladen, sluit/open bij een interne link (ca. 0,95 s; de code van de andere pagina’s wordt na het laden alvast opgehaald, zodat een wissel niet op het netwerk wacht), scroll naar boven en focus op h1, ctrl-klik zonder overgang, foto en label op desktop, geen foto of label en geen horizontale scroll op de telefoon, reduced motion zonder intro en overgang. Ook `qa/interact.cjs` (29) en `qa/shoot.cjs` op 390 en 1440 px voor de vijf hoofdpagina's.

## 0. Huidige versie: rebuild met 21st.dev (1 december 2026)

Op verzoek is de site vanaf nul opnieuw ontworpen en gebouwd volgens de oorspronkelijke superprompt (“An experience before the experience”), nu met 21st.dev-componenten.

- **Vanaf nul**: ontwerp, componenten en pagina's.
- **Hergebruikt** (research, geen design): de geverifieerde inhoud (`src/content/`) en de gelicentieerde beelden met bronvermelding (`public/media`, `media-src/credits.json`).
- **Historie**: eerdere rondes staan in de git-geschiedenis. De secties 1 tot en met 11 hieronder beschrijven die rondes.

**21st.dev.** Het account staat op het gratis plan: 2 componenten per dag ophalen, AI-generatie uit (`get_usage`). Gezocht in de catalogus naar onder meer scroll-expansion hero, zoom parallax, image trail, stacking cards, hover image list en text reveal. Er zijn geen event- of agency-templates gevonden.

Opgehaald en aangepast:

1. **Zoom Parallax** (@shaban, `zoom-parallax`), voor de signature-scène “Backstage → Spotlight”.
   - Zeven beelden zoomen in tot de zaal vol gasten schermvullend is; daarna verschijnt “Dan gaat het licht aan.”
   - Aangepast: import uit `motion/react`, een tekstlaag, echte alt-teksten en een stilstaande variant bij verminderde beweging.
   - Bestand: `src/components/ui/zoom-parallax.tsx`.
2. **Scroll Stacking Cards** (@kedhareswer, `tilt-stack-scroll`, GSAP ScrollTrigger), voor uitgelicht werk.
   - Vier cases landen kantelend op elkaar, met teller en voortgangsbalk.
   - Aangepast: FEMM-typografie en -kleuren, Nederlandse labels, **snapping uit** (geen scroll-jacking), navigatie binnen de app, een typografische kaart voor een case zonder foto, een stat-veld in plaats van een prijs en mobiele fixes.
   - Bestand: `src/components/ui/tilt-stack-scroll.tsx`.

Zelf gebouwd naar de patronen die in de catalogus gevonden zijn (de daglimiet was bereikt):

- **Scroll word reveal** (`word-reveal.tsx`): naar het Motion-voorbeeld.
- **Hover image list** (`hover-image-list.tsx`): een beeld volgt de cursor langs de vijf diensten. Op touch en toetsenbord staat het beeld naast de regel, en op mobiel in de rij.
- **Sticky steps** (`sticky-steps.tsx`): de werkwijze als scrollverhaal met een meelopend beeld en een gouden voortgangslijn.
- **Marquee** (`marquee.tsx`): de namenrij, met pauzeknop en stilstand bij verminderde beweging.

**Homepage, één doorlopende experience:**

| # | Scène |
| --- | --- |
| 1 | **Opening scene "licht aan"**: de pagina opent donker, een volgspot zwaait over het podium en opent tot vol licht (1,5 s) terwijl "Events die je voelt." letter voor letter landt. Daarna wisselt het beeld elke 3,4 s tussen de vijf soorten events, elk met een label dat naar de expertisepagina linkt en een klikbare voortgangsbalk. Pauzeerbaar; bij reduced motion of databesparing één stilstaand beeld. Werkt ook op de telefoon (geen video meer, alleen foto’s). Bij scrollen stapt het beeld terug in een kader. |
| 2 | **Wie FEMM is**: woord-voor-woord-onthulling met drie kerncijfers. |
| 3 | **Backstage → Spotlight** (Zoom Parallax). |
| 4 | **Werk** (Stacking Cards). |
| 5 | **Expertise**: de hover image list. |
| 6 | **Werkwijze**: Inspiratie, Creatie, Organisatie als scrollverhaal. |
| 7 | **Mirjam en haar netwerk**, met de namenrij (rol per naam niet geclaimd). |
| 8 | **Reviews**: drie gelabelde kaarten met naam en rol. |
| 9 | **Finale**: “Let’s create *something unforgettable.*” |
| 10 | **Eventbriefing** met een live draaiboek. Het formulier opent een e-mailconcept en verstuurt niets. |

**Subpagina's** hebben elk een eigen vorm:

- **Werk**: een index met meelopend voorbeeldbeeld en filter.
- **Case**: een verhaal (cover, De vraag, Wat FEMM deed, review, locaties, volgende case).
- **Expertise**: vier instapmanieren en een tabbladkeuze per soort event.
- **Dienst**: een gesplitste opening, wat we regelen en cases uit de praktijk.
- **Over FEMM**: Mirjam, de werkwijze als tijdlijn, acht beloftes en het netwerk.
- **Contact** en **Beeldverantwoording**.

**Huisstijl**

- **Kleur**: inktviolet #0A0026 en lila #A9A1C6 (gemeten op femmagency.nl), plus #8C7FB5, ivoor en een champagne-accent #D2B57E.
- **Letters**: Archivo (variabel, SIL OFL, lokaal geladen). Koppen semi-breed en zwaar (wdth 112, wght 640) met strakke spatiëring; tekst en UI in normale breedte. Geen cursief: een tweede zinsdeel in een kop staat in dezelfde letter, een toon zachter. Koppen komen rustig als één blok in beeld in plaats van regel voor regel.
- **Logo**: het FEMM-logo, ongewijzigd.

**Techniek**

- Vite, React 18, TypeScript, Tailwind, Motion en GSAP (ScrollTrigger voor de stacking cards).
- Subpagina's worden lazy geladen: hoofdbundel 492 kB, 169 kB gzip.

**Checks (uitgevoerd)**

- `tsc`, `eslint` en `vite build` zijn groen.
- **Screenshots**: 10 routes op 375, 390, 768, 1280 en 1440 px zonder overflow, consolefouten of kapotte beelden. Onderweg gevonden en opgelost: de afgebroken lijsten op Expertise op 768 px, de footerkolom en het feitenblok op Over FEMM.
- **Scrollfilm** (`qa/film.cjs` en `qa/sheet.py`): schermbeelden tijdens het scrollen, op 1440 en 390 px, om de scroll-scènes als bezoeker te beoordelen.
  - Gevonden en opgelost: maskerkoppen die niet verschenen (de trigger zat op een weggeknipt element), een overlappende tekst in de zoomscène, de kop van de werk-kaarten onder de header, en afgekapte labels en een te smalle citaatkaart op mobiel.
- **Functioneel** (`qa/interact.cjs`): **28/28 geslaagd**:
  - menu-dialoog, focus en Escape;
  - video stil op de telefoon en afspeelbaar;
  - alle koppen zichtbaar na scrollen;
  - zoomscène met 7 beelden en de stack met 4 cases;
  - kaart-CTA navigeert naar de case;
  - 5 dienstlinks, 3 gelabelde reviews, pauzeerbare namenrij;
  - casestructuur, werkfilter;
  - tabs met pijltjestoetsen, en de dienstkeuze vult de briefing alvast in;
  - formulier: 4 fouten, focus, live draaiboek, eerlijke status;
  - 17 interne links;
  - verminderde beweging: geen autoplay, de zoomscène staat stil;
  - geen consolefouten.
- **Performance** (`qa/perf.cjs`, lokaal):
  - Desktop: LCP 1,4 s, CLS 0.
  - Mobiel, gesimuleerd 4G met 4× CPU-vertraging: LCP 2,0 s, CLS 0,001.

  Eerst was de LCP 2,1 s, omdat de introzin pas na 0,9 s verscheen. Dat is vervroegd.

**Niet uitgevoerd**: test op een echt toestel, Safari en Firefox, een screenreader-test en Lighthouse.

## 0. Huidige versie: eerste versie + feedback compagnon (30 november 2026)

Op verzoek is de site teruggezet naar de eerste versie (`c77d9e7`). Daarna is de feedback verwerkt. De latere rondes staan nog in de git-geschiedenis.

| Feedback | Wat er veranderd is |
| --- | --- |
| “Onoverzichtelijk, weet soms niet waar ik naar kijk” | Elke homepagesectie opent met een vast label en een kop (`SectionIntro`): FEMM Agency, Werk, Expertise, Werkwijze, Over FEMM, Reviews, Contact. De dubbele werkgalerij, de quote-band en de namenalinea zijn van de homepage gehaald. De homepage heeft nu negen duidelijke blokken. |
| “Mag iets luxere uitstraling” | Koppen in Newsreader Light (schreef) in plaats van zware smalle kapitalen. Labels en knoppen in kleine gespatieerde kapitalen. Een champagne-accent (#CDB07A) in plaats van fel geel, en dunne outline-knoppen. Het FEMM-woordmerk in de footer is in de sans van het logo gezet. |
| “Plaatjes achter die woorden vind ik gek” | Alle miniatuurbeeldjes in zinnen zijn verwijderd (intro en namen). |
| “Afbeeldingen groot en random, loopt niet in één met de tekst” | Uitgelicht werk toont drie gelijke kaarten (4:5) met de tekst er direct onder. Het expertisebeeld is kleiner en hangt naast de lijst. Het afsluitende beeld staat naast de contacttekst. Op Expertise, Over FEMM en de dienstpagina's staan geen grote losse fotoblokken meer. |
| “Recensies niet duidelijk dat dat recensies zijn” | Nieuwe sectie **Reviews: “Wat klanten over FEMM zeggen”**, met drie kaarten. Elke kaart toont het label “Review · type”, het citaat, de naam en de rol, plus de bron (femmagency.nl). |
| “info@femm beneden random en groot” | Vervangen door een rustig contactblok: kop, knop “Plan een kennismaking”, telefoon en mail op normale grootte. De footer herhaalt de oproep niet meer. |
| “Subpagina's mogen meer verschillen, nu foto en tekst” | Elke pagina heeft een eigen vorm (zie hieronder). |

**Vorm per subpagina:**

- **Werk**: een index met rijen (project, soort, rol van FEMM) en een meelopend voorbeeldbeeld op desktop.
- **Expertise**: bovenaan vier instapmanieren (concept, volledige organisatie, tijdelijke ondersteuning, alleen marketing). Daarna een tabblad-keuze per soort event met één paneel: wat we regelen en welke communicatie erbij hoort.
- **Over FEMM**: Mirjam, de werkwijze als tijdlijn met drie fasen, acht beloftes in een raster, het netwerk als tags en de namen en locaties als lijst.
- **Dienstpagina**: een gesplitste opening, tekst links en beeld rechts.

**Checks:**

- `tsc`, `eslint` en `vite build` zijn groen.
- 10 routes op 375, 390, 768, 1280 en 1440 px zonder overflow, consolefouten of kapotte beelden.
- **32/32** functionele tests geslaagd, inclusief nieuwe checks: reviewkaarten met label en naam, geen beelden in zinnen, geen groot e-mailadres, Expertise-tabs met muis en pijltjestoetsen, en de galerij op dienstpagina's.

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
| (vervallen) showreel.mp4/.webm | De videomontage is vervangen door de beeldwissel met losse foto’s in de hero | – |

**Share-alike.** CC BY-SA-beelden zijn alleen geschaald en bijgesneden en worden los getoond, niet gecombineerd tot een nieuw werk.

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

## Starten

```bash

npm install
npm run dev        # http://localhost:5174
npm run build && npm run preview   # productiebuild op http://localhost:4174
node qa/shoot.cjs qa/screenshots/new   # screenshots + checks (preview moet draaien)
node qa/interact.cjs                   # functionele tests
```
