import type { Lang } from "@/lib/site";
import { homeEn } from "./home.en.ts";
import { homePl, type HomeCopy } from "./home.pl.ts";

export type { HomeCopy };
export const getCopy = (lang: Lang): HomeCopy =>
  lang === "pl" ? homePl : homeEn;

/** The only parts of the copy that client components receive (the rest stays on the server). */
export type GridCopy = Pick<HomeCopy, "videos" | "labels" | "player">;
export const gridCopy = (copy: HomeCopy): GridCopy => ({
  videos: copy.videos,
  labels: copy.labels,
  player: copy.player,
});
