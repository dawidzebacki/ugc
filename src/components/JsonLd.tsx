import { SITE_URL } from "@/lib/site";
import { profile } from "../../content/index.ts";

/** schema.org Person for the home pages. Only facts that are already public on the site. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    image: `${SITE_URL}/images/dawid-kira-960.webp`,
    knowsLanguage: ["pl", "en"],
    sameAs: [
      ...Object.values(profile.socials).filter(Boolean),
      "https://zebacki.pl",
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Static data from our own content files; `<` is escaped so it cannot close the tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
