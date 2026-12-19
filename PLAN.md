# PLAN.md: ugc.zebacki.pl, portfolio UGC Dawida Zębackiego (v1)

> Plan dla Claude Code. Przeczytaj w całości, razem z PRODUCT.md i CLAUDE.md, zanim zrobisz pierwszy krok. Pracuj fazami. Po każdej fazie zatrzymaj się, pokaż wynik, listę `TODO(dawid)` i pytań. Zasada projektu: **agent pisze, człowiek decyduje**.

## 1. Kontekst

- Strona-portfolio UGC pod adresem `ugc.zebacki.pl`. Dawid wysyła ją markom w propozycjach współpracy (ok. 10 tygodniowo) i podpina w profilach na Influee, Collabstr i TikTok One.
- Odbiorca: marketer albo brand manager marki sportowej, outdoorowej, technologicznej albo zoologicznej. Ogląda na telefonie, ma kilka portfolio otwartych naraz, decyduje w kilka sekund.
- To osobny projekt od zebacki.pl (repo `dawidzebacki/Portfolio`). Inna grupa odbiorców, inny wygląd. Z Portfolio wolno skopiować konfigurację narzędzi (ESLint, Prettier, Playwright z axe, Lighthouse CI, workflow CI), ale nie design ani treść.
- Filmów UGC jeszcze nie ma. 8 filmów próbnych powstaje w styczniu 2027. Strona powstaje na placeholderach i startuje publicznie dopiero przy min. 3 prawdziwych filmach.
- Kierunek wizualny i strukturę ustalił wcześniejszy research (sekcje 6–9 poniżej to jego streszczenie i są wiążące, dopóki Dawid nie zdecyduje inaczej).

## 2. Cele i kryteria sukcesu

1. Marketer w 5 sekund wie: kim jest Dawid, w jakich niszach kręci, jak wyglądają jego filmy i jak do niego napisać.
2. Najlepszy film jest widoczny i gra (bez dźwięku) na pierwszym ekranie przy 375 × 700 px.
3. Adres e-mail jako zwykły tekst z przyciskiem kopiowania: na górze i na dole strony.
4. Lighthouse (mobile) ≥ 95 we wszystkich kategoriach. LCP < 2,5 s, INP < 200 ms, CLS < 0,1 przy throttlingu „średni Android, 4G”.
5. WCAG 2.2 AA: axe bez błędów, pełna obsługa klawiaturą, `prefers-reduced-motion` respektowane.
6. Budżet JS na stronie głównej: < 50 KB gzip. Jeśli okaże się nierealny, zgłoś to z liczbami zamiast po cichu przekraczać.
7. Dodanie filmu = uruchomienie skryptu `encode` + jeden wpis w `content/videos.ts`. Build pilnuje kompletności.

## 3. Poza zakresem v1

- CMS, backend, baza danych, logowanie, formularz kontaktowy z serwerem.
- Blog, komentarze, newsletter.
- 3D, WebGL, efekty paralaksy, biblioteki animacji (framer-motion, GSAP).
- Embedy odtwarzaczy TikToka i Instagrama (ciężkie skrypty, brak kontroli nad posterem). Linkujemy do opublikowanych postów.
- Cennik z kwotami.
- Jasny motyw (istnieje tylko jako wariant B do porównania w fazie 2).

## 4. Stack

