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
import { profile, testimonials, videos } from "../../../content/index.ts";

export default function HomePl() {
  const featured = videos.find((v) => v.featured);
  if (!featured)
    throw new Error(
      "No featured video (content validation should have caught this)",
    );
  return (
    <>
      <Hero email={profile.email} featuredSlug={featured.slug} />
      <VideosSection videos={videos} email={profile.email} />
      <WhySection />
      <StudioSection />
      <CollabSection deliveryDays={profile.deliveryDays} />
      <PackagesSection />
      <TestimonialsSection items={testimonials} />
      <ContactSection profile={profile} />
    </>
  );
}
