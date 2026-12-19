import { ButtonLink } from "@/components/ui/Button";
import { KmCounter } from "@/components/KmCounter";
import { MobileMenu } from "@/components/MobileMenu";
import { home } from "@/lib/copy/home.pl";
import { homePath, messages, type Lang } from "@/lib/site";

/** Sticky top bar. Anchors and the mailto button exist only on the full (PL) home for now. */
export function SiteHeader({ lang, email }: { lang: Lang; email?: string }) {
  const t = messages[lang];
  const other: Lang = lang === "pl" ? "en" : "pl";
  const h = home.header;
  const full = lang === "pl";

  return (
    <header className="bg-bg border-line sticky top-0 z-40 border-b">
      <div className="relative mx-auto flex max-w-6xl items-center gap-2 px-4 py-2 sm:gap-3">
        <a
          href={homePath(lang)}
          aria-label={t.homeLabel}
          className="t-label font-semibold whitespace-nowrap"
        >
          DZ / UGC
        </a>
        {full && <KmCounter />}
        <div className="ml-auto flex items-center gap-3">
          {full && (
            <nav
              aria-label={t.mainNav}
              className="hidden items-center gap-5 md:flex"
            >
              {h.anchors.map((a) => (
                <a key={a.id} href={`#${a.id}`} className="t-label py-3">
                  {a.label}
                </a>
              ))}
            </nav>
          )}
          <a
            href={homePath(other)}
            hrefLang={other}
            lang={other}
            aria-label={t.switchLabel}
            className="border-control t-label inline-flex min-h-11 min-w-11 items-center justify-center border px-2"
          >
            {t.switchText}
          </a>
          {full && email && (
            <ButtonLink
              href={`mailto:${email}?subject=${encodeURIComponent(h.mailSubject)}`}
              className="px-3 whitespace-nowrap sm:px-5"
            >
              {h.write}
            </ButtonLink>
          )}
          {full && (
            <MobileMenu
              anchors={h.anchors}
              label={h.menu}
              closeLabel={h.menuClose}
              navLabel={t.mainNav}
            />
          )}
        </div>
      </div>
    </header>
  );
}
