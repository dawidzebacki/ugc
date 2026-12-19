# Cloudflare Pages: warunki i podpięcie repo

## Warunki darmowego planu (sprawdzone 2026-12-19 na stronach Cloudflare)

- Umowa [Self-Serve Subscription Agreement](https://www.cloudflare.com/terms/): brak klauzuli zakazującej użytku komercyjnego usług Free. Sekcja 2.6: usługi Free są bez gwarancji i bez odpowiedzialności Cloudflare. Sekcja 2.7: zakaz treści naruszających prawa lub niezgodnych z prawem (nie dotyczy samego formatu wideo).
- Umowa odsyła do [Service-Specific Terms](https://www.cloudflare.com/service-specific-terms-overview/); tych nie czytałem. Nowa wersja umowy wchodzi w życie 15.01.2027.
- [Limity Pages](https://developers.cloudflare.com/pages/platform/limits/), plan Free: 500 buildów/mies., 1 równoległy build, do 20 000 plików na stronę, max 25 MiB na plik. Wideo i tak idzie z Bunny, więc limit 25 MiB nas nie dotyczy.
- Uwaga: [dokumentacja Pages](https://developers.cloudflare.com/pages/) mówi: „dla nowych statycznych stron zacznij od Cloudflare Workers” (static assets). Pages nie jest oznaczone jako wycofane.

## Podpięcie repo (Pages)

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → repo `dawidzebacki/ugc`.
2. Production branch: `main`.
3. Build command: `pnpm build`
4. Build output directory: `out`
5. Zmienne środowiskowe (Production): `NEXT_PUBLIC_MEDIA_BASE=https://media.zebacki.pl`, `SITE_ENV=production` (dopiero w fazie 7; produkcyjny build odrzuci placeholdery).
6. Wersja Node: `NODE_VERSION=24`. pnpm wykrywany z `packageManager` w `package.json`.
7. Po buildzie preview jest pod `<projekt>.pages.dev`. Domenę `ugc.zebacki.pl` dodajemy w fazie 7.
