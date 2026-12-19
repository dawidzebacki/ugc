"use client";

import { useSyncExternalStore } from "react";
import { FilterButton } from "@/components/ui/FilterButton";
import { VideoCard } from "@/components/ui/VideoCard";
import type { Video } from "@/lib/content/schemas";
import { home } from "@/lib/copy/home.pl";
import {
  formatDuration,
  formatLabel,
  nicheLabel,
  statusLabel,
} from "@/lib/labels";
import { MEDIA_BASE } from "@/lib/media";

const NICHE_PARAM = "nisza";
const FORMAT_PARAM = "format";

type Props = { videos: Video[]; nicheFirst?: Video["niche"] };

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
export function VideoGrid({ videos, nicheFirst }: Props) {
  const c = home.videos;
  // The server snapshot is "" so static HTML and first client render both show everything.
  const search = useSyncExternalStore(subscribe, getSearch, getServerSearch);
  const q = new URLSearchParams(search);
  const nParam = q.get(NICHE_PARAM);
  const fParam = q.get(FORMAT_PARAM);
  const niche =
    nParam && nParam in nicheLabel
      ? nParam
      : search === ""
        ? (nicheFirst ?? null)
        : null;
  const format = fParam && fParam in formatLabel ? fParam : null;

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

  const niches = (Object.keys(nicheLabel) as Video["niche"][]).filter((n) =>
    videos.some((v) => v.niche === n),
  );
  const formats = (Object.keys(formatLabel) as Video["format"][]).filter((f) =>
    videos.some((v) => v.format === f),
  );
  const shown = videos
    .filter(
      (v) => (!niche || v.niche === niche) && (!format || v.format === format),
    )
    .sort((a, b) => a.order - b.order);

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
        {c.count(shown.length)}
      </p>
      {shown.length === 0 && <p className="t-body mt-4">{c.empty}</p>}
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
        {shown.map((v) => (
          <li key={v.slug}>
            <VideoCard
              title={v.title.pl}
              posterBase={`${MEDIA_BASE}/${v.slug}`}
              meta={[
                statusLabel[v.status],
                formatDuration(v.durationSec),
                v.language.toUpperCase(),
                nicheLabel[v.niche],
              ]}
              // Phase 4 opens the player from ?film=<slug>; until then the link is only recorded in the URL.
              onClick={() => {
                const q = new URLSearchParams(window.location.search);
                q.set("film", v.slug);
                history.pushState(
                  null,
                  "",
                  `${window.location.pathname}?${q}${window.location.hash}`,
                );
              }}
            />
          </li>
        ))}
      </ul>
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