| Obszar | Wybór | Uwagi |
| --- | --- | --- |
| Framework | Next.js (App Router), najnowsza stabilna (16.x w chwili pisania), `output: 'export'` | Przed kodem przeczytaj dokumentację z `node_modules/next/dist/docs/` o static exporcie, metadanych, `generateStaticParams` i obrazach. Brak funkcji serwerowych; middleware/proxy nie działa w eksporcie. |
| Język | TypeScript, `strict: true` | Bez `any`. |
| Style | Tailwind CSS 4 | Tokeny w `globals.css`, nazwy semantyczne, komponenty nigdy nie używają surowego hexa. |
| Fonty | `@fontsource-variable/archivo` (plik `standard.css`: grubość 100–900, szerokość 62–125%) i `@fontsource-variable/geist-mono` | Oba pakiety mają podzbiór `latin-ext` (polskie znaki). Self-hosting, bez Google Fonts. |
| Treść | Pliki TS w `content/`, walidowane Zodem | Build ma się wywalić przy brakującym polu. |
| Obrazy | Postery AVIF + WebP generowane skryptem, `<picture>` | `next/image` tylko jeśli w eksporcie działa bez serwera optymalizacji; sprawdź w docs, nie zgaduj. |
| Wideo | MP4 z Bunny Storage + Bunny CDN pod `media.zebacki.pl` | Lokalnie pliki z `public/media-dev/`. Bazowy URL z `NEXT_PUBLIC_MEDIA_BASE`. |
| Hosting | Cloudflare Pages (domyślnie) | Vercel Hobby wyklucza użytek komercyjny. Przed pierwszym deployem sprawdź warunki darmowego planu Cloudflare pod kątem użytku komercyjnego i napisz Dawidowi, co znalazłeś. Alternatywa: Vercel Pro. |
| Analityka | Bez cookies, z własnymi zdarzeniami | Wybór narzędzia w fazie 5, decyduje Dawid. |
| Jakość | ESLint, Prettier, `tsc --noEmit`, Playwright (smoke + axe), Lighthouse CI | Konfigurację można wziąć z Portfolio. |
| Pakiety | pnpm | Sprawdź aktualne wersje przed instalacją. Bez bibliotek UI; jeśli naprawdę potrzebujesz jakiejś paczki, zapytaj. |

## 5. Mapa strony

```
/                    PL, strona główna (jedna długa strona z kotwicami)
/en/                 EN, ta sama strona
/dla/[slug]/         PL, strona dla konkretnej marki (noindex, poza sitemapą)
/en/for/[slug]/      EN, strona dla marki (noindex, poza sitemapą)
/styleguide/         tokeny i komponenty; tylko gdy SITE_ENV !== 'production'
404                  własna, dwujęzyczna
```

Bez automatycznego przekierowania według języka (static export). Przełącznik PL/EN w nagłówku, poprawne `lang` i `hreflang`.

## 6. Kierunek wizualny: „Wizjer i telemetria”

Ekran kamery połączony z tarczą zegarka sportowego. Ciemne tło, pionowe kadry w ramkach wizjera, prawdziwe dane z treningów jako podpis. Wideo jest bohaterem, interfejs mu ustępuje. Znajomy układ, oryginalność w detalach.

### Tokeny

| Token | Wartość | Użycie | Kontrast z `bg` |
| --- | --- | --- | --- |
| `bg` | `#0C0D0C` | tło strony | – |
| `surface` | `#161816` | karty, panel odtwarzacza | – |
| `text` | `#F1F0EA` | tekst główny | 17,1:1 |
| `subtle` | `#A6A9A1` | podpisy, etykiety | 8,2:1 |
| `control` | `#6E726B` | obramowania kontrolek (min. 3:1) | 4,0:1 (3,6:1 na `surface`) |
| `line` | `#2B2E2B` | linie dekoracyjne, nigdy kontrolki | 1,4:1 |
| `volt` | `#D4FF3D` | CTA, aktywny filtr, wyróżnione liczby, fokus | 16,9:1 |
| `on-volt` | `#0C0D0C` | tekst na przyciskach volt | 16,9:1 |
| `signal` | `#FF6A2B` | kropka REC, etykieta LIVE | 6,8:1 |

Volt to jedyny akcent. Jeśli wszystko świeci, nic nie świeci: max kilka elementów volt na ekran.

### Typografia

| Rola | Krój | Ustawienia |
| --- | --- | --- |
| Hero i duże liczby | Archivo Variable | `font-stretch: 75%`, 800, wersaliki, `clamp(3rem, 1.5rem + 6vw, 6.5rem)`, interlinia ok. 0,92 |
| Nagłówki sekcji | Archivo Variable | `font-stretch: 75%`, 700–800, wersaliki |
| Tekst | Archivo Variable | szerokość 100%, 400–500, 17–18 px, interlinia 1,55 |
| Etykiety, timecode, dane | Geist Mono | 12–13 px, wersaliki, rozstrzelenie ok. 0,08 em |

### Motywy (podpis wizualny)

