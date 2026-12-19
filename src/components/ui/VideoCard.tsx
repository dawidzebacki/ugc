"use client";

import { useEffect, useRef, useState } from "react";
import { Sticker } from "@/components/ui/Sticker";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";

const SIZES = "(min-width: 1280px) 280px, (min-width: 768px) 30vw, 46vw";
const tc = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export type VideoCardState = "rest" | "preview" | "focus";

/**
 * One button per film. `previewSrc` + `playing` drive the muted loop; the parent decides
 * who plays (max 2 at once, none with reduced motion). `state` forces a look in /styleguide.
 */
export function VideoCard({
  slug,
  title,
  posterBase,
  meta,
  state = "rest",
  timecode = "00:12 / 00:27",
  previewSrc,
  playing = false,
  onClick,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  cardRef,
  playPrefix = "Odtwórz: ",
}: {
  slug?: string;
  title: string;
  posterBase: string;
  meta: string[];
  state?: VideoCardState;
  timecode?: string;
  previewSrc?: string;
  playing?: boolean;
  onClick?: () => void;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  cardRef?: (el: HTMLButtonElement | null) => void;
  playPrefix?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [time, setTime] = useState({ now: 0, total: 0 });

  useEffect(() => {
    const el = video.current;
    if (!el || !previewSrc) return;
    if (playing) {
      if (!el.getAttribute("src")) el.src = previewSrc;
      // play() can be refused (e.g. iOS low-power mode): the poster simply stays.
      el.play().catch(() => setVisible(false));
    } else {
      el.pause();
    }
  }, [playing, previewSrc]);

  const showRec = state === "preview" || (visible && playing);

  return (
    <button
      type="button"
      ref={cardRef}
      data-card={slug}
      onClick={onClick}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      className={`bg-surface flex w-full flex-col text-left ${state === "focus" ? "outline-volt outline-2 outline-offset-3" : ""}`}
    >
      <span className="order-3 block px-2 pt-2 pb-3 font-semibold">
        <span className="sr-only">{playPrefix}</span>
        {title}
      </span>
      <ViewfinderFrame className="order-1">
        <span className="relative block aspect-[9/16] overflow-hidden">
          <picture>
            <source
              srcSet={`${posterBase}/poster-540.avif 540w, ${posterBase}/poster.avif 1080w`}
              sizes={SIZES}
              type="image/avif"
            />
            <source
              srcSet={`${posterBase}/poster-540.webp 540w, ${posterBase}/poster.webp 1080w`}
              sizes={SIZES}
              type="image/webp"
            />
            <img
              src={`${posterBase}/poster-540.webp`}
              alt=""
              width={540}
              height={960}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </picture>
          {previewSrc && (
            <video
              ref={video}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={() => setVisible(true)}
              onPause={() => setVisible(false)}
              onTimeUpdate={(e) =>
                setTime({
                  now: e.currentTarget.currentTime,
                  total: e.currentTarget.duration || 0,
                })
              }
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
            />
          )}
          {showRec && (
            <span
              aria-hidden="true"
              className="t-label bg-bg/70 text-text absolute top-2 left-2 flex items-center gap-2 px-2 py-1"
            >
              <span className="bg-signal inline-block h-2 w-2 rounded-full" />
              REC{" "}
              {state === "preview"
                ? timecode
                : `${tc(time.now)} / ${tc(time.total)}`}
            </span>
          )}
        </span>
      </ViewfinderFrame>
      <span className="order-2 flex flex-wrap gap-1.5 px-2 pt-2">
        {meta.map((m) => (
          <Sticker key={m}>{m}</Sticker>
        ))}
      </span>
    </button>
  );
}
