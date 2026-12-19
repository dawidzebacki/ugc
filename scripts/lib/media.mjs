// Shared helpers for encode.mjs and make-placeholders.mjs.
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";

export const ROOT = resolve(import.meta.dirname, "..", "..");
export const MEDIA_DEV = join(ROOT, "public", "media-dev");
export const MANIFEST = join(ROOT, "media-manifest.json");

export function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: "utf8" });
  if (r.error?.code === "ENOENT")
    return { missing: true, status: 1, stdout: "", stderr: "" };
  return {
    missing: false,
    status: r.status ?? 1,
    stdout: r.stdout ?? "",
    stderr: r.stderr ?? "",
  };
}

export function requireFfmpeg() {
  for (const tool of ["ffmpeg", "ffprobe"]) {
    if (run(tool, ["-version"]).missing) {
      console.error(
        `Error: ${tool} not found in PATH. Install ffmpeg (Windows: winget install Gyan.FFmpeg, macOS: brew install ffmpeg) and restart the shell.`,
      );
      process.exit(1);
    }
  }
}

function ff(args) {
  const r = run("ffmpeg", [
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    ...args,
  ]);
  if (r.status !== 0) {
    console.error(`ffmpeg failed:\n${r.stderr}`);
    process.exit(1);
  }
}

export function probeDuration(file) {
  const r = run("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=nw=1:nk=1",
    file,
  ]);
  const d = Number.parseFloat(r.stdout);
  if (r.status !== 0 || Number.isNaN(d)) {
    console.error(`ffprobe could not read ${file}:\n${r.stderr}`);
    process.exit(1);
  }
  return d;
}

const cover = (w, h) =>
  `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},setsar=1`;

/** Produces preview.mp4, full.mp4 and the posters; updates media-manifest.json. */
export function encodeVideo(
  source,
  slug,
  { poster = "00:00:02.5", previewStart = "00:00:00", gpu = false } = {},
) {
  requireFfmpeg();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    console.error(`Error: slug "${slug}" must be kebab-case.`);
    process.exit(1);
  }
  if (!existsSync(source)) {
    console.error(`Error: source file not found: ${source}`);
    process.exit(1);
  }
  const out = join(MEDIA_DEV, slug);
  mkdirSync(out, { recursive: true });
  const duration = probeDuration(source);
  const pixfmt = ["-pix_fmt", "yuv420p", "-movflags", "+faststart"];

  const video = (rate) =>
    gpu
      ? ["-c:v", "h264_nvenc", "-preset", "p5", ...rate]
      : ["-c:v", "libx264", "-preset", "medium", ...rate];

  // Preview: 7 s, 720x1280, no audio, ~1 Mb/s.
  const previewLen = Math.min(7, duration);
  ff([
    "-ss",
    previewStart,
    "-i",
    source,
    "-t",
    String(previewLen),
    "-an",
    "-vf",
    cover(720, 1280),
    ...video(["-b:v", "1M", "-maxrate", "1.4M", "-bufsize", "2M"]),
    ...pixfmt,
    join(out, "preview.mp4"),
  ]);

  // Hero preview: lighter (540x960, 5 s, ~0.4 Mb/s, < 300 KB) so the first-screen film
  // does not hold back LCP on a mid-range Android over 4G.
  ff([
    "-ss",
    previewStart,
    "-i",
    source,
    "-t",
    String(Math.min(5, duration)),
    "-an",
    "-vf",
    cover(540, 960),
    ...video(["-b:v", "400k", "-maxrate", "500k", "-bufsize", "800k"]),
    ...pixfmt,
    join(out, "hero.mp4"),
  ]);

  // Full: 1080x1920, H.264 + AAC 128 kb/s (audio optional in the source).
  ff([
    "-i",
    source,
    "-map",
    "0:v:0",
    "-map",
    "0:a?",
    "-vf",
    cover(1080, 1920),
    ...video(gpu ? ["-cq", "23"] : ["-crf", "22"]),
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    ...pixfmt,
    join(out, "full.mp4"),
  ]);

  // Posters: one frame, then AVIF + WebP at 1080x1920 and 540x960.
  for (const [w, h, suffix] of [
    [1080, 1920, ""],
    [540, 960, "-540"],
  ]) {
    const png = join(out, `poster${suffix}.tmp.png`);
    ff([
      "-ss",
      poster,
      "-i",
      source,
      "-frames:v",
      "1",
      "-vf",
      cover(w, h),
      png,
    ]);
    ff([
      "-i",
      png,
      "-c:v",
      "libaom-av1",
      "-crf",
      "34",
      "-cpu-used",
      "6",
      "-still-picture",
      "1",
      join(out, `poster${suffix}.avif`),
    ]);
    ff([
      "-i",
      png,
      "-c:v",
      "libwebp",
      "-quality",
      "80",
      join(out, `poster${suffix}.webp`),
    ]);
    unlinkSafe(png);
  }

  const files = {};
  for (const f of [
    "preview.mp4",
    "hero.mp4",
    "full.mp4",
    "poster.avif",
    "poster.webp",
    "poster-540.avif",
    "poster-540.webp",
  ]) {
    files[f] = statSync(join(out, f)).size;
  }
  if (existsSync(join(out, "raw.mp4")))
    files["raw.mp4"] = statSync(join(out, "raw.mp4")).size;

  const durationSec = Math.round(duration * 10) / 10;
  const manifest = existsSync(MANIFEST)
    ? JSON.parse(readFileSync(MANIFEST, "utf8"))
    : {};
  manifest[slug] = { durationSec, files };
  const sorted = Object.fromEntries(
    Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)),
  );
  writeFileSync(MANIFEST, `${JSON.stringify(sorted, null, 2)}\n`);

  console.log(`\n${slug}: durationSec = ${durationSec}`);
  for (const [f, size] of Object.entries(files))
    console.log(`  ${f.padEnd(18)} ${(size / 1024).toFixed(1)} KB`);
  return { durationSec, files };
}

import { unlinkSync } from "node:fs";
function unlinkSafe(f) {
  try {
    unlinkSync(f);
  } catch {}
}
