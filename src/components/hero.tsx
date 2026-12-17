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
    <section id="home" ref={ref} className="px-2 pb-6 pt-6 md:px-8 lg:px-8">
      <div className="relative mx-auto min-h-[560px] max-w-[1480px] overflow-hidden rounded-[28px] bg-black md:min-h-[640px] md:rounded-[36px] lg:min-h-[720px]">
        <Image
          src="/bghero.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1480px) 100vw, 1480px"
          className="pointer-events-none object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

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

        <motion.div
          style={{ opacity: copyOpacity }}
          className="relative z-10 flex min-h-[560px] items-center px-6 py-12 md:min-h-[640px] md:px-12 md:py-16 lg:min-h-[720px] lg:max-w-[52%] lg:px-16 lg:py-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-8 w-px bg-white/70" />
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-white/55">
                GredoEx Exchange
              </p>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[16ch] font-display text-[2.35rem] font-semibold leading-[1.08] text-white md:text-[3.35rem] lg:text-[3.75rem]"
            >
              Instant fiat.{" "}
              <span className="text-gx-green">Crypto swaps</span>. Quick bills.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="mt-5 max-w-[38ch] font-display text-base leading-relaxed text-white/75 md:text-lg"
            >
              One app for virtual accounts, bill payments, crypto buy/sell &amp; swaps,
              dollar cards, and cross-border transfers.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-white px-6 py-3 font-display text-sm font-semibold text-black transition hover:bg-white/90"
              >
                Get on Google Play
              </a>
              <a
                href="#about"
                className="rounded-full border border-white/25 px-6 py-3 font-display text-sm font-semibold text-white transition hover:border-white/50"
              >
                More about us
              </a>
            </motion.div>
          </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: handY, scale: handScale }}
          className="pointer-events-none absolute bottom-0 right-0 z-[5] w-[min(100%,460px)] origin-bottom-right md:w-[min(48%,560px)] lg:w-[min(46%,600px)]"
        >
          {/* Hand flies in first from bottom-right */}
          <motion.div
            initial={{ opacity: 0, x: 72, y: 64, scale: 0.88, rotate: 4 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            transition={{
              delay: 0.35,
              duration: 1.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-[1] h-full w-full origin-bottom-right"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero-hand6.png"
              alt="GredoEx app in hand"
              width={2160}
              height={2700}
              decoding="async"
              fetchPriority="high"
              className="block h-auto w-full origin-bottom-right scale-[0.95] select-none object-contain object-right-bottom"
              draggable={false}
            />
          </motion.div>
          {/* Chips stagger in after the hand, each from a different direction */}
          <HeroFloatTx />
        </motion.div>
      </div>
    </section>
  );
}
