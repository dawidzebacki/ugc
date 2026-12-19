# Start strony (faza 7)

Produkcyjny build (`SITE_ENV=production`) **celowo nie przejdzie**, dopóki w `content/videos.ts` są placeholdery i mniej niż 3 filmy `spec`/`live`. To zabezpieczenie, nie błąd. Dziś zgłasza: 6 placeholderów, 0 prawdziwych filmów.

Wartości DNS poniżej pochodzą z paneli, więc nie są tu wpisane. Wpisujesz to, co pokaże panel.

## 1. Filmy na Bunny (potrzebne do startu)

1. Bunny → Storage → Add Storage Zone (region Frankfurt). Zapisz nazwę strefy, host i **hasło strefy** (Password, nie klucz konta API) do `.env.local`: `BUNNY_STORAGE_ZONE`, `BUNNY_STORAGE_HOST`, `BUNNY_STORAGE_KEY`.
2. Bunny → CDN → Add Pull Zone, origin = ta strefa Storage.
3. Pull Zone → Hostnames → Add custom hostname `media.zebacki.pl`. Panel pokaże docelowy host dla CNAME.
4. home.pl → DNS dla `zebacki.pl` → rekord **CNAME**, nazwa `media`, wartość = host z panelu Bunny.
5. Wróć do Bunny, po propagacji włącz Free SSL (Let's Encrypt) dla `media.zebacki.pl`.
6. Filmy: `node scripts/encode.mjs <plik> <slug>`, potem `node scripts/upload.mjs <slug>`, potem wpis w `content/videos.ts` (status `spec`/`live`, nie `placeholder`) i `pnpm build`, żeby odświeżyć `media-manifest.json`.

## 2. Vercel i domena `ugc.zebacki.pl`

1. Import repo `dawidzebacki/ugc`, ustawienia jak w `docs/hosting-vercel.md` (plan Pro przy użytku komercyjnym).
2. Zmienne środowiskowe **Production**: `NEXT_PUBLIC_MEDIA_BASE=https://media.zebacki.pl`, `SITE_ENV=production`. Preview: `SITE_ENV` puste.
3. Project → Settings → Domains → Add `ugc.zebacki.pl`. Panel pokaże rekord, jaki ustawić.
4. home.pl → DNS → rekord **CNAME**, nazwa `ugc`, wartość = ta z panelu Vercela.
5. Poczekaj, aż Vercel pokaże domenę jako Valid Configuration (certyfikat wystawia sam).

## 3. Sprawdzenie po starcie

- `https://ugc.zebacki.pl/` i `/en/` otwierają się, wideo ładuje się z `media.zebacki.pl` (zakładka Network).
- `https://ugc.zebacki.pl/sitemap.xml` i `robots.txt` działają, `/styleguide/` daje 404.
- Podgląd linku (np. wklej adres w czacie) pokazuje obraz OG.
- Strona marki `/dla/<slug>/` otwiera się i ma `noindex`.

## 4. Wszystkie `TODO(dawid)`

| Gdzie                                   | Co                                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------------------- |
| `content/videos.ts`                     | min. 3 prawdziwe filmy `spec`/`live` (styczeń 2027) zamiast 6 placeholderów             |
| `content/profile.ts`                    | handle'y social (potwierdzić `@dawidzebacki`, pełne URL-e), opcjonalnie Calendly        |
| `content/profile.ts`                    | `deliveryDays` (powiedziałeś „do tygodnia”, wpisz liczbę, np. 7)                        |
| `src/components/home/Section.tsx`       | zdjęcie stanowiska (dziś znacznik tylko w dev)                                          |
| `src/lib/analytics.ts`                  | wybór narzędzia analitycznego (rekomendacja: Umami Cloud Hobby) i podpięcie `transport` |
| `.env.local`                            | klucze Bunny                                                                            |
| `content/testimonials.ts`               | prawdziwe opinie, jeśli się pojawią (nigdy zmyślone)                                    |
| `src/lib/copy/home.pl.ts`, `home.en.ts` | akceptacja tekstów (drafty)                                                             |
| `content/brands.ts`                     | strony marek przy pierwszych wysyłkach                                                  |
