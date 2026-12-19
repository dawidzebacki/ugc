import { PersonJsonLd } from "@/components/JsonLd";
import { AnalyticsContext } from "@/components/AnalyticsContext";
import { Hero } from "@/components/home/Hero";
import {
  CollabSection,
  ContactSection,
  PackagesSection,
  StudioSection,
  TestimonialsSection,
  VideosSection,
  WhySection,
} from "@/components/home/Sections";
import { BrandIntro } from "@/components/home/BrandIntro";
import type { Brand } from "@/lib/content/schemas";
import { getCopy } from "@/lib/copy";
import type { Lang } from "@/lib/site";
import { profile, testimonials, videos } from "../../../content/index.ts";

/** The whole one-page portfolio. With `brand` it opens with a personal greeting and ideas. */
export function HomePage({ lang, brand }: { lang: Lang; brand?: Brand }) {
  const copy = getCopy(lang);
  const featured = videos.find((v) => v.featured);
  if (!featured)
    throw new Error(
      "No featured video (content validation should have caught this)",
    );
  return (
    <>
      {!brand && <PersonJsonLd />}
      {brand && <AnalyticsContext brand={brand.slug} />}
      {brand && <BrandIntro brand={brand} copy={copy} lang={lang} />}
      <Hero
        copy={copy}
        email={profile.email}
        featuredSlug={featured.slug}
        asH2={Boolean(brand)}
      />
      <VideosSection
        videos={videos}
        email={profile.email}
        copy={copy}
        lang={lang}
        nicheFirst={brand?.nicheFirst}
      />
      <WhySection copy={copy} />
      <StudioSection copy={copy} />
      <CollabSection
        copy={copy}
        lang={lang}
        deliveryDays={profile.deliveryDays}
      />
      <PackagesSection copy={copy} />
      <TestimonialsSection items={testimonials} copy={copy} lang={lang} />
      <ContactSection profile={profile} copy={copy} />
    </>
  );
}
