import type { Profile } from "../src/lib/content/schemas.ts";

export const profile: Profile = {
  name: "Dawid Zębacki",
  email: "", // TODO(dawid): adres kontaktowy
  location: "Pomorze",
  languages: ["pl", "en"],
  socials: {
    // TODO(dawid): potwierdzić handle @dawidzebacki i podać pełne URL-e
  },
  // calendly: TODO(dawid): opcjonalny link do Calendly
};
