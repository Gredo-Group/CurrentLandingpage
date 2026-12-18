"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { InfoIcon } from "lucide-react";
import { Globe, GlobeGlow, GlobeSvg } from "@/components/ui/globe";
import { Pulse } from "@/components/ui/globe-utils/pulse";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/globe-utils/tooltip";
import { cn } from "@/lib/cn";

type Loc = {
  id: string;
  name: string;
  amount: string;
  meta: string;
  x: number;
  y: number;
  w: number;
  h: number;
  flag: string; // ISO 3166-1 alpha-2 for flagcdn
  currency: string;
  tone: "ok" | "warn";
};

/** Pins in GlobeSvg viewBox 0 0 1259 477 — center of each pulse */
const LOCATIONS: Loc[] = [
  {
    id: "lagos",
    name: "Lagos",
    amount: "$2,310 sent",
    meta: "NGN → USD · 2s",
    x: 620,
    y: 250,
    w: 36,
    h: 36,
    flag: "ng",
    currency: "NGN",
    tone: "ok",
  },
  {
    id: "london",
    name: "London",
    amount: "₦4.2M received",
    meta: "GBP → NGN · 3s",
    x: 580,
    y: 95,
    w: 40,
    h: 40,
    flag: "gb",
    currency: "GBP",
    tone: "ok",
  },
  {
    id: "nyc",
    name: "New York",
    amount: "$8,400 sent",
    meta: "USD → NGN · 2s",
    x: 280,
    y: 145,
    w: 36,
    h: 36,
    flag: "us",
    currency: "USD",
    tone: "ok",
  },
  {
    id: "accra",
    name: "Accra",
    amount: "$1,080 sent",
    meta: "GHS → USD · 2s",
    x: 590,
    y: 270,
    w: 32,
    h: 32,
    flag: "gh",
    currency: "GHS",
    tone: "warn",
  },
  {
    id: "dubai",
    name: "Dubai",
    amount: "€920 received",
    meta: "USD → EUR · 4s",
    x: 780,
    y: 190,
    w: 36,
    h: 36,
    flag: "ae",
    currency: "AED",
    tone: "ok",
  },
  {
    id: "berlin",
    name: "Berlin",
    amount: "€3,450 sent",
    meta: "EUR → NGN · 3s",
    x: 640,
    y: 110,
    w: 34,
    h: 34,
    flag: "de",
    currency: "EUR",
    tone: "ok",
  },
  {
    id: "sao",
    name: "São Paulo",
    amount: "$1,640 sent",
    meta: "USD → BRL · 5s",
    x: 380,
    y: 340,
    w: 34,
    h: 34,
    flag: "br",
    currency: "BRL",
    tone: "ok",
  },
];

const ROUTES: { from: string; to: string; delay: number }[] = [
  { from: "lagos", to: "london", delay: 0 },
  { from: "nyc", to: "lagos", delay: 0.7 },
  { from: "accra", to: "dubai", delay: 1.3 },
  { from: "london", to: "nyc", delay: 1.9 },
  { from: "berlin", to: "lagos", delay: 2.4 },
  { from: "sao", to: "nyc", delay: 2.9 },
];

type PopCard = {
  id: string;
  name: string;
  amount: string;
  meta: string;
  fromFlag: string;
  toFlag: string;
  pair: string;
};

/** Scattered slots — left / center / right, avoid clustering */
const SLOT_POOL = [
  { left: "3%", top: "16%" },
  { left: "6%", top: "52%" },
  { left: "10%", top: "68%" },
  { left: "18%", top: "12%" },
  { left: "22%", top: "74%" },
  { left: "38%", top: "8%" },
  { left: "42%", top: "70%" },
  { left: "58%", top: "10%" },
  { left: "62%", top: "66%" },
  { left: "72%", top: "18%" },
  { left: "76%", top: "48%" },
  { left: "78%", top: "64%" },
] as const;

