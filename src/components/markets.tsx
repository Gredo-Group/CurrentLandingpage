"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/phone-frame";

const ROWS = [
  { symbol: "BTC", name: "Bitcoin", hint: "Trade · Deposit" },
  { symbol: "ETH", name: "Ethereum", hint: "Trade · Deposit" },
  { symbol: "USDT", name: "Tether", hint: "Stable · Swap" },
  { symbol: "USDC", name: "USD Coin", hint: "Stable · Swap" },
  { symbol: "SOL", name: "Solana", hint: "Trade · Deposit" },
];

const FIAT = [
  { from: "NGN", to: "USD", note: "Virtual account funding" },
  { from: "USD", to: "NGN", note: "Convert in-app" },
  { from: "GHS", to: "USD", note: "Multi-currency wallet" },
  { from: "EUR", to: "NGN", note: "Cross-border ready" },
  { from: "GBP", to: "USD", note: "Hold & send" },
  { from: "BTC", to: "NGN", note: "Sell to fiat" },
];

export function Markets() {
  return (
    <section className="px-4 py-10 md:px-6 md:py-16">
      <div className="mx-auto max-w-[1240px] rounded-[28px] bg-white p-6 md:rounded-[36px] md:p-10">
        <span className="inline-flex rounded-full border border-gx-border px-3 py-1 font-display text-xs font-medium text-gx-muted">
          Markets
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
          Buy and sell in one wallet
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[22px] border border-gx-border p-5"
          >
            <h3 className="font-display text-lg font-semibold">Hot assets</h3>
            <ul className="mt-4 divide-y divide-gx-border">
              {ROWS.map((row) => (
                <li key={row.symbol} className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-black font-display text-xs font-semibold text-white">
                      {row.symbol.slice(0, 1)}
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold">{row.symbol}</p>
                      <p className="text-xs text-gx-muted">{row.name}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-gx-muted">{row.hint}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[22px] bg-black p-6"
          >
            <div className="pointer-events-none absolute inset-0 opacity-25" style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 0)",
              backgroundSize: "16px 16px",
            }} />
            <div className="relative flex flex-col items-center gap-6 md:flex-row md:justify-center">
              <PhoneFrame src="/app/history.jpg" alt="Crypto history" className="sm:w-[210px]" />
              <div className="max-w-xs text-white">
                <h3 className="font-display text-xl font-semibold">Activity you can trust</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Deposits, withdrawals, converts, and trades — with clear Done / Failed status and
                  asset-level history.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10">
          <h3 className="font-display text-2xl font-semibold md:text-3xl">Popular conversions</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FIAT.map((item) => (
              <div
                key={`${item.from}-${item.to}`}
                className="rounded-[18px] border border-gx-border px-4 py-4"
              >
                <p className="font-display text-sm font-semibold">
                  {item.from} to {item.to}
                </p>
                <p className="mt-1 text-xs text-gx-muted">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