1. **Ramka wizjera:** cztery narożniki w kształcie L na karcie wideo. Podczas odtwarzania kropka REC (`signal`) i timecode w mono, np. `00:12 / 00:27`.
2. **Telemetria:** komponent z polami danych jak na tarczy zegarka, np. `HR 147 · 5,01 km · 34:58`. Dane tylko z pola `telemetry` w treści. Nigdy nie wymyślaj liczb.
3. **Przewijanie jako dystans:** w nagłówku licznik `0,0 KM` → `5,0 KM` proporcjonalny do przewinięcia strony. `aria-hidden="true"`. Przy reduced motion: statyczny albo ukryty.
4. **Etykiety jak naklejki na sprzęcie:** `SPEC`, `LIVE`, `PL`, `EN`, `0:27`, format filmu. Mono, wersaliki, mała ramka.
5. **Zakazane ozdoby:** makiety telefonów, gradienty, glassmorphism, cienie, neon poza voltem.

### Ruch

- Wejścia elementów 300–600 ms, opóźnienie między kolejnymi 50–100 ms. Animuj tylko `opacity` i `transform`.
- `prefers-reduced-motion`: brak animacji wejścia, postery zamiast pętli wideo, statyczny licznik.

### Wariant B do porównania w fazie 2: „Dziennik treningowy”

Jasne tło jak kartka z notesu, ciemny tekst, akcent: sygnałowy pomarańcz (do tekstu przyciemniony tak, by miał ≥ 4,5:1). Ten sam układ hero, tylko tokeny i typografia nagłówka inne. Służy wyłącznie do porównania; Dawid wybiera.

## 7. Struktura strony głównej (kolejność sekcji)

Teksty poniżej to DRAFT. Oznacz je w kodzie jako draft do akceptacji (komentarz `// DRAFT copy`), Dawid zatwierdza w fazie 3. Wersje EN tłumacz w tym samym stylu: krótko, konkretnie, bez korpomowy.

1. **Pasek górny (przyklejony):** znak `DZ / UGC`, kotwice (Filmy, Dlaczego ja, Współpraca, Kontakt), przełącznik PL/EN, przycisk „Napisz” (mailto), licznik km.
2. **Hero:**
    - Etykieta mono: `UGC CREATOR · POMORZE · PL / EN`.
    - Nagłówek, trzy warianty do wyboru (pokaż wszystkie trzy na `/styleguide`):
        - „Testuję sprzęt tak, jak go używasz. Tylko z danymi.”
        - „Sport, outdoor, tech. Filmy, które wyglądają jak polecenie od kumpla.”
        - „Od zera do ultra. Z Twoim produktem w kadrze.”
    - Podtytuł: „Filmy UGC dla marek sportowych, outdoorowych i technologicznych. Nagrywam na Pomorzu, po polsku i angielsku.”
    - Chipy z dowodami: `REKORDY 170 / 140 / 230 KG`, `~50 KM ULTRA W LESIE`, `PIES W KADRZE: KIRA`.
    - E-mail jako tekst + przycisk „Kopiuj”, drugi przycisk „Zobacz filmy”.
    - Film `featured` w ramce wizjera, bez dźwięku, z przyciskiem włączenia dźwięku. Desktop: obok tekstu. Telefon: pod nagłówkiem, w pierwszym ekranie.
3. **Filmy:** filtry nisz (Siła i siłownia, Bieganie, Outdoor i pies, Tech i aplikacje) i drugi rząd: format. Siatka 2 kolumny na telefonie, 3–4 na desktopie, 6–9 kart. Filtry jako przyciski `aria-pressed`, stan w URL (`?nisza=`), działają bez przeładowania.
4. **Dlaczego ja:** trzy karty:
    - „Prawdziwy użytkownik”: rekordy, dane z treningów, cele na 2027 (540 kg w sumie trójboju i Pomerania Ultra-Trail w październiku).
    - „Rozumiem produkt”: programista, więc dema aplikacji i elektroniki z nagraniem ekranu.
    - „Plener i pies”: Kira (wyżeł węgierski), lasy i plaże Pomorza.
    - Pod kartami bio i zdjęcie (`TODO(dawid): zdjęcie`).
    - Bio PL (fakty zatwierdzone): „Jestem Dawid, programista z Rumi. Po pracy podnoszę ciężary, biegam po lesie i chodzę na długie spacery z Kirą, wyżłem węgierskim. Moje rekordy z różnych lat to 170 kg w przysiadzie, 140 kg w wyciskaniu i 230 kg w martwym ciągu, a w lesie około 50 km ultra. Dziś wracam do formy publicznie, z danymi z zegarka. Testuję produkty tak, jak będą ich używać Twoi klienci: na treningu, w terenie i przy biurku.”
