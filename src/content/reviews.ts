// Short excerpts from reviews published on femmagency.nl ("What They Say", checked 27 november 2026).
// Excerpts are verbatim unless `paraphrase` is set. Review scores are deliberately left out: the
// counts shown on the site changed between checks (4,9 / 18 earlier, 5,0 / 20 now) and need a live source.
/**
 * `rating` is the star score that reviewer actually gave (1–5). It is only filled in once it has been
 * checked against the original review; without it no stars are shown, so nothing is made up.
 */
export type Review = { text: string; by: string; role: string; kind: "zakelijk" | "leverancier" | "bruidspaar" | "partner"; lang?: "en"; paraphrase?: boolean; rating?: number; home?: boolean };

export const reviews: Review[] = [
  {
    text: "Wij hebben nooit een ‘dat kan niet’ gehoord. Met veel kunde en professionaliteit heeft ze alles op rolletjes laten draaien.",
    by: "Janneke & Boudewijn",
    role: "Bruidspaar",
    kind: "bruidspaar",
    home: true,
  },
  {
    text: "Van concept tot uitvoering – het was tot in de puntjes geregeld. In één woord fantastisch!",
    by: "Esther",
    role: "Eigenaar, Miss Elegance",
    kind: "zakelijk",
    home: true,
  },
  {
    text: "Ondanks de uitdagende locatie en strakke planning bleef Mirjam altijd rustig, scherp en hield ze perfect het overzicht.",
    by: "Ruben",
    role: "Eigenaar, Entertainment Agency",
    kind: "leverancier",
    home: true,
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
