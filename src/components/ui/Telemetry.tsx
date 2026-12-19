/** Watch-face style data row. Values come only from a video's `telemetry` field. */
export function Telemetry({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <p className="t-label text-text">
      {items.map((item, i) => (
        <span key={item}>
          {i > 0 && (
            <span aria-hidden="true" className="text-subtle">
              {" · "}
            </span>
          )}
          {i > 0 && <span className="sr-only">, </span>}
          {item}
        </span>
      ))}
    </p>
  );
}
