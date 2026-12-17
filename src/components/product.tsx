"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { PhoneFrame } from "@/components/phone-frame";
import { SwapLiveVisual } from "@/components/swap-live-visual";
import { PLAY_STORE_URL } from "@/lib/site";
import {
  StackingCardItem,
  StackingCards,
  useStackingProgress,
} from "@/components/ui/stacking-cards";
import { cn } from "@/lib/cn";

type FloatToast = {
  title: string;
  meta: string;
  amount: string;
  style?: "glass" | "activity";
  icon?: "airtime" | "swap";
};

type CardVisual = "phone" | "swap-live";

const CARDS: {
  badge: string;
  title: string;
  body: string;
  points: string[];
  visual: CardVisual;
  shot?: string;
  alt: string;
  float: FloatToast;
}[] = [
  {
    badge: "Home",
    title: "One wallet for fiat & everyday money",
    body: "Check balances, add funds via virtual account, send to banks or GredoEx users, and jump into bills — all from home.",
    points: ["NGN · USD · GHS · EUR · GBP", "Add · Send · Convert", "Bills · Gift cards"],
    visual: "phone",
    shot: "/app/home.jpg",
    alt: "GredoEx home",
    float: {
      title: "Received · Chidi",
      meta: "≈ ₦150,000 · just now",
      amount: "+₦150,000",
    },
  },
  {
    badge: "Crypto",
    title: "Trade, deposit & withdraw",
    body: "Buy and sell with live quotes, deposit on-chain, withdraw to external wallets or GredoEx users, and track every move.",
    points: ["Live quotes before confirm", "Network-aware deposits", "Done / Failed history"],
    visual: "swap-live",
    alt: "Live crypto swap",
    float: {
      title: "Deposit · BTC",
      meta: "On-chain · confirmed",
      amount: "+0.012 BTC",
    },
  },
  {
    badge: "Bills",
    title: "Airtime, data, power & more",
    body: "Top up any Nigerian number, pay electricity and cable, and keep presets ready — paid from your fiat balance.",
    points: ["Airtime & data", "Electricity & cable", "Quick amount presets"],
    visual: "phone",
    shot: "/app/airtime.jpg",
    alt: "GredoEx airtime",
    float: {
      title: "Airtime",
      meta: "MTN · Today, 08:12",
      amount: "−₦2,000",
      style: "activity",
      icon: "airtime",
    },
  },
  {
    badge: "Trade",
    title: "Preview the rate, then confirm",
    body: "Switch Buy, Sell, or Swap, lock a quote, and see exactly what you pay and receive before you commit.",
    points: ["Buy · Sell · Swap", "Balance % presets", "Quote expiry clarity"],
    visual: "phone",
    shot: "/app/trade.jpg",
    alt: "GredoEx trade",
    float: {
      title: "Swap",
      meta: "USDT → NGN · Today, 11:04",
      amount: "₦85,400",
      style: "activity",
      icon: "swap",
    },
  },
];

