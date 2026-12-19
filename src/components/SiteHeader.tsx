import { KmCounter } from "@/components/KmCounter";
import { LangSwitch } from "@/components/LangSwitch";
import { MobileMenu } from "@/components/MobileMenu";
import { TrackedButtonLink } from "@/components/ui/TrackedLink";
import { getCopy } from "@/lib/copy";
import { homePath, messages, type Lang } from "@/lib/site";

/** Sticky top bar. */
export function SiteHeader({ lang, email }: { lang: Lang; email: string }) {
  const t = messages[lang];
  const other: Lang = lang === "pl" ? "en" : "pl";
  const h = getCopy(lang).header;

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
        <KmCounter />
        <div className="ml-auto flex items-center gap-3">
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
          <LangSwitch to={other} label={t.switchLabel} text={t.switchText} />
          <TrackedButtonLink
            event="mailto_click"
            where="header"
            href={`mailto:${email}?subject=${encodeURIComponent(h.mailSubject)}`}
            className="px-3 whitespace-nowrap sm:px-5"
          >
            {h.write}
          </TrackedButtonLink>
          <MobileMenu
            anchors={h.anchors}
            label={h.menu}
            closeLabel={h.menuClose}
            navLabel={t.mainNav}
          />
        </div>
      </div>
    </header>
  );
}
