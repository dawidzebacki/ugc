export function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="border-line border-t"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <p className="t-label text-subtle">{label}</p>
        <h2 id={`${id}-h`} className="t-section mt-2">
          {title}
        </h2>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}

/** A real photo when `photo` is given; otherwise a dev-only marker (TODO(dawid)), hidden in production. */
export function PhotoSlot({
  label,
  photo,
}: {
  label: string;
  photo?: { base: string; alt: string };
}) {
  if (photo) {
    return (
      <picture>
        <source
          type="image/avif"
          srcSet={`${photo.base}-480.avif 480w, ${photo.base}-960.avif 960w`}
          sizes="(min-width: 768px) 256px, 100vw"
        />
        <source
          type="image/webp"
          srcSet={`${photo.base}-480.webp 480w, ${photo.base}-960.webp 960w`}
          sizes="(min-width: 768px) 256px, 100vw"
        />
        <img
          src={`${photo.base}-480.webp`}
          alt={photo.alt}
          width={480}
          height={600}
          loading="lazy"
          className="aspect-[4/5] w-full max-w-sm object-cover"
        />
      </picture>
    );
  }
  if (process.env.SITE_ENV === "production") return null;
  return (
    <div className="border-control text-subtle t-label flex aspect-[4/5] items-center justify-center border border-dashed p-4 text-center">
      TODO(dawid): {label}
    </div>
  );
}
