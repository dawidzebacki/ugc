import { z } from "zod";

// Pure validation (no fs). The build runs it through scripts/validate-content.ts.
// Node strips types at runtime, so type-only imports must use `import type`.

export const NICHES = ["strength", "running", "outdoor-dog", "tech"] as const;
export const FORMATS = [
  "talking-head",
  "demo",
  "unboxing",
  "voiceover",
  "aesthetic",
  "testimonial",
  "app-demo",
] as const;
export const STATUSES = ["placeholder", "spec", "live"] as const;

/** Files every video needs under <MEDIA_BASE>/<slug>/. */
export const REQUIRED_MEDIA_FILES = [
  "preview.mp4",
  "hero.mp4",
  "full.mp4",
  "poster.avif",
  "poster.webp",
  "poster-540.avif",
  "poster-540.webp",
] as const;

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be kebab-case");
const text = z.string().min(1);
const localized = z.object({ pl: text, en: text }).strict();
const niche = z.enum(NICHES);

export const videoSchema = z
  .object({
    slug,
    title: localized,
    niche,
    format: z.enum(FORMATS),
    language: z.enum(["pl", "en"]),
    status: z.enum(STATUSES),
    durationSec: z.number().positive(),
    brand: text.optional(),
    liveUrl: z.url().optional(),
    brief: localized.optional(),
    approach: localized.optional(),
    result: localized.optional(),
    telemetry: z.array(text).optional(),
    hooksGroup: text.optional(),
    rawCompare: z.boolean().optional(),
    featured: z.boolean(),
    order: z.number().int(),
  })
  .strict()
  .refine((v) => v.brand === undefined || v.status === "live", {
    path: ["brand"],
    message: "brand is allowed only when status is 'live'",
  });

export const brandSchema = z
  .object({
    slug,
    name: text,
    lang: z.enum(["pl", "en"]),
    nicheFirst: niche,
    product: text,
    hookIdeas: z.array(text).min(1).max(3),
    specVideo: slug.optional(),
  })
  .strict();

export const profileSchema = z
  .object({
    name: z.literal("Dawid Zębacki"),
    email: z.string(), // TODO(dawid): empty until the contact address is chosen
    location: z.literal("Pomorze"),
    languages: z.tuple([z.literal("pl"), z.literal("en")]),
    socials: z
      .object({
        instagram: z.url().optional(),
        tiktok: z.url().optional(),
        youtube: z.url().optional(),
      })
      .strict(),
    calendly: z.url().optional(),
    deliveryDays: z.number().int().positive().optional(),
  })
  .strict();

export const testimonialSchema = z
  .object({
    quote: localized,
    author: text,
    role: text,
    brand: text,
    permission: z.literal(true),
  })
  .strict();

export type Video = z.infer<typeof videoSchema>;
export type Brand = z.infer<typeof brandSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type Niche = (typeof NICHES)[number];

export type MediaManifest = Record<
  string,
  { durationSec: number; files: Record<string, number> }
>;

export type ContentInput = {
  videos: unknown;
  brands: unknown;
  profile: unknown;
  testimonials: unknown;
  /** Slugs that have media: from public/media-dev locally, from the manifest in CI. */
  media: MediaManifest;
  mediaSource: string;
  siteEnv: string | undefined;
};

export type ContentReport = { errors: string[]; warnings: string[] };

const fmt = (label: string, issues: z.core.$ZodIssue[]) =>
  issues.map((i) => `${label}: ${i.path.join(".") || "(root)"}: ${i.message}`);

export function validateContent(input: ContentInput): ContentReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  const videosParsed = z.array(videoSchema).safeParse(input.videos);
  const brandsParsed = z.array(brandSchema).safeParse(input.brands);
  const profileParsed = profileSchema.safeParse(input.profile);
  const testimonialsParsed = z
    .array(testimonialSchema)
    .safeParse(input.testimonials);

  if (!videosParsed.success)
    errors.push(...fmt("videos", videosParsed.error.issues));
  if (!brandsParsed.success)
    errors.push(...fmt("brands", brandsParsed.error.issues));
  if (!profileParsed.success)
    errors.push(...fmt("profile", profileParsed.error.issues));
  if (!testimonialsParsed.success)
    errors.push(...fmt("testimonials", testimonialsParsed.error.issues));

  if (videosParsed.success) {
    const videos = videosParsed.data;
    const slugs = new Set<string>();
    for (const v of videos) {
      if (slugs.has(v.slug)) errors.push(`videos: duplicate slug "${v.slug}"`);
      slugs.add(v.slug);
    }

    const featured = videos.filter((v) => v.featured);
    if (featured.length !== 1)
      errors.push(
        `videos: exactly one video must have featured: true, found ${featured.length}` +
          (featured.length
            ? ` (${featured.map((v) => v.slug).join(", ")})`
            : ""),
      );

    for (const v of videos) {
      const entry = input.media[v.slug];
      const missing = entry
        ? REQUIRED_MEDIA_FILES.filter((f) => !(f in entry.files))
        : [...REQUIRED_MEDIA_FILES];
      if (missing.length)
        errors.push(
          `videos: "${v.slug}" is missing media (${input.mediaSource}): ${missing.join(", ")}. Run scripts/encode.mjs.`,
        );
      if (v.rawCompare && !(entry && "raw.mp4" in entry.files))
        errors.push(
          `videos: "${v.slug}" has rawCompare but no raw.mp4 (${input.mediaSource})`,
        );
      if (entry && Math.abs(entry.durationSec - v.durationSec) > 1)
        errors.push(
          `videos: "${v.slug}" durationSec ${v.durationSec} differs from encoded ${entry.durationSec}`,
        );
    }

    if (brandsParsed.success) {
      for (const b of brandsParsed.data) {
        if (b.specVideo && !slugs.has(b.specVideo))
          errors.push(
            `brands: "${b.slug}" specVideo "${b.specVideo}" is not a video slug`,
          );
      }
      const seen = new Set<string>();
      for (const b of brandsParsed.data) {
        if (seen.has(b.slug)) errors.push(`brands: duplicate slug "${b.slug}"`);
        seen.add(b.slug);
      }
    }

    if (input.siteEnv === "production") {
      for (const v of videos.filter((x) => x.status === "placeholder"))
        errors.push(`production: video "${v.slug}" is still a placeholder`);
      const real = videos.filter(
        (v) => v.status === "spec" || v.status === "live",
      ).length;
      if (real < 3)
        errors.push(
          `production: need at least 3 spec/live videos, found ${real}`,
        );
    }
  }

  if (
    input.siteEnv === "production" &&
    profileParsed.success &&
    !profileParsed.data.email
  )
    warnings.push("production: profile.email is empty (TODO(dawid))");
  if (
    input.siteEnv === "production" &&
    profileParsed.success &&
    !profileParsed.data.deliveryDays
  )
    warnings.push("production: profile.deliveryDays is not set (TODO(dawid))");

  return { errors, warnings };
}
