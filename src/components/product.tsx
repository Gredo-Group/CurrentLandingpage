"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { PhoneFrame } from "@/components/phone-frame";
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
  /** White activity chip (airtime / trade) vs default glass */
  style?: "glass" | "activity";
  icon?: "airtime" | "swap";
};

const CARDS: {
  badge: string;
  title: string;
  body: string;
  points: string[];
  shot: string;
  alt: string;
  float: FloatToast;
}[] = [
  {
    badge: "Home",
    title: "One wallet for fiat & everyday money",
    body: "Check balances, add funds via virtual account, send to banks or GredoEx users, and jump into bills — all from home.",
    points: ["NGN · USD · GHS · EUR · GBP", "Add · Send · Convert", "Bills · Gift cards"],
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
    shot: "/app/crypto.jpg",
    alt: "GredoEx crypto",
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
        "relative mx-auto h-full w-full max-w-[420px] lg:mx-0 lg:max-w-none",
        // Allow airtime chip to overhang the phone; still clipped by outer stack card
        isActivity ? "overflow-visible" : "overflow-hidden",
      )}
    >
      {/* Orbit halo */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[48%] top-[38%] z-0 aspect-square w-[125%] max-w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/14"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[48%] top-[38%] z-0 aspect-square w-[94%] max-w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[10%] top-[14%] z-0 h-2 w-2 rounded-full bg-white/28"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[24%] left-[6%] z-0 h-1.5 w-1.5 rounded-full bg-gx-green/55"
      />

      {/* Phone — airtime float is anchored here so it spans the device */}
      <div className="relative z-[1] mx-auto w-[280px] sm:mx-0 sm:w-[310px] md:w-[340px] lg:w-[360px]">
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
            className="absolute left-[6%] top-[42%] z-20 w-[105%] sm:left-[8%] sm:top-[30%] sm:w-[85%]"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
            whileInView={
              reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className={cn(
                "flex items-center gap-3 rounded-[1.35rem] border border-black/[0.04] bg-white px-3.5 py-3 shadow-[0_18px_50px_rgba(15,23,42,0.28)] sm:gap-3.5 sm:rounded-[1.5rem] sm:px-4 sm:py-3.5",
                !reduceMotion && "gx-float",
              )}
            >
              {float.icon === "swap" ? (
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E0F2FE] text-[#0369a1]">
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
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FFE566] text-[#5c4800]">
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
                <p className="truncate font-display text-[14px] font-semibold leading-tight text-[#0a0e17] sm:text-[15px]">
                  {float.title}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-black/45 sm:text-[12px]">
                  {float.meta}
                </p>
              </div>
              <p className="shrink-0 font-display text-[14px] font-semibold tabular-nums text-[#0a0e17] sm:text-[15px]">
                {float.amount}
              </p>
            </div>
          </motion.div>
        ) : null}
      </div>

      {/* Glass toast — every card except airtime */}
      {!isActivity ? (
        <motion.div
          aria-hidden
          className="absolute left-[40%] top-[30%] z-[2] w-[210px] sm:left-[44%] sm:top-[32%] sm:w-[230px] md:w-[248px]"
          initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
          whileInView={
            reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
          }
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className={cn(
              "gx-glass-card relative min-h-[88px] rounded-[1.25rem] px-4 py-3.5 sm:min-h-[96px] sm:rounded-2xl sm:px-5 sm:py-4",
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
            <div className="flex items-center gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-[15px] font-bold text-white ring-1 ring-white/20">
                ✓
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="truncate font-display text-[14px] font-semibold leading-snug text-white sm:text-[15px]">
                    {float.title}
                  </p>
                  <p className="shrink-0 pt-0.5 font-display text-[13px] font-semibold tabular-nums text-emerald-300 sm:text-[14px]">
                    {float.amount}
                  </p>
                </div>
                <p className="mt-1.5 truncate text-[12px] leading-snug text-white/60 sm:text-[13px]">
                  {float.meta}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}

const RAIL_OFFSET = "3.75rem";

function StackRail({ total }: { total: number }) {
  const progress = useStackingProgress();
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (value) => {
    if (!total) return;
    setActive(Math.min(total - 1, Math.round(value * (total - 1))));
  });

  return (
    <div className="pointer-events-none sticky top-0 z-50 bg-[#0a0e17]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 md:px-6">
        <div className="flex items-center gap-3 font-display text-white/45">
          <motion.b
            key={active}
            initial={{ opacity: 0.35, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[22px] font-semibold tabular-nums text-white"
          >
            {String(active + 1).padStart(2, "0")}
          </motion.b>
          <span className="text-xs tracking-[0.14em]">
            / {String(total).padStart(2, "0")}
          </span>
          <span className="relative ml-2 hidden h-0.5 w-[88px] overflow-hidden rounded-full bg-white/15 sm:block">
            <motion.span
              className="absolute inset-y-0 left-0 block h-full w-full origin-left rounded-full bg-gx-green"
              style={{
                scaleX: progress,
              }}
            />
          </span>
        </div>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-display text-xs font-semibold text-white/90 transition hover:bg-white/10"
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
    <section id="product" className="bg-[#0a0e17] pb-0 pt-14 md:pt-20">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gx-green">
            Why GredoEx?
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">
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
          scaleMultiplier={0.03}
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
                  : isLast
                    ? "h-[calc(420px+4.5rem)] sm:h-[calc(440px+4.5rem)]"
                    : "h-[64vh] sm:h-[66vh]",
              )}
            >
              <div
                className={cn(
                  "mx-auto max-w-[1200px] px-4 md:px-6",
                  isLast && "pb-0",
                )}
              >
                <div
                  className={cn(
                    "relative flex w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111827] sm:rounded-[2rem]",
                    reduceMotion
                      ? "min-h-[320px]"
                      : "h-[400px] sm:h-[420px] lg:h-[440px]",
                  )}
                >
                  {/* Faded basement / depth wash */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-black/35" />
                  <div className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-gx-green/15 blur-3xl" />
                  <div className="pointer-events-none absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl" />

                  <div className="relative z-10 grid h-full w-full items-start gap-5 overflow-hidden p-6 pb-0 sm:gap-6 sm:p-8 sm:pb-0 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:p-10 lg:pb-0">
                    <PhoneStage
                      shot={card.shot}
                      alt={card.alt}
                      float={card.float}
                      priority={index < 2}
                      reduceMotion={reduceMotion}
                    />

                    {/* Description */}
                    <div className="relative max-w-xl self-center pb-8 sm:pb-9 lg:pb-10">
                      <div className="flex items-start justify-between gap-4">
                        <p className="font-display text-4xl font-bold tabular-nums text-white/20 sm:text-5xl">
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-sm">
                          {card.badge}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:mt-4 sm:text-3xl lg:text-[2.15rem] lg:leading-tight">
                        {card.title}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
                        {card.body}
                      </p>
                      <ul className="mt-4 space-y-2 sm:mt-5">
                        {card.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-2 text-sm font-medium text-white/80"
                          >
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gx-green" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Soft floor wash — keep clear of copy */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" />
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
