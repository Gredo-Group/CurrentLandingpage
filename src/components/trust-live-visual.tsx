"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

const PILLARS = [
  { id: "kyc", label: "KYC", bg: "#DCFCE7", fg: "#166534", icon: "id" },
  { id: "pin", label: "PIN", bg: "#E0F2FE", fg: "#0369a1", icon: "lock" },
  { id: "custody", label: "Safe", bg: "#FEF3C7", fg: "#92400E", icon: "shield" },
  { id: "support", label: "Care", bg: "#F3E8FF", fg: "#6B21A8", icon: "support" },
] as const;

const STATUS = [
  {
    title: "Identity verified",
    meta: "KYC complete · Level 1",
    badge: "Verified",
  },
  {
    title: "PIN protected",
    meta: "Transfers require unlock",
    badge: "Active",
  },
  {
    title: "Support online",
    meta: "Human help when you need it",
    badge: "Live",
  },
  {
    title: "Secure session",
    meta: "Encrypted · device trusted",
    badge: "OK",
  },
] as const;

const CHECKS = ["Verified", "PIN on", "Support"] as const;

function PillarIcon({ type }: { type: (typeof PILLARS)[number]["icon"] }) {
  if (type === "id") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="9" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13 10.5h5M13 13.5h3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "lock") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "shield") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3 5 6.5v5.2C5 16.4 8 20 12 21.5 16 20 19 16.4 19 11.7V6.5L12 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="m9 12 2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 18v-1.2A4.8 4.8 0 0 1 8.8 12h.4A4.8 4.8 0 0 1 14 16.8V18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="17" cy="9" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/** About Trust section — KYC / PIN / support (no fake “% protected” score). */
export function TrustLiveVisual({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const [statusIndex, setStatusIndex] = useState(0);
  const [checkIndex, setCheckIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const statusId = window.setInterval(() => {
      setStatusIndex((i) => (i + 1) % STATUS.length);
    }, 2800);
    const checkId = window.setInterval(() => {
      setCheckIndex((i) => (i + 1) % CHECKS.length);
    }, 1800);
    return () => {
      window.clearInterval(statusId);
      window.clearInterval(checkId);
    };
  }, [reduceMotion]);

  const status = STATUS[statusIndex];

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center px-1 py-2",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full bg-gx-green/15 blur-3xl"
      />

      <div className="relative w-full max-w-[280px] overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.06] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:max-w-[300px] sm:rounded-[26px] sm:p-5">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.id}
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
                style={{ background: pillar.bg, color: pillar.fg }}
              >
                <PillarIcon type={pillar.icon} />
              </span>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 rounded-[18px] bg-white px-4 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.2)] sm:px-5">
          <div className="flex flex-col items-center text-center">
            <motion.span
              className="grid h-14 w-14 place-items-center rounded-full bg-[#0a0e17] text-gx-green ring-4 ring-gx-green/15 sm:h-16 sm:w-16"
              animate={reduceMotion ? undefined : { scale: [1, 1.04, 1] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 3 5 6.5v5.2C5 16.4 8 20 12 21.5 16 20 19 16.4 19 11.7V6.5L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="m9 12 2 2 4-4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.span>
            <p className="mt-3 font-display text-sm font-semibold text-[#0a0e17] sm:text-[15px]">
              Account secured
            </p>
            <p className="mt-1 text-[11px] font-medium text-black/40 sm:text-xs">
              KYC · PIN · Support
            </p>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {CHECKS.map((label, i) => (
              <span
                key={label}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[10px] font-semibold sm:text-[11px]",
                  i === checkIndex
                    ? "bg-[#0a0e17] text-white"
                    : "bg-black/[0.06] text-[#0a0e17]/65",
                )}
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-2.5 sm:px-3.5 sm:py-3">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={status.title}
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
                  {status.title}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-white/45 sm:text-[11px]">
                  {status.meta}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-gx-green/15 px-2 py-1 text-[10px] font-semibold text-gx-green">
                {status.badge}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
