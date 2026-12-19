import { HeroVideo } from "@/components/home/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { CopyEmail } from "@/components/ui/CopyEmail";
import type { HomeCopy } from "@/lib/copy";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** `asH2`: brand pages already have an h1 (the greeting), so the headline steps down. */
export function Hero({
  copy,
  email,
  featuredSlug,
  asH2 = false,
}: {
  copy: HomeCopy;
  email: string;
  featuredSlug: string;
  asH2?: boolean;
}) {
  const c = copy.hero;
  const Heading = asH2 ? "h2" : "h1";
  return (
    <section
      aria-labelledby="hero-h"
      className="mx-auto max-w-6xl px-4 py-8 md:py-16"
    >
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_20rem] md:items-start md:gap-12">
        <div>
          <p className="t-label text-subtle enter" style={delay(0)}>
            {c.eyebrow}
          </p>
          <Heading
            id="hero-h"
            className="t-display t-display--long enter mt-3 md:mt-4"
            style={delay(1)}
          >
            {c.headline}
          </Heading>
        </div>
        {/* Phone: the film sits right under the headline, inside the first screen. */}
        <div
          className="enter mx-auto w-[min(62vw,16rem)] md:col-start-2 md:row-span-2 md:row-start-1 md:w-full"
          style={delay(2)}
        >
          <HeroVideo
            slug={featuredSlug}
            soundOn={c.soundOn}
            soundOff={c.soundOff}
          />
        </div>
        <div className="md:col-start-1">
          <p className="t-body text-subtle enter max-w-prose" style={delay(3)}>
            {c.subtitle}
          </p>
          <ul className="enter mt-5 flex flex-wrap gap-2" style={delay(4)}>
            {c.chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </ul>
          <div className="enter mt-6 flex flex-col gap-4" style={delay(5)}>
            <CopyEmail
              email={email}
              copyLabel={c.copy}
              copiedLabel={c.copied}
            />
            <div>
              <ButtonLink href="#filmy">{c.seeVideos}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
