import type { Profile } from "../src/lib/content/schemas.ts";

export const profile: Profile = {
  name: "Dawid Zębacki",
  email: "Dawid.zebacki.media@gmail.com",
  location: "Pomorze",
  languages: ["pl", "en"],
  socials: {
    // TODO(dawid): potwierdzić handle @dawidzebacki i podać pełne URL-e
  },
  // calendly: TODO(dawid): opcjonalny link do Calendly
  // deliveryDays: TODO(dawid): czas oddania filmu w dniach
};
