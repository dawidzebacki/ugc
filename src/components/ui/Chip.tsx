/** Evidence chip. Not interactive; filters use FilterButton in phase 3. */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="t-label border-control text-text list-none border px-3 py-1.5">
      {children}
    </li>
  );
}
