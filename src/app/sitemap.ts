import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Home pages only. Brand pages (/dla/*, /en/for/*) and /styleguide stay out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { pl: `${SITE_URL}/`, en: `${SITE_URL}/en/` };
  return [
    {
      url: `${SITE_URL}/`,
      alternates: { languages },
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/en/`,
      alternates: { languages },
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