function PhoneStage({
  shot,
  alt,
  float,
  priority,
  reduceMotion,
}: {
  shot: string;
  alt: string;
  float: FloatToast;
  priority?: boolean;
  reduceMotion: boolean | null;
}) {
  const isActivity = float.style === "activity";

  return (
    <div
      className={cn(
        "relative mx-auto h-full w-full max-w-[280px] lg:mx-0 lg:max-w-none",
        isActivity ? "overflow-visible" : "overflow-hidden",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-[48%] top-[38%] z-0 hidden aspect-square w-[125%] max-w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/14 sm:block"
      />

      <div className="relative z-[1] mx-auto w-[180px] sm:w-[220px] md:w-[260px] lg:w-[320px]">
        <div
          aria-hidden
          className="absolute inset-8 -z-10 rounded-full bg-black/55 blur-3xl"
        />
        <PhoneFrame
          src={shot}
          alt={alt}
          className="relative w-full"
          priority={priority}
        />

        {isActivity ? (
          <motion.div
            aria-hidden
            className="absolute left-[4%] top-[36%] z-20 w-[108%] sm:left-[8%] sm:top-[30%] sm:w-[85%]"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={cn(
                "flex items-center gap-2.5 rounded-[1.25rem] border border-black/[0.04] bg-white px-3 py-2.5 shadow-[0_18px_50px_rgba(15,23,42,0.28)] sm:gap-3.5 sm:rounded-[1.5rem] sm:px-4 sm:py-3.5",
                !reduceMotion && "gx-float",
              )}
            >
              {float.icon === "swap" ? (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#E0F2FE] text-[#0369a1] sm:h-10 sm:w-10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M7 7h11M15 3l4 4-4 4M17 17H6M9 13l-4 4 4 4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#FFE566] text-[#5c4800] sm:h-10 sm:w-10">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect
                      x="7"
                      y="2"
                      width="10"
                      height="20"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M10 18h4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[13px] font-semibold leading-tight text-[#0a0e17] sm:text-[15px]">
                  {float.title}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-black/45 sm:text-[12px]">
                  {float.meta}
                </p>
              </div>
              <p className="shrink-0 font-display text-[13px] font-semibold tabular-nums text-[#0a0e17] sm:text-[15px]">
                {float.amount}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            aria-hidden
            className="absolute left-[32%] top-[26%] z-[2] w-[150px] sm:left-[40%] sm:top-[30%] sm:w-[210px] md:w-[230px]"
            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={cn(
                "gx-glass-card relative rounded-[1.15rem] px-3 py-3 sm:rounded-2xl sm:px-4 sm:py-3.5",
                !reduceMotion && "gx-glass-float",
              )}
            >
              <div
                className="gx-glass-glow opacity-70"
                style={{
                  background:
                    "radial-gradient(circle at 30% 40%, rgba(19,220,102,0.4), transparent 65%)",
                }}
              />
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/15 text-sm font-bold text-white ring-1 ring-white/20">
                  ✓
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate font-display text-[13px] font-semibold text-white sm:text-[14px]">
                      {float.title}
                    </p>
                    <p className="shrink-0 font-display text-[12px] font-semibold tabular-nums text-emerald-300">
                      {float.amount}
                    </p>
                  </div>
                  <p className="mt-1 truncate text-[11px] text-white/60">
                    {float.meta}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

const RAIL_OFFSET = "3.5rem";

function StackRail({ total }: { total: number }) {
  const progress = useStackingProgress();
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (value) => {
    if (!total) return;
    setActive(Math.min(total - 1, Math.round(value * (total - 1))));
  });

  return (
    <div className="pointer-events-none sticky top-[60px] z-40 bg-[#0a0e17]/95 backdrop-blur-md sm:top-[68px]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 md:px-6">
        <div className="flex min-w-0 items-center gap-2 font-display text-white/45 sm:gap-3">
          <motion.b
            key={active}
            initial={{ opacity: 0.35, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[18px] font-semibold tabular-nums text-white sm:text-[22px]"
          >
            {String(active + 1).padStart(2, "0")}
          </motion.b>
          <span className="shrink-0 text-[11px] tracking-[0.14em] sm:text-xs">
            / {String(total).padStart(2, "0")}
          </span>
          <span className="relative ml-1 h-0.5 w-[56px] overflow-hidden rounded-full bg-white/15 sm:ml-2 sm:w-[88px]">
            <motion.span
              className="absolute inset-y-0 left-0 block h-full w-full origin-left rounded-full bg-gx-green"
              style={{ scaleX: progress }}
            />
          </span>
        </div>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-display text-[11px] font-semibold text-white/90 transition hover:bg-white/10 sm:px-3.5 sm:text-xs"
        >
          Get the app
        </a>
      </div>
    </div>
  );
}

export function Product() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="product" className="bg-[#0a0e17] pb-0 pt-12 md:pt-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gx-green">
            Why GredoEx?
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,4.5vw,3rem)] font-semibold tracking-tight text-white">
            Built for how you move money
          </h2>
          <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-white/55 md:text-base">
            Scroll the stack — each card settles over the last.
          </p>
        </div>
      </div>

      <div className="relative mt-6 sm:mt-8">
        <StackingCards
          totalCards={CARDS.length}
          scaleMultiplier={0.035}
          className={cn(reduceMotion && "space-y-5 px-4 pt-4 md:px-6")}
        >
          <StackRail total={CARDS.length} />

          {CARDS.map((card, index) => {
            const isLast = index === CARDS.length - 1;
            return (
              <StackingCardItem
                key={card.badge}
                index={index}
                stickyTopClassName="top-0"
                topPosition={RAIL_OFFSET}
                className={cn(
                  reduceMotion
                    ? "h-auto"
                    : // Tight sticky height ≈ card + small stack offset (kills the big gap)
                      isLast
                      ? "h-[calc(520px+3.5rem)] sm:h-[calc(480px+3.5rem)] lg:h-[calc(460px+3.5rem)]"
                      : "h-[calc(520px+5.5rem)] sm:h-[calc(480px+5rem)] lg:h-[calc(460px+4.5rem)]",
                )}
              >
                <div className="mx-auto max-w-[1200px] px-3 sm:px-4 md:px-6">
                  <div
                    className={cn(
                      "relative flex w-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#111827] sm:rounded-[1.75rem] lg:rounded-[2rem]",
                      reduceMotion
                        ? "min-h-[360px]"
                        : "h-[520px] sm:h-[480px] lg:h-[460px]",
                    )}
                  >
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-black/35" />
                    <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-gx-green/15 blur-3xl" />

                    {/*
                      Mobile: copy on top (readable), visual below
                      Desktop: visual | copy side by side
                    */}
                    <div className="relative z-10 grid h-full w-full min-w-0 grid-rows-[auto_1fr] gap-3 overflow-hidden p-4 pb-0 sm:p-5 sm:pb-0 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-1 lg:gap-6 lg:p-8 lg:pb-0">
                      <div className="relative min-w-0 lg:order-2 lg:self-center lg:pb-8">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-display text-2xl font-bold tabular-nums text-white/20 sm:text-4xl">
                            {String(index + 1).padStart(2, "0")}
                          </p>
                          <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm sm:px-3 sm:text-[11px]">
                            {card.badge}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-[clamp(1.2rem,3.6vw,2.1rem)] font-semibold tracking-tight text-white lg:mt-3 lg:leading-tight">
                          {card.title}
                        </h3>
                        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/65 sm:text-sm md:text-base">
                          {card.body}
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 sm:mt-4 lg:block lg:space-y-2">
                          {card.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-1.5 text-[12px] font-medium text-white/75 sm:text-sm"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gx-green" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="relative min-h-0 min-w-0 overflow-hidden lg:order-1">
                        {card.visual === "swap-live" ? (
                          <SwapLiveVisual className="h-full min-h-[220px]" />
                        ) : (
                          <PhoneStage
                            shot={card.shot!}
                            alt={card.alt}
                            float={card.float}
                            priority={index < 2}
                            reduceMotion={reduceMotion}
                          />
                        )}
                      </div>
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                </div>
              </StackingCardItem>
            );
          })}
        </StackingCards>
      </div>
    </section>
  );
}
