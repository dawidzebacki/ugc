/** Small boxed mono label, like a sticker on gear: SPEC, LIVE, PL, EN, 0:27. */
export function Sticker({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "volt" | "signal";
}) {
  const color =
    tone === "volt"
      ? "text-volt border-volt"
      : tone === "signal"
        ? "text-signal border-signal"
        : "text-subtle border-control";
  return (
    <span className={`t-label inline-block border px-1.5 py-0.5 ${color}`}>
      {children}
    </span>
  );
}
