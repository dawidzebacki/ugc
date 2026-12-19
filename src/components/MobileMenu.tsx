"use client";

import { useEffect, useId, useState } from "react";

export function MobileMenu({
  anchors,
  label,
  closeLabel,
  navLabel,
}: {
  anchors: readonly { id: string; label: string }[];
  label: string;
  closeLabel: string;
  navLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? closeLabel : label}
        className="border-control inline-flex min-h-11 min-w-11 items-center justify-center border"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          {open ? (
            <path d="M4 4l12 12M16 4L4 16" />
          ) : (
            <path d="M3 5h14M3 10h14M3 15h14" />
          )}
        </svg>
      </button>
      <nav
        id={panelId}
        aria-label={navLabel}
        hidden={!open}
        className="bg-bg border-line absolute inset-x-0 top-full border-b"
      >
        <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
          {anchors.map((a) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                onClick={() => setOpen(false)}
                className="t-label flex min-h-11 items-center"
              >
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
