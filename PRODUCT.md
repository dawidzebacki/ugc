# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: marketers, brand managers and agency creative leads at sports, outdoor, tech and pet brands, in Poland (Polish, `/`) and abroad (English, `/en/`). They review UGC portfolios fast, usually on a phone, with several open at once. They check, in this order: whether he films in their category, production quality within about two seconds, the range of formats, and how to book him.

Secondary: the same people landing on a personalised page (`/dla/[slug]`, `/en/for/[slug]`) from a pitch email, with their brand name and hook ideas for their product at the top.

## Product Purpose

UGC portfolio of Dawid Zębacki at `ugc.zebacki.pl`. It turns a cold pitch into a reply: a brand sees his best hook in the first screen, finds videos in its own niche, trusts the quality and writes to him. Success is a copied e-mail address, a mailto click or a booked call, ideally from a personalised brand page.

## Positioning

A real user who tests products the way customers use them: a strength athlete and trail runner coming back to form in public, with data from his watch; a programmer who understands apps and electronics; an outdoor and dog owner (Kira, a Hungarian Vizsla) filming in the forests and beaches of Pomerania. Male creator in a field where most UGC creators are women. Films in Polish and English, solo, with his own gear.

## Operating Context

Static Next.js export, Polish at `/` and English at `/en/`, hosted on Cloudflare Pages (unless Dawid picks Vercel Pro), videos as MP4 from Bunny CDN at `media.zebacki.pl`, DNS stays at home.pl (CNAME records only). Content lives in typed files validated at build time. Separate from his developer site zebacki.pl, which links back.

## Capabilities and Constraints

- Pages: home (one page with anchors), personalised brand pages (noindex), styleguide (non-production only), 404.
- Videos: 15–60 s vertical clips, preview loops of 6–8 s, full versions on click. No TikTok or Instagram player embeds.
- Pricing is not published; packages and usage rights are described without amounts.
- No videos exist yet: placeholders until at least 3 spec or live videos; production build refuses placeholders.
- No invented facts: unknown facts stay as `TODO(dawid)`. Personal records 170 / 140 / 230 kg come from different years; never present 540 kg as one result.

## Brand Commitments

Direction "Viewfinder and telemetry": dark camera-screen look, one volt accent (#D4FF3D) used sparingly, Archivo Variable condensed for headlines, Geist Mono for labels and data, viewfinder corners on video cards, real training data as a signature, scroll progress shown as kilometres. Voice: loose and human, short sentences, self-irony instead of boasting, a punchline at the end, no corporate words, no long dashes. Real photos only; no AI graphics or voices, no stock.

## Evidence on Hand

Personal records (different years, at 78 kg bodyweight): squat 170 kg, bench 140 kg, deadlift 230 kg; a ~50 km forest ultra with elevation in just over 6 h. Goals for 2027: 540 kg powerlifting total and Pomerania Ultra-Trail (October). Gear: Rode Wireless, Fujifilm, DJI Osmo Action 6, Poco F7 Ultra, Garmin Fenix 8, home gym. Not available yet: UGC videos, brand work, testimonials, photos, contact e-mail. Do not fabricate them.

## Product Principles

1. The video is the hero; the interface steps back.
2. Familiar structure, distinctive details.
3. Facts over adjectives: numbers, real data, turnaround in days.
4. Phone first, fast by default (LCP < 2.5 s, INP < 200 ms, CLS < 0.1).
5. Honest over impressive: spec videos are labelled SPEC.

## Accessibility & Inclusion

WCAG 2.2 AA checked with axe on every change. Full keyboard support in the player (Esc, arrows, focus return). Burned-in captions on all videos. Respect reduced motion: no autoplay previews, posters instead. Two languages with correct `lang` and `hreflang`.
