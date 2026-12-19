"use client";

import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/site";

/** Home <-> home, brand page <-> its sibling brand page in the other language. */
export function siblingPath(pathname: string, to: Lang): string {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const toPl = p.match(/^\/en\/for\/([^/]+)\/$/);
  if (to === "pl") return toPl ? `/dla/${toPl[1]}/` : "/";
  const toEn = p.match(/^\/dla\/([^/]+)\/$/);
  return toEn ? `/en/for/${toEn[1]}/` : "/en/";
}

export function LangSwitch({
  to,
  label,
  text,
}: {
  to: Lang;
  label: string;
  text: string;
}) {
  const href = siblingPath(usePathname(), to);
  return (
    <a
      href={href}
      hrefLang={to}
      lang={to}
      aria-label={label}
      className="border-control t-label inline-flex min-h-11 min-w-11 items-center justify-center border px-2"
    >
      {text}
    </a>
  );
}
