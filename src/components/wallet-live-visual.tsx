"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const FIATS = [
  { id: "ngn", label: "NGN", bg: "#008751", glyph: "₦" },
  { id: "usd", label: "USD", bg: "#1B4D3E", glyph: "$" },
  { id: "ghs", label: "GHS", bg: "#CE1126", glyph: "₵" },
  { id: "gbp", label: "GBP", bg: "#C8102E", glyph: "£" },
] as const;

const BALANCES = [
  { amount: "₦518,068.60", label: "NGN Wallet" },
  { amount: "$1,240.00", label: "USD Wallet" },
  { amount: "₵3,850.00", label: "GHS Wallet" },
  { amount: "£420.50", label: "GBP Wallet" },
] as const;

const ACTIVITY = [
  { title: "Received · Chidi", meta: "Bank transfer · just now", amount: "+₦150,000" },
  { title: "Virtual account", meta: "Funds clearing · 2s ago", amount: "+₦50,000" },
  { title: "Sent · Ada", meta: "GredoEx user · now", amount: "−₦12,500" },
] as const;

/** Home / fiat wallet live panel — same motion language as Instant Swap. */
export function WalletLiveVisual({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [balanceIndex, setBalanceIndex] = useState(0);
  const [activityIndex, setActivityIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const balanceId = window.setInterval(() => {
      setBalanceIndex((i) => (i + 1) % BALANCES.length);
    }, 2600);
    const activityId = window.setInterval(() => {
      setActivityIndex((i) => (i + 1) % ACTIVITY.length);
    }, 3200);
    return () => {
      window.clearInterval(balanceId);
      window.clearInterval(activityId);
    };
  }, [reduceMotion]);

  const balance = BALANCES[balanceIndex];
  const activity = ACTIVITY[activityIndex];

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
          {FIATS.map((fiat, i) => (
            <motion.div
              key={fiat.id}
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
                style={{ background: fiat.bg }}
              >
                {fiat.glyph}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 rounded-[18px] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.2)] sm:px-5 sm:py-4">
          <div className="relative h-4 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={balance.label}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 text-[11px] font-medium tracking-wide text-black/40 sm:text-xs"
              >
                {balance.label}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="relative mt-1 h-7 overflow-hidden sm:h-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={balance.amount}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 font-display text-xl font-semibold tabular-nums leading-7 text-[#0a0e17] sm:text-2xl sm:leading-8"
              >
                {balance.amount}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-3 flex gap-2">
            {["Add", "Send", "Convert"].map((action, i) => (
              <motion.span
                key={action}
                className="flex-1 rounded-full bg-[#0a0e17] px-2 py-1.5 text-center text-[10px] font-semibold text-white sm:text-[11px]"
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: [0.7, 1, 0.7], scale: [0.98, 1, 0.98] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : {
                        duration: 2.4,
                        delay: i * 0.18,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              >
                {action}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-2.5 sm:px-3.5 sm:py-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activity.title}
              initial={reduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2.5"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gx-green/20 text-xs font-bold text-gx-green ring-1 ring-gx-green/30">
                ✓
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[12px] font-semibold text-white sm:text-[13px]">
                  {activity.title}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-white/45 sm:text-[11px]">
                  {activity.meta}
                </p>
              </div>
              <p
                className={cn(
                  "shrink-0 font-display text-[12px] font-semibold tabular-nums sm:text-[13px]",
                  activity.amount.startsWith("+")
                    ? "text-emerald-300"
                    : "text-white/85",
                )}
              >
                {activity.amount}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
