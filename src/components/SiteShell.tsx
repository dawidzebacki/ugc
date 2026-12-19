import { SiteHeader } from "@/components/SiteHeader";
import { messages, type Lang } from "@/lib/site";

export function SiteShell({
  lang,
  email,
  children,
}: {
  lang: Lang;
  email?: string;
  children: React.ReactNode;
}) {
  const t = messages[lang];

  return (
    <>
      <a
        href="#main"
        className="bg-volt text-on-volt t-label fixed top-2 left-2 z-50 -translate-y-20 px-4 py-2 focus:translate-y-0"
      >
        {t.skip}
      </a>
      <SiteHeader lang={lang} email={email} />
      <main id="main" tabIndex={-1} className="flex-1">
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
