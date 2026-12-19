import type { Metadata } from "next";
import { SITE_URL, messages, type Lang } from "@/lib/site";

const ogImage = (lang: Lang) => ({
  url: `/og-${lang}.jpg`,
  width: 1200,
  height: 630,
  alt: messages[lang].title,
});

/** Shared Open Graph + Twitter block; `path` is the page's canonical path. */
export function socialMetadata(
  lang: Lang,
  path: string,
  title?: string,
): Metadata {
  const t = messages[lang];
  return {
    openGraph: {
      type: "website",
      siteName: "Dawid Zębacki UGC",
      locale: lang === "pl" ? "pl_PL" : "en_US",
      alternateLocale: lang === "pl" ? "en_US" : "pl_PL",
      url: path,
      title: title ?? t.title,
      description: t.description,
      images: [ogImage(lang)],
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? t.title,
      description: t.description,
      images: [ogImage(lang).url],
    },
  };
}

export function homeMetadata(lang: Lang): Metadata {
  const t = messages[lang];
  const path = lang === "pl" ? "/" : "/en/";
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: path,
      languages: { pl: "/", en: "/en/", "x-default": "/" },
    },
    ...socialMetadata(lang, path),
  };
}
