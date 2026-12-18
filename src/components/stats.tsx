"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const WALLET_ASSETS = [
  { id: "ngn", bg: "#008751", glyph: "₦" },
  { id: "btc", bg: "#F7931A", glyph: "btc" },
  { id: "usdt", bg: "#26A17B", glyph: "₮" },
  { id: "usd", bg: "#1B4D3E", glyph: "$" },
] as const;

const CONVERSIONS = [
  { from: "₦185,000", to: "120 USDT", pair: "NGN → USDT" },
  { from: "0.012 BTC", to: "₦1,842,000", pair: "BTC → NGN" },
  { from: "$240", to: "0.0054 BTC", pair: "USD → BTC" },
  { from: "80 USDT", to: "£62.40", pair: "USDT → GBP" },
] as const;

/** Live fiat ↔ crypto conversion — same motion language as stack Instant Swap. */
function WalletGraphic({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % CONVERSIONS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const conversion = CONVERSIONS[index];

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center",
        className,
      )}
      aria-hidden
    >
      <div className="w-full max-w-[260px] overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.07] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:max-w-[300px] sm:rounded-[22px] sm:p-4">
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {WALLET_ASSETS.map((asset, i) => (
            <motion.div
              key={asset.id}
              className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] sm:h-10 sm:w-10 sm:rounded-2xl"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.55, 1, 0.55],
                      y: [0, -3, 0],
                      scale: [0.96, 1, 0.96],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2.6,
                      delay: i * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <span
                className="grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold text-white sm:h-7 sm:w-7 sm:text-[11px]"
                style={{ background: asset.bg }}
              >
                {asset.glyph === "btc" ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      fill="currentColor"
                      d="M16.5 10.3c.2-1.5-.9-2.3-2.5-2.8l.5-2.1-1.3-.3-.5 2c-.3-.1-.7-.2-1-.2l.5-2-1.3-.3-.5 2.1c-.3-.1-.6-.1-.8-.2l-1.7-.4-.3 1.4s.9.2.9.2c.5.1.6.5.6.7l-.6 2.4.1.1-.9 3.3c-.1.2-.2.4-.6.3 0 0-.9-.2-.9-.2l-.6 1.5 1.6.4c.3.1.6.2.9.2l-.5 2.1 1.3.3.5-2.1c.3.1.7.2 1 .3l-.5 2 1.3.3.5-2.1c2.1.4 3.7.2 4.3-1.7.5-1.5 0-2.4-1.1-3 .8-.2 1.4-.7 1.5-1.8zm-2.7 3.8c-.4 1.5-2.9.7-3.8.5l.7-2.7c.8.2 3.5.6 3.1 2.2zm.4-3.9c-.3 1.4-2.4.7-3 .5l.6-2.4c.7.2 2.8.5 2.4 1.9z"
                    />
                  </svg>
                ) : (
                  asset.glyph
                )}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-3 rounded-2xl bg-white px-3 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.22)] sm:mt-4 sm:rounded-[18px] sm:px-4 sm:py-3">
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <div className="relative h-5 overflow-hidden sm:h-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={conversion.from}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 truncate font-display text-[12px] font-semibold tabular-nums text-[#0a0e17] sm:text-sm"
                  >
                    {conversion.from}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="relative mt-1.5 h-5 overflow-hidden border-t border-black/[0.06] pt-1.5 sm:h-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={conversion.to}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-x-0 top-1.5 truncate font-display text-[12px] font-semibold tabular-nums text-[#0a0e17] sm:text-sm"
                  >
                    {conversion.to}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
            <motion.span
              className="grid h-8 w-8 shrink-0 place-items-center self-center rounded-full bg-[#5B21B6] text-white sm:h-9 sm:w-9"
              animate={reduceMotion ? undefined : { rotate: [0, 180, 180, 360] }}
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      times: [0, 0.35, 0.55, 1],
                    }
              }
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M7 7h11M15 3l4 4-4 4M17 17H6M9 13l-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 sm:mt-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={conversion.pair}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              className="truncate font-display text-[10px] font-medium text-white/50 sm:text-[11px]"
            >
              {conversion.pair}
            </motion.p>
          </AnimatePresence>
          <div className="flex shrink-0 items-center gap-1.5 text-white/45">
            <motion.span
              className="h-2.5 w-2.5 rounded-full border-2 border-white/25 border-t-gx-green"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 0.9, repeat: Infinity, ease: "linear" }
              }
            />
            <span className="text-[9px] font-medium sm:text-[10px]">Converting</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BillsGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden>
      <rect x="18" y="10" width="38" height="60" rx="10" fill="currentColor" opacity="0.12" />
      <rect x="18" y="10" width="38" height="60" rx="10" stroke="currentColor" strokeWidth="2" />
      <rect x="28" y="16" width="18" height="3" rx="1.5" fill="currentColor" opacity="0.35" />
      <circle cx="37" cy="36" r="10" fill="#13DC66" opacity="0.2" />
      <path
        d="M37 29c-5.5 0-10 3.2-10 7.2 0 2.6 1.7 4.9 4.3 6.2v4.1h11.4v-4.1c2.6-1.3 4.3-3.6 4.3-6.2 0-4-4.5-7.2-10-7.2Z"
        fill="#13DC66"
      />
      <path d="M32 62h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M72 14 58 40h11l-5 26 20-32H71l1-20Z"
        fill="#13DC66"
      />
      <path
        d="M88 54c5-5 5-13 0-18M96 60c9-9 9-23 0-32"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

