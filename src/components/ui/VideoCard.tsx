import { Sticker } from "@/components/ui/Sticker";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";

const SIZES = "(min-width: 1280px) 280px, (min-width: 768px) 30vw, 46vw";

export type VideoCardState = "rest" | "preview" | "focus";

// Presentational card for the styleguide. Behaviour (IntersectionObserver, player) is phase 4.
export function VideoCard({
  title,
  posterBase,
  meta,
  state = "rest",
  timecode = "00:12 / 00:27",
  onClick,
}: {
  title: string;
  posterBase: string;
  meta: string[];
  state?: VideoCardState;
  timecode?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`bg-surface flex w-full flex-col text-left ${state === "focus" ? "outline-volt outline-2 outline-offset-3" : ""}`}
    >
      <span className="order-3 block px-2 pt-2 pb-3 font-semibold">
        <span className="sr-only">Odtwórz: </span>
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
          {state === "preview" && (
            <span className="t-label bg-bg/70 absolute top-2 left-2 flex items-center gap-2 px-2 py-1">
              <span
                aria-hidden="true"
                className="bg-signal inline-block h-2 w-2 rounded-full"
              />
              REC <span>{timecode}</span>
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
