"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const STATS = [
  {
    id: "wallets",
    label: "Wallets",
    value: "Fiat + Crypto",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-full w-full text-white/70" fill="none">
        <path d="M20 55 L45 25 L70 48 L100 18" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="45" cy="25" r="3" fill="currentColor" />
        <circle cx="70" cy="48" r="3" fill="currentColor" />
        <circle cx="100" cy="18" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "bills",
    label: "Bills",
    value: "Airtime · Data · Power",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-full w-full text-white/70" fill="none">
        <path d="M30 60 C30 35, 90 35, 90 60" stroke="currentColor" strokeWidth="1.2" />
        <path d="M40 60 C40 42, 80 42, 80 60" stroke="currentColor" strokeWidth="1.2" />
        <path d="M50 60 C50 48, 70 48, 70 60" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: "markets",
    label: "Markets",
    value: "BTC · ETH · USDT",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-full w-full text-white/70" fill="none">
        <circle cx="60" cy="40" r="22" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="60" cy="40" r="12" stroke="currentColor" strokeWidth="1.2" />
        <path d="M60 18 V62 M38 40 H82" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: "gifts",
    label: "Gift cards",
    value: "Steam · Apple · Amazon+",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-full w-full text-white/70" fill="none">
        <rect x="22" y="22" width="52" height="34" rx="6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="46" y="28" width="52" height="34" rx="6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M54 38 H86 M54 46 H74" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="34" cy="39" r="3.5" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    ),
  },
] as const;

const CELL: Record<(typeof STATS)[number]["id"], string> = {
  wallets:
    "col-span-2 row-span-2 min-h-[240px] sm:min-h-[300px] lg:min-h-0",
  bills: "col-span-1 min-h-[140px] sm:min-h-[150px]",
  markets: "col-span-1 min-h-[140px] sm:min-h-[150px]",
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
            The most useful multi-rail wallet
          </h2>
        </div>

        {/*
          Bento: 2×3 on mobile/tablet
          [ Wallets     ] [ Wallets     ]
          [ Wallets     ] [ Wallets     ]
          [ Bills       ] [ Markets     ]
          [ Gift cards                  ]

          Desktop 4×2:
          [ Wallets ] [ Wallets ] [ Bills   ] [ Markets ]
          [ Wallets ] [ Wallets ] [ Gift cards          ]
        */}
        <div className="grid auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4 lg:grid-rows-2">
          {STATS.map((stat, i) => {
            const featured = stat.id === "wallets";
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
                  featured && "lg:col-span-2 lg:row-span-2",
                  stat.id === "bills" && "lg:col-span-1",
                  stat.id === "markets" && "lg:col-span-1",
                  stat.id === "gifts" && "lg:col-span-2",
                )}
              >
                <p className="font-display text-xs text-white/55 sm:text-sm">
                  {stat.label}
                </p>
                <div
                  className={cn(
                    "flex flex-1 items-center justify-center opacity-80",
                    featured ? "py-6 sm:py-8" : "py-3",
                  )}
                >
                  <div
                    className={cn(
                      featured
                        ? "h-24 w-full max-w-[220px] sm:h-36 sm:max-w-[280px]"
                        : "h-12 w-full max-w-[110px] sm:h-14 sm:max-w-[130px]",
                    )}
                  >
                    {stat.graphic}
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
