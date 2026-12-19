import { PhotoSlot, Section } from "@/components/home/Section";
import { VideoGrid } from "@/components/home/VideoGrid";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { TrackedButtonLink } from "@/components/ui/TrackedLink";
import { gridCopy, type HomeCopy } from "@/lib/copy";
import type { Lang } from "@/lib/site";
import type { Profile, Testimonial, Video } from "@/lib/content/schemas";

export function VideosSection({
  videos,
  email,
  copy,
  lang,
  nicheFirst,
}: {
  videos: Video[];
  email: string;
  copy: HomeCopy;
  lang: Lang;
  nicheFirst?: Video["niche"];
}) {
  return (
    <Section id="filmy" label={copy.videos.label} title={copy.videos.title}>
      <VideoGrid
        videos={videos}
        email={email}
        copy={gridCopy(copy)}
        lang={lang}
        nicheFirst={nicheFirst}
      />
    </Section>
  );
}

export function WhySection({ copy }: { copy: HomeCopy }) {
  const c = copy.why;
  return (
    <Section id="dlaczego-ja" label={c.label} title={c.title}>
      <ul className="grid gap-4 md:grid-cols-3">
        {c.cards.map((card) => (
          <li key={card.title} className="bg-surface border-line border p-5">
            <h3 className="font-semibold">{card.title}</h3>
            <p className="t-body text-subtle mt-2">{card.body}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_16rem]">
        <p className="t-body max-w-prose">{c.bio}</p>
        <PhotoSlot
          label={c.photo}
          photo={{ base: c.photoBase, alt: c.photoAlt }}
        />
      </div>
    </Section>
  );
}

export function StudioSection({ copy }: { copy: HomeCopy }) {
  const c = copy.studio;
  return (
    <Section id="studio" label={c.label} title={c.title}>
      <div className="grid gap-8 md:grid-cols-2">
        <PhotoSlot label={c.photo} />
        <div>
          <h3 className="t-label text-subtle">{c.gearTitle}</h3>
          <ul className="mt-3 flex flex-col">
            {c.gear.map((g) => (
              <li key={g} className="border-line border-b py-2">
                {g}
              </li>
            ))}
          </ul>
          <p className="t-body mt-6">{c.solo}</p>
        </div>
      </div>
    </Section>
  );
}

export function CollabSection({
  copy,
  lang,
  deliveryDays,
}: {
  copy: HomeCopy;
  lang: Lang;
  deliveryDays?: number;
}) {
  const c = copy.collab;
  const days =
    deliveryDays !== undefined
      ? `${c.deliveryPrefix} ${deliveryDays} ${lang === "pl" ? (deliveryDays === 1 ? "dnia" : "dni") : deliveryDays === 1 ? "day" : "days"}.`
      : process.env.SITE_ENV !== "production"
        ? `${c.deliveryPrefix} TODO(dawid) ${lang === "pl" ? "dni" : "days"}.`
        : null;
  return (
    <Section id="wspolpraca" label={c.label} title={c.title}>
      <ol className="grid gap-4 md:grid-cols-4">
        {c.steps.map((s, i) => (
          <li key={s.title} className="border-line border-t pt-3">
            <span className="t-label text-volt">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-1 font-semibold">{s.title}</h3>
            <p className="t-body text-subtle mt-1">
              {s.body}
              {i === 3 && days ? ` ${days}` : ""}
            </p>
          </li>
        ))}
      </ol>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="t-label text-subtle">{c.deliverablesTitle}</h3>
          <ul className="mt-3 flex flex-col gap-2">
            {c.deliverables.map((d) => (
              <li key={d} className="border-line border-b pb-2">
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="t-label text-subtle">{c.rightsTitle}</h3>
          <dl className="mt-3 flex flex-col gap-3">
            {c.rights.map(([term, text]) => (
              <div key={term}>
                <dt className="font-semibold">{term}</dt>
                <dd className="text-subtle">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function PackagesSection({ copy }: { copy: HomeCopy }) {
  const c = copy.packages;
  return (
    <Section id="pakiety" label={c.label} title={c.title}>
      <ul className="grid gap-4 md:grid-cols-3">
        {c.items.map((p) => (
          <li key={p.title} className="bg-surface border-line border p-5">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="t-body text-subtle mt-2">{p.body}</p>
          </li>
        ))}
      </ul>
      <p className="t-label mt-6">{c.quote}</p>
    </Section>
  );
}

/** Hidden until content/testimonials.ts has entries. Never ships sample quotes. */
export function TestimonialsSection({
  items,
  copy,
  lang,
}: {
  items: Testimonial[];
  copy: HomeCopy;
  lang: Lang;
}) {
  if (items.length === 0) return null;
  const c = copy.testimonials;
  return (
    <Section id="opinie" label={c.label} title={c.title}>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((t) => (
          <li
            key={t.author + t.brand}
            className="bg-surface border-line border p-5"
          >
            <blockquote className="t-body">{t.quote[lang]}</blockquote>
            <p className="t-label text-subtle mt-3">
              {t.author}, {t.role}, {t.brand}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function ContactSection({
  profile,
  copy,
}: {
  profile: Profile;
  copy: HomeCopy;
}) {
  const c = copy.contact;
  const socials = (Object.keys(c.socials) as (keyof typeof c.socials)[]).filter(
    (k) => profile.socials[k],
  );
  return (
    <Section id="kontakt" label={c.label} title={c.title}>
      <p className="t-body max-w-prose">{c.lead}</p>
      <div className="mt-6 text-lg md:text-2xl">
        <CopyEmail
          email={profile.email}
          copyLabel={copy.hero.copy}
          copiedLabel={copy.hero.copied}
        />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <TrackedButtonLink
          event="mailto_click"
          where="contact"
          href={`mailto:${profile.email}?subject=${encodeURIComponent(copy.header.mailSubject)}`}
        >
          {copy.header.write}
        </TrackedButtonLink>
        {profile.calendly && (
          <TrackedButtonLink
            event="calendly_click"
            where="contact"
            variant="ghost"
            href={profile.calendly}
          >
            {c.calendly}
          </TrackedButtonLink>
        )}
      </div>
      {socials.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-5">
          {socials.map((k) => (
            <li key={k}>
              <a
                href={profile.socials[k]}
                className="t-label underline underline-offset-4"
              >
                {c.socials[k]}
              </a>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-10 grid gap-4 sm:grid-cols-3">
        {c.facts.map(([k, v]) => (
          <div key={k} className="border-line border-t pt-3">
            <dt className="t-label text-subtle">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
