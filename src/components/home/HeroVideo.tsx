"use client";

import { useEffect, useRef, useState } from "react";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { track } from "@/lib/analytics";
import { mediaUrl } from "@/lib/media";

const tc = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Featured film: poster is the LCP image, muted preview loops on top, sound switches to full.mp4. */
export function HeroVideo({
  slug,
  soundOn,
  soundOff,
}: {
  slug: string;
  soundOn: string;
  soundOff: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const [time, setTime] = useState({ now: 0, total: 0 });

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    // Start only after the page has loaded, so the poster stays the LCP element and the
    // hero preview does not compete with it. Autoplay can be refused (e.g. iOS low-power
    // mode): the poster simply stays.
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => el.play().catch(() => {}), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  function toggleSound() {
    const el = video.current;
    if (!el) return;
    const next = !sound;
    el.src = mediaUrl(slug, next ? "full.mp4" : "hero.mp4");
    el.muted = !next;
    el.loop = !next;
    el.play().catch(() => {});
    setSound(next);
    if (next) track("sound_on", { slug, where: "hero" });
  }

  return (
    <div>
      <ViewfinderFrame>
        <div className="relative aspect-[9/16] overflow-hidden">
          <picture>
            <source
              type="image/avif"
              srcSet={`${mediaUrl(slug, "poster-540.avif")} 540w, ${mediaUrl(slug, "poster.avif")} 1080w`}
              sizes="(min-width: 768px) 320px, 70vw"
            />
            <source
              type="image/webp"
              srcSet={`${mediaUrl(slug, "poster-540.webp")} 540w, ${mediaUrl(slug, "poster.webp")} 1080w`}
              sizes="(min-width: 768px) 320px, 70vw"
            />
            <img
              src={mediaUrl(slug, "poster-540.webp")}
              alt=""
              width={540}
              height={960}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          <video
            ref={video}
            src={mediaUrl(slug, "hero.mp4")}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            onTimeUpdate={(e) =>
              setTime({
                now: e.currentTarget.currentTime,
                total: e.currentTarget.duration || 0,
              })
            }
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
          />
          {playing && (
            <span
              aria-hidden="true"
              className="t-label bg-bg/70 text-text absolute top-2 left-2 flex items-center gap-2 px-2 py-1"
            >
              <span className="bg-signal inline-block h-2 w-2 rounded-full" />
              REC {tc(time.now)} / {tc(time.total)}
            </span>
          )}
          <button
            type="button"
            aria-pressed={sound}
            onClick={toggleSound}
            className="t-label bg-bg text-text border-control absolute bottom-2 left-2 min-h-11 border px-3"
          >
            {sound ? soundOff : soundOn}
          </button>
        </div>
      </ViewfinderFrame>
    </div>
  );
}
