export type Lang = "pl" | "en";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ugc.zebacki.pl";

/** Production guard lives here from phase 1 on. */
export const SITE_ENV = process.env.SITE_ENV ?? "development";

export const homePath = (lang: Lang) => (lang === "pl" ? "/" : "/en/");

export const messages = {
  pl: {
    skip: "Przejdź do treści",
    mainNav: "Główna",
    homeLabel: "DZ / UGC, strona główna",
    switchLabel: "EN, English version",
    switchText: "EN",
    footerDev: "Na co dzień programista:",
    title:
      "Dawid Zębacki: UGC dla marek sportowych, outdoorowych i technologicznych",
    description:
      "Filmy UGC dla marek sportowych, outdoorowych i technologicznych. Nagrywam na Pomorzu, po polsku i angielsku.",
    placeholderH1: "Strona w budowie",
  },
  en: {
    skip: "Skip to content",
    mainNav: "Main",
    homeLabel: "DZ / UGC, home",
    switchLabel: "PL, wersja polska",
    switchText: "PL",
    footerDev: "Developer by day:",
    title: "Dawid Zębacki: UGC for sports, outdoor and tech brands",
    description:
      "UGC videos for sports, outdoor and tech brands. Filmed in Pomerania, Poland, in Polish and English.",
    placeholderH1: "Site under construction",
  },
} as const satisfies Record<Lang, Record<string, string>>;
