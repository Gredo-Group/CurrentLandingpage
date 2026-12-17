"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

function WalletGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 100" className={className} fill="none" aria-hidden>
      <rect x="22" y="30" width="96" height="52" rx="14" fill="currentColor" opacity="0.12" />
      <rect x="22" y="30" width="96" height="52" rx="14" stroke="currentColor" strokeWidth="2" />
      <path d="M22 48h96" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <rect x="78" y="54" width="30" height="14" rx="7" fill="currentColor" opacity="0.18" />
      <rect x="78" y="54" width="30" height="14" rx="7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="94" cy="61" r="3.2" fill="#13DC66" />
      <circle cx="128" cy="36" r="18" fill="#13DC66" />
      <path
        d="M121 36h14M128 29v14"
        stroke="#0a0e17"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="40" cy="66" r="5" fill="currentColor" opacity="0.55" />
      <circle cx="54" cy="66" r="5" fill="currentColor" opacity="0.35" />
      <circle cx="68" cy="66" r="5" fill="currentColor" opacity="0.2" />
    </svg>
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

function GiftsGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" aria-hidden>
      <rect x="22" y="38" width="76" height="32" rx="8" fill="currentColor" opacity="0.12" />
      <rect x="22" y="38" width="76" height="32" rx="8" stroke="currentColor" strokeWidth="2" />
      <rect x="18" y="28" width="84" height="12" rx="4" fill="currentColor" opacity="0.2" />
      <rect x="18" y="28" width="84" height="12" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M60 28v42" stroke="currentColor" strokeWidth="2.2" />
      <path d="M22 48h76" stroke="currentColor" strokeWidth="2" opacity="0.35" />
      <path
        d="M60 28C52 14 40 12 36 18c-3 5 4 9 12 11 4 1 8 1 12-1 8-2 15-6 12-11-4-6-16-4-24 11Z"
        fill="#13DC66"
      />
      <circle cx="60" cy="28" r="4" fill="#0a0e17" />
      <circle cx="60" cy="28" r="2.2" fill="#13DC66" />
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
                        : stat.id === "markets"
                          ? "h-14 w-full max-w-[160px] sm:h-16 sm:max-w-[180px]"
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
