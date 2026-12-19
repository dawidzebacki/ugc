"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sticker } from "@/components/ui/Sticker";
import { Telemetry } from "@/components/ui/Telemetry";
import type { Video } from "@/lib/content/schemas";
import { formatDuration, statusLabel } from "@/lib/labels";
import { track } from "@/lib/analytics";
import type { GridCopy } from "@/lib/copy";
import { fmt } from "@/lib/fmt";
import type { Lang } from "@/lib/site";
import { mediaUrl } from "@/lib/media";

const tc = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Modal player. Phone: full screen, swipe up/down for next/previous.
 * Desktop: dialog with a side panel. A native <dialog> traps focus and closes on Esc.
 */
export function VideoPlayer({
  video,
  list,
  all,
  email,
  copy,
  lang,
  onChange,
  onClose,
}: {
  video: Video;
  list: Video[];
  all: Video[];
  email: string;
  copy: GridCopy;
  lang: Lang;
  onChange: (slug: string) => void;
  onClose: () => void;
}) {
  const t = copy.player;
  const dialog = useRef<HTMLDialogElement>(null);
  const completed = useRef<string | null>(null);
  const media = useRef<HTMLVideoElement>(null);
  const touchY = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState({ now: 0, total: video.durationSec });
  const [raw, setRaw] = useState(false);
  const [details, setDetails] = useState(false);

  const index = Math.max(
    0,
    list.findIndex((v) => v.slug === video.slug),
  );
  const go = useCallback(
    (delta: number) => {
      if (list.length < 2) return;
      onChange(list[(index + delta + list.length) % list.length].slug);
    },
    [index, list, onChange],
  );

  // One video_open per film shown; video_complete is reported once per film when 95% is reached.
  useEffect(() => {
    track("video_open", { slug: video.slug });
  }, [video.slug]);

  // Open as a modal; lock page scroll while it is open.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (d.open) d.close();
    };
  }, []);

  // New film (or raw/edit switch): load it and try to play with sound, then muted, then give up quietly.
  const src = mediaUrl(
    video.slug,
    raw && video.rawCompare ? "raw.mp4" : "full.mp4",
  );
  useEffect(() => {
    const el = media.current;
    if (!el) return;
    el.muted = false;
    el.play().catch(() => {
      el.muted = true;
      setMuted(true);
      el.play().catch(() => setPlaying(false));
    });
  }, [src]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Tab") {
      // Keep Tab inside the dialog instead of leaving into the browser chrome.
      const items = [
        ...e.currentTarget.querySelectorAll<HTMLElement>(
          "button, a[href], input, [tabindex]:not([tabindex='-1'])",
        ),
      ].filter(
        (el) => el.offsetParent !== null && !el.hasAttribute("disabled"),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if ((e.target as HTMLElement).tagName === "INPUT") return; // range keeps its own arrows
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(-1);
    }
  }

  function togglePlay() {
    const el = media.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  const group = video.hooksGroup
    ? all.filter((v) => v.hooksGroup === video.hooksGroup)
    : [];
  const mail = `mailto:${email}?subject=${encodeURIComponent(fmt(t.similarSubject, { title: video.title[lang] }))}`;
  const btn =
    "t-label border-control bg-bg text-text inline-flex min-h-11 min-w-11 items-center justify-center border px-3";

  return (
    <dialog
      ref={dialog}
      aria-label={video.title[lang]}
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="bg-bg text-text md:border-line fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden p-0 backdrop:bg-black/80 md:m-auto md:h-[min(90dvh,56rem)] md:w-[min(64rem,94vw)] md:border"
    >
      <div className="grid h-full md:grid-cols-[min(50.6dvh,31.5rem)_1fr]">
        <div
          className="relative h-full bg-black"
          onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
          onTouchEnd={(e) => {
            if (touchY.current === null) return;
            const dy = e.changedTouches[0].clientY - touchY.current;
            touchY.current = null;
            if (Math.abs(dy) > 60) go(dy < 0 ? 1 : -1);
          }}
        >
          <video
            key={src}
            ref={media}
            src={src}
            poster={mediaUrl(video.slug, "poster.webp")}
            playsInline
            loop
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onTimeUpdate={(e) => {
              const now = e.currentTarget.currentTime;
              const total = e.currentTarget.duration || video.durationSec;
              setTime({ now, total });
              if (now / total >= 0.95 && completed.current !== video.slug) {
                completed.current = video.slug;
                track("video_complete", { slug: video.slug });
              }
            }}
            onClick={togglePlay}
            className="h-full w-full object-contain md:object-cover"
          />
          <span
            aria-hidden="true"
            className="t-label bg-bg/70 absolute top-3 left-3 flex items-center gap-2 px-2 py-1"
          >
            {playing && (
              <span className="bg-signal inline-block h-2 w-2 rounded-full" />
            )}
            {playing ? "REC" : "PAUSE"} {tc(time.now)} / {tc(time.total)}
          </span>
          <button
            type="button"
            onClick={onClose}
            className={`${btn} absolute top-3 right-3`}
          >
            {t.close}
          </button>
          <div className="from-bg/0 absolute inset-x-0 bottom-0 flex flex-col gap-2 p-3">
            <input
              type="range"
              aria-label={t.progress}
              aria-valuetext={`${tc(time.now)} z ${tc(time.total)}`}
              min={0}
              max={time.total}
              step={0.1}
              value={Math.min(time.now, time.total)}
              onChange={(e) => {
                if (media.current)
                  media.current.currentTime = Number(e.target.value);
              }}
              className="accent-volt h-6 w-full"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={togglePlay} className={btn}>
                {playing ? t.pause : t.play}
              </button>
              <button
                type="button"
                aria-pressed={muted}
                onClick={() => {
                  if (!media.current) return;
                  media.current.muted = !media.current.muted;
                  if (!media.current.muted)
                    track("sound_on", { slug: video.slug, where: "player" });
                }}
                className={btn}
              >
                {muted ? t.soundOn : t.soundOff}
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                className={btn}
                aria-label={t.prev}
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className={btn}
                aria-label={t.next}
              >
                →
              </button>
              <button
                type="button"
                aria-expanded={details}
                onClick={() => setDetails((d) => !d)}
                className={`${btn} ml-auto md:hidden`}
              >
                {details ? t.hideDetails : t.details}
              </button>
            </div>
          </div>
        </div>

        <aside
          className={`bg-bg border-line overflow-y-auto p-5 md:static md:block md:border-l ${
            details
              ? "absolute inset-x-0 bottom-0 z-10 max-h-[65dvh] border-t"
              : "hidden"
          }`}
        >
          <div className="flex flex-wrap gap-1.5">
            <Sticker tone={video.status === "live" ? "signal" : "neutral"}>
              {statusLabel[video.status]}
            </Sticker>
            <Sticker>{copy.labels.format[video.format]}</Sticker>
            <Sticker>{formatDuration(video.durationSec)}</Sticker>
            <Sticker>{video.language.toUpperCase()}</Sticker>
            <Sticker>{copy.labels.niche[video.niche]}</Sticker>
          </div>
          <h2 className="t-section mt-4 text-3xl">{video.title[lang]}</h2>
          {video.telemetry && video.telemetry.length > 0 && (
            <div className="mt-3">
              <Telemetry items={video.telemetry} />
            </div>
          )}
          <dl className="mt-5 flex flex-col gap-4">
            {(
              [
                ["brief", t.brief],
                ["approach", t.approach],
                ["result", t.result],
              ] as const
            ).map(([key, label]) =>
              video[key] ? (
                <div key={key}>
                  <dt className="t-label text-subtle">{label}</dt>
                  <dd className="t-body">{video[key]![lang]}</dd>
                </div>
              ) : null,
            )}
          </dl>

          {group.length > 1 && (
            <div role="group" aria-label={t.hooks} className="mt-6">
              <p className="t-label text-subtle">{t.hooks}</p>
              <ul className="mt-2 flex gap-2">
                {group.map((g, i) => (
                  <li key={g.slug}>
                    <button
                      type="button"
                      aria-pressed={g.slug === video.slug}
                      aria-label={`${t.hooks}: ${String.fromCharCode(65 + i)}, ${g.title[lang]}`}
                      onClick={() => {
                        track("hook_variant_switch", {
                          slug: g.slug,
                          from: video.slug,
                        });
                        onChange(g.slug);
                      }}
                      className={`${btn} ${g.slug === video.slug ? "bg-volt text-on-volt border-volt" : ""}`}
                    >
                      {String.fromCharCode(65 + i)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {video.rawCompare && (
            <div className="mt-6">
              <button
                type="button"
                aria-pressed={raw}
                onClick={() => setRaw((r) => !r)}
                className={btn}
              >
                {raw ? t.raw : t.edit}
              </button>
            </div>
          )}

          <div className="mt-6 flex flex-col items-start gap-3">
            {video.liveUrl && (
              <a
                href={video.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="t-label underline underline-offset-4"
              >
                {t.live}
              </a>
            )}
            <a
              href={mail}
              onClick={() =>
                track("mailto_click", { where: "player", slug: video.slug })
              }
              className="t-label bg-volt text-on-volt border-volt inline-flex min-h-11 items-center border px-5 font-semibold"
            >
              {t.similar}
            </a>
          </div>
        </aside>
      </div>
      <p aria-live="polite" className="sr-only">
        {fmt(t.announce, {
          i: index + 1,
          n: list.length,
          title: video.title[lang],
        })}
      </p>
    </dialog>
  );
}
