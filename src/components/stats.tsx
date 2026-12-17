"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

function WalletGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 100" className={className} fill="none" aria-hidden>
      <rect
        x="18"
        y="28"
        width="104"
        height="58"
        rx="12"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M18 46h104"
        stroke="currentColor"
        strokeWidth="1.6"
        opacity="0.55"
      />
      <rect
        x="78"
        y="52"
        width="34"
        height="18"
        rx="9"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="96" cy="61" r="3.5" fill="currentColor" />
      <circle cx="118" cy="34" r="16" fill="#0a0e17" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M112 34h12M118 28v12"
        stroke="#13DC66"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <text
        x="48"
        y="72"
        fill="currentColor"
        opacity="0.7"
        fontSize="11"
        fontFamily="ui-sans-serif, system-ui"
        fontWeight="600"
      >
        ₦ $ £
      </text>
    </svg>
  );
}

function BillsGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden>
      {/* Phone */}
      <rect
        x="28"
        y="12"
        width="36"
        height="56"
        rx="8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M40 60h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="46" cy="34" r="7" stroke="#13DC66" strokeWidth="1.5" />
      <path
        d="M46 30v8M42 34h8"
        stroke="#13DC66"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Bolt / power */}
      <path
        d="M78 18 66 40h10l-4 22 16-28H76l2-16Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Signal waves */}
      <path
        d="M86 58c4-4 4-10 0-14M92 62c7-7 7-17 0-24"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

function MarketsGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden>
      {/* BTC coin */}
      <circle cx="42" cy="40" r="22" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="42" cy="40" r="16" stroke="#13DC66" strokeWidth="1.4" opacity="0.9" />
      <path
        d="M38 28v24M46 28v24M36 34h12.5c3.2 0 5.5 1.6 5.5 4.2S51.7 42 48.5 42H36m0 0h13c3.4 0 5.8 1.7 5.8 4.5S52.4 51 49 51H36"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Chart */}
      <path
        d="M72 54 V38 M84 54 V28 M96 54 V44"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M72 40l12-14 12 10"
        stroke="#13DC66"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="96" cy="36" r="2.5" fill="#13DC66" />
    </svg>
  );
}

function GiftsGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden>
      <rect
        x="24"
        y="36"
        width="72"
        height="34"
        rx="8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M24 48h72" stroke="currentColor" strokeWidth="1.5" />
      <path d="M60 36v34" stroke="currentColor" strokeWidth="1.5" />
      {/* Lid */}
      <rect
        x="20"
        y="26"
        width="80"
        height="12"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      {/* Bow */}
      <path
        d="M60 26c-8-12-20-12-20-4 0 6 10 8 20 12 10-4 20-6 20-12 0-8-12-8-20 4Z"
        stroke="#13DC66"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="30" r="3" fill="#13DC66" />
    </svg>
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
            The most useful multi-rail wallet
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
                        ? "h-24 w-full max-w-[220px] sm:h-36 sm:max-w-[280px]"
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