5. **Studio:** zdjęcie stanowiska (`TODO(dawid)`) i lista sprzętu: Rode Wireless, Fujifilm, DJI Osmo Action 6, Poco F7 Ultra, domowa siłownia, oświetlenie (`TODO(dawid): model lampy`). Zdanie: „Nagrywam sam, więc termin nie zależy od ekipy.”
6. **Współpraca:** cztery kroki (Brief → Scenariusz i 3 wersje hooka → Nagranie → Oddanie w `TODO(dawid)` dni, 1 runda poprawek). Lista, co marka dostaje: film 9:16 z napisami, wersje hooka, opcjonalnie 4:5 i 16:9, opcjonalnie surowe pliki. Prawa prostym językiem:
    - Organicznie (profile marki): w cenie.
    - Reklama płatna: licencja 30, 60 albo 90 dni, płatna osobno.
    - Reklama z konta Dawida (Spark Ads, whitelisting): osobna pozycja.
    - Muzyka: licencja dopasowana do sposobu użycia.
7. **Pakiety:** trzy kafle bez kwot: „Pojedynczy film” (1 film 15–45 s, 3 hooki, napisy, 1 runda poprawek), „Pakiet testowy” (3 filmy o jednym produkcie w różnych formatach, pod testy A/B), „Stała współpraca” (ustalona liczba filmów miesięcznie, pierwszeństwo terminów). Pod spodem: „Wycena w 24 h po briefie.”
8. **Opinie i marki:** komponent gotowy, sekcja ukryta flagą, dopóki `content/testimonials.ts` jest pusty. Żadnych przykładowych opinii.
9. **Kontakt:** duży e-mail z przyciskiem kopiowania, opcjonalnie link do Calendly (`TODO(dawid)`), Instagram, TikTok, YouTube (`TODO(dawid): potwierdzić handle @dawidzebacki`). Czas odpowiedzi, języki nagrań (PL, EN), lokalizacja (Pomorze).
10. **Stopka:** „Na co dzień programista: zebacki.pl” (link), polityka prywatności, jeśli analityka jej wymaga.

## 8. Karta wideo i odtwarzacz

### Karta

- `aspect-ratio: 9 / 16` zarezerwowane, zero przesunięć układu.
- `<picture>` z posterem AVIF/WebP pod spodem; nad nim `<video muted loop playsinline preload="none">` z plikiem `preview.mp4`.
- Podgląd startuje, gdy karta jest w kadrze (telefon, IntersectionObserver, próg ok. 60%) albo pod kursorem/fokusem (desktop). Max 2 podglądy grają jednocześnie; pozostałe pauzują. `play()` zwraca Promise: obsłuż odrzucenie (np. iOS w trybie oszczędzania energii) i zostaw poster.
- Etykiety w mono: format, długość, nisza, język, `SPEC` albo `LIVE`.
- Tytuł jako cel filmu, np. „Pierwsze wrażenie: słuchawki do biegania”.
- Cała karta to jeden `<button>` z czytelną etykietą („Odtwórz: {tytuł}”), otwiera odtwarzacz.

### Odtwarzacz

- Telefon: pełny ekran, przewijanie w pionie (swipe) do następnego/poprzedniego filmu w obecnym filtrze. Desktop: okno dialogowe (`<dialog>`) z panelem bocznym.
- Plik `full.mp4`, dźwięk włączony po otwarciu (gest użytkownika). Kontrolki: play/pauza, dźwięk, postęp, zamknij. Timecode i kropka REC.
- Panel: brief, co zrobiono, wynik (pola opcjonalne), link do opublikowanej wersji (`liveUrl`), przycisk „Chcę podobny film” (mailto z tematem „UGC: podobny do {tytuł}”).
- Grupy hooków: jeśli film ma `hooksGroup`, panel pokazuje warianty hooka obok siebie z przełączaniem.
- Porównanie „surowe / montaż”: jeśli film ma `rawCompare`, przełącznik w panelu.
- Klawiatura: Esc zamyka, strzałki zmieniają film, fokus uwięziony w dialogu i wraca na kartę po zamknięciu. Zmiana filmu ogłaszana przez `aria-live="polite"`.
- Głębokie linki: `?film={slug}` otwiera odtwarzacz z tym filmem (do wysyłania markom).

