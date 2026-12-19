import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { brandPages } from "@/lib/brands";
import { socialMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export const generateStaticParams = () =>
  brandPages.map((b) => ({ slug: b.slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = brandPages.find((b) => b.slug === slug);
  return {
    metadataBase: new URL(SITE_URL),
    title: brand ? `${brand.name} | Dawid Zębacki UGC` : "Dawid Zębacki UGC",
    robots: { index: false, follow: false },
    ...socialMetadata("en", `/en/for/${slug}/`),
    alternates: { languages: { pl: `/dla/${slug}/`, en: `/en/for/${slug}/` } },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = brandPages.find((b) => b.slug === slug);
  if (!brand) throw new Error(`Unknown brand "${slug}"`);
  return <HomePage lang="en" brand={brand} />;
}
