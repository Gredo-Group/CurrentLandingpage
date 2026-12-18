import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SubpageHero } from "@/components/subpage-hero";
import {
  COMPANY_NAME,
  COMPANY_LINE,
  CRYPTO_RISK_NOTE,
  OFFICE_ADDRESS,
  PRODUCT_NAME,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the GredoEx app and website — accounts, payments, crypto risk, and your responsibilities.",
  alternates: { canonical: "https://www.gredoex.com/terms" },
};

const TOC = [
  { id: "agreement", label: "1. Agreement" },
  { id: "eligibility", label: "2. Eligibility" },
  { id: "accounts", label: "3. Accounts & security" },
  { id: "services", label: "4. Services" },
  { id: "crypto-risk", label: "5. Crypto & FX risk" },
  { id: "fees", label: "6. Fees & quotes" },
  { id: "prohibited", label: "7. Prohibited use" },
  { id: "liability", label: "8. Liability" },
  { id: "changes", label: "9. Changes" },
  { id: "contact", label: "10. Contact" },
];

export default function TermsPage() {
  return (
    <main>
      <Header />
      <SubpageHero
        badge="Legal"
        title="Terms of"
        titleAccent="Use"
        lead="The rules for using GredoEx — your account, our services, and important risks when moving money and digital assets."
        meta="Last updated: December 18, 2026"
      />

      <section className="bg-gx-bg px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[760px]">
          <nav
            aria-label="Terms sections"
            className="mb-10 rounded-2xl border border-gx-border bg-white p-5 md:p-6"
          >
            <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-gx-muted">
              On this page
            </p>
            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-black/65 transition hover:text-black"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="space-y-10 text-[15px] leading-relaxed text-black/65">
            <section id="agreement" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                1. Agreement
              </h2>
              <p className="mt-3">
                These Terms of Use (“Terms”) govern access to and use of{" "}
                <strong className="text-black">{PRODUCT_NAME}</strong>, operated by{" "}
                <strong className="text-black">{COMPANY_NAME}</strong> ({OFFICE_ADDRESS})
                (“we”, “us”, or “our”), including the mobile application, website,
                and related services (the “Services”).
              </p>
              <p className="mt-3">
                By creating an account or using the Services, you agree to these
                Terms and our{" "}
                <Link href="/privacy-policy" className="font-medium text-black underline-offset-2 hover:underline">
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the Services.
              </p>
              <p className="mt-3 text-sm text-black/50">{COMPANY_LINE}</p>
            </section>

            <section id="eligibility" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                2. Eligibility
              </h2>
              <p className="mt-3">
                You must be legally able to enter a binding agreement in your
                jurisdiction and meet any age or residency requirements we
                apply. We may refuse, limit, or suspend access where required by
                law, risk, or our policies — including identity verification
                (KYC) before certain features or limits.
              </p>
            </section>

            <section id="accounts" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                3. Accounts &amp; security
              </h2>
              <p className="mt-3">
                You are responsible for keeping login credentials, PINs, and
                devices secure, and for activity under your account. Notify us
                promptly if you suspect unauthorised access. We may require
                additional authentication for transfers, withdrawals, or other
                sensitive actions.
              </p>
            </section>

            <section id="services" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                4. Services
              </h2>
              <p className="mt-3">
                GredoEx may provide multi-currency wallets, crypto buy/sell and
                swaps, bill payments, gift cards, and related transfers, subject
                to availability, limits, and partner networks. Features can
                change, and some corridors or assets may be unavailable in your
                region.
              </p>
              <p className="mt-3">
                Marketing demos, sample balances, and illustrative rates on the
                website are for product explanation only unless clearly marked as
                live market data.
              </p>
            </section>

            <section id="crypto-risk" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                5. Crypto &amp; FX risk disclosure
              </h2>
              <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-950/80">
                {CRYPTO_RISK_NOTE}
              </p>
              <p className="mt-3">
                Digital assets and currency conversion can be volatile. Network
                fees, confirmation times, and partner liquidity can affect when
                and how value settles. You should only use amounts you can afford
                to risk and seek independent advice if needed.
              </p>
            </section>

            <section id="fees" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                6. Fees &amp; quotes
              </h2>
              <p className="mt-3">
                Applicable fees, spreads, and quotes are shown in-app before you
                confirm a transaction where practical. Quotes may expire. Once
                you confirm, settlement depends on the rails involved (bank,
                on-chain network, or partner).
              </p>
            </section>

            <section id="prohibited" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                7. Prohibited use
              </h2>
              <p className="mt-3">
                You may not use the Services for fraud, money laundering,
                sanctions evasion, unlawful activity, abuse of payment rails, or
                attempts to circumvent limits, KYC, or security controls. We may
                freeze, reverse, or refuse transactions and report activity as
                required by law.
              </p>
            </section>

            <section id="liability" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                8. Liability
              </h2>
              <p className="mt-3">
                To the fullest extent permitted by law, we are not liable for
                indirect, incidental, or consequential losses, or for losses
                arising from market moves, third-party networks, force majeure,
                or your failure to secure your account. Nothing in these Terms
                excludes liability that cannot be excluded under applicable law.
              </p>
            </section>

            <section id="changes" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                9. Changes
              </h2>
              <p className="mt-3">
                We may update these Terms from time to time. The “Last updated”
                date will change when we do. Continued use after changes means
                you accept the updated Terms, except where local law requires
                additional notice or consent.
              </p>
            </section>

            <section id="contact" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                10. Contact
              </h2>
              <p className="mt-3">
                Questions about these Terms:{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-medium text-black underline-offset-2 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                {" · "}
                <a
                  href={`tel:${SUPPORT_PHONE.replace(/\s+/g, "")}`}
                  className="font-medium text-black underline-offset-2 hover:underline"
                >
                  {SUPPORT_PHONE}
                </a>
                .
              </p>
              <p className="mt-3">{COMPANY_LINE}</p>
            </section>
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
}
