// The homepage is one event day, told as FEMM's own draaiboek: from the first idea to "the day after".
// The phases are FEMM's real way of working (Inspiratie, Creatie, Organisatie); the clock is a storytelling device.
export type Chapter = { id: string; time: string; label: string; tone: "light" | "dark" };

export const chapters: Chapter[] = [
  { id: "idee", time: "10:00", label: "Het idee", tone: "light" },
  { id: "kennismaking", time: "11:00", label: "Kennismaking", tone: "light" },
  { id: "moodboard", time: "14:00", label: "Het moodboard", tone: "light" },
  { id: "opbouw", time: "17:00", label: "Opbouw", tone: "dark" },
  { id: "deuren-open", time: "20:00", label: "Deuren open", tone: "dark" },
  { id: "speeches", time: "23:00", label: "Speeches", tone: "dark" },
  { id: "gastenlijst", time: "01:00", label: "De gastenlijst", tone: "dark" },
  { id: "day-after", time: "De dag erna", label: "Jouw idee", tone: "light" },
];

/** Moodboards per kind of event. Pictures are licensed inspiration images, notes are FEMM's own words from femmagency.nl. */
export const boards = [
  {
    key: "Bruiloft",
    service: "bruiloften",
    title: "Bruiloften",
    line: "Romantisch met een edgy twist, of juist klassiek. Een bruiloft die bij jullie past, zonder opgelegd draaiboek.",
    pics: [
      { id: "wedding-tables-lights", note: "lange tafels, lichtjes" },
      { id: "rings-rose-femm", note: "het jawoord" },
      { id: "table-namecard", note: "elk detail persoonlijk" },
    ],
    notes: ["Don’t stress out about your wedding details, we got you!", "festival vibes of klassieke setting", "huwelijkswebsite & wish-list"],
  },
  {
    key: "Zakelijk",
    service: "bedrijfsevenementen",
    title: "Bedrijfsevenementen",
    line: "Jij bepaalt het doel, wij maken het werkelijkheid. Personeelsfeest, jubileum, productlancering of brand event.",
    pics: [
      { id: "conference-audience", note: "zaal vol energie" },
      { id: "gala-dinner", note: "het jubileumdiner" },
      { id: "dinner-candles", note: "aan tafel" },
    ],
    notes: ["verbindt, motiveert, informeert of activeert", "keynote, styling & entertainment", "marketing vóór, tijdens en na"],
  },
  {
    key: "Publiek",
    service: "publieksevenementen",
    title: "Publieksevenementen",
    line: "Festival, concert, beurs of sportevenement. Van concept tot strakke organisatie, of tijdelijk extra handen in de productie.",
    pics: [
      { id: "crowd-hearts", note: "handen in de lucht" },
      { id: "stage-yellow", note: "het podium" },
      { id: "spotlights-haze", note: "licht & rook" },
    ],
    notes: ["geen standaard draaiboeken, maar maatwerk", "security & traffic management", "on-site branding"],
  },
  {
    key: "Privé",
    service: "prive-evenementen",
    title: "Privé-evenementen",
    line: "Sweet Sixteen, jubileum, reünie of vrijgezellenfeest: een feest met een WOW-factor dat je gasten niet snel vergeten.",
    pics: [
      { id: "dinner-candles", note: "kaarslicht" },
      { id: "table-namecard", note: "naamkaartjes" },
      { id: "keizersgracht-bridge", note: "een avond in de stad" },
    ],
    notes: ["creatieve uitnodigingen & menukaarten", "interactieve fotomuur of guestbook", "WOW-factor"],
  },
  {
    key: "Marketing",
    service: "marketing",
    title: "Marketing & communicatie",
    line: "We zetten je gevoel en doel om in bericht en bereik: branding, content, campagnes en live communicatie.",
    pics: [
      { id: "melkweg", note: "zichtbaar in de stad" },
      { id: "spotlights-haze", note: "live content" },
      { id: "canal-night", note: "het verhaal erna" },
    ],
    notes: ["social media & content", "online & offline campagnes", "uitnodigingen, menukaarten, give-aways"],
  },
];

/** The run sheet FEMM takes over in the Organisatie phase (from the service pages of femmagency.nl). */
export const runSheet = [
  "De juiste locatie",
  "Styling, bloemen & decor",
  "Catering",
  "Een gastvrije crew",
  "Techniek & facilitair",
  "Security & traffic management",
  "Entertainment",
  "Fotografie & live content",
  "Regie op de dag zelf",
];

/**
 * Venues from the reviews on femmagency.nl, placed on an illustrated (not to scale) map of Amsterdam.
 * x/y are positions in the 1000×720 map drawing.
 */
export const mapPins: { venue: string; x: number; y: number; caseSlug: string; side: "left" | "right" | "below" }[] = [
  { venue: "Olofs Kapel", x: 545, y: 168, caseSlug: "bruiloft-olofs-kapel-scheepvaartmuseum", side: "left" },
  { venue: "Het Scheepvaartmuseum", x: 742, y: 196, caseSlug: "bruiloft-olofs-kapel-scheepvaartmuseum", side: "below" },
  { venue: "De Singelkerk", x: 425, y: 292, caseSlug: "bruiloft-singelkerk-amstel-boat-house", side: "left" },
  { venue: "Amstel Boat House", x: 640, y: 560, caseSlug: "bruiloft-singelkerk-amstel-boat-house", side: "right" },
  { venue: "De Vergulden Eenhoorn", x: 835, y: 455, caseSlug: "bruiloft-vergulden-eenhoorn", side: "below" },
];
