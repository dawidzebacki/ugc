import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/geist-mono";
import Link from "next/link";
import "./globals.css";

export const metadata = { title: "404 | Dawid Zębacki UGC" };

export default function GlobalNotFound() {
  return (
    <html lang="pl">
      <body>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-12">
          <p className="text-subtle font-mono text-xs tracking-widest uppercase">
            404
          </p>
          <h1 className="text-3xl font-extrabold uppercase">
            Nie ma takiej strony
          </h1>
          <p lang="en" className="text-subtle mt-2">
            Page not found.
          </p>
          <p className="mt-6 flex gap-6">
            <Link href="/" className="text-text underline underline-offset-4">
              Strona główna
            </Link>
            <Link
              href="/en/"
              hrefLang="en"
              lang="en"
              className="text-text underline underline-offset-4"
            >
              Home (EN)
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