## 9. Strony dla marek

- Źródło: `content/brands.ts`. Strony generowane przez `generateStaticParams`, `dynamicParams = false`, meta `robots: noindex, nofollow`, poza sitemapą.
- Na górze: „Cześć, {Marka}. Ta strona jest dla Was.” i sekcja „3 pomysły na film o {produkt}” z hookami z `brands.ts`. Opcjonalnie film próbny nagrany dla tej marki.
- Poniżej standardowe portfolio, z niszą `nicheFirst` jako pierwszym filtrem.
- Każde zdarzenie analityczne na tej stronie niesie `brand: slug`.
- W adresie tylko nazwa marki. Nigdy imię ani nazwisko osoby kontaktowej.
- Dodaj `brands.example.ts` z jedną fikcyjną marką „Przykładowa Marka” (wyraźnie fikcyjną) do testów; produkcyjny `brands.ts` startuje pusty.

## 10. Model treści

```ts
// content/videos.ts (walidacja Zod w src/lib/content/schemas.ts)
{
  slug: string                     // kebab-case, unikalny
  title: { pl: string; en: string }
  niche: 'strength' | 'running' | 'outdoor-dog' | 'tech'
  format: 'talking-head' | 'demo' | 'unboxing' | 'voiceover' | 'aesthetic' | 'testimonial' | 'app-demo'
  language: 'pl' | 'en'
  status: 'placeholder' | 'spec' | 'live'
  durationSec: number              // z ffprobe, wypisuje skrypt encode
  brand?: string                   // tylko przy 'live' i za zgodą marki
  liveUrl?: string                 // opublikowana wersja
  brief?: { pl: string; en: string }
  approach?: { pl: string; en: string }
  result?: { pl: string; en: string }
  telemetry?: string[]             // tylko prawdziwe dane, np. 'HR 147'
  hooksGroup?: string              // filmy z tą samą wartością to warianty hooka
  rawCompare?: boolean             // istnieje media/<slug>/raw.mp4
  featured: boolean                // dokładnie jeden film ma true
  order: number
}
// pliki wynikają ze sluga: <MEDIA_BASE>/<slug>/{preview.mp4, full.mp4, poster.avif, poster.webp}

// content/brands.ts
{ slug: string; name: string; lang: 'pl' | 'en'; nicheFirst: Niche; product: string; hookIdeas: string[] /* 1–3 */; specVideo?: string /* slug */ }

// content/profile.ts
{ name: 'Dawid Zębacki'; email: string /* TODO(dawid) */; location: 'Pomorze'; languages: ['pl', 'en']; socials: { instagram?: string; tiktok?: string; youtube?: string }; calendly?: string }

// content/testimonials.ts  (pusta tablica na start)
{ quote: { pl: string; en: string }; author: string; role: string; brand: string; permission: true }[]
```

Reguły walidacji (build ma się wywalić):

- Brak plików mediów dla któregoś sluga (sprawdzane lokalnie w `public/media-dev/`; w CI na podstawie manifestu z `scripts/encode`).
- Więcej niż jeden albo zero filmów `featured`.
- `brand` przy statusie innym niż `live`.
- `specVideo` w `brands.ts` wskazuje nieistniejący slug.
- Gdy `SITE_ENV=production`: jakikolwiek film `placeholder` albo mniej niż 3 filmy `spec`/`live`.

## 11. Pipeline wideo (`scripts/`)

- `scripts/make-placeholders.mjs`: generuje 6 klipów testowych ffmpeg (np. `testsrc2` z dużym napisem `PLACEHOLDER` i numerem), od razu przez `encode`, ze statusem `placeholder` w `videos.ts`. Różne nisze i formaty, żeby dało się testować filtry.
- `scripts/encode.mjs <źródło> <slug> [--poster 00:00:02.5] [--preview-start 00:00:00]`:
    - `preview.mp4`: 6–8 s, 720 × 1280, bez audio, H.264, `-movflags +faststart`, `-pix_fmt yuv420p`, celuj w ok. 1 Mb/s.
    - `full.mp4`: 1080 × 1920, H.264 + AAC 128 kb/s, `-movflags +faststart`, `-pix_fmt yuv420p`.
    - `poster.avif` i `poster.webp`: kadr z `--poster`, 1080 × 1920 i 540 × 960 (srcset).
    - Wypisuje `durationSec` (ffprobe) i rozmiary plików; dopisuje wpis do manifestu `media-manifest.json`.
    - Kodowanie sprzętowe (NVENC) jako opcja `--gpu`, domyślnie CPU. Sprawdź dostępność ffmpeg i daj czytelny błąd, jeśli go brak.
