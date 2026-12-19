"use client";

import { useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Sticker } from "@/components/ui/Sticker";
import { ViewfinderFrame } from "@/components/ui/ViewfinderFrame";

// DRAFT copy: headlines and subtitle await Dawid's approval (phase 2/3).
const HEADLINES = [
  "Testuję sprzęt tak, jak go używasz. Tylko z danymi.",
  "Sport, outdoor, tech. Filmy, które wyglądają jak polecenie od kumpla.",
  "Od zera do ultra. Z Twoim produktem w kadrze.",
] as const;
const SUBTITLE =
  "Filmy UGC dla marek sportowych, outdoorowych i technologicznych. Nagrywam na Pomorzu, po polsku i angielsku."; // DRAFT copy
const EYEBROW = "UGC CREATOR · POMORZE · PL / EN"; // DRAFT copy
const CHIPS = [
  "REKORDY 170 / 140 / 230 KG",
  "~50 KM ULTRA W LESIE",
  "PIES W KADRZE: KIRA",
]; // DRAFT copy

function Hero({
  variant,
  headline,
  email,
  posterBase,
}: {
  variant: "A" | "B";
  headline: string;
  email: string;
  posterBase: string;
}) {
  return (
    <section
      aria-label={`Hero, wariant ${variant}`}
      data-theme={variant === "B" ? "journal" : undefined}
      className="bg-bg text-text border-line border p-5 md:p-8"
    >
      <Sticker tone="volt">
        {variant === "A"
          ? "A · Wizjer i telemetria"
          : "B · Dziennik treningowy"}
      </Sticker>
      <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(10rem,16rem)]">
        <div>
          <p
            className="t-label text-subtle enter"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            {EYEBROW}
          </p>
          <h3
            className="t-display enter mt-3"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {headline}
          </h3>
          <p
            className="t-body text-subtle enter mt-5 max-w-prose"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {SUBTITLE}
          </p>
          <ul
            className="enter mt-5 flex flex-wrap gap-2"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            {CHIPS.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </ul>
          <div
            className="enter mt-6 flex flex-col gap-4"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <CopyEmail
              email={email}
              copyLabel="Kopiuj"
              copiedLabel="Skopiowano"
            />
            <div>
              <ButtonLink href="#filmy">Zobacz filmy</ButtonLink>
            </div>
          </div>
        </div>
        <ViewfinderFrame className="self-start">
          <span className="relative block aspect-[9/16] overflow-hidden">
            <picture>
              <source
                srcSet={`${posterBase}/poster-540.avif`}
                type="image/avif"
              />
              <img
                src={`${posterBase}/poster-540.webp`}
                alt=""
                width={540}
                height={960}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </picture>
          </span>
        </ViewfinderFrame>
      </div>
    </section>
  );
}

export function HeroCompare({
  email,
  posterBase,
}: {
  email: string;
  posterBase: string;
}) {
  const [i, setI] = useState(0);
  return (
    <div>
      <fieldset className="mb-6">
        <legend className="t-label text-subtle mb-2">Nagłówek (DRAFT)</legend>
        <div className="flex flex-col gap-2">
          {HEADLINES.map((h, idx) => (
            <label
              key={h}
              className="t-body flex cursor-pointer items-start gap-3"
            >
              <input
                type="radio"
                name="headline"
                checked={i === idx}
                onChange={() => setI(idx)}
                className="accent-volt mt-1.5 h-4 w-4"
              />
              <span>{h}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-6">
        <Hero
          variant="A"
          headline={HEADLINES[i]}
          email={email}
          posterBase={posterBase}
        />
        <Hero
          variant="B"
          headline={HEADLINES[i]}
          email={email}
          posterBase={posterBase}
        />
      </div>
    </div>
  );
}
