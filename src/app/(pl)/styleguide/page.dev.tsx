import { HeroCompare } from "@/components/HeroCompare";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Sticker } from "@/components/ui/Sticker";
import { Telemetry } from "@/components/ui/Telemetry";
import { VideoCard } from "@/components/ui/VideoCard";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";
import { contrast } from "@/lib/contrast";
import { paletteA, paletteB, type Swatch } from "@/lib/tokens";
import { profile } from "../../../../content/index.ts";

export const metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const MEDIA = process.env.NEXT_PUBLIC_MEDIA_BASE || "/media-dev";

function Palette({
  name,
  colors,
  theme,
}: {
  name: string;
  colors: Swatch[];
  theme?: "journal";
}) {
  const byToken = Object.fromEntries(colors.map((c) => [c.token, c.hex]));
  return (
    <div data-theme={theme} className="bg-bg text-text p-4">
      <h3 className="t-label text-subtle mb-3">{name}</h3>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {colors.map((c) => {
          const ratio = c.against ? contrast(c.hex, byToken[c.against]) : null;
          return (
            <li
              key={c.token}
              className="border-line flex items-center gap-3 border p-2"
            >
              <span
                data-swatch={c.token}
                data-hex={c.hex}
                aria-hidden="true"
                className="border-control inline-block h-12 w-12 shrink-0 border"
                style={{ backgroundColor: `var(--color-${c.token})` }}
              />
              <span className="t-body text-sm leading-snug">
                <span className="t-label block">
                  {c.token} {c.hex}
                </span>
                <span className="text-subtle block">{c.use}</span>
                {ratio !== null && (
                  <span className="t-label block">
                    {ratio.toFixed(1)}:1 z {c.against}
                  </span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Styleguide() {
  const poster = `${MEDIA}/placeholder-01`;
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-16 px-4 py-12">
      <header>
        <p className="t-label text-subtle">Faza 2 · tylko poza produkcją</p>
        <h1 className="t-section mt-2">Styleguide</h1>
      </header>

      <section aria-labelledby="sg-palette" className="flex flex-col gap-8">
        <h2 id="sg-palette" className="t-section text-3xl">
          Paleta
        </h2>
        <Palette name="A · Wizjer i telemetria" colors={paletteA} />
        <Palette
          name="B · Dziennik treningowy"
          colors={paletteB}
          theme="journal"
        />
        <p className="t-body text-subtle">
          Wymagania: tekst ≥ 4,5:1, kontrolki ≥ 3:1. Linie dekoracyjne (line) są
          poniżej progu celowo i nigdy nie są kontrolkami.
        </p>
      </section>

      <section aria-labelledby="sg-type" className="flex flex-col gap-6">
        <h2 id="sg-type" className="t-section text-3xl">
          Typografia
        </h2>
        <p className="t-display">Hero 0123</p>
        <p className="t-section">Nagłówek sekcji</p>
        <p className="t-body max-w-prose">
          Tekst: Archivo, 17–18 px, interlinia 1,55. Zażółć gęślą jaźń, polskie
          znaki działają (podzbiór latin-ext).
        </p>
        <p className="t-label">Etykieta mono · 00:12 / 00:27 · HR 147</p>
      </section>

      <section aria-labelledby="sg-ui" className="flex flex-col gap-6">
        <h2 id="sg-ui" className="t-section text-3xl">
          Etykiety, chipy, przyciski
        </h2>
        <div className="flex flex-wrap gap-2">
          <Sticker>SPEC</Sticker>
          <Sticker tone="signal">LIVE</Sticker>
          <Sticker tone="volt">PL</Sticker>
          <Sticker>EN</Sticker>
          <Sticker>0:27</Sticker>
          <Sticker>9:16</Sticker>
        </div>
        <ul className="flex flex-wrap gap-2">
          <Chip>REKORDY 170 / 140 / 230 KG</Chip>
          <Chip>~50 KM ULTRA W LESIE</Chip>
          <Chip>PIES W KADRZE: KIRA</Chip>
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button>Napisz</Button>
          <Button variant="ghost">Kopiuj</Button>
          <ButtonLink href="#sg-ui">Zobacz filmy</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="sg-motifs" className="flex flex-col gap-6">
        <h2 id="sg-motifs" className="t-section text-3xl">
          Ramka wizjera i telemetria
        </h2>
        <ViewfinderFrame className="max-w-48">
          <div className="bg-surface aspect-[9/16]" />
        </ViewfinderFrame>
        <div className="flex flex-col gap-1">
          <Telemetry items={["HR 147", "5,01 km", "34:58"]} />
          <p className="t-label text-subtle">
            Przykład formatu. Na stronie tylko dane z pola telemetry.
          </p>
        </div>
      </section>

      <section aria-labelledby="sg-card" className="flex flex-col gap-6">
        <h2 id="sg-card" className="t-section text-3xl">
          Karta wideo
        </h2>
        <ul className="grid max-w-3xl grid-cols-3 gap-4">
          {(["rest", "preview", "focus"] as const).map((state) => (
            <li key={state} className="flex flex-col gap-2">
              <VideoCard
                title="Placeholder 01"
                posterBase={poster}
                meta={["PLACEHOLDER", "9:16", "0:10"]}
                state={state}
              />
              <span className="t-label text-subtle">
                {state === "rest"
                  ? "spoczynek"
                  : state === "preview"
                    ? "podgląd"
                    : "fokus"}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sg-hero" className="flex flex-col gap-6">
        <h2 id="sg-hero" className="t-section text-3xl">
          Hero: A i B, trzy nagłówki
        </h2>
        <HeroCompare email={profile.email} posterBase={poster} />
      </section>
    </div>
  );
}
