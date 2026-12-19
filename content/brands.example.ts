import type { Brand } from "../src/lib/content/schemas.ts";

// Clearly fictional brand for tests of /dla/[slug] and /en/for/[slug] (phase 5).
export const brandsExample: Brand[] = [
  {
    slug: "przykladowa-marka",
    name: "Przykładowa Marka",
    lang: "pl",
    nicheFirst: "running",
    product: "fikcyjne buty do biegania",
    hookIdeas: [
      "Fikcyjny hook 1: pierwsze 3 sekundy z butami w kadrze.",
      "Fikcyjny hook 2: test w deszczu.",
    ],
  },
];
