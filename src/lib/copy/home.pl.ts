// All visible Polish copy of the home page. Everything here is DRAFT copy
// until Dawid approves it (PLAN.md, phase 3), except text marked "approved".

export const home = {
  // DRAFT copy
  hero: {
    eyebrow: "UGC CREATOR · POMORZE · PL / EN",
    headline:
      "Sport, outdoor, tech. Filmy, które wyglądają jak polecenie od kumpla.",
    subtitle:
      "Filmy UGC dla marek sportowych, outdoorowych i technologicznych. Nagrywam na Pomorzu, po polsku i angielsku.",
    // Records come from different years (PLAN.md, section 14): never merge into one total.
    chips: [
      "REKORDY 170 / 140 / 230 KG",
      "~50 KM ULTRA W LESIE",
      "PIES W KADRZE: KIRA",
    ],
    seeVideos: "Zobacz filmy",
    copy: "Kopiuj",
    copied: "Skopiowano",
    soundOn: "Włącz dźwięk",
    soundOff: "Wyłącz dźwięk",
  },
  // DRAFT copy
  videos: {
    label: "01 / FILMY",
    title: "Filmy",
    nicheFilter: "Nisza",
    formatFilter: "Format",
    all: "Wszystkie",
    empty: "Brak filmów dla tego filtra.",
    count: (n: number) => `Pokazano: ${n}`,
  },
  // DRAFT copy
  why: {
    label: "02 / DLACZEGO JA",
    title: "Dlaczego ja",
    cards: [
      {
        title: "Prawdziwy użytkownik",
        body: "Moje rekordy z różnych lat: 170 kg w przysiadzie, 140 kg w wyciskaniu i 230 kg w martwym ciągu, przy 78 kg masy ciała. Do tego ok. 50 km ultra w lesie. Cele na 2027: 540 kg w sumie trójboju i Pomerania Ultra-Trail w październiku. Dane z zegarka pokazuję, nie opowiadam.",
      },
      {
        title: "Rozumiem produkt",
        body: "Jestem programistą, więc demo aplikacji i elektroniki z nagraniem ekranu to dla mnie codzienność. Pokażę, jak coś działa, a nie tylko jak wygląda.",
      },
      {
        title: "Plener i pies",
        body: "Kira, wyżeł węgierski, oraz lasy i plaże Pomorza. Plener to u mnie nie tło, tylko miejsce pracy.",
      },
    ],
    // approved by Dawid (PLAN.md, section 7)
    bio: "Jestem Dawid, programista z Rumi. Po pracy podnoszę ciężary, biegam po lesie i chodzę na długie spacery z Kirą, wyżłem węgierskim. Moje rekordy z różnych lat to 170 kg w przysiadzie, 140 kg w wyciskaniu i 230 kg w martwym ciągu, a w lesie około 50 km ultra. Dziś wracam do formy publicznie, z danymi z zegarka. Testuję produkty tak, jak będą ich używać Twoi klienci: na treningu, w terenie i przy biurku.",
    photo: "Zdjęcie Dawida",
    photoBase: "/images/dawid-kira",
    photoAlt:
      "Dawid kuca i obejmuje Kirę, wyżła węgierskiego, wieczorem na ulicy.",
  },
  // DRAFT copy
  studio: {
    label: "03 / STUDIO",
    title: "Studio",
    gearTitle: "Sprzęt",
    gear: [
      "Rode Wireless",
      "Fujifilm",
      "DJI Osmo Action 6",
      "Poco F7 Ultra",
      "Garmin Fenix 8 (dane z treningów)",
      "Domowa siłownia",
    ],
    solo: "Nagrywam sam, więc termin nie zależy od ekipy.",
    photo: "Zdjęcie stanowiska",
  },
  // DRAFT copy
  collab: {
    label: "04 / WSPÓŁPRACA",
    title: "Współpraca",
    steps: [
      { title: "Brief", body: "Mówisz, co za produkt i do kogo." },
      {
        title: "Scenariusz i 3 wersje hooka",
        body: "Dostajesz plan filmu i trzy otwarcia do wyboru.",
      },
      { title: "Nagranie", body: "Kręcę sam, z produktem w użyciu." },
      { title: "Oddanie", body: "1 runda poprawek w cenie." },
    ],
    deliveryPrefix: "Oddanie do",
    deliverablesTitle: "Co dostajesz",
    deliverables: [
      "Film 9:16 z napisami",
      "Wersje hooka",
      "Opcjonalnie: wersje 4:5 i 16:9",
      "Opcjonalnie: surowe pliki",
    ],
    rightsTitle: "Prawa, prostym językiem",
    rights: [
      ["Organicznie (profile marki)", "w cenie."],
      ["Reklama płatna", "licencja 30, 60 albo 90 dni, płatna osobno."],
      ["Reklama z konta Dawida (Spark Ads, whitelisting)", "osobna pozycja."],
      ["Muzyka", "licencja dopasowana do sposobu użycia."],
    ] as const,
  },
  // DRAFT copy
  packages: {
    label: "05 / PAKIETY",
    title: "Pakiety",
    items: [
      {
        title: "Pojedynczy film",
        body: "1 film 15–45 s, 3 hooki, napisy, 1 runda poprawek.",
      },
      {
        title: "Pakiet testowy",
        body: "3 filmy o jednym produkcie w różnych formatach, pod testy A/B.",
      },
      {
        title: "Stała współpraca",
        body: "Ustalona liczba filmów miesięcznie, pierwszeństwo terminów.",
      },
    ],
    quote: "Wycena w 24 h po briefie.",
  },
  testimonials: { label: "06 / OPINIE", title: "Opinie" },
  // DRAFT copy
  contact: {
    label: "07 / KONTAKT",
    title: "Napisz",
    lead: "Opisz produkt i pomysł. Resztę ustalimy mailem.",
    calendly: "Umów rozmowę",
    facts: [
      ["Wycena", "w 24 h po briefie"],
      ["Języki nagrań", "PL, EN"],
      ["Lokalizacja", "Pomorze"],
    ] as const,
    socials: { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" },
  },
  header: {
    anchors: [
      { id: "filmy", label: "Filmy" },
      { id: "dlaczego-ja", label: "Dlaczego ja" },
      { id: "wspolpraca", label: "Współpraca" },
      { id: "kontakt", label: "Kontakt" },
    ],
    write: "Napisz",
    mailSubject: "UGC: współpraca",
    menu: "Menu",
    menuClose: "Zamknij menu",
  },
} as const;
