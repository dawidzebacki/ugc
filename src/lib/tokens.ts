// Mirror of the @theme tokens in globals.css, used only by /styleguide to print values
// and contrast ratios. e2e/styleguide.spec.ts checks it stays in sync with the CSS.
export type Swatch = {
  token: string;
  hex: string;
  use: string;
  against?: string;
};

export const paletteA: Swatch[] = [
  { token: "bg", hex: "#0C0D0C", use: "tło strony" },
  { token: "surface", hex: "#161816", use: "karty, panel odtwarzacza" },
  { token: "text", hex: "#F1F0EA", use: "tekst główny", against: "bg" },
  { token: "subtle", hex: "#A6A9A1", use: "podpisy, etykiety", against: "bg" },
  {
    token: "control",
    hex: "#6E726B",
    use: "obramowania kontrolek (min. 3:1)",
    against: "bg",
  },
  {
    token: "line",
    hex: "#2B2E2B",
    use: "linie dekoracyjne, nigdy kontrolki",
    against: "bg",
  },
  {
    token: "volt",
    hex: "#D4FF3D",
    use: "CTA, aktywny filtr, fokus",
    against: "bg",
  },
  { token: "on-volt", hex: "#0C0D0C", use: "tekst na volt", against: "volt" },
  { token: "signal", hex: "#FF6A2B", use: "kropka REC, LIVE", against: "bg" },
];

// Variant B "Dziennik treningowy": paper, dark ink, orange. Orange for text is darkened.
export const paletteB: Swatch[] = [
  { token: "bg", hex: "#F3EFE4", use: "tło (kartka)" },
  { token: "surface", hex: "#FBF9F2", use: "karty", against: "bg" },
  { token: "text", hex: "#1B1A17", use: "tekst główny", against: "bg" },
  { token: "subtle", hex: "#5A574E", use: "podpisy", against: "bg" },
  {
    token: "control",
    hex: "#7A766A",
    use: "obramowania kontrolek",
    against: "bg",
  },
  { token: "line", hex: "#D8D2C2", use: "linie dekoracyjne", against: "bg" },
  {
    token: "volt",
    hex: "#B33D08",
    use: "akcent: tekst i fokus (przyciemniony pomarańcz)",
    against: "bg",
  },
  {
    token: "on-volt",
    hex: "#F3EFE4",
    use: "tekst na akcencie",
    against: "volt",
  },
  {
    token: "signal",
    hex: "#FF6A2B",
    use: "kropka REC (tylko dekoracja)",
    against: "bg",
  },
];
