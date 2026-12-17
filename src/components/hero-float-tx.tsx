"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type FloatTx = {
  id: string;
  title: string;
  meta: string;
  amount: string;
  amountClass: string;
  icon: string;
  iconClass: string;
  className: string;
  /** Seconds after hand starts appearing */
  delay: number;
  glow: string;
  from: { x?: number; y?: number; rotate?: number; scale?: number };
};

/**
 * Chips follow the phone’s diagonal — each flies in on its own path/timing.
 */
const TXS: FloatTx[] = [
  {
    id: "recv",
    title: "Money received",
    meta: "Chidi · 2 mins ago",
    amount: "+₦150,000",
    amountClass: "text-emerald-300",
    icon: "↓",
    iconClass: "bg-white/10 text-emerald-300 ring-1 ring-white/15",
    className: "left-[6%] top-[16%] lg:left-[-26%] lg:top-[25%]",
    delay: 0.55,
    glow: "radial-gradient(circle at 30% 40%, rgba(19,220,102,0.45), transparent 65%)",
    from: { x: -56, y: -28, rotate: -8, scale: 0.86 },
  },
  {
    id: "btc",
    title: "BTC deposit",
    meta: "On-chain · confirmed",
    amount: "+0.012 BTC",
    amountClass: "text-orange-300",
    icon: "₿",
    iconClass: "bg-white/10 text-orange-300 ring-1 ring-white/15",
    className: "right-[1%] top-[35%] lg:right-[1%] lg:top-[35%]",
    delay: 0.82,
    glow: "radial-gradient(circle at 70% 30%, rgba(251,146,60,0.45), transparent 65%)",
    from: { x: 64, y: -18, rotate: 10, scale: 0.86 },
  },
  {
    id: "swap",
    title: "Swap complete",
    meta: "USDT → NGN",
    amount: "₦85,400",
    amountClass: "text-sky-300",
    icon: "⇄",
    iconClass: "bg-white/10 text-sky-300 ring-1 ring-white/15",
    className: "left-[-11%] bottom-[18%] lg:left-[-11%] lg:bottom-[16%]",
    delay: 1.08,
    glow: "radial-gradient(circle at 40% 40%, rgba(56,189,248,0.4), transparent 65%)",
    from: { x: -40, y: 48, rotate: -6, scale: 0.86 },
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroFloatTx() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[6] hidden md:block" aria-hidden>
      {TXS.map((tx) => (
        <motion.div
          key={tx.id}
          className={cn("absolute w-[188px] lg:w-[210px]", tx.className)}
          initial={{
            opacity: 0,
            x: tx.from.x ?? 0,
            y: tx.from.y ?? 0,
            rotate: tx.from.rotate ?? 0,
            scale: tx.from.scale ?? 0.9,
          }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
          transition={{
            delay: tx.delay,
            duration: 0.75,
            ease,
            opacity: { duration: 0.45, delay: tx.delay },
          }}
        >
          <motion.div
            className="gx-glass-float relative"
            initial={{ y: 0 }}
            animate={{ y: [0, -5, 0] }}
            transition={{
              delay: tx.delay + 0.75,
              duration: 5.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="gx-glass-glow opacity-70" style={{ background: tx.glow }} />
            <div className="gx-glass-card flex min-h-[76px] items-start gap-3 rounded-2xl px-3.5 py-3 lg:min-h-[84px]">
              <span
                className={cn(
                  "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold",
                  tx.iconClass,
                )}
              >
                {tx.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[13px] font-semibold leading-tight text-white">
                  {tx.title}
                </p>
                <p className="mt-1 truncate text-[11px] text-white/60">{tx.meta}</p>
                <p
                  className={cn(
                    "mt-1.5 font-display text-[13px] font-semibold tabular-nums",
                    tx.amountClass,
                  )}
                >
                  {tx.amount}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
