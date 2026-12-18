"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PLAY_STORE_URL } from "@/lib/site";
import { HeroFloatTx } from "@/components/hero-float-tx";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bubbleY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const handY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const handScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);

  return (
    <section id="home" ref={ref} className="px-3 pb-5 pt-4 sm:px-4 sm:pb-6 sm:pt-6 md:px-8">
      <div className="relative mx-auto max-w-[1480px] overflow-hidden rounded-[24px] bg-black sm:rounded-[28px] md:min-h-[640px] md:rounded-[36px] lg:min-h-[720px]">
        <Image
          src="/bghero.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1480px) 100vw, 1480px"
          className="pointer-events-none object-cover object-[72%_center] sm:object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-black/20 md:bg-gradient-to-r md:from-black/65 md:via-black/30 md:to-transparent" />

        <motion.div
          style={{ y: bubbleY }}
          className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
          aria-hidden
        >
          <span className="gx-hero-bubble gx-hero-bubble-lg left-[6%] top-[58%] md:left-[10%] md:top-[52%]" />
          <span className="gx-hero-bubble gx-hero-bubble-md left-[42%] top-[8%] md:left-[36%] md:top-[6%]" />
          <span className="gx-hero-bubble gx-hero-bubble-sm left-[4%] top-[12%]" />
          <span className="gx-hero-bubble gx-hero-bubble-xs right-[38%] top-[42%] md:right-[42%]" />
          <span className="gx-hero-bubble gx-hero-bubble-ring right-[28%] top-[-8%] md:right-[32%]" />
        </motion.div>

        {/* Mobile: stacked copy → hand. Desktop: absolute overlay layout */}
        <div className="relative z-10 flex flex-col md:contents">
          <motion.div
            style={{ opacity: copyOpacity }}
            className="relative z-10 px-5 pb-2 pt-10 sm:px-8 sm:pt-12 md:absolute md:inset-y-0 md:left-0 md:flex md:max-w-[52%] md:items-center md:px-12 md:py-16 lg:px-16 lg:py-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-full min-w-0"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="mb-4 flex items-center gap-3 sm:mb-6"
              >
                <span className="h-7 w-px bg-white/70 sm:h-8" />
                <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-white/55 sm:text-xs">
                  GredoEx Exchange
                </p>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[16ch] font-display text-[clamp(1.9rem,7vw,3.75rem)] font-semibold leading-[1.08] text-white"
              >
                Instant fiat.{" "}
                <span className="whitespace-nowrap text-gx-green">Crypto swaps</span>.
                Everyday bills.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.65 }}
                className="mt-4 max-w-[38ch] font-display text-[15px] leading-relaxed text-white/75 sm:mt-5 sm:text-base md:text-lg"
              >
                One app for virtual accounts, bill payments, crypto buy/sell &amp;
                swaps, and multi-currency transfers — with clear rates before you
                confirm.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.6 }}
                className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3"
              >
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 font-display text-sm font-semibold text-black transition hover:bg-white/90 sm:h-12 sm:px-6"
                >
                  Get on Google Play
                </a>
                <a
                  href="#about"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 px-5 font-display text-sm font-semibold text-white transition hover:border-white/50 sm:h-12 sm:px-6"
                >
                  More about us
                </a>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: handY, scale: handScale }}
            className="pointer-events-none relative z-[5] mx-auto mt-2 w-[min(78%,300px)] origin-bottom sm:w-[min(70%,340px)] md:absolute md:bottom-0 md:right-0 md:mx-0 md:mt-0 md:w-[min(48%,560px)] md:origin-bottom-right lg:w-[min(46%,600px)]"
          >
            <motion.div
              initial={{ opacity: 0, x: 40, y: 48, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{
                delay: 0.35,
                duration: 1.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-[1] h-full w-full"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-hand6.png"
                alt="GredoEx app in hand"
                width={2160}
                height={2700}
                decoding="async"
                fetchPriority="high"
                className="block h-auto w-full select-none object-contain object-bottom md:origin-bottom-right md:scale-[0.95] md:object-right-bottom"
                draggable={false}
              />
            </motion.div>
            <HeroFloatTx />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
