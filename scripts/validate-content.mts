// Runs before `next build` (see package.json). Exits 1 with readable messages.
// Locally media is checked in public/media-dev/, in CI (CI=1) against media-manifest.json.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { brands } from "../content/brands.ts";
import { brandsExample } from "../content/brands.example.ts";
import { profile } from "../content/profile.ts";
import { testimonials } from "../content/testimonials.ts";
import { videos } from "../content/videos.ts";
import { brandSchema, validateContent } from "../src/lib/content/schemas.ts";
import type { MediaManifest } from "../src/lib/content/schemas.ts";

const root = resolve(import.meta.dirname, "..");
const manifestPath = join(root, "media-manifest.json");
const mediaDev = join(root, "public", "media-dev");
const manifest: MediaManifest = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, "utf8"))
  : {};

let media: MediaManifest;
let mediaSource: string;
// CI and Vercel (no gitignored public/media-dev there) validate against the committed manifest.
if (process.env.CI || process.env.VERCEL || !existsSync(mediaDev)) {
  media = manifest;
  mediaSource = "media-manifest.json";
} else {
  media = {};
  mediaSource = "public/media-dev/";
  if (existsSync(mediaDev)) {
    for (const slug of readdirSync(mediaDev)) {
      const dir = join(mediaDev, slug);
      if (!statSync(dir).isDirectory()) continue;
      const files: Record<string, number> = {};
      for (const f of readdirSync(dir)) files[f] = statSync(join(dir, f)).size;
      media[slug] = { durationSec: manifest[slug]?.durationSec ?? 0, files };
      if (!manifest[slug]) media[slug].durationSec = Number.NaN; // no manifest entry: skip duration check below
    }
  }
}
// Duration is only comparable when the manifest knows the slug.
for (const [slug, entry] of Object.entries(media)) {
  if (Number.isNaN(entry.durationSec))
    entry.durationSec = videos.find((v) => v.slug === slug)?.durationSec ?? 0;
}

const { errors, warnings } = validateContent({
  videos,
  brands,
  profile,
  testimonials,
  media,
  mediaSource,
  siteEnv: process.env.SITE_ENV,
});

// The fictional example brand must stay valid too.
for (const b of brandsExample) {
  const r = brandSchema.safeParse(b);
  if (!r.success)
    errors.push(
      `brands.example: ${r.error.issues.map((i) => i.message).join("; ")}`,
    );
}

for (const w of warnings) console.warn(`content warning: ${w}`);
if (errors.length) {
  console.error(`\nContent validation failed (${errors.length}):`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error("");
  process.exit(1);
}
console.log(
  `Content OK: ${videos.length} videos, ${brands.length} brands (SITE_ENV=${process.env.SITE_ENV || "unset"}).`,
);
