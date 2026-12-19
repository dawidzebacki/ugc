# ugc.zebacki.pl

Portfolio UGC Dawida Zębackiego. Statyczny eksport Next.js. Plan: `PLAN.md`.

```
pnpm install
pnpm dev
pnpm lint && pnpm typecheck && pnpm build
pnpm test:e2e   # po pnpm build, serwuje out/
```

Hosting: `docs/hosting-vercel.md`. Start i DNS: `docs/launch.md`.

## Dodanie filmu

1. `pnpm encode <źródło.mp4> <slug> [--poster 00:00:02.5] [--preview-start 00:00:00] [--gpu]` (wymaga ffmpeg). Wypisze `durationSec`.
2. `pnpm upload <slug>` (klucze Bunny w `.env.local`, wzór w `.env.example`).
3. Dopisz wpis w `content/videos.ts`, zmień `media-manifest.json` commitem.

Placeholdery: `pnpm placeholders`. Pliki wideo siedzą w `public/media-dev/` (poza gitem), w repo jest tylko `media-manifest.json`; CI sprawdza kompletność po manifeście. Build uruchamia `scripts/validate-content.mts`; z `SITE_ENV=production` odrzuca placeholdery.

## Dodanie strony marki

Dopisz wpis w `content/brands.ts` (slug = sama nazwa marki, nigdy imię osoby). Build wygeneruje `/dla/<slug>/` i `/en/for/<slug>/` (noindex, poza sitemapą). Poza produkcją istnieje też fikcyjna „Przykładowa Marka” z `content/brands.example.ts`.

## Analityka

Komponenty wołają tylko `track(event, props)` z `src/lib/analytics.ts`. Każde zdarzenie wysyła też `CustomEvent("ugc:track")` na `window`; strony marek dodają `brand: slug`. Narzędzie jeszcze niewybrane (TODO(dawid)).

## SEO i obrazy OG

`/sitemap.xml` i `/robots.txt` generuje Next (tylko dwie strony główne). Strony marek są poza mapą i mają `noindex`; `robots.txt` ich nie blokuje, żeby crawler mógł przeczytać `noindex`. Obrazy OG 1200×630 (`public/og-pl.jpg`, `og-en.jpg`) powstają przez `PW_CHANNEL=msedge node scripts/make-og.mjs`. JSON-LD `Person` jest tylko na stronach głównych.

## Wyniki (Lighthouse mobile, symulowany throttling, 19.12.2026)

| Strona   | Wydajność | Dostępność | Best practices | SEO                     | LCP   |
| -------- | --------- | ---------- | -------------- | ----------------------- | ----- |
| `/`      | 0,78      | 1,00       | 1,00           | 1,00                    | 6,2 s |
| `/en/`   | 0,80      | 1,00       | 1,00           | 1,00                    | 5,6 s |
| `/dla/…` | 1,00      | 1,00       | 1,00           | 0,66 (celowy `noindex`) | 1,1 s |

Znane ograniczenia: LCP na stronach głównych to wideo w hero (przy symulowanym throttlingu). JS na `/` to ok. 181 KB gzip (sam szkielet Next ok. 135 KB), więc budżet 50 KB jest nierealny. CI: wydajność < 0,95 to ostrzeżenie, twardy próg 0,6; reszta kategorii ≥ 0,95.
