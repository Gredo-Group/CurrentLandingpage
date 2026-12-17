"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/cn";

const STEPS = [
  {
    id: "wallet",
    title: "Create & verify",
    body: "Sign up in the GredoEx app, set a secure PIN, complete KYC, and get a dedicated virtual account to fund your wallet.",
    shot: "/app/home.jpg",
    alt: "GredoEx home wallet",
    icon: "grid" as const,
  },
  {
    id: "fund",
    title: "Fund & pay bills",
    body: "Transfer into your virtual account, then pay airtime, data, electricity, cable TV, and more from your fiat balance.",
    shot: "/app/airtime.jpg",
    alt: "Airtime top-up",
    icon: "wallet" as const,
  },
  {
    id: "trade",
    title: "Trade & withdraw",
    body: "Buy, sell, or swap crypto with a live quote. Deposit on-chain or withdraw to an external wallet when you need to move value.",
    shot: "/app/trade.jpg",
    alt: "Trade screen",
    icon: "swap" as const,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function StepIcon({ type }: { type: "grid" | "wallet" | "swap" }) {
  if (type === "grid") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={4 + col * 7}
              cy={4 + row * 7}
              r="2.1"
              stroke="white"
              strokeWidth="1.4"
            />
          )),
        )}
      </svg>
    );
  }
  if (type === "wallet") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="6" width="18" height="13" rx="3" stroke="white" strokeWidth="1.6" />
        <path d="M3 10h18" stroke="white" strokeWidth="1.6" />
        <circle cx="16.5" cy="14" r="1.2" fill="white" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 8h11l-2.5-2.5M17 16H6l2.5 2.5"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HowTo() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <section id="how" className="bg-[#eef1f6] px-4 pb-16 pt-12 md:px-8 md:pb-24 md:pt-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b93a7]">
            Getting started
          </p>
          <h2 className="mt-3 font-display text-[2rem] font-semibold tracking-[-0.03em] text-black md:text-[2.75rem]">
            How to use GredoEx?
          </h2>
        </div>

        {/* Top-aligned: left accordion + right stage start on same line */}
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.25fr)] lg:gap-6">
          <div className="flex w-full flex-col gap-4">
            {STEPS.map((step, index) => {
              const isActive = index === active;

              return (
                <motion.button
                  key={step.id}
                  type="button"
                  layout
                  onClick={() => setActive(index)}
                  transition={{
                    layout: { duration: 0.45, ease },
                  }}
                  className={cn(
                    "w-full overflow-hidden text-left",
                    isActive
                      ? "min-h-[260px] rounded-[44px] bg-white px-8 py-9 shadow-[0_18px_60px_rgba(15,23,42,0.08)] md:min-h-[280px] md:rounded-[48px] md:px-9 md:py-10"
                      : "flex h-[80px] items-center rounded-[999px] bg-[#e3e7ef] px-8 hover:bg-[#dce1eb] md:h-[88px]",
                  )}
                  aria-expanded={isActive}
                >
                  <AnimatePresence initial={false} mode="popLayout">
                    {isActive ? (
                      <motion.div
                        key="open"
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex w-full flex-col items-start"
                      >
                        <motion.span
                          layout
                          initial={{ opacity: 0, scale: 0.85, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.35, ease, delay: 0.05 }}
                          className="mb-6 grid h-[56px] w-[56px] place-items-center rounded-[18px] bg-black"
                        >
                          <StepIcon type={step.icon} />
                        </motion.span>
                        <motion.h3
                          layout="position"
                          className="font-display text-[22px] font-semibold leading-tight tracking-[-0.03em] text-black md:text-[26px]"
                        >
                          {step.title}
                        </motion.h3>
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease }}
                          className="w-full overflow-hidden"
                        >
                          <p className="mt-4 max-w-[34ch] pb-1 text-[15px] leading-[1.6] text-[#8b93a7] md:text-[16px]">
                            {step.body}
                          </p>
                        </motion.div>
                      </motion.div>
                    ) : (
                      <motion.span
                        key="closed"
                        layout="position"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="font-display text-[17px] font-semibold tracking-[-0.02em] text-black md:text-[18px]"
                      >
                        {step.title}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>

          <div className="relative min-h-[520px] overflow-hidden rounded-[40px] bg-[#0a0a0a] lg:min-h-[560px] lg:self-stretch lg:rounded-[48px]">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(255,255,255,0.07), transparent), repeating-linear-gradient(90deg, transparent, transparent 48px, rgba(255,255,255,0.06) 48px, rgba(255,255,255,0.06) 49px), repeating-linear-gradient(0deg, transparent, transparent 36px, rgba(255,255,255,0.04) 36px, rgba(255,255,255,0.04) 37px)",
                maskImage: "linear-gradient(to top, #000 10%, transparent 90%)",
              }}
            />
            <span className="pointer-events-none absolute left-[12%] top-[18%] h-3 w-3 rounded-full bg-white/25 blur-[1px]" />
            <span className="pointer-events-none absolute right-[18%] top-[28%] h-2 w-2 rounded-full bg-white/20" />
            <span className="pointer-events-none absolute bottom-[22%] left-[22%] h-4 w-4 rounded-full bg-white/10 blur-sm" />
            <span className="pointer-events-none absolute right-[12%] top-[12%] h-28 w-28 rounded-full bg-white/5 blur-2xl" />
            <p className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 font-mono text-[10px] tracking-[0.35em] text-white/15">
              01001101 01000111 01010010 01000101
            </p>
            <div className="pointer-events-none absolute inset-x-10 bottom-7 flex items-end justify-between">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "w-px bg-white/25",
                    i % 4 === 0 ? "h-3" : "h-1.5 opacity-60",
                  )}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.45, ease }}
                className="relative flex h-full min-h-[520px] items-center justify-center px-8 py-14 lg:min-h-[560px]"
              >
                <div className="relative rounded-[28px] border border-white/15 bg-white/[0.04] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-md md:rounded-[32px] md:p-4">
                  <div className="overflow-hidden rounded-[22px] bg-black md:rounded-[24px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={current.shot}
                      alt={current.alt}
                      className="block h-[280px] w-auto max-w-[220px] object-cover object-top md:h-[320px] md:max-w-[240px]"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
