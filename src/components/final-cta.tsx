"use client";

import { motion } from "framer-motion";
import { PLAY_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="px-4 pb-10 md:px-6 md:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] bg-black px-6 py-10 text-white md:flex-row md:items-center md:rounded-[36px] md:px-12 md:py-14"
      >
        <div className="max-w-xl">
          <p className="font-display text-xs font-medium uppercase tracking-[0.16em] text-white/50">
            Ready now
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Download GredoEx and move money your way
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">
            Android on Google Play. Fund with a virtual account, pay bills, trade crypto, and spend
            with dollar cards.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-6 py-3 font-display text-sm font-semibold text-black"
          >
            Get on Google Play
          </a>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="rounded-full border border-white/25 px-6 py-3 font-display text-sm font-semibold text-white"
          >
            Contact support
          </a>
        </div>
      </motion.div>
    </section>
  );
}
