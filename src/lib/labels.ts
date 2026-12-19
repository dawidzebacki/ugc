import type { Video } from "@/lib/content/schemas";

// Polish labels. English labels arrive with phase 5.
export const nicheLabel: Record<Video["niche"], string> = {
  strength: "Siła i siłownia",
  running: "Bieganie",
  "outdoor-dog": "Outdoor i pies",
  tech: "Tech i aplikacje",
};

export const formatLabel: Record<Video["format"], string> = {
  "talking-head": "Gadająca głowa",
  demo: "Demo produktu",
  unboxing: "Unboxing",
  voiceover: "Voiceover",
  aesthetic: "Estetyczne ujęcia",
  testimonial: "Opinia",
  "app-demo": "Demo aplikacji",
};

export const statusLabel: Record<Video["status"], string> = {
  placeholder: "PLACEHOLDER",
  spec: "SPEC",
  live: "LIVE",
};

export const formatDuration = (sec: number) => {
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
