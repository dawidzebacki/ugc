"use client";

import { VideoCard } from "@/components/ui/VideoCard";
import type { Video } from "@/lib/content/schemas";
import { formatDuration, statusLabel } from "@/lib/labels";
import { MEDIA_BASE } from "@/lib/media";
import type { Lang } from "@/lib/site";

/** A single card outside the grid: opens the player through the same ?film= URL. */
export function VideoCardLink({
  video,
  lang,
  playPrefix,
}: {
  video: Video;
  lang: Lang;
  playPrefix: string;
}) {
  return (
    <VideoCard
      slug={`intro-${video.slug}`}
      title={video.title[lang]}
      posterBase={`${MEDIA_BASE}/${video.slug}`}
      meta={[
        statusLabel[video.status],
        formatDuration(video.durationSec),
        video.language.toUpperCase(),
      ]}
      playPrefix={playPrefix}
      onClick={() => {
        const next = new URLSearchParams(window.location.search);
        next.set("film", video.slug);
        history.pushState(
          { player: true },
          "",
          `${window.location.pathname}?${next}${window.location.hash}`,
        );
        window.dispatchEvent(new Event("ugc:urlchange"));
      }}
    />
  );
}
