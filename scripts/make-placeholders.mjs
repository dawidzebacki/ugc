// Generates 6 ffmpeg test clips and encodes them through the real pipeline.
// Usage: node scripts/make-placeholders.mjs
import { mkdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { encodeVideo, requireFfmpeg, run } from "./lib/media.mjs";

requireFfmpeg();

const FONTS = [
  "C\\:/Windows/Fonts/arialbd.ttf",
  "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
  "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
];
const fontOk = (p) => existsSync(p.replace("C\\:", "C:"));
const font = FONTS.find(fontOk);
if (!font)
  console.warn(
    "Warning: no system font found, clips will have no PLACEHOLDER caption.",
  );

const dir = join(tmpdir(), "ugc-placeholders");
mkdirSync(dir, { recursive: true });

const SLUGS = [
  "placeholder-01",
  "placeholder-02",
  "placeholder-03",
  "placeholder-04",
  "placeholder-05",
  "placeholder-06",
];
const DURATION = 10; // keep in sync with content/videos.ts

SLUGS.forEach((slug, i) => {
  const n = String(i + 1).padStart(2, "0");
  const src = join(dir, `${slug}.mp4`);
  const text = font
    ? `,drawtext=fontfile='${font}':text='PLACEHOLDER ${n}':fontsize=110:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=24:x=(w-text_w)/2:y=(h-text_h)/2`
    : "";
  const r = run("ffmpeg", [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    "-f",
    "lavfi",
    "-i",
    `testsrc2=size=1080x1920:rate=30:duration=${DURATION}${text}`,
    "-f",
    "lavfi",
    "-i",
    `sine=frequency=${220 + i * 55}:duration=${DURATION}`,
    "-af",
    "volume=0.05",
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-shortest",
    src,
  ]);
  if (r.status !== 0) {
    console.error(`Could not generate ${slug}:\n${r.stderr}`);
    process.exit(1);
  }
  encodeVideo(src, slug, { poster: "00:00:02.5" });
});

console.log(
  "\nDone. Entries live in content/videos.ts with status 'placeholder'.",
);
