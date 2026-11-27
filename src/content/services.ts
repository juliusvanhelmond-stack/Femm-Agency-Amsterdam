// The five services, written from the service pages on femmagency.nl. No packages, no prices.
export type Service = {
  slug: string;
  kind: string;
  title: string;
  heading: string;
  promise: string;
  examples: string;
  summary: string;
  body: string[];
  arranges: string[];
  communication: string[];
  image: string;
  detailImage: string;
  cta: string;
  caseCategory?: "bruiloft" | "zakelijk" | "productie";
};

export const services: Service[] = [
  {
    slug: "publieksevenementen",
    kind: "Publiek",
    title: "Publieksevenementen",
    heading: "Voor een publiek dat je niet vergeet.",
    promise: "Jouw event, intiem of grootschalig, tot in detail verzorgd.",
    examples: "Festival, concert, beurs, sportevenement",
    summary:
      "Een concept from scratch, organisatie van A tot Z of tijdelijk extra ondersteuning tijdens voorbereiding en productie.",
    body: [
      "Wil je een succesvol evenement organiseren, maar ontbreekt het aan expertise of tijd? Of zoek je extra ondersteuning tijdens de voorbereiding of de productie? FEMM neemt het uit handen en zorgt voor rust, overzicht, heldere communicatie en een ijzersterke uitvoering.",
      "Op basis van je doelstelling, ideeën en budget ontstaat een totaalconcept. Beurs, sportevenement, festival of concert: geen standaard draaiboek, maar maatwerk.",
    ],
    arranges: ["Unieke locatie", "Catering", "Gastvrije crew", "Security en traffic management", "Techniek en facilitair", "Entertainment en decor"],
    communication: ["Promotiecampagnes online en offline", "Webdesign en social media", "Content en persberichten", "Live communicatie en engagement tools", "On-site branding"],
    image: "crowd-hearts",
    detailImage: "stage-yellow",
    cta: "Bespreek je publieksevenement",
  },
  {
    slug: "bedrijfsevenementen",
    kind: "Zakelijk",
    title: "Bedrijfsevenementen",
    heading: "Jij bepaalt het doel, wij maken het waar.",
    promise: "Onbezorgd genieten van je event.",
    examples: "Personeelsfeest, jubileum, productlancering, brand event, opening",
    summary:
      "Een programma op maat van je bedrijfscultuur en doelstelling: verbinden, motiveren, informeren of activeren.",
    body: [
      "Wil je een bedrijfsevenement inzetten om een marketing- of verkoopdoel te versterken? Of ligt de focus op beleving, verbinding of waardering? Het doel is altijd het begin.",
      "FEMM vertaalt die doelstelling naar een creatief evenement met een heldere boodschap. Van concept tot “the day after” wordt het hele traject verzorgd, zodat jij zorgeloos geniet van een professioneel georganiseerd event.",
    ],
    arranges: ["Unieke locatie", "Catering", "Gastvrije crew", "Keynote-sprekers", "Styling", "Entertainment"],
    communication: ["Strategie vóór, tijdens en na het event", "Promotiecampagnes en webdesign", "Social media en content", "Live communicatie en engagement tools", "On-site branding"],
    image: "conference-audience",
    detailImage: "gala-dinner",
    cta: "Bespreek je bedrijfsevenement",
    caseCategory: "zakelijk",
  },
  {
    slug: "bruiloften",
    kind: "Bruiloft",
    title: "Bruiloften",
    heading: "Romantisch, met een eigen twist.",
    promise: "Uniek, persoonlijk en memorabel.",
    examples: "Van industrieel tot klassiek, van groots tot creatief met budget",
    summary:
      "Een bruiloft die bij jullie past, zonder opgelegd draaiboek. Volledige organisatie tot in de kleinste details.",
    body: [
      "Op zoek naar een weddingplanner die jullie bruiloft nét dat beetje extra geeft en out of the box denkt? Aan de hand van jullie wensen ontstaat een unieke, persoonlijke en memorabele dag: van festival vibes tot een klassieke setting.",
      "Ook wie de liefde wil vieren zonder officieel jawoord kan bij FEMM terecht voor een liefdesfeest.",
    ],
    arranges: ["Trouwlocatie", "Styling en bloemen", "Catering", "Entertainment", "Fotografie", "Regie op de dag zelf"],
    communication: ["Creatieve uitnodigingen", "Huwelijkswebsite en online wish-list", "Social media-accounts", "Gepersonaliseerde details", "Live content tijdens de dag"],
    image: "wedding-tables-lights",
    detailImage: "rings-rose-femm",
    cta: "Plan een kennismaking",
    caseCategory: "bruiloft",
  },
  {
    slug: "prive-evenementen",
    kind: "Privé",
    title: "Privé-evenementen",
    heading: "Iets te vieren? Dan met een WOW-factor.",
    promise: "Onvergetelijke momenten, professioneel verzorgd.",
    examples: "Sweet Sixteen, jubileum, reünie, vrijgezellenfeest",
    summary:
      "Een persoonlijk feest van creatieve invulling tot stijlvolle uitvoering, met locatie, styling, catering en entertainment uit het netwerk.",
    body: [
      "Heb je een speciale gelegenheid die je op een onvergetelijke manier wilt vieren? FEMM creëert een uniek en persoonlijk feest, volledig afgestemd op je wensen en ideeën.",
      "Met een netwerk van specialisten wordt alles samengebracht tot één geheel: een feest dat je gasten niet snel vergeten.",
    ],
    arranges: ["Unieke locatie", "Styling en decor", "Catering", "Entertainment"],
    communication: ["Creatieve uitnodigingen en menukaarten", "Persoonlijke website en online wish-list", "Social media-accounts", "Interactieve fotomuur of guestbook"],
    image: "dinner-candles",
    detailImage: "table-namecard",
    cta: "Vertel wat je wilt vieren",
  },
  {
    slug: "marketing",
    kind: "Marketing",
    title: "Marketing en communicatie",
    heading: "Je gevoel en doel, omgezet in bericht en bereik.",
    promise: "Impact vóór, tijdens en na het event.",
    examples: "Strategie, branding, content, campagnes, live communicatie",
    summary:
      "Een marketingstrategie die aansluit op je doelstelling en doelgroep, ook als losse opdracht naast of zonder organisatie.",
    body: [
      "Hoe bereik je je doelgroep en zorg je voor impact vóór, tijdens en na het event? Voor bedrijfs- en publieksevenementen ontwikkelt FEMM een doordachte marketingstrategie, van branding en positionering tot uitvoering.",
      "Ook voor bruiloften en privé-evenementen wordt de communicatie verzorgd, afgestemd op de gelegenheid, het thema en de gasten. Alles vormt één samenhangend geheel.",
    ],
    arranges: ["Branding en positionering", "Social media marketing", "Content creatie", "Online en offline campagnes", "Webdesign en e-mailmarketing"],
    communication: ["Live communicatie", "On-site branding", "Interactieve tools", "Real-time content", "Uitnodigingen, menukaarten en give-aways"],
    image: "melkweg",
    detailImage: "spotlights-haze",
    cta: "Bespreek je marketingvraag",
  },
];

export const serviceBySlug = (slug?: string) => services.find((s) => s.slug === slug);