const POP_CARDS: PopCard[] = [
  {
    id: "pop-lagos",
    name: "Lagos",
    amount: "$2,310 sent",
    meta: "just now",
    fromFlag: "ng",
    toFlag: "us",
    pair: "NGN → USD",
  },
  {
    id: "pop-london",
    name: "London",
    amount: "₦4.2M received",
    meta: "2s ago",
    fromFlag: "gb",
    toFlag: "ng",
    pair: "GBP → NGN",
  },
  {
    id: "pop-nyc",
    name: "New York",
    amount: "$8,400 sent",
    meta: "just now",
    fromFlag: "us",
    toFlag: "ng",
    pair: "USD → NGN",
  },
  {
    id: "pop-dubai",
    name: "Dubai",
    amount: "€920 received",
    meta: "3s ago",
    fromFlag: "ae",
    toFlag: "de",
    pair: "AED → EUR",
  },
  {
    id: "pop-accra",
    name: "Accra",
    amount: "$1,080 sent",
    meta: "just now",
    fromFlag: "gh",
    toFlag: "us",
    pair: "GHS → USD",
  },
  {
    id: "pop-berlin",
    name: "Berlin",
    amount: "€3,450 sent",
    meta: "4s ago",
    fromFlag: "de",
    toFlag: "ng",
    pair: "EUR → NGN",
  },
  {
    id: "pop-sao",
    name: "São Paulo",
    amount: "$1,640 sent",
    meta: "just now",
    fromFlag: "br",
    toFlag: "us",
    pair: "BRL → USD",
  },
  {
    id: "pop-paris",
    name: "Paris",
    amount: "₦2.8M received",
    meta: "5s ago",
    fromFlag: "fr",
    toFlag: "ng",
    pair: "EUR → NGN",
  },
];

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function pickSlots(count: number, avoid: number[] = []): number[] {
  const available = SLOT_POOL.map((_, i) => i).filter((i) => !avoid.includes(i));
  return shuffle(available).slice(0, count);
}

function locById(id: string) {
  return LOCATIONS.find((l) => l.id === id)!;
}

function pinCenter(loc: Loc) {
  return { x: loc.x + loc.w / 2, y: loc.y + loc.h / 2 };
}

function arcPath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const lift = Math.min(110, 32 + len * 0.14);
  const cx = mx - (dy / len) * lift;
  const cy = my + (dx / len) * lift * 0.28;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

function Flag({
  code,
  className,
  title,
}: {
  code: string;
  className?: string;
  title?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w80/${code}.png`}
      srcSet={`https://flagcdn.com/w40/${code}.png 1x, https://flagcdn.com/w80/${code}.png 2x`}
      alt={title ?? code.toUpperCase()}
      width={40}
      height={30}
      className={cn(
        "h-5 w-7 rounded-[3px] object-cover shadow-[0_1px_3px_rgba(0,0,0,0.18)] ring-1 ring-black/10",
        className,
      )}
      loading="lazy"
    />
  );
}

function CurrencyPair({ from, to }: { from: string; to: string }) {
  return (
    <span className="flex shrink-0 items-center gap-1">
      <Flag code={from} />
      <span className="text-[10px] font-semibold text-black/35">→</span>
      <Flag code={to} />
    </span>
  );
}

