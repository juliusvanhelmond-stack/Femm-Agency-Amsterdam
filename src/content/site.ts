// Facts verified on femmagency.nl (27 november 2026). Nothing here is invented; see DEMO_NOTES.md.
export const site = {
  name: "FEMM Agency",
  tagline: "Event management & marketing",
  descriptor: "Creatief full-service evenementenbureau in Amsterdam",
  city: "Amsterdam",
  experience: "Ruim vijftien jaar ervaring in evenementenorganisatie",
  phone: "+31 6 41 84 42 98",
  phoneHref: "tel:+31641844298",
  email: "info@femmagency.nl",
  officialSite: "https://femmagency.nl/",
  legal: [
    { label: "Algemene voorwaarden", href: "https://femmagency.nl/algemene-voorwaarden/" },
    { label: "Privacyverklaring", href: "https://femmagency.nl/privacy-verklaring/" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/femm_agency/" },
    { label: "Pinterest", href: "https://www.pinterest.com/femm_agency/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100070918926436" },
  ],
};

export const nav = [
  { label: "Diensten", to: "/diensten" },
  { label: "Projecten", to: "/projecten" },
  { label: "Over FEMM", to: "/over-femm" },
  { label: "Contact", to: "/contact" },
];

/** The eight promises listed under "Onze werkwijze" on femmagency.nl/femm-agency, lightly shortened. */
export const promises = [
  "Ruim vijftien jaar ervaring in evenementenorganisatie",
  "Op de hoogte van trends en ontwikkelingen in de eventbranche",
  "Unieke, creatieve concepten: maatwerk met lef",
  "Van concept tot uitvoering, tot in detail verzorgd",
  "Marketing en communicatie die je event naar een hoger niveau tilt",
  "Voor iedere opdracht het juiste team leveranciers",
  "“Nee” is geen optie: we denken in oplossingen",
  "Organisatietalent in ons DNA, oog voor detail en liefde voor het vak",
];

/** The three phases, as on femmagency.nl/femm-agency. */
export const phases = [
  {
    name: "Inspiratie",
    line: "Inspiratie: eerst luisteren we.",
    short: "Een persoonlijk, vrijblijvend gesprek over je wensen, doelen, gasten, budget en de beleving die je zoekt.",
    long: [
      "In deze eerste fase maken we kennis in een persoonlijk, vrijblijvend gesprek.",
      "We brainstormen samen: wat zijn de verwachtingen, wensen en ideeën? Wat zijn de doelstellingen, wie zijn je gasten en wat is het budget? En welke beleving wil je creëren?",
      "Geen idee is te gek. We luisteren écht en leggen samen de basis voor het event.",
    ],
    image: "olofskapel-interior",
  },
  {
    name: "Creatie",
    line: "Creatie: dan maken we het concept.",
    short: "Alle input wordt een maatwerkconcept: een creatief plan, een moodboard en een offerte op maat.",
    long: [
      "De inspiratie wordt omgezet in een uniek, op maat gemaakt concept voor je event of bruiloft.",
      "We vertalen alle input naar een concreet plan, afgestemd op wensen, doelstellingen en budget. Komt er tussentijds nog een geweldig idee boven? Geen probleem, we schakelen snel.",
      "Je ontvangt een creatief plan, een moodboard en een offerte op maat.",
    ],
    image: "table-namecard",
  },
  {
    name: "Organisatie",
    line: "Organisatie: daarna laat jij het los.",
    short: "Regie, leveranciers, uitvoering en nazorg. Rust en overzicht, tot en met the day after.",
    long: [
      "Hebben we een deal? Vanaf hier kun jij het loslaten.",
      "We nemen de organisatie volledig uit handen en zorgen voor rust, overzicht, heldere communicatie en een ijzersterke uitvoering, tot “the day after”.",
      "De juiste locatie, verfijnde styling, goede catering, een gastvrije crew, entertainment en decor: een totaalbeleving waarin alles klopt.",
    ],
    image: "gala-dinner",
  },
];

/** The specialist network as named on the service pages of femmagency.nl. */
export const network = [
  "Unieke locaties",
  "Catering",
  "Gastvrije crew",
  "Styling en decor",
  "Techniek en facilitair",
  "Security en traffic management",
  "Entertainment",
  "Fotografie",
  "Keynote-sprekers",
];

/**
 * Names and venues that femmagency.nl shows in its logo and venue rows. The site does not state
 * FEMM's role per name (venue, client, partner or production), so this demo does not either.
 */
export const shownNames: { name: string; image?: string }[] = [
  { name: "Amsterdam Dance Event" },
  { name: "SAIL Amsterdam", image: "sail-2015" },
  { name: "Melkweg", image: "melkweg" },
  { name: "AFAS Live" },
  { name: "Het Concertgebouw", image: "concertgebouw-night" },
  { name: "A'DAM Toren", image: "adam-toren-eye" },
  { name: "Het Scheepvaartmuseum", image: "scheepvaartmuseum" },
  { name: "Olofs Kapel", image: "olofskapel-portal" },
  { name: "Amstel Boat House" },
  { name: "De Vergulden Eenhoorn", image: "vergulden-eenhoorn" },
  { name: "Hoogtij" },
  { name: "TAETS" },
  { name: "STRAAT" },
  { name: "Circa Amsterdam" },
  { name: "Amsterdam Reggae Festival" },
  { name: "Westweelde" },
  { name: "LIEF" },
  { name: "NH Hotels" },
  { name: "Basecamp Haarlem" },
  { name: "DNS Productions" },
];