- `scripts/upload.mjs <slug>`: wysyła pliki do Bunny Storage. **Zanim napiszesz kod, sprawdź aktualną dokumentację Bunny Storage API** (endpoint regionu, nagłówek autoryzacji). Klucze w `.env.local` (`BUNNY_STORAGE_ZONE`, `BUNNY_STORAGE_HOST`, `BUNNY_STORAGE_KEY`), nigdy w repo; `.env.example` bez wartości.
- `NEXT_PUBLIC_MEDIA_BASE`: dev `/media-dev`, produkcja `https://media.zebacki.pl`.
- Duże pliki wideo nie trafiają do gita (`public/media-dev/` w `.gitignore`, poza placeholderami, jeśli są małe; zdecyduj i uzasadnij).

## 12. SEO, podglądy linków, analityka

- `metadata` per strona, `sitemap.ts` (bez `/dla/*` i `/styleguide`), `robots.ts`, kanoniczne URL-e, `hreflang` PL/EN.
- Obraz Open Graph 1200 × 630 generowany przy buildzie (twarz Dawida `TODO(dawid)` + hasło + `UGC · SPORT · OUTDOOR · TECH`). Link będzie wysyłany mailem i w komunikatorach, więc podgląd to pierwsze wrażenie.
- JSON-LD `Person` (imię, `sameAs`: Instagram, TikTok, YouTube, zebacki.pl).
- Analityka: narzędzie bez cookies, z własnymi zdarzeniami. Zdarzenia: `video_open`, `video_complete`, `sound_on`, `hook_variant_switch`, `email_copy`, `mailto_click`, `calendly_click`, `brand_page_view`; każde z `slug` filmu (gdy dotyczy) i `brand` (na stronach marek). Zaimplementuj cienką warstwę `track(event, props)`, żeby narzędzie dało się podmienić.

## 13. Fazy pracy

Po każdej fazie: zatrzymaj się, pokaż co zrobione (zrzuty ekranu 375 px i 1280 px tam, gdzie jest UI), listę `TODO(dawid)` i pytań. Nie przechodź dalej bez zgody.

### Faza 0: Szkielet

- [ ] `create-next-app` z TypeScript, Tailwind, ESLint, App Router, `src/`; pnpm; `output: 'export'`.
- [ ] Prettier, skrypty: `dev`, `build`, `lint`, `typecheck`, `format`, `test:e2e`, `lhci`.
- [ ] Layout: skip link, nagłówek, stopka, `lang` per język.
- [ ] CI w GitHub Actions: lint, typecheck, build na każdy PR.
- [ ] Sprawdź warunki darmowego planu Cloudflare Pages (użytek komercyjny) i opisz Dawidowi. Przygotuj instrukcję podpięcia repo do Pages (build: `pnpm build`, katalog wyjściowy zgodny z eksportem Next.js).
- **Gotowe, gdy:** `pnpm build` tworzy statyczny katalog, preview na `*.pages.dev` działa (podpięcie konta robi Dawid).

### Faza 1: Treść i media

- [ ] Schematy Zod i pliki `content/*` z sekcji 10, z `TODO(dawid)` tam, gdzie brakuje faktów.
- [ ] `scripts/make-placeholders.mjs`, `scripts/encode.mjs`, manifest mediów.
- [ ] Strażnik produkcyjny (`SITE_ENV=production`).
- [ ] `scripts/upload.mjs` dopiero po sprawdzeniu dokumentacji Bunny; bez kluczy w repo.
- **Gotowe, gdy:** `pnpm build` z placeholderami przechodzi, a z `SITE_ENV=production` failuje z czytelnym komunikatem.

### Faza 2: Kierunek wizualny

- [ ] Tokeny i typografia w `globals.css` (sekcja 6).
- [ ] `/styleguide`: paleta z kontrastami, skala typografii, etykiety, chipy, przyciski, ramka wizjera, telemetria, karta wideo (stan spoczynku, podgląd, fokus).
- [ ] Hero w dwóch wariantach obok siebie: A „Wizjer i telemetria” i B „Dziennik treningowy”, z trzema wariantami nagłówka.
- **Gotowe, gdy:** Dawid wybrał wariant i nagłówek.

