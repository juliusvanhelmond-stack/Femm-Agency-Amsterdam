// Cases are built ONLY from facts in the reviews published on femmagency.nl (checked 27 november 2026).
// The pictures are photographs of the venues named in those reviews, never of the events themselves.
export type CaseCategory = "bruiloft" | "zakelijk" | "productie";

export type Case = {
  slug: string;
  category: CaseCategory;
  categoryLabel: string;
  title: string;
  client: string;
  venues: string[];
  role: string;
  scale?: string;
  lead: string;
  context: string[];
  contribution: string[];
  quote: { text: string; by: string; role: string; lang?: "en"; paraphrase?: boolean };
  cover?: string;
  gallery: string[];
  source: string;
  /** Shown on the homepage as a featured project. */
  featured?: boolean;
};

export const caseCategories: { id: CaseCategory; label: string }[] = [
  { id: "bruiloft", label: "Bruiloften" },
  { id: "zakelijk", label: "Zakelijk" },
  { id: "productie", label: "Productie en styling" },
];

export const cases: Case[] = [
  {
    slug: "bruiloft-olofs-kapel-scheepvaartmuseum",
    featured: true,
    category: "bruiloft",
    categoryLabel: "Bruiloft",
    title: "Olofs Kapel en Het Scheepvaartmuseum",
    client: "Janneke & Boudewijn",
    venues: ["Olofs Kapel", "Het Scheepvaartmuseum"],
    role: "Weddingplanner",
    scale: "300 gasten overdag, 200 in de avond",
    lead: "Een grote productie op twee Amsterdamse locaties, met veel specifieke wensen en leveranciers.",
    context: [
      "Het bruidspaar trouwde in Olofs Kapel en vierde het feest in Het Scheepvaartmuseum. Overdag waren er 300 gasten, in de avond 200.",
      "Het paar beschrijft zelf dat het veel verschillende wensen en leveranciers had.",
    ],
    contribution: [
      "Mirjam was de weddingplanner: ze coördineerde de wensen en de leveranciers en liet de dag volgens het paar ‘op rolletjes’ lopen.",
    ],
    quote: {
      text: "Wij hebben nooit een ‘dat kan niet’ gehoord.",
      by: "Janneke & Boudewijn",
      role: "Bruidspaar",
    },
    cover: "olofskapel-interior",
    gallery: ["olofskapel-interior", "olofskapel-portal", "scheepvaartmuseum"],
    source: "Review op femmagency.nl",
  },
  {
    slug: "jubileum-miss-elegance",
    category: "zakelijk",
    categoryLabel: "Zakelijk jubileum",
    title: "Tien jaar Miss Elegance",
    client: "Miss Elegance",
    venues: [],
    role: "Concept en organisatie",
    lead: "Het tienjarig jubileumfeest van een wax- en laserkliniek, groot en in stijl.",
    context: [
      "Eigenaar Esther wilde het tienjarig bestaan van haar kliniek groot en in stijl vieren en schakelde FEMM in om mee te denken.",
    ],
    contribution: [
      "FEMM dacht mee over de invulling, kwam met creatieve ideeën en verzorgde het feest van concept tot uitvoering, met snelle en persoonlijke communicatie.",
    ],
    quote: {
      text: "Van concept tot uitvoering – het was tot in de puntjes geregeld.",
      by: "Esther",
      role: "Eigenaar, Miss Elegance",
    },
    gallery: [],
    source: "Review op femmagency.nl",
  },
  {
    slug: "bruiloft-vergulden-eenhoorn",
    featured: true,
    category: "bruiloft",
    categoryLabel: "Bruiloft",
    title: "Last minute in De Vergulden Eenhoorn",
    client: "Oliviana & Ruben",
    venues: ["De Vergulden Eenhoorn"],
    role: "Weddingplanner",
    lead: "Ingeschakeld ongeveer een maand voor de bruiloft, en vanaf dat moment de rust zelf.",
    context: [
      "Het paar huurde FEMM pas zo’n maand voor de trouwdag in, op locatie De Vergulden Eenhoorn in Amsterdam.",
    ],
    contribution: [
      "Mirjam nam de regie, zorgde dat de bruiloft soepel verliep en lette op de kleinste details die het paar zelf over het hoofd had gezien.",
    ],
    quote: {
      text: "She took charge and made sure our wedding went smoothly.",
      by: "Oliviana & Ruben",
      role: "Bruidspaar",
      lang: "en",
    },
    cover: "vergulden-eenhoorn",
    gallery: ["vergulden-eenhoorn"],
    source: "Review op femmagency.nl",
  },
  {
    slug: "bruiloft-singelkerk-amstel-boat-house",
    featured: true,
    category: "bruiloft",
    categoryLabel: "Bruiloft",
    title: "De Singelkerk en Amstel Boat House",
    client: "Alexandra & Peter",
    venues: ["De Singelkerk", "Amstel Boat House"],
    role: "Weddingplanner",
    lead: "Van het eerste telefoontje tot de grote dag: voorbereiding op twee locaties in Amsterdam.",
    context: [
      "Het paar trouwde in De Singelkerk en vierde de dag bij Amstel Boat House.",
    ],
    contribution: [
      "Mirjam begeleidde de voorbereidingen als weddingplanner: georganiseerd, altijd een stap vooruit en op tijd voor iedere afspraak, aldus het paar.",
    ],
    quote: {
      text: "Ze is extreem goed georganiseerd, altijd een stap vooruit.",
      by: "Alexandra & Peter",
      role: "Bruidspaar",
    },
    cover: "singelkerk",
    gallery: ["singelkerk", "amstel-boathouses"],
    source: "Review op femmagency.nl",
  },
  {
    slug: "entertainment-the-rich-and-famous",
    category: "productie",
    categoryLabel: "Productie",
    title: "Coverband en DJ, op een lastige locatie",
    client: "Entertainment Agency (leverancier)",
    venues: [],
    role: "Organisatie en leverancierscoördinatie",
    lead: "Voor een van haar opdrachtgevers boekte Mirjam coverband The Rich And Famous en DJ Joost.",
    context: [
      "De locatie was uitdagend en de planning strak, schrijft het entertainmentbureau dat de artiesten leverde.",
    ],
    contribution: [
      "FEMM boekte de band en de DJ en hield als organisator het overzicht over planning en uitvoering.",
    ],
    quote: {
      text: "Ondanks de uitdagende locatie en strakke planning bleef Mirjam altijd rustig, scherp en hield ze perfect het overzicht.",
      by: "Ruben",
      role: "Eigenaar, Entertainment Agency",
    },
    gallery: [],
    source: "Review op femmagency.nl",
  },
  {
    slug: "styled-shoot-amsterdam",
    category: "productie",
    categoryLabel: "Styling",
    title: "Een styled shoot in Amsterdam",
    client: "Laura Melenhorst",
    venues: [],
    role: "Organisatie en logistiek",
    lead: "Een fotoshoot met styling, van voor tot achter geregeld.",
    context: ["Samen met Laura Melenhorst zette FEMM een styled shoot in Amsterdam neer."],
    contribution: [
      "FEMM verzorgde de organisatie en logistiek, zodat het de makers volgens Laura aan niets ontbrak.",
    ],
    quote: {
      text: "De shoot was van voor tot achter geweldig geregeld.",
      by: "Laura Melenhorst",
      role: "Samenwerkingspartner",
      paraphrase: true,
    },
    gallery: [],
    source: "Review op femmagency.nl (geparafraseerd citaat)",
  },
];

export const caseBySlug = (slug?: string) => cases.find((c) => c.slug === slug);
