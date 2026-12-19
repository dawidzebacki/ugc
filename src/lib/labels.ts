import type { Video } from "@/lib/content/schemas";

export const statusLabel: Record<Video["status"], string> = {
  placeholder: "PLACEHOLDER",
  spec: "SPEC",
  live: "LIVE",
};

export const NICHES = [
  "strength",
  "running",
  "outdoor-dog",
  "tech",
] as const satisfies readonly Video["niche"][];
export const FORMATS = [
  "talking-head",
  "demo",
  "unboxing",
  "voiceover",
  "aesthetic",
  "testimonial",
  "app-demo",
] as const satisfies readonly Video["format"][];

export const formatDuration = (sec: number) => {
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
