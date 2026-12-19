import { homePath, messages, type Lang } from "@/lib/site";

export function SiteShell({
  lang,
  children,
}: {
  lang: Lang;
  children: React.ReactNode;
}) {
  const t = messages[lang];
  const other: Lang = lang === "pl" ? "en" : "pl";

  return (
    <>
      <a
        href="#main"
        className="bg-volt text-on-volt fixed top-2 left-2 z-50 -translate-y-20 px-4 py-2 font-mono text-xs tracking-widest uppercase focus:translate-y-0"
      >
        {t.skip}
      </a>
      <header className="border-line border-b">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a
            href={homePath(lang)}
            aria-label={t.homeLabel}
            className="font-mono text-sm tracking-widest uppercase"
          >
            DZ / UGC
          </a>
          <nav aria-label={t.mainNav}>
            <a
              href={homePath(other)}
              hrefLang={other}
              lang={other}
              aria-label={t.switchLabel}
              className="border-control inline-flex min-h-11 min-w-11 items-center justify-center border px-3 font-mono text-xs tracking-widest uppercase"
            >
              {t.switchText}
            </a>
          </nav>
        </div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-12"
      >
        {children}
      </main>
      <footer className="border-line border-t">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm">
          <p className="text-subtle">
            {t.footerDev}{" "}
            <a
              href="https://zebacki.pl"
              className="text-text underline underline-offset-4"
            >
              zebacki.pl
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
