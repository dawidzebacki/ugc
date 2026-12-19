import { VideoCardLink } from "@/components/home/VideoCardLink";
import { fmt } from "@/lib/fmt";
import type { Brand } from "@/lib/content/schemas";
import type { HomeCopy } from "@/lib/copy";
import type { Lang } from "@/lib/site";
import { videos } from "../../../content/index.ts";

export function BrandIntro({
  brand,
  copy,
  lang,
}: {
  brand: Brand;
  copy: HomeCopy;
  lang: Lang;
}) {
  const c = copy.brand;
  const spec = brand.specVideo
    ? videos.find((v) => v.slug === brand.specVideo)
    : undefined;
  return (
    <section
      aria-labelledby="brand-h"
      className="mx-auto max-w-6xl px-4 pt-10 md:pt-16"
    >
      <h1 id="brand-h" className="t-display t-display--long">
        {c.greeting(brand.name)}
      </h1>
      <h2 className="t-label text-subtle mt-6">
        {c.ideas(brand.hookIdeas.length, brand.product)}
      </h2>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {brand.hookIdeas.map((idea, i) => (
          <li key={idea} className="bg-surface border-line border p-5">
            <span className="t-label text-volt">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="t-body mt-2">{idea}</p>
          </li>
        ))}
      </ol>
      {spec && (
        <div className="mt-8 max-w-xs">
          <p className="t-label text-subtle mb-2">{c.spec(brand.name)}</p>
          <VideoCardLink
            video={spec}
            lang={lang}
            playPrefix={fmt(copy.player.playTitle, { title: "" })}
          />
        </div>
      )}
      <p className="t-body text-subtle mt-10">{c.portfolio}</p>
    </section>
  );
}
