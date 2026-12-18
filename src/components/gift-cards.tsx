"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { PLAY_STORE_URL } from "@/lib/site";
import { GooglePlayIcon } from "@/components/google-play-icon";

const BRANDS = [
  {
    id: "steam",
    name: "Steam",
    tag: "Gaming",
    amount: "$50",
    tone: "from-[#1b2838] to-[#2a475e]",
    accent: "#66c0f4",
    rotate: -8,
    x: "8%",
    y: "12%",
    // Mobile: push outward so the fan isn’t one cluster
    mx: "0%",
    my: "2%",
    z: 1,
  },
  {
    id: "apple",
    name: "App Store",
    tag: "Apple",
    amount: "$25",
    tone: "from-[#1c1c1e] to-[#3a3a3c]",
    accent: "#ffffff",
    rotate: 4,
    x: "28%",
    y: "28%",
    mx: "34%",
    my: "20%",
    z: 3,
  },
  {
    id: "amazon",
    name: "Amazon",
    tag: "Shopping",
    amount: "$100",
    tone: "from-[#232f3e] to-[#37475a]",
    accent: "#ff9900",
    rotate: -3,
    x: "52%",
    y: "8%",
    mx: "58%",
    my: "0%",
    z: 2,
  },
  {
    id: "google",
    name: "Google Play",
    tag: "Apps",
    amount: "$15",
    tone: "from-[#0f9d58] to-[#0b6e3f]",
    accent: "#ffffff",
    rotate: 7,
    x: "58%",
    y: "42%",
    mx: "62%",
    my: "46%",
    z: 4,
  },
  {
    id: "spotify",
    name: "Spotify",
    tag: "Music",
    amount: "$10",
    tone: "from-[#191414] to-[#1db954]",
    accent: "#1db954",
    rotate: -5,
    x: "18%",
    y: "48%",
    mx: "2%",
    my: "52%",
    z: 5,
  },
  {
    id: "netflix",
    name: "Netflix",
    tag: "Streaming",
    amount: "$30",
    tone: "from-[#141414] to-[#e50914]",
    accent: "#e50914",
    rotate: 2,
    x: "40%",
    y: "56%",
    mx: "32%",
    my: "62%",
    z: 6,
  },
] as const;

const POINTS = [
  "Pay from fiat or crypto balance",
  "Instant digital delivery",
  "Popular brands, transparent pricing",
];

function GiftCardTile({
  brand,
  index,
  reduceMotion,
}: {
  brand: (typeof BRANDS)[number];
  index: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      className="absolute left-[var(--gx-mx)] top-[var(--gx-my)] w-[108px] sm:left-[var(--gx-x)] sm:top-[var(--gx-y)] sm:w-[148px] md:w-[168px] lg:w-[186px]"
      style={
        {
          zIndex: brand.z,
          rotate: `${brand.rotate}deg`,
          "--gx-x": brand.x,
          "--gx-y": brand.y,
          "--gx-mx": brand.mx,
          "--gx-my": brand.my,
        } as CSSProperties
      }
      initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.92 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: 0.08 + index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-gradient-to-br p-4 shadow-[0_22px_50px_rgba(0,0,0,0.35)] ring-1 ring-white/10",
          brand.tone,
          !reduceMotion && "gx-float",
        )}
        style={
          !reduceMotion
            ? ({ animationDelay: `${index * 0.35}s` } as CSSProperties)
            : undefined
        }
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-40 blur-2xl"
          style={{ background: brand.accent }}
        />
        <div className="relative flex items-start justify-between gap-2">
          <div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
              {brand.tag}
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-white">
              {brand.name}
            </p>
          </div>
          <span
            className="grid h-8 w-8 place-items-center rounded-full text-xs font-bold"
            style={{ background: `${brand.accent}33`, color: brand.accent }}
          >
            ✦
          </span>
        </div>
        <div className="relative mt-8 flex items-end justify-between">
          <p className="font-display text-2xl font-semibold tabular-nums text-white">
            {brand.amount}
          </p>
          <p className="text-[10px] font-medium uppercase tracking-wider text-white/45">
            Gift card
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function GiftCards() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="gift-cards" className="bg-[#e6eaf1] px-3 py-12 sm:px-4 sm:py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="overflow-hidden rounded-[24px] border border-black/[0.04] bg-[#0a0e17] shadow-[0_24px_80px_rgba(15,23,42,0.12)] sm:rounded-[28px] md:rounded-[36px]">
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            {/* Copy */}
            <div className="relative z-10 flex flex-col justify-center px-5 py-9 sm:px-10 sm:py-14 md:px-12">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gx-green">
                Gift cards
              </p>
              <h2 className="mt-3 max-w-[14ch] font-display text-[clamp(1.65rem,4vw,2.65rem)] font-semibold tracking-tight text-white lg:leading-[1.08]">
                Buy gift cards without leaving your wallet
              </h2>
              <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-white/55 md:text-base">
                Top up gaming, streaming, and shopping cards from your GredoEx
                balance — fiat or crypto — with clear amounts before you pay.
              </p>

              <ul className="mt-6 space-y-2.5">
                {POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-sm font-medium text-white/80"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gx-green" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gx-green px-5 py-2.5 font-display text-sm font-semibold text-[#003318] transition hover:brightness-105"
                >
                  <GooglePlayIcon className="h-4 w-4" />
                  Get the app
                </a>
                <span className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-center font-display text-xs font-semibold text-white/70">
                  Steam · Apple · Amazon · more
                </span>
              </div>
            </div>

            {/* Fan of cards */}
            <div className="relative min-h-[340px] overflow-hidden border-t border-white/8 bg-[radial-gradient(ellipse_at_60%_40%,rgba(19,220,102,0.14),transparent_55%)] sm:min-h-[360px] md:min-h-[420px] lg:min-h-[480px] lg:border-l lg:border-t-0">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.18]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
              />
              {/* Same card size as before; mobile uses wider mx/my so the fan isn’t clustered */}
              <div className="absolute inset-0 origin-center scale-[0.72] sm:scale-90 md:scale-95 lg:scale-100">
                {BRANDS.map((brand, index) => (
                  <GiftCardTile
                    key={brand.id}
                    brand={brand}
                    index={index}
                    reduceMotion={reduceMotion}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