/** Same coin-tile language as the stack Instant Swap panel. */
function MarketsGraphic({ className }: { className?: string }) {
  const coins = [
    {
      id: "btc",
      bg: "#F7931A",
      mark: (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            fill="currentColor"
            d="M16.5 10.3c.2-1.5-.9-2.3-2.5-2.8l.5-2.1-1.3-.3-.5 2c-.3-.1-.7-.2-1-.2l.5-2-1.3-.3-.5 2.1c-.3-.1-.6-.1-.8-.2l-1.7-.4-.3 1.4s.9.2.9.2c.5.1.6.5.6.7l-.6 2.4.1.1-.9 3.3c-.1.2-.2.4-.6.3 0 0-.9-.2-.9-.2l-.6 1.5 1.6.4c.3.1.6.2.9.2l-.5 2.1 1.3.3.5-2.1c.3.1.7.2 1 .3l-.5 2 1.3.3.5-2.1c2.1.4 3.7.2 4.3-1.7.5-1.5 0-2.4-1.1-3 .8-.2 1.4-.7 1.5-1.8zm-2.7 3.8c-.4 1.5-2.9.7-3.8.5l.7-2.7c.8.2 3.5.6 3.1 2.2zm.4-3.9c-.3 1.4-2.4.7-3 .5l.6-2.4c.7.2 2.8.5 2.4 1.9z"
          />
        </svg>
      ),
    },
    {
      id: "eth",
      bg: "#627EEA",
      mark: <span className="text-[11px] font-bold leading-none">Ξ</span>,
    },
    {
      id: "usdt",
      bg: "#26A17B",
      mark: <span className="text-[11px] font-bold leading-none">₮</span>,
    },
  ] as const;

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center gap-2 sm:gap-2.5",
        className,
      )}
      aria-hidden
    >
      {coins.map((coin) => (
        <div
          key={coin.id}
          className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:h-12 sm:w-12"
        >
          <span
            className="grid h-7 w-7 place-items-center rounded-full text-white sm:h-8 sm:w-8"
            style={{ background: coin.bg }}
          >
            {coin.mark}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Mini brand gift cards — same language as the gift-cards section. */
function GiftsGraphic({ className }: { className?: string }) {
  const cards = [
    {
      id: "steam",
      name: "Steam",
      amount: "$50",
      tone: "bg-gradient-to-br from-[#1b2838] to-[#2a475e]",
      accent: "#66c0f4",
      rotate: "-rotate-6",
      z: "z-[1]",
    },
    {
      id: "apple",
      name: "Apple",
      amount: "$25",
      tone: "bg-gradient-to-br from-[#1c1c1e] to-[#3a3a3c]",
      accent: "#ffffff",
      rotate: "rotate-0",
      z: "z-[3]",
    },
    {
      id: "amazon",
      name: "Amazon",
      amount: "$100",
      tone: "bg-gradient-to-br from-[#232f3e] to-[#37475a]",
      accent: "#ff9900",
      rotate: "rotate-6",
      z: "z-[2]",
    },
  ] as const;

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center",
        className,
      )}
      aria-hidden
    >
      <div className="relative flex h-[72px] w-full max-w-[220px] items-center justify-center sm:h-[80px] sm:max-w-[260px]">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className={cn(
              "absolute w-[72px] overflow-hidden rounded-xl border border-white/10 p-2 shadow-[0_12px_28px_rgba(0,0,0,0.45)] sm:w-[84px] sm:rounded-2xl sm:p-2.5",
              card.tone,
              card.rotate,
              card.z,
              i === 0 && "left-[6%] top-1",
              i === 1 && "left-1/2 top-0 -translate-x-1/2",
              i === 2 && "right-[6%] top-1",
            )}
          >
            <div className="flex items-center justify-between gap-1">
              <span
                className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                style={{ background: card.accent }}
              />
              <span className="truncate text-[7px] font-semibold uppercase tracking-wide text-white/50 sm:text-[8px]">
                Gift
              </span>
            </div>
            <p className="mt-2 truncate font-display text-[10px] font-semibold text-white sm:mt-2.5 sm:text-[11px]">
              {card.name}
            </p>
            <p
              className="mt-0.5 font-display text-[11px] font-bold tabular-nums sm:text-xs"
              style={{ color: card.accent }}
            >
              {card.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const STATS = [
  {
    id: "wallets",
    label: "Wallets",
    value: "Fiat + Crypto",
    Graphic: WalletGraphic,
  },
  {
    id: "bills",
    label: "Bills",
    value: "Airtime · Data · Power",
    Graphic: BillsGraphic,
  },
  {
    id: "markets",
    label: "Markets",
    value: "BTC · ETH · USDT",
    Graphic: MarketsGraphic,
  },
  {
    id: "gifts",
    label: "Gift cards",
    value: "Steam · Apple · Amazon+",
    Graphic: GiftsGraphic,
  },
] as const;

const CELL: Record<(typeof STATS)[number]["id"], string> = {
  wallets: "col-span-2 min-h-[200px] sm:min-h-[240px] lg:col-span-2 lg:row-span-2 lg:min-h-0",
  bills: "col-span-1 min-h-[140px] sm:min-h-[150px] lg:col-span-1",
  markets: "col-span-1 min-h-[140px] sm:min-h-[150px] lg:col-span-1",
  gifts: "col-span-2 min-h-[140px] sm:min-h-[150px] lg:col-span-2",
};

export function Stats() {
  return (
    <section id="about" className="px-4 py-10 md:px-6 md:py-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full border border-gx-border bg-white px-3 py-1 font-display text-xs font-medium text-gx-muted">
            About GredoEx
          </span>
          <h2 className="mt-4 px-1 font-display text-[clamp(1.65rem,4.5vw,3rem)] font-semibold tracking-tight">
            Fiat, crypto, and everyday payments in one wallet
          </h2>
        </div>

        <div className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
          {STATS.map((stat, i) => {
            const featured = stat.id === "wallets";
            const Graphic = stat.Graphic;
            return (
              <motion.article
                key={stat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className={cn(
                  "flex flex-col justify-between rounded-[20px] bg-black p-4 text-white sm:rounded-t-[28px] sm:rounded-b-[18px] sm:p-5 md:p-6",
                  CELL[stat.id],
                )}
              >
                <p className="font-display text-xs text-white/55 sm:text-sm">
                  {stat.label}
                </p>
                <div
                  className={cn(
                    "flex flex-1 items-center justify-center text-white/85",
                    featured ? "py-6 sm:py-8" : "py-3",
                  )}
                >
                  <div
                    className={cn(
                      featured
                        ? "h-[168px] w-full max-w-[280px] sm:h-[190px] sm:max-w-[320px]"
                        : stat.id === "markets"
                          ? "h-14 w-full max-w-[160px] sm:h-16 sm:max-w-[180px]"
                          : stat.id === "gifts"
                            ? "h-[72px] w-full max-w-[240px] sm:h-20 sm:max-w-[280px]"
                            : "h-14 w-full max-w-[120px] sm:h-16 sm:max-w-[140px]",
                    )}
                  >
                    <Graphic className="h-full w-full" />
                  </div>
                </div>
                <h3
                  className={cn(
                    "font-display font-semibold leading-tight",
                    featured
                      ? "text-xl sm:text-2xl md:text-3xl"
                      : "text-[13px] sm:text-lg md:text-xl",
                  )}
                >
                  {stat.value}
                </h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
