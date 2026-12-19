/** Four L-shaped corners around its child. Decorative, hidden from assistive tech. */
export function ViewfinderFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const corner = "absolute h-5 w-5 border-volt";
  return (
    <div className={`relative p-2 ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className={`${corner} top-0 left-0 border-t-2 border-l-2`}
      />
      <span
        aria-hidden="true"
        className={`${corner} top-0 right-0 border-t-2 border-r-2`}
      />
      <span
        aria-hidden="true"
        className={`${corner} bottom-0 left-0 border-b-2 border-l-2`}
      />
      <span
        aria-hidden="true"
        className={`${corner} right-0 bottom-0 border-r-2 border-b-2`}
      />
    </div>
  );
}
