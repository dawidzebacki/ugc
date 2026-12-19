import type { Metadata } from "next";
import { SITE_URL, messages, type Lang } from "@/lib/site";

export function homeMetadata(lang: Lang): Metadata {
  const t = messages[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: lang === "pl" ? "/" : "/en/",
      languages: { pl: "/", en: "/en/", "x-default": "/" },
    },
  };
}
