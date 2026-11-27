// Short excerpts from reviews published on femmagency.nl ("What They Say", checked 27 november 2026).
// Excerpts are verbatim unless `paraphrase` is set. Review scores are deliberately left out: the
// counts shown on the site changed between checks (4,9 / 18 earlier, 5,0 / 20 now) and need a live source.
export type Review = { text: string; by: string; role: string; kind: "zakelijk" | "leverancier" | "bruidspaar" | "partner"; lang?: "en"; paraphrase?: boolean };

export const reviews: Review[] = [
  {
    text: "Van concept tot uitvoering – het was tot in de puntjes geregeld. In één woord fantastisch!",
    by: "Esther",
    role: "Eigenaar, Miss Elegance",
    kind: "zakelijk",
  },
  {
    text: "Ondanks de uitdagende locatie en strakke planning bleef Mirjam altijd rustig, scherp en hield ze perfect het overzicht.",
    by: "Ruben",
    role: "Eigenaar, Entertainment Agency",
    kind: "leverancier",
  },
  {
    text: "Mirjam is an event organiser you can rely on: she is professional and calm.",
    by: "Oliviana & Ruben",
    role: "Bruidspaar",
    kind: "bruidspaar",
    lang: "en",
  },
  {
    text: "Mirjam is niet alleen een aanwinst voor bruidsparen, maar ook erg fijn voor ons leveranciers om mee samen te werken.",
    by: "Merel Hammer",
    role: "Eigenaar, Sugarlips Cakes",
    kind: "leverancier",
  },
  {
    text: "Jij denkt altijd mee, komt met de creatiefste ideeën en houdt rekening met alle wensen en verwachtingen.",
    by: "Milou ter Elst",
    role: "",
    kind: "partner",
  },
];
