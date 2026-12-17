"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const COINS = [
  { id: "usdt", label: "USDT", bg: "#26A17B", glyph: "₮" },
  { id: "btc", label: "BTC", bg: "#F7931A", glyph: "₿" },
  { id: "ngn", label: "NGN", bg: "#008751", glyph: "₦" },
  { id: "gbp", label: "GBP", bg: "#C8102E", glyph: "£" },
] as const;

const AMOUNTS = ["0.012 BTC", "120 USDT", "₦185,000", "£42.50"] as const;

/** Quidax Instant Swap–style live panel — GredoEx branded (Framer Motion, no third-party GIF). */
export function SwapLiveVisual({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [amountIndex, setAmountIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setAmountIndex((i) => (i + 1) % AMOUNTS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <div
      className={cn(
        "relative flex h-full w-full min-w-0 items-center justify-center px-0 py-2 sm:px-3 sm:py-4",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[12%] rounded-full bg-gx-green/10 blur-3xl"
      />

      <div className="relative w-full max-w-full overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.06] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-md sm:max-w-[300px] sm:rounded-[26px] sm:p-5">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
          {COINS.map((coin, i) => (
            <motion.div
              key={coin.id}
              className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] sm:h-12 sm:w-12"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.55, 1, 0.55],
                      y: [0, -4, 0],
                      scale: [0.96, 1, 0.96],
                    }
              }
              transition={
                reduceMotion
                  ? undefined
                  : {
                      duration: 2.8,
                      delay: i * 0.22,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <span
                className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold text-white sm:h-8 sm:w-8 sm:text-xs"
                style={{ background: coin.bg }}
              >
                {coin.id === "btc" ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      fill="currentColor"
                      d="M16.5 10.3c.2-1.5-.9-2.3-2.5-2.8l.5-2.1-1.3-.3-.5 2c-.3-.1-.7-.2-1-.2l.5-2-1.3-.3-.5 2.1c-.3-.1-.6-.1-.8-.2l-1.7-.4-.3 1.4s.9.2.9.2c.5.1.6.5.6.7l-.6 2.4.1.1-.9 3.3c-.1.2-.2.4-.6.3 0 0-.9-.2-.9-.2l-.6 1.5 1.6.4c.3.1.6.2.9.2l-.5 2.1 1.3.3.5-2.1c.3.1.7.2 1 .3l-.5 2 1.3.3.5-2.1c2.1.4 3.7.2 4.3-1.7.5-1.5 0-2.4-1.1-3 .8-.2 1.4-.7 1.5-1.8zm-2.7 3.8c-.4 1.5-2.9.7-3.8.5l.7-2.7c.8.2 3.5.6 3.1 2.2zm.4-3.9c-.3 1.4-2.4.7-3 .5l.6-2.4c.7.2 2.8.5 2.4 1.9z"
                    />
                  </svg>
                ) : (
                  coin.glyph
                )}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.2)] sm:px-5 sm:py-3">
          <div className="relative h-6 min-w-0 flex-1 overflow-hidden sm:h-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={AMOUNTS[amountIndex]}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 truncate font-display text-sm font-semibold leading-6 text-[#0a0e17] sm:text-base sm:leading-7"
              >
                {AMOUNTS[amountIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
          <motion.span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#5B21B6] text-white sm:h-10 sm:w-10"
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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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

        <div className="mt-4 flex items-center justify-center gap-2 text-white/55">
          <motion.span
            className="h-3.5 w-3.5 rounded-full border-2 border-white/25 border-t-gx-green"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 0.9, repeat: Infinity, ease: "linear" }
            }
          />
          <p className="font-display text-xs font-medium tracking-wide sm:text-[13px]">
            Transaction processing
          </p>
        </div>
      </div>
    </div>
  );
}
