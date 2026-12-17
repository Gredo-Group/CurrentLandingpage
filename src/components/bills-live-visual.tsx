"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const SERVICES = [
  { id: "airtime", label: "Airtime", bg: "#FFE566", fg: "#5c4800", icon: "phone" },
  { id: "data", label: "Data", bg: "#E0F2FE", fg: "#0369a1", icon: "signal" },
  { id: "power", label: "Power", bg: "#DCFCE7", fg: "#166534", icon: "bolt" },
  { id: "cable", label: "Cable", bg: "#F3E8FF", fg: "#6B21A8", icon: "tv" },
] as const;

const PRESETS = ["₦500", "₦1,000", "₦2,000", "₦5,000"] as const;

const PAYMENTS = [
  { title: "Airtime · MTN", meta: "0803 *** 2141 · paid", amount: "−₦2,000" },
  { title: "Data · Airtel", meta: "2GB · 30 days", amount: "−₦1,500" },
  { title: "Power · IKEDC", meta: "Meter · prepaid", amount: "−₦10,000" },
  { title: "Cable · DStv", meta: "Compact · renew", amount: "−₦12,500" },
] as const;

function ServiceIcon({ type }: { type: (typeof SERVICES)[number]["icon"] }) {
  if (type === "phone") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="7" y="2" width="10" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 18h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "signal") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 18h2V12H4v6Zm5 0h2V8H9v10Zm5 0h2V4h-2v14Zm5 0h2v-6h-2v6Z" fill="currentColor" />
      </svg>
    );
  }
  if (type === "bolt") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M13 2 4 14h7l-1 8 10-14h-7l0-6Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 20h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Bills live panel — airtime / data / power / cable. */
export function BillsLiveVisual({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [presetIndex, setPresetIndex] = useState(1);
  const [paymentIndex, setPaymentIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const presetId = window.setInterval(() => {
      setPresetIndex((i) => (i + 1) % PRESETS.length);
    }, 1800);
    const paymentId = window.setInterval(() => {
      setPaymentIndex((i) => (i + 1) % PAYMENTS.length);
    }, 2800);
    return () => {
      window.clearInterval(presetId);
      window.clearInterval(paymentId);
    };
  }, [reduceMotion]);

  const payment = PAYMENTS[paymentIndex];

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
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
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
                className="grid h-7 w-7 place-items-center rounded-full sm:h-8 sm:w-8"
                style={{ background: service.bg, color: service.fg }}
              >
                <ServiceIcon type={service.icon} />
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 rounded-[18px] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.2)] sm:px-5 sm:py-4">
          <p className="text-[11px] font-medium tracking-wide text-black/40 sm:text-xs">
            Quick amount
          </p>
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            {PRESETS.map((preset, i) => (
              <motion.span
                key={preset}
                className={cn(
                  "rounded-full px-1 py-1.5 text-center text-[10px] font-semibold tabular-nums sm:text-[11px]",
                  i === presetIndex
                    ? "bg-[#0a0e17] text-white"
                    : "bg-black/[0.06] text-[#0a0e17]/70",
                )}
                animate={
                  reduceMotion || i !== presetIndex
                    ? undefined
                    : { scale: [1, 1.06, 1] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 0.45, ease: "easeOut" }
                }
              >
                {preset}
              </motion.span>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-full bg-[#0a0e17] px-3.5 py-2.5">
            <div className="relative h-5 min-w-0 flex-1 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={PRESETS[presetIndex]}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="absolute inset-0 truncate font-display text-sm font-semibold text-white"
                >
                  Pay {PRESETS[presetIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
            <motion.span
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gx-green text-[#0a0e17]"
              animate={reduceMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-2.5 sm:px-3.5 sm:py-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={payment.title}
              initial={reduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
              transition={{ duration: 0.35 }}
              className="flex items-center gap-2.5"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#FFE566] text-[#5c4800]">
                <ServiceIcon type="phone" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[12px] font-semibold text-white sm:text-[13px]">
                  {payment.title}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-white/45 sm:text-[11px]">
                  {payment.meta}
                </p>
              </div>
              <p className="shrink-0 font-display text-[12px] font-semibold tabular-nums text-white/85 sm:text-[13px]">
                {payment.amount}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
