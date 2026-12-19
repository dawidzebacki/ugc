"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { VideoPlayer } from "@/components/home/VideoPlayer";
import { FilterButton } from "@/components/ui/FilterButton";
import { VideoCard } from "@/components/ui/VideoCard";
import type { Video } from "@/lib/content/schemas";
import type { GridCopy } from "@/lib/copy";
import { fmt } from "@/lib/fmt";
import type { Lang } from "@/lib/site";
import { FORMATS, NICHES, formatDuration, statusLabel } from "@/lib/labels";
import { MEDIA_BASE, mediaUrl } from "@/lib/media";

const NICHE_PARAM = "nisza";
const FORMAT_PARAM = "format";

type Props = {
  videos: Video[];
  nicheFirst?: Video["niche"];
  email: string;
  copy: GridCopy;
  lang: Lang;
};

const FILM_PARAM = "film";
const MAX_PREVIEWS = 2;

const EVENT = "ugc:urlchange";
const subscribe = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(EVENT, cb);
  };
};
const getSearch = () => window.location.search;
const getServerSearch = () => "";

/** Niche and format filters. State lives in the URL (?nisza=&format=) and changes without a reload. */
export function VideoGrid({ videos, nicheFirst, email, copy, lang }: Props) {
  const c = copy.videos;
  const nicheLabel = copy.labels.niche;
  const formatLabel = copy.labels.format;
  // The server snapshot is "" so static HTML and first client render both show everything.
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const q = new URLSearchParams(search);
  const nParam = q.get(NICHE_PARAM);
  const fParam = q.get(FORMAT_PARAM);
  const niche = nParam && nParam in nicheLabel ? nParam : null;
  const format = fParam && fParam in formatLabel ? fParam : null;

  const filmParam = q.get(FILM_PARAM);
  const current = videos.find((v) => v.slug === filmParam) ?? null;

  // --- previews: touch = the (up to) 2 cards most in view; mouse = the hovered or focused card.
  const [inView, setInView] = useState<Record<string, number>>({});
  const [hovered, setHovered] = useState<string | null>(null);
  const [canPreview, setCanPreview] = useState(false);
  const [touch, setTouch] = useState(false);
  const cards = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const noHover = window.matchMedia("(hover: none)");
    const sync = () => {
      setCanPreview(!reduce.matches);
      setTouch(noHover.matches);
    };
    sync();
    reduce.addEventListener("change", sync);
    noHover.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      noHover.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!canPreview || !touch) return;
    const io = new IntersectionObserver(
      (entries) =>
        setInView((prev) => {
          const next = { ...prev };
          for (const e of entries) {
            const slug = (e.target as HTMLElement).dataset.card!;
            if (e.intersectionRatio >= 0.6) next[slug] = e.intersectionRatio;
            else delete next[slug];
          }
          return next;
        }),
      { threshold: [0, 0.6, 1] },
    );
    cards.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [canPreview, touch, videos, niche, format]);

  const playingSet = new Set<string>(
    !canPreview || current
      ? []
      : touch
        ? Object.entries(inView)
            .sort((a, b) => b[1] - a[1])
            .slice(0, MAX_PREVIEWS)
            .map(([slug]) => slug)
        : hovered
          ? [hovered]
          : [],
  );

  // --- player: open via click (pushState, so Back closes it) or a ?film= deep link.
  const openFilm = (slug: string) => {
    const next = new URLSearchParams(window.location.search);
    next.set(FILM_PARAM, slug);
    history.pushState(
      { player: true },
      "",
      `${window.location.pathname}?${next}${window.location.hash}`,
    );
    window.dispatchEvent(new Event(EVENT));
  };
  const changeFilm = useCallback((slug: string) => {
    const next = new URLSearchParams(window.location.search);
    next.set(FILM_PARAM, slug);
    history.replaceState(
      history.state,
      "",
      `${window.location.pathname}?${next}${window.location.hash}`,
    );
    window.dispatchEvent(new Event(EVENT));
  }, []);
  const closeFilm = useCallback((slug: string) => {
    if (new URLSearchParams(window.location.search).has(FILM_PARAM)) {
      if (history.state?.player) history.back();
      else {
        const next = new URLSearchParams(window.location.search);
        next.delete(FILM_PARAM);
        const qs = next.toString();
        history.replaceState(
          null,
          "",
          `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
        );
        window.dispatchEvent(new Event(EVENT));
      }
    }
    // Focus returns to the card of the film that was last shown.
    setTimeout(() => cards.current.get(slug)?.focus(), 0);
  }, []);

  function update(key: string, value: string | null) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    history.replaceState(
      null,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
    );
    window.dispatchEvent(new Event(EVENT));
  }

  // On a brand page its niche leads the filter row and the grid.
  const niches = [...NICHES]
    .sort((a, b) => Number(b === nicheFirst) - Number(a === nicheFirst))
    .filter((n) => videos.some((v) => v.niche === n));
  const formats = FORMATS.filter((f) => videos.some((v) => v.format === f));
  const shown = videos
    .filter(
      (v) => (!niche || v.niche === niche) && (!format || v.format === format),
    )
    .sort(
      (a, b) =>
        Number(b.niche === nicheFirst) - Number(a.niche === nicheFirst) ||
        a.order - b.order,
    );

  return (
    <div>
      <div className="flex flex-col gap-4">
        <FilterRow
          label={c.nicheFilter}
          all={c.all}
          value={niche}
          options={niches.map((n) => [n, nicheLabel[n]])}
          onChange={(v) => update(NICHE_PARAM, v)}
        />
        <FilterRow
          label={c.formatFilter}
          all={c.all}
          value={format}
          options={formats.map((f) => [f, formatLabel[f]])}
          onChange={(v) => update(FORMAT_PARAM, v)}
        />
      </div>
      <p role="status" className="t-label text-subtle mt-6">
        {fmt(c.count, { n: shown.length })}
      </p>
      {shown.length === 0 && <p className="t-body mt-4">{c.empty}</p>}
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
        {shown.map((v) => (
          <li key={v.slug}>
            <VideoCard
              slug={v.slug}
              title={v.title[lang]}
              playPrefix={fmt(copy.player.playTitle, { title: "" })}
              posterBase={`${MEDIA_BASE}/${v.slug}`}
              meta={[
                statusLabel[v.status],
                formatDuration(v.durationSec),
                v.language.toUpperCase(),
                nicheLabel[v.niche],
              ]}
              previewSrc={mediaUrl(v.slug, "preview.mp4")}
              playing={playingSet.has(v.slug)}
              cardRef={(el) => {
                if (el) cards.current.set(v.slug, el);
                else cards.current.delete(v.slug);
              }}
              onPointerEnter={() => setHovered(v.slug)}
              onPointerLeave={() =>
                setHovered((h) => (h === v.slug ? null : h))
              }
              onFocus={() => setHovered(v.slug)}
              onBlur={() => setHovered((h) => (h === v.slug ? null : h))}
              onClick={() => openFilm(v.slug)}
            />
          </li>
        ))}
      </ul>
      {current && (
        <VideoPlayer
          key="player"
          video={current}
          list={
            shown.some((v) => v.slug === current.slug)
              ? shown
              : [...videos].sort((a, b) => a.order - b.order)
          }
          all={videos}
          email={email}
          copy={copy}
          lang={lang}
          onChange={changeFilm}
          onClose={() => closeFilm(current.slug)}
        />
      )}
    </div>
  );
}

function FilterRow({
  label,
  all,
  value,
  options,
  onChange,
}: {
  label: string;
  all: string;
  value: string | null;
  options: [string, string][];
  onChange: (v: string | null) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="t-label text-subtle mr-2 w-16">{label}</span>
      <FilterButton pressed={value === null} onClick={() => onChange(null)}>
        {all}
      </FilterButton>
      {options.map(([id, text]) => (
        <FilterButton
          key={id}
          pressed={value === id}
          onClick={() => onChange(id)}
        >
          {text}
        </FilterButton>
      ))}
    </div>
  );
}
