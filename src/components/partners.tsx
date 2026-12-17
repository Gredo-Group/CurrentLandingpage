"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Virtual accounts",
  "Bill payments",
  "Crypto trade",
  "Dollar cards",
  "Cross-border",
  "PIN & sessions",
];

export function Partners() {
  return (
    <section className="px-4 py-8 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-[1240px] rounded-[28px] bg-white px-6 py-8 md:rounded-[40px] md:px-10 md:py-10"
      >
        <p className="text-center font-display text-sm text-gx-muted md:text-base">
          Built for everyday money movement across fiat &amp; crypto
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {ITEMS.map((item) => (
            <li
              key={item}
              className="font-display text-[15px] font-semibold tracking-tight text-black/80"
            >
              {item}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
