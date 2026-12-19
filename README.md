# ugc.zebacki.pl

Portfolio UGC Dawida Zębackiego. Statyczny eksport Next.js. Plan: `PLAN.md`.

```
pnpm install
pnpm dev
pnpm lint && pnpm typecheck && pnpm build
pnpm test:e2e   # po pnpm build, serwuje out/
```

Hosting: `docs/hosting-vercel.md`.

## Dodanie filmu

1. `pnpm encode <źródło.mp4> <slug> [--poster 00:00:02.5] [--preview-start 00:00:00] [--gpu]` (wymaga ffmpeg). Wypisze `durationSec`.
2. `pnpm upload <slug>` (klucze Bunny w `.env.local`, wzór w `.env.example`).
3. Dopisz wpis w `content/videos.ts`, zmień `media-manifest.json` commitem.

Placeholdery: `pnpm placeholders`. Pliki wideo siedzą w `public/media-dev/` (poza gitem), w repo jest tylko `media-manifest.json`; CI sprawdza kompletność po manifeście. Build uruchamia `scripts/validate-content.mts`; z `SITE_ENV=production` odrzuca placeholdery.
