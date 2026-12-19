# Zasady projektu

- Przed pierwszym krokiem przeczytaj PLAN.md i PRODUCT.md w całości.
- Jedna faza z PLAN.md naraz; po fazie stop i podsumowanie (co zrobione, zrzuty 375 px i 1280 px, lista TODO(dawid), pytania).
- Małe commity, Conventional Commits (feat:, fix:, chore:, content:, style:).
- Przed commitem: `pnpm lint && pnpm typecheck && pnpm build`.
- Server Components domyślnie; `"use client"` tylko tam, gdzie potrzebny stan lub zdarzenia (karta wideo, odtwarzacz, filtry, kopiowanie maila, licznik km).
- Statyczny eksport: zero funkcji serwerowych. Zanim użyjesz API Next.js, sprawdź je w `node_modules/next/dist/docs/` dla zainstalowanej wersji.
- Nie wymyślaj faktów o Dawidzie ani o API zewnętrznych usług (Bunny, Cloudflare, analityka). Fakty: `TODO(dawid)`; API: najpierw aktualna dokumentacja.
- Rekordy 170 / 140 / 230 kg są z różnych lat. Nigdy „540 kg w trójboju” jako jeden wynik.
- Sekrety (klucze Bunny, tokeny) tylko w `.env.local`; w repo `.env.example` bez wartości.
- Dostępność to wymaganie: semantyczny HTML, etykiety przycisków, fokus, kontrast, `prefers-reduced-motion`.
- Komponenty używają tylko tokenów semantycznych, nigdy surowych hexów.
- Teksty na stronie po polsku (`/`) i angielsku (`/en/`); komunikacja z Dawidem po polsku.