### Faza 3: Strona główna PL

- [ ] Sekcje 1–10 z sekcji 7 w wybranym wariancie.
- [ ] Filtry nisz i formatów (stan w URL).
- [ ] Drafty tekstów oznaczone; lista do akceptacji.
- **Gotowe, gdy:** wszystko działa na 375, 768 i 1280 px oraz klawiaturą; Dawid zaakceptował teksty.

### Faza 4: Karta wideo i odtwarzacz

- [ ] Karta z podglądem (IntersectionObserver, limit 2 graczy, obsługa odrzuconego `play()`).
- [ ] Odtwarzacz: pełny ekran ze swipe na telefonie, `<dialog>` na desktopie, panel, warianty hooka, surowe / montaż, głębokie linki `?film=`.
- [ ] Testy Playwright: otwarcie, zamknięcie Esc, zmiana filmu strzałkami, powrót fokusu, `prefers-reduced-motion` (brak autoodtwarzania).
- **Gotowe, gdy:** działa na iOS Safari i Chrome Android (Dawid testuje na Poco F7 Ultra; poproś o test na iPhonie, jeśli ktoś ma), CLS = 0 przy ładowaniu siatki.

### Faza 5: EN, strony marek, analityka

- [ ] `/en/` ze wszystkimi tekstami.
- [ ] `/dla/[slug]` i `/en/for/[slug]` z `brands.ts`.
- [ ] Analityka: przedstaw Dawidowi 2–3 narzędzia bez cookies z własnymi zdarzeniami, z aktualnymi cenami i linkami do źródeł; po wyborze podepnij przez `track()`.
- **Gotowe, gdy:** strona przykładowej marki pokazuje powitanie i pomysły, zdarzenia trafiają do narzędzia (albo do konsoli w dev).

### Faza 6: SEO i jakość

- [ ] Metadane, sitemap, robots, hreflang, OG, JSON-LD.
- [ ] Lighthouse CI (próg 95, mobile), axe na `/`, `/en/` i stronie marki, Playwright smoke (każda strona się ładuje, brak błędów w konsoli).
- [ ] Pomiar budżetu JS i wag mediów; raport w README.
- **Gotowe, gdy:** CI zielone, wyniki w README.

### Faza 7: Start

- [ ] Instrukcja dla Dawida: rekord CNAME `ugc` w home.pl na adres projektu Pages (najpierw dodać domenę w panelu Pages); pull zone Bunny z własnym hostem `media.zebacki.pl` i CNAME w home.pl. Podaj dokładne wartości z paneli, nie zgaduj.
- [ ] `SITE_ENV=production` w środowisku produkcyjnym.
- [ ] README: opis, stack, jak dodać film (encode → upload → wpis w `videos.ts`), jak dodać stronę marki.
- [ ] Lista wszystkich `TODO(dawid)`.
- **Gotowe, gdy:** min. 3 filmy `spec`/`live`, strona działa pod `ugc.zebacki.pl`, filmy z `media.zebacki.pl`.

## 14. Twarde zasady treści

- Nie wymyślaj faktów o Dawidzie. Brakujące: `TODO(dawid): ...`.
- Rekordy 170 / 140 / 230 kg są z różnych lat (przy 78 kg masy ciała). Nigdy nie pisz „540 kg w trójboju” jako jednego wyniku. 540 kg to cel na 2027.
- Żadnych logo marek, opinii ani liczb wyświetleń bez prawdziwego źródła i zgody.
- Filmy próbne mają etykietę `SPEC`. Żadnych fałszywych `#ad` ani „Zaufały mi”.
- Bez grafik i lektora AI w warstwie widocznej, bez zdjęć ze stocku.
- Ton: luźny i ludzki, krótkie zdania, autoironia zamiast przechwałek, puenta, bez korpomowy, bez długich myślników.

## 15. Decyzje otwarte (Dawid)

- Wariant wizualny (A/B) i nagłówek hero: faza 2.
- Hosting: Cloudflare Pages vs Vercel Pro (po sprawdzeniu warunków w fazie 0).
- Narzędzie analityczne: faza 5.
- E-mail kontaktowy, handle w social media, Calendly, zdjęcia (portret, studio), czas realizacji w dniach, model lampy.
