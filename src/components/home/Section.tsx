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

/** Visible only outside production: marks where a real photo goes (TODO(dawid)). */
export function PhotoSlot({ label }: { label: string }) {
  if (process.env.SITE_ENV === "production") return null;
  return (
    <div className="border-control text-subtle t-label flex aspect-[4/5] items-center justify-center border border-dashed p-4 text-center">
      TODO(dawid): {label}
    </div>
  );
}
