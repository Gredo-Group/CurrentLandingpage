"use client";

import { motion } from "framer-motion";

const STATS = [
  {
    label: "Wallets",
    value: "Fiat + Crypto",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-20 w-full text-white/70" fill="none">
        <path d="M20 55 L45 25 L70 48 L100 18" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="45" cy="25" r="3" fill="currentColor" />
        <circle cx="70" cy="48" r="3" fill="currentColor" />
        <circle cx="100" cy="18" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Bills",
    value: "Airtime · Data · Power",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-20 w-full text-white/70" fill="none">
        <path d="M30 60 C30 35, 90 35, 90 60" stroke="currentColor" strokeWidth="1.2" />
        <path d="M40 60 C40 42, 80 42, 80 60" stroke="currentColor" strokeWidth="1.2" />
        <path d="M50 60 C50 48, 70 48, 70 60" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    label: "Markets",
    value: "BTC · ETH · USDT",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-20 w-full text-white/70" fill="none">
        <circle cx="60" cy="40" r="22" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="60" cy="40" r="12" stroke="currentColor" strokeWidth="1.2" />
        <path d="M60 18 V62 M38 40 H82" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
  },
  {
    label: "Gift cards",
    value: "Steam · Apple · Amazon+",
    graphic: (
      <svg viewBox="0 0 120 80" className="h-20 w-full text-white/70" fill="none">
        <rect x="22" y="22" width="52" height="34" rx="6" stroke="currentColor" strokeWidth="1.2" />
        <rect x="46" y="28" width="52" height="34" rx="6" stroke="currentColor" strokeWidth="1.2" />
        <path d="M54 38 H86 M54 46 H74" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="34" cy="39" r="3.5" stroke="currentColor" strokeWidth="1.1" />
      </svg>
    ),
  },
];

export function Stats() {
  return (
    <section id="about" className="px-4 py-10 md:px-6 md:py-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full border border-gx-border bg-white px-3 py-1 font-display text-xs font-medium text-gx-muted">
            About GredoEx
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            The most useful multi-rail wallet
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.article
              key={stat.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex min-h-[240px] flex-col justify-between rounded-t-[28px] rounded-b-[18px] bg-black p-5 text-white md:min-h-[280px] md:p-6"
            >
              <p className="font-display text-sm text-white/55">{stat.label}</p>
              <div className="py-6 opacity-80">{stat.graphic}</div>
              <h3 className="font-display text-xl font-semibold leading-tight md:text-2xl">
                {stat.value}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
