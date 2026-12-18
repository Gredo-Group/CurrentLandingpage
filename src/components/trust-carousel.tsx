"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

type TrustCard = {
  id: string;
  label: string;
  title: string;
  body: string;
  shot: string;
  alt: string;
};

const CARDS: TrustCard[] = [
  {
    id: "quotes",
    label: "Quotes",
    title: "Know the rate before you confirm",
    body: "See what you pay and receive on every buy, sell, or swap — with quote timing, not surprises after the fact.",
    shot: "/app/quotes.png",
    alt: "GredoEx trade quote screen",
  },
  {
    id: "pin",
    label: "PIN",
    title: "Sensitive moves stay locked",
    body: "Transfers and withdrawals stay behind your account PIN. KYC unlocks higher limits when you need them.",
    shot: "/app/security_pin.png",
    alt: "GredoEx security PIN screen",
  },
  {
    id: "activity",
    label: "Activity",
    title: "History you can actually check",
    body: "Deposits, swaps, and bills land in history with clear status — so support starts from facts, not guesswork.",
    shot: "/app/crypto_history.png",
    alt: "GredoEx transaction history",
  },
];

/** Trust section — title, copy, and provided mock images as-is. */
export function TrustCarousel() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="trust"
      className="scroll-mt-24 bg-[#0a0e17] px-4 py-12 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gx-green">
              Security
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.65rem,4vw,2.65rem)] font-semibold tracking-tight text-white">
              Built so you can trust the next tap
            </h2>
            <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-white/55 md:text-base">
              Quotes, PIN, and history — the controls that make a wallet feel
              calm when real money moves.
            </p>
          </div>
          <Link
            href="/about#trust"
            className="shrink-0 font-display text-sm font-semibold text-white/60 underline-offset-4 transition hover:text-white hover:underline"
          >
            How we think about security
          </Link>
        </div>

        <div className="relative mt-10">
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {CARDS.map((card, i) => (
              <motion.article
                key={card.id}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex min-h-[420px] flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_24px_48px_-12px_rgba(0,0,0,0.55),0_8px_24px_-8px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.06)] sm:min-h-[460px]"
              >
                <div className="relative z-10 px-5 pt-5 sm:px-6 sm:pt-6">
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-black/40">
                    {card.label}
                  </p>
                  <h3 className="mt-1.5 max-w-[18ch] font-display text-base font-semibold tracking-tight text-[#0a0e17] sm:text-[17px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-[36ch] text-[12px] leading-relaxed text-[#0a0e17]/75 sm:text-[13px]">
                    {card.body}
                  </p>
                </div>

                {card.shot ? (
                  <div className="relative mt-auto h-[260px] w-full overflow-hidden sm:h-[300px]">
                    <Image
                      src={card.shot}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority={i === 1}
                      className="origin-bottom scale-[1.04] object-cover object-bottom"
                    />
                  </div>
                ) : (
                  <div className="mt-auto h-[260px] sm:h-[300px]" aria-hidden />
                )}
              </motion.article>
            ))}
          </div>

          {/* One straight linear fade across the row — no per-card curve */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28"
            style={{
              background:
                "linear-gradient(to top, #0a0e17 0%, #0a0e17 18%, transparent 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
