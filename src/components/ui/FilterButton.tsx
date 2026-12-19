"use client";

export function FilterButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`t-label min-h-11 border px-3 ${pressed ? "bg-volt text-on-volt border-volt font-semibold" : "text-text border-control"}`}
    >
      {children}
    </button>
  );
}
