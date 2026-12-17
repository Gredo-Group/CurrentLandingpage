"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const MODES = ["Buy", "Sell", "Swap"] as const;

const QUOTES = [
  {
    mode: "Buy" as const,
    pay: "₦85,400",
    receive: "50 USDT",
    rate: "1 USDT = ₦1,708",
    pair: "NGN → USDT",
  },
  {
    mode: "Sell" as const,
    pay: "0.012 BTC",
    receive: "₦1,842,000",
    rate: "1 BTC = ₦153.5M",
    pair: "BTC → NGN",
  },
  {
    mode: "Swap" as const,
    pay: "120 USDT",
    receive: "0.031 ETH",
    rate: "1 ETH = 3,870 USDT",
    pair: "USDT → ETH",
  },
] as const;

const PERCENTS = ["25%", "50%", "75%", "Max"] as const;

/** Trade live panel — Buy / Sell / Swap quote preview. */
export function TradeLiveVisual({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [percentIndex, setPercentIndex] = useState(1);
  const [seconds, setSeconds] = useState(14);

  useEffect(() => {
    if (reduceMotion) return;
    const quoteId = window.setInterval(() => {
      setQuoteIndex((i) => (i + 1) % QUOTES.length);
      setSeconds(14);
    }, 3600);
    const percentId = window.setInterval(() => {
      setPercentIndex((i) => (i + 1) % PERCENTS.length);
    }, 2000);
    const tickId = window.setInterval(() => {
      setSeconds((s) => (s <= 1 ? 14 : s - 1));
    }, 1000);
    return () => {
      window.clearInterval(quoteId);
      window.clearInterval(percentId);
      window.clearInterval(tickId);
    };
  }, [reduceMotion]);

  const quote = QUOTES[quoteIndex];
  const modeIndex = MODES.indexOf(quote.mode);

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
        <div className="flex rounded-full bg-white/10 p-0.5 sm:p-1">
          {MODES.map((mode, i) => (
            <motion.span
              key={mode}
              className={cn(
                "flex-1 rounded-full py-1 text-center text-[10px] font-semibold sm:py-1.5 sm:text-xs",
                i === modeIndex
                  ? "bg-white text-[#0a0e17]"
                  : "text-white/55",
              )}
              animate={
                reduceMotion || i !== modeIndex
                  ? undefined
                  : { scale: [1, 1.03, 1] }
              }
              transition={{ duration: 0.4 }}
            >
              {mode}
            </motion.span>
          ))}
        </div>

        <div className="mt-3 rounded-[14px] bg-white px-3 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.2)] sm:mt-4 sm:rounded-[18px] sm:px-5 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium tracking-wide text-black/40 sm:text-xs">
              You pay
            </p>
            <p className="text-[9px] font-medium text-black/35 sm:text-[11px]">
              Quote · {seconds}s
            </p>
          </div>
          <div className="relative mt-0.5 h-6 overflow-hidden sm:mt-1 sm:h-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={quote.pay}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32 }}
                className="absolute inset-0 truncate font-display text-lg font-semibold tabular-nums leading-6 text-[#0a0e17] sm:text-2xl sm:leading-8"
              >
                {quote.pay}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="my-2.5 flex items-center gap-2 sm:my-3">
            <span className="h-px flex-1 bg-black/10" />
            <motion.span
              className="grid h-7 w-7 place-items-center rounded-full bg-[#5B21B6] text-white sm:h-8 sm:w-8"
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
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M7 7h11M15 3l4 4-4 4M17 17H6M9 13l-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
            <span className="h-px flex-1 bg-black/10" />
          </div>

          <p className="text-[10px] font-medium tracking-wide text-black/40 sm:text-xs">
            You receive
          </p>
          <div className="relative mt-0.5 h-6 overflow-hidden sm:mt-1 sm:h-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={quote.receive}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32 }}
                className="absolute inset-0 truncate font-display text-lg font-semibold tabular-nums leading-6 text-[#0a0e17] sm:text-2xl sm:leading-8"
              >
                {quote.receive}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-2.5 grid grid-cols-4 gap-1 sm:mt-3 sm:gap-1.5">
            {PERCENTS.map((pct, i) => (
              <span
                key={pct}
                className={cn(
                  "rounded-full px-0.5 py-1 text-center text-[9px] font-semibold sm:px-1 sm:py-1.5 sm:text-[11px]",
                  i === percentIndex
                    ? "bg-[#0a0e17] text-white"
                    : "bg-black/[0.06] text-[#0a0e17]/70",
                )}
              >
                {pct}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.08] px-2.5 py-2 sm:mt-4 sm:rounded-2xl sm:px-3.5 sm:py-3">
          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={quote.pair}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                className="truncate font-display text-[11px] font-semibold text-white sm:text-[13px]"
              >
                {quote.pair}
              </motion.p>
            </AnimatePresence>
            <p className="mt-0.5 truncate text-[9px] text-white/45 sm:text-[11px]">
              {quote.rate}
            </p>
          </div>
          <motion.span
            className="shrink-0 rounded-full bg-gx-green px-2.5 py-1 font-display text-[10px] font-semibold text-[#0a0e17] sm:px-3 sm:py-1.5 sm:text-xs"
            animate={reduceMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            Confirm
          </motion.span>
        </div>
      </div>
    </div>
  );
}
