import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { OFFICE_ADDRESS, PLAY_STORE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "GredoEx is a multi-rail wallet for fiat, crypto, bills, gift cards, and cross-border transfers — built by Gredo Group in Abuja.",
};

const BUILD = [
  {
    title: "Multi-currency wallets",
    body: "NGN, USD, GHS, EUR, and GBP alongside crypto — funded through virtual accounts and settled with clear rates before you commit.",
  },
  {
    title: "Trading & conversion",
    body: "Swap and trade digital assets with transparent quotes, so moving between fiat and crypto feels like a payment — not a puzzle.",
  },
  {
    title: "Everyday spend",
    body: "Airtime, data, electricity, cable TV, and gift cards live in the same app as your balances, so money in the wallet actually gets used.",
  },
  {
    title: "Cross-border value",
    body: "Send and receive across currencies without stitching together banks, OTC chats, and three other apps.",
  },
];

const VALUES = [
  {
    title: "Clarity",
    body: "Rates, fees, and statuses should be obvious before you tap confirm — not after something goes wrong.",
  },
  {
    title: "Security",
    body: "People trust us with balances and identity. PIN controls, KYC, and careful custody are non-negotiable.",
  },
  {
    title: "Usefulness",
    body: "A wallet that only holds value is half a product. Bills, gifts, and transfers have to work as well as trading.",
  },
  {
    title: "Accountability",
    body: "Support you can reach, records you can check, and a company that answers for how money moves.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Header />

      {/* Editorial hero — Obiex / Quidax style */}
      <section className="relative overflow-hidden bg-[#050a18] px-4 pb-16 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 20% 0%, rgba(19,220,102,0.1), transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-[920px]">
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-white/40">
            About GredoEx
          </p>
          <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(1.85rem,6vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white md:leading-[1.05]">
            One wallet for money that moves across rails
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-white/55 md:text-lg">
            GredoEx is a cryptocurrency and multi-currency wallet from Gredo
            Group, built so people in Africa can hold, convert, pay, and send
            value without juggling a bank app, a crypto app, and a bills app.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="border-b border-gx-border bg-white px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[920px]">
          <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-gx-muted">
            Our mission
          </p>
          <h2 className="mt-4 max-w-[22ch] font-display text-2xl font-semibold tracking-tight text-black md:text-4xl md:leading-tight">
            Make exchanging, holding, and spending money across fiat and crypto
            as straightforward as sending a message.
          </h2>
          <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-black/60 md:text-base">
            We work to give every customer reliable access to balances,
            conversions, and everyday payments — with the security and support
            that financial products demand. Backed by modern custody and
            compliance practices, we want GredoEx to feel calm, fast, and
            accountable.
          </p>
        </div>
      </section>

      {/* Story + product screens */}
      <section className="bg-gx-bg px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(260px,340px)] lg:items-start lg:gap-16">
            <div className="grid gap-10 md:grid-cols-[160px_1fr] md:gap-12">
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-gx-muted md:pt-1">
                Our story
              </p>
              <div className="space-y-5 text-[15px] leading-relaxed text-black/65 md:text-base">
                <p>
                  GredoEx is a product of{" "}
                  <strong className="font-semibold text-black">Gredo Group</strong>,
                  based in {OFFICE_ADDRESS}. It started from a familiar friction:
                  people needed separate tools for banking, bill payments, and
                  crypto — and none of them connected cleanly.
                </p>
                <p>
                  Moving value meant checking rates in one place, funding in
                  another, then hoping a bill or transfer would settle without a
                  support ticket. We built GredoEx so those steps live in one
                  product: fund with a virtual account, convert with a visible
                  quote, pay bills and buy gift cards, trade crypto, and keep
                  balances you can actually use.
                </p>
                <p>
                  We’re shipping first on Android via Google Play, with more rails
                  and markets ahead. The goal is durable infrastructure for everyday
                  money — not another app that only works when markets are quiet.
                </p>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-[300px] justify-center sm:max-w-[340px] lg:mx-0 lg:max-w-none">
              <div className="relative h-[300px] w-full overflow-hidden sm:h-[380px] md:h-[420px]">
                <div className="absolute left-0 top-6 w-[48%] rotate-[-6deg] overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_24px_50px_rgba(0,0,0,0.18)] sm:rounded-[22px]">
                  <Image
                    src="/app/home.jpg"
                    alt="GredoEx home wallet screen"
                    width={390}
                    height={844}
                    className="h-auto w-full"
                  />
                </div>
                <div className="absolute right-0 top-0 w-[52%] rotate-[5deg] overflow-hidden rounded-[18px] border border-black/10 bg-white shadow-[0_28px_60px_rgba(0,0,0,0.22)] sm:rounded-[22px]">
                  <Image
                    src="/app/crypto.jpg"
                    alt="GredoEx crypto portfolio screen"
                    width={390}
                    height={844}
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="bg-white px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[920px]">
          <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-gx-muted">
            Why we build
          </p>
          <h2 className="mt-4 max-w-[20ch] font-display text-2xl font-semibold tracking-tight text-black md:text-3xl">
            Africa needs financial tools that treat crypto and local currency as
            one system.
          </h2>
          <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-black/60 md:text-base">
            We see a future where people move between Naira, dollars, and digital
            assets without friction — and where paying for airtime or a gift
            card is as natural as a swap. GredoEx exists to put that stack in
            one place: compliant where it must be, simple where it can be, and
            serious about the trust customers place in us.
          </p>

          <div className="mt-14 border-t border-gx-border pt-10">
            <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-gx-muted">
              What we build
            </p>
            <ul className="mt-6 divide-y divide-gx-border">
              {BUILD.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 py-6 first:pt-0 last:pb-0 md:grid-cols-[240px_1fr] md:gap-10"
                >
                  <h3 className="font-display text-base font-semibold text-black md:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-black/60">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-y border-gx-border bg-[#050a18] px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1080px] items-center gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-white/40">
              Trust
            </p>
            <h2 className="mt-4 max-w-[22ch] font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
              At the centre of everything we do is security and customer care.
            </h2>
            <p className="mt-6 max-w-[56ch] text-[15px] leading-relaxed text-white/55 md:text-base">
              Users entrust us with balances, identity documents, and payment
              history. We take that seriously — with verification where required,
              access controls on the account, and a support channel that answers
              when something needs a human.
            </p>
          </div>
          <div className="mx-auto w-[200px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] lg:mx-0 lg:w-full">
            <Image
              src="/app/trade.jpg"
              alt="GredoEx trade confirmation screen"
              width={390}
              height={844}
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section className="bg-gx-bg px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[920px]">
          <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-gx-muted">
            How we work
          </p>
          <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-black md:text-3xl">
            Principles that shape the product
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {VALUES.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-lg font-semibold text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-black/60">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 py-10 md:px-8 md:pb-16">
        <div className="mx-auto flex max-w-[920px] flex-col items-start justify-between gap-8 overflow-hidden rounded-[28px] bg-black px-6 py-10 text-white md:flex-row md:items-center md:rounded-[32px] md:px-10 md:py-12">
          <div className="max-w-lg">
            <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Build with money that doesn’t stop at one rail
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-[15px]">
              Download GredoEx on Google Play, or talk to us if you need help
              with an account.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-display text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Get on Google Play
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 font-display text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
