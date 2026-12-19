import type { HomeCopy } from "./home.pl.ts";

// English copy of the home page. DRAFT copy, same status as the Polish version.
// Facts are identical; only the wording is adapted (short, concrete, no corporate talk).
export const homeEn: HomeCopy = {
  hero: {
    eyebrow: "UGC CREATOR · POMERANIA · PL / EN",
    headline:
      "Sport, outdoor, tech. Videos that look like a tip from a friend.",
    subtitle:
      "UGC videos for sports, outdoor and tech brands. Filmed in Pomerania, Poland, in Polish and English.",
    // Records come from different years: never merge into one total.
    chips: [
      "RECORDS 170 / 140 / 230 KG",
      "~50 KM FOREST ULTRA",
      "DOG IN FRAME: KIRA",
    ],
    seeVideos: "See videos",
    copy: "Copy",
    copied: "Copied",
    soundOn: "Sound on",
    soundOff: "Sound off",
  },
  videos: {
    label: "01 / VIDEOS",
    title: "Videos",
    nicheFilter: "Niche",
    formatFilter: "Format",
    all: "All",
    empty: "No videos for this filter.",
    count: "Showing: {n}",
  },
  why: {
    label: "02 / WHY ME",
    title: "Why me",
    cards: [
      {
        title: "A real user",
        body: "My records, from different years: 170 kg squat, 140 kg bench and 230 kg deadlift, at 78 kg bodyweight. Plus about 50 km of forest ultra. Goals for 2027: a 540 kg powerlifting total and the Pomerania Ultra-Trail in October. I show watch data, I don't just talk about it.",
      },
      {
        title: "I understand the product",
        body: "I'm a programmer, so app and electronics demos with screen recording are an ordinary day for me. I show how it works, not only how it looks.",
      },
      {
        title: "Outdoors and a dog",
        body: "Kira, a Hungarian Vizsla, plus the forests and beaches of Pomerania. For me the outdoors is not a backdrop, it is the workplace.",
      },
    ],
    bio: "I'm Dawid, a programmer from Rumia, Poland. After work I lift weights, run in the forest and go on long walks with Kira, my Hungarian Vizsla. My records, from different years, are a 170 kg squat, a 140 kg bench and a 230 kg deadlift, and in the forest about 50 km of ultra. Now I'm coming back to form in public, with data from my watch. I test products the way your customers will use them: at training, outdoors and at the desk.",
    photo: "Photo of Dawid",
    photoBase: "/images/dawid-kira",
    photoAlt:
      "Dawid crouching and hugging Kira, a Hungarian Vizsla, on a street in the evening.",
  },
  studio: {
    label: "03 / STUDIO",
    title: "Studio",
    gearTitle: "Gear",
    gear: [
      "Rode Wireless",
      "Fujifilm",
      "DJI Osmo Action 6",
      "Poco F7 Ultra",
      "Garmin Fenix 8 (training data)",
      "Home gym",
    ],
    solo: "I film alone, so the schedule does not depend on a crew.",
    photo: "Photo of the setup",
  },
  collab: {
    label: "04 / WORKING TOGETHER",
    title: "Working together",
    steps: [
      { title: "Brief", body: "You tell me the product and who it is for." },
      {
        title: "Script and 3 hook versions",
        body: "You get a plan for the video and three openings to pick from.",
      },
      { title: "Filming", body: "I film alone, with the product in use." },
      { title: "Delivery", body: "1 round of revisions included." },
    ],
    deliveryPrefix: "Delivery within",
    deliverablesTitle: "What you get",
    deliverables: [
      "A 9:16 video with captions",
      "Hook versions",
      "Optional: 4:5 and 16:9 versions",
      "Optional: raw files",
    ],
    rightsTitle: "Usage rights, in plain words",
    rights: [
      ["Organic (the brand's own profiles)", "included."],
      ["Paid ads", "a 30, 60 or 90 day licence, paid separately."],
      [
        "Ads from Dawid's account (Spark Ads, whitelisting)",
        "a separate line item.",
      ],
      ["Music", "a licence matched to how it is used."],
    ],
  },
  packages: {
    label: "05 / PACKAGES",
    title: "Packages",
    items: [
      {
        title: "Single video",
        body: "1 video of 15-45 s, 3 hooks, captions, 1 round of revisions.",
      },
      {
        title: "Test pack",
        body: "3 videos about one product in different formats, built for A/B tests.",
      },
      {
        title: "Ongoing",
        body: "An agreed number of videos a month, priority for dates.",
      },
    ],
    quote: "A quote within 24 h of the brief.",
  },
  testimonials: { label: "06 / TESTIMONIALS", title: "Testimonials" },
  contact: {
    label: "07 / CONTACT",
    title: "Write to me",
    lead: "Describe the product and your idea. We'll sort out the rest by e-mail.",
    calendly: "Book a call",
    facts: [
      ["Quote", "within 24 h of the brief"],
      ["Filming languages", "PL, EN"],
      ["Location", "Pomerania, Poland"],
    ],
    socials: { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" },
  },
  brand: {
    greeting: (name: string) => `Hi ${name}. This page is for you.`,
    ideas: (n: number, product: string) =>
      `${n} video ${n === 1 ? "idea" : "ideas"} for: ${product}`,
    spec: (name: string) => `A sample video made for ${name}`,
    portfolio: "And here is the rest of my work.",
  },
  labels: {
    niche: {
      strength: "Strength and gym",
      running: "Running",
      "outdoor-dog": "Outdoors and dog",
      tech: "Tech and apps",
    },
    format: {
      "talking-head": "Talking head",
      demo: "Product demo",
      unboxing: "Unboxing",
      voiceover: "Voiceover",
      aesthetic: "Aesthetic shots",
      testimonial: "Testimonial",
      "app-demo": "App demo",
    },
  },
  player: {
    close: "Close",
    prev: "Previous video",
    next: "Next video",
    play: "Play",
    pause: "Pause",
    soundOn: "Sound on",
    soundOff: "Sound off",
    progress: "Video progress",
    details: "Details",
    hideDetails: "Hide details",
    brief: "Brief",
    approach: "What I did",
    result: "Result",
    live: "See the published version",
    similar: "I want a similar video",
    similarSubject: "UGC: similar to {title}",
    hooks: "Hook variants",
    raw: "Raw",
    edit: "Edit",
    playTitle: "Play: {title}",
    announce: "Video {i} of {n}: {title}",
  },
  header: {
    anchors: [
      { id: "filmy", label: "Videos" },
      { id: "dlaczego-ja", label: "Why me" },
      { id: "wspolpraca", label: "Working together" },
      { id: "kontakt", label: "Contact" },
    ],
    write: "Write to me",
    mailSubject: "UGC: collaboration",
    menu: "Menu",
    menuClose: "Close menu",
  },
};