function RouteArcs({ paused }: { paused: boolean }) {
  return (
    <g aria-hidden>
      <defs>
        <linearGradient id="gx-route" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#13dc66" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#13dc66" stopOpacity="1" />
          <stop offset="100%" stopColor="#13dc66" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {ROUTES.map((route) => {
        const a = pinCenter(locById(route.from));
        const b = pinCenter(locById(route.to));
        const d = arcPath(a.x, a.y, b.x, b.y);
        return (
          <g key={`${route.from}-${route.to}`}>
            <path
              d={d}
              fill="none"
              stroke="#13dc66"
              strokeWidth="1.5"
              strokeOpacity="0.22"
            />
            <motion.path
              d={d}
              fill="none"
              stroke="url(#gx-route)"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeDasharray="14 160"
              initial={paused ? false : { strokeDashoffset: 180 }}
              animate={paused ? undefined : { strokeDashoffset: [180, -40] }}
              transition={{
                duration: 3.4,
                delay: route.delay,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </g>
        );
      })}
    </g>
  );
}

function TxPop({
  card,
  slot,
}: {
  card: PopCard;
  slot: (typeof SLOT_POOL)[number];
}) {
  return (
    <motion.div
      className="absolute z-20 w-[188px] sm:w-[204px]"
      style={{ left: slot.left, top: slot.top }}
      initial={{ opacity: 0, y: 14, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.92 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="gx-float rounded-2xl border border-white/80 bg-white/94 px-3.5 py-3 shadow-[0_16px_44px_rgba(15,23,42,0.14)] backdrop-blur-md">
        <div className="flex items-start gap-2.5">
          <CurrencyPair from={card.fromFlag} to={card.toFlag} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate font-display text-[13px] font-semibold text-black">
                {card.name}
              </p>
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inset-0 animate-ping rounded-full bg-gx-green/50" />
                <span className="relative h-2 w-2 rounded-full bg-gx-green" />
              </span>
            </div>
            <p className="mt-0.5 truncate text-[11px] font-medium tabular-nums text-black/70">
              {card.amount}
            </p>
            <p className="mt-0.5 truncate text-[10px] text-black/40">
              {card.pair} · {card.meta}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

type VisiblePop = { cardId: string; slotIndex: number };

function TransactionPops({ paused }: { paused: boolean }) {
  const [visible, setVisible] = useState<VisiblePop[]>([]);
  const deck = useRef<string[]>([]);
  const ready = useRef(false);

  // Client-only random seed so SSR/hydration stay clean
  useEffect(() => {
    deck.current = shuffle(POP_CARDS.map((c) => c.id));
    const firstIds = deck.current.slice(0, 3);
    const slots = pickSlots(3);
    setVisible(
      firstIds.map((cardId, i) => ({ cardId, slotIndex: slots[i]! })),
    );
    ready.current = true;
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (!ready.current) return;
      setVisible((prev) => {
        if (deck.current.length === 0) {
          deck.current = shuffle(POP_CARDS.map((c) => c.id));
        }
        // Prefer a card not currently on screen
        let nextId = deck.current.shift()!;
        const onScreen = new Set(prev.map((p) => p.cardId));
        const tries = POP_CARDS.length;
        for (let t = 0; t < tries && onScreen.has(nextId); t += 1) {
          deck.current.push(nextId);
          nextId = deck.current.shift()!;
        }

        const kept = prev.slice(1);
        const usedSlots = kept.map((p) => p.slotIndex);
        const [slotIndex] = pickSlots(1, usedSlots);
        return [...kept, { cardId: nextId, slotIndex: slotIndex ?? 0 }];
      });
    }, 2200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      <AnimatePresence mode="popLayout">
        {visible.map((item) => {
          const card = POP_CARDS.find((c) => c.id === item.cardId);
          const slot = SLOT_POOL[item.slotIndex];
          if (!card || !slot) return null;
          return (
            <TxPop
              key={`${item.cardId}-${item.slotIndex}`}
              card={card}
              slot={slot}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function GlobalTransfers() {
  const reduceMotion = useReducedMotion();
  const paused = !!reduceMotion;

  return (
    <section id="global" className="bg-[#e6eaf1] px-3 py-12 sm:px-4 sm:py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="overflow-hidden rounded-[24px] border border-black/[0.04] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.06)] sm:rounded-[28px] md:rounded-[36px]">
          <TooltipProvider delayDuration={120}>
            <div className="relative isolate min-h-[260px] overflow-hidden bg-gradient-to-b from-[#eef2f7] via-[#f7f9fc] to-white px-2 pt-6 sm:min-h-[320px] sm:px-6 sm:pt-10 md:min-h-[420px] md:px-10 md:pt-12">
              <GlobeGlow className="left-1/2 top-[58%] h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 bg-gx-green/20" />

              <Globe className="mx-auto max-w-[920px]">
                <GlobeSvg>
                  <RouteArcs paused={paused} />

                  {LOCATIONS.map((loc) => (
                    <foreignObject
                      key={loc.id}
                      x={loc.x}
                      y={loc.y}
                      width={loc.w}
                      height={loc.h}
                    >
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="flex size-full items-center justify-center outline-none"
                            aria-label={`${loc.name} transfer`}
                          >
                            <Pulse className="size-2.5 sm:size-3" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          className="flex max-w-[min(180px,calc(100vw-2rem))] flex-col gap-1.5 border-gx-border bg-white px-3.5 py-2.5 text-black shadow-lg"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <Flag code={loc.flag} className="h-3.5 w-5" />
                              <p className="text-muted-foreground">{loc.name}</p>
                            </div>
                            <p className="font-display text-sm font-semibold tabular-nums">
                              {loc.amount}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <InfoIcon
                              size={14}
                              className={
                                loc.tone === "warn"
                                  ? "text-amber-500"
                                  : "text-gx-green"
                              }
                            />
                            <p
                              className={cn(
                                "text-xs",
                                loc.tone === "warn"
                                  ? "text-amber-600/90"
                                  : "text-black/55",
                              )}
                            >
                              {loc.meta}
                            </p>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </foreignObject>
                  ))}
                </GlobeSvg>
              </Globe>

              <TransactionPops paused={paused} />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
            </div>
          </TooltipProvider>

          <div className="px-5 pb-8 pt-2 sm:px-10 sm:pb-10 md:px-12 md:pb-12">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gx-green">
              Global transfers
            </p>
            <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(1.65rem,4vw,2.75rem)] font-semibold tracking-tight text-black lg:leading-[1.08]">
              Cross-border transfers, without the wait
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-black/55 md:text-base">
              Move value across NGN, USD, GHS, EUR, and GBP — send to banks or
              GredoEx users with clear FX before you confirm.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {["Multi-currency wallets", "Bank & P2P sends", "Live FX quotes"].map(
                (item) => (
                  <li
                    key={item}
                    className="rounded-full border border-black/10 bg-[#f4f6fa] px-3.5 py-1.5 font-display text-xs font-semibold text-black/70"
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
