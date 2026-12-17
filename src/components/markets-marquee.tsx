"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";

type Chip = {
  symbol: string;
  name: string;
  price: string;
  change: string;
  up: boolean;
  mark: string;
  markClass: string;
  kind?: "crypto" | "stable" | "fiat";
};

const FALLBACK_CRYPTO: Chip[] = [
  { symbol: "BTC", name: "Bitcoin", price: "—", change: "—", up: true, mark: "₿", markClass: "bg-[#f7931a] text-white", kind: "crypto" },
  { symbol: "ETH", name: "Ethereum", price: "—", change: "—", up: true, mark: "Ξ", markClass: "bg-[#627eea] text-white", kind: "crypto" },
  { symbol: "SOL", name: "Solana", price: "—", change: "—", up: true, mark: "◎", markClass: "bg-black text-white", kind: "crypto" },
  { symbol: "BNB", name: "BNB", price: "—", change: "—", up: true, mark: "B", markClass: "bg-[#f3ba2f] text-black", kind: "crypto" },
];

const FALLBACK_STABLE: Chip[] = [
  { symbol: "USDT", name: "Tether", price: "$1.00", change: "—", up: true, mark: "₮", markClass: "bg-[#26a17b] text-white", kind: "stable" },
  { symbol: "USDC", name: "USD Coin", price: "$1.00", change: "—", up: true, mark: "$", markClass: "bg-[#2775ca] text-white", kind: "stable" },
];

const TABS = [
  { id: "popular", label: "Popular" },
  { id: "crypto", label: "Crypto" },
  { id: "fiat", label: "Fiat" },
  { id: "stable", label: "Stablecoins" },
] as const;

function splitRows(items: Chip[]): [Chip[], Chip[], Chip[]] {
  const a: Chip[] = [];
  const b: Chip[] = [];
  const c: Chip[] = [];
  items.forEach((item, i) => {
    if (i % 3 === 0) a.push(item);
    else if (i % 3 === 1) b.push(item);
    else c.push(item);
  });
  const pad = (row: Chip[]) => {
    while (row.length < 4) row.push(...items.slice(0, Math.max(1, 4 - row.length)));
    return row;
  };
  return [pad(a), pad(b), pad(c)];
}

function ChipCard({ chip }: { chip: Chip }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-2xl bg-[#f3f4f6] px-4 py-3">
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-full font-display text-sm font-bold",
          chip.markClass,
        )}
      >
        {chip.mark}
      </span>
      <div className="min-w-[88px]">
        <p className="font-display text-sm font-semibold leading-tight text-black">
          {chip.name}
        </p>
        <p className="text-xs text-gx-muted">{chip.symbol}</p>
      </div>
      <div className="ml-2 text-right">
        <p className="font-display text-sm font-semibold tabular-nums text-black">
          {chip.price}
        </p>
        <p
          className={cn(
            "text-xs font-medium tabular-nums",
            chip.change === "—"
              ? "text-gx-muted"
              : chip.up
                ? "text-emerald-600"
                : "text-rose-500",
          )}
        >
          {chip.change}
        </p>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
  duration = 32,
}: {
  items: Chip[];
  direction: "left" | "right";
  duration?: number;
}) {
  const loop = [...items, ...items, ...items];
  return (
    <div className="gx-marquee-mask overflow-hidden">
      <div
        className={cn(
          "flex w-max gap-3",
          direction === "left" ? "gx-marquee-left" : "gx-marquee-right",
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((chip, i) => (
          <ChipCard key={`${chip.symbol}-${i}`} chip={chip} />
        ))}
      </div>
    </div>
  );
}

export function MarketsMarquee() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("popular");
  const [crypto, setCrypto] = useState<Chip[]>(FALLBACK_CRYPTO);
  const [stables, setStables] = useState<Chip[]>(FALLBACK_STABLE);
  const [fiat, setFiat] = useState<Chip[]>([]);
  const [live, setLive] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch("/api/markets", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as {
          crypto?: Chip[];
          stables?: Chip[];
          fiat?: Chip[];
          updatedAt?: string;
        };
        if (cancelled) return;
        if (data.crypto?.length) setCrypto(data.crypto);
        if (data.stables?.length) setStables(data.stables);
        if (data.fiat?.length) setFiat(data.fiat);
        if (data.updatedAt) setUpdatedAt(data.updatedAt);
        setLive(true);
      } catch {
        // keep fallbacks
      }
    };

    load();
    const id = window.setInterval(load, 45_000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  const pool = useMemo(() => {
    if (tab === "fiat") return fiat.length ? fiat : FALLBACK_CRYPTO;
    if (tab === "stable") return stables;
    if (tab === "crypto") return crypto;
    return [...crypto.slice(0, 5), ...stables, ...fiat.slice(0, 3)];
  }, [tab, crypto, stables, fiat]);

  const items = pool.length >= 6 ? pool : [...pool, ...crypto, ...stables];
  const [row1, row2, row3] = splitRows(items);

  return (
    <section id="markets" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1100px] px-5 text-center md:px-8">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gx-muted">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-gx-green align-middle" />
          {live ? "Live markets" : "Markets"}
        </p>
        <h2 className="mx-auto mt-4 max-w-[18ch] font-display text-[clamp(1.65rem,4.5vw,3rem)] font-semibold tracking-tight text-black md:leading-[1.08]">
          Explore crypto, fiat &amp; stablecoins in one wallet
        </h2>

        <div className="mx-auto mt-8 flex w-full max-w-lg flex-wrap justify-center gap-1 rounded-2xl border border-gx-border bg-[#f7f8fa] p-1.5 sm:inline-flex sm:w-auto sm:max-w-none sm:rounded-full">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "min-h-10 flex-1 rounded-full px-3 py-2 font-display text-xs font-semibold transition sm:flex-none sm:px-4 sm:text-sm",
                tab === t.id
                  ? "bg-black text-white shadow-sm"
                  : "text-gx-muted hover:text-black",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        {updatedAt ? (
          <p className="mt-3 text-xs text-gx-muted">
            Updated {new Date(updatedAt).toLocaleTimeString()} · refreshes ~45s
          </p>
        ) : null}
      </div>

      <div className="mt-10 space-y-3 md:mt-12 md:space-y-4">
        <MarqueeRow items={row1} direction="left" duration={36} />
        <MarqueeRow items={row2} direction="right" duration={40} />
        <MarqueeRow items={row3} direction="left" duration={34} />
      </div>
    </section>
  );
}
