"use client";

import { motion } from "framer-motion";
import { PLAY_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";
import { GooglePlayIcon } from "@/components/google-play-icon";

export function FinalCta() {
  return (
    <section className="px-4 pb-10 md:px-6 md:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto flex max-w-[1240px] flex-col items-stretch justify-between gap-8 overflow-hidden rounded-[24px] bg-black px-5 py-9 text-white sm:rounded-[28px] sm:px-6 sm:py-10 md:flex-row md:items-center md:rounded-[36px] md:px-12 md:py-14"
      >
        <div className="max-w-xl min-w-0">
          <p className="font-display text-xs font-medium uppercase tracking-[0.16em] text-white/50">
            Ready now
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-semibold tracking-tight">
            Download GredoEx and move money your way
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">
            Android on Google Play. Fund with a virtual account, pay bills, trade crypto, and spend
            with dollar cards.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-center font-display text-sm font-semibold text-black"
          >
            <GooglePlayIcon className="h-4 w-4" />
            Get on Google Play
          </a>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-center font-display text-sm font-semibold text-white"
          >
            Contact support
          </a>
        </div>
      </motion.div>
    </section>
  );
}
