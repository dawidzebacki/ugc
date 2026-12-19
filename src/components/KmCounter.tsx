"use client";

import { useEffect, useRef } from "react";

/** Scroll progress as distance: 0,0 KM at the top, 5,0 KM at the bottom. Decorative. */
export function KmCounter() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (ref.current)
        ref.current.textContent = `${(progress * 5).toFixed(1).replace(".", ",")} KM`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="km t-label text-subtle whitespace-nowrap tabular-nums"
    >
      0,0 KM
    </span>
  );
}
