# Hosting: Vercel (decyzja Dawida, 2026-12-19)

Zamiast Cloudflare Pages używamy Vercela, jak przy zebacki.pl.

**Uwaga o planie:** Vercel Hobby wyklucza użytek komercyjny (PLAN.md, sekcja 4). Ta strona służy do pozyskiwania zleceń, więc potrzebny jest plan Pro, chyba że konto z zebacki.pl już go ma.

## Podpięcie repo

1. Vercel → Add New → Project → import `dawidzebacki/ugc`.
2. Framework Preset: Next.js (wykrywa `output: 'export'`, katalog wyjściowy `out`). Build command: `pnpm build`.
3. Zmienne środowiskowe (Production): `NEXT_PUBLIC_MEDIA_BASE=https://media.zebacki.pl`, `SITE_ENV=production` (dopiero w fazie 7: produkcyjny build odrzuca placeholdery). Dla Preview: `SITE_ENV` puste.
4. Domena `ugc.zebacki.pl`: Project → Settings → Domains (faza 7), potem CNAME `ugc` w home.pl na wartość pokazaną przez Vercel.
