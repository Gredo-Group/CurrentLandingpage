import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SubpageHero } from "@/components/subpage-hero";
import {
  OFFICE_ADDRESS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how GredoEx collects, uses, stores, and shares personal information when you use our crypto, fiat, and payments services.",
  alternates: { canonical: "https://www.gredoex.com/privacy-policy" },
};

const TOC = [
  { id: "introduction", label: "1. Introduction" },
  { id: "information-we-collect", label: "2. Information we collect" },
  { id: "how-we-use", label: "3. How we use information" },
  { id: "sharing", label: "4. How we share information" },
  { id: "retention", label: "5. Retention" },
  { id: "security", label: "6. Security" },
  { id: "your-rights", label: "7. Your rights & account deletion" },
  { id: "children", label: "8. Children" },
  { id: "changes", label: "9. Changes" },
  { id: "contact", label: "10. Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Header />
      <SubpageHero
        badge="Legal"
        title="Privacy"
        titleAccent="Policy"
        lead="How GredoEx collects, uses, stores, and shares personal information when you use our mobile app and website."
        meta="Last updated: August 25, 2026"
      />

      <section className="bg-gx-bg px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[760px]">
          <nav
            aria-label="Privacy policy sections"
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
            <section id="introduction" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                1. Introduction
              </h2>
              <p className="mt-3">
                This Privacy Policy describes how <strong className="text-black">GredoEx</strong>{" "}
                (operated by Gredo Group, {OFFICE_ADDRESS}) (“we”, “us”, or
                “our”) handles personal information when you use the GredoEx
                mobile application, website at gredoex.com, and related services
                (collectively, the “Services”).
              </p>
              <p className="mt-3">
                By creating an account or using the Services, you acknowledge
                this Policy. If you do not agree, please do not use the Services.
              </p>
            </section>

            <section id="information-we-collect" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                2. Information we collect
              </h2>
              <p className="mt-3">Depending on how you use GredoEx, we may collect:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-black">Account information</strong> —
                  name, email address, phone number, password or authentication
                  credentials, and profile details.
                </li>
                <li>
                  <strong className="text-black">Identity / KYC information</strong>{" "}
                  — government ID details, selfie or biometric checks, address,
                  and other verification data required for compliance.
                </li>
                <li>
                  <strong className="text-black">Financial &amp; transaction data</strong>{" "}
                  — wallet balances, virtual account details, deposits,
                  withdrawals, crypto-fiat swaps, OTC trades, bill payments, card
                  activity, and related references.
                </li>
                <li>
                  <strong className="text-black">Device &amp; usage data</strong> —
                  device type, OS, app version, IP address, approximate location,
                  crash logs, and how you interact with the Services.
                </li>
                <li>
                  <strong className="text-black">Support communications</strong> —
                  messages, call notes, and files you send to customer support.
                </li>
                <li>
                  <strong className="text-black">Marketing preferences</strong> —
                  newsletter signup and communication choices, where you opt in.
                </li>
              </ul>
              <p className="mt-3">
                We may also receive information from payment partners, identity
                verification providers, blockchain networks, and other service
                providers acting on our behalf.
              </p>
            </section>

            <section id="how-we-use" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                3. How we use information
              </h2>
              <p className="mt-3">We use personal information to:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Create and manage your account, wallets, virtual accounts, and cards</li>
                <li>Process deposits, swaps, transfers, OTC trades, and bill payments</li>
                <li>Verify identity and meet KYC / AML and other legal obligations</li>
                <li>Detect, prevent, and investigate fraud, abuse, and security incidents</li>
                <li>Provide customer support and service announcements</li>
                <li>Improve product performance, reliability, and user experience</li>
                <li>Send marketing only where permitted and where you have not opted out</li>
              </ul>
              <p className="mt-3">We do not sell your personal information.</p>
            </section>

            <section id="sharing" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                4. How we share information
              </h2>
              <p className="mt-3">We may share information with:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-black">Service providers</strong> —
                  hosting, analytics, KYC, banking / payment rails, card issuers,
                  messaging, and customer support tools that process data on our
                  instructions.
                </li>
                <li>
                  <strong className="text-black">Business partners</strong> — where
                  needed to complete a transaction you initiate (for example bill
                  payment providers or liquidity partners).
                </li>
                <li>
                  <strong className="text-black">Legal &amp; compliance</strong> —
                  regulators, law enforcement, or other parties when required by
                  law, court order, or to protect rights, safety, and integrity of
                  the Services.
                </li>
                <li>
                  <strong className="text-black">Corporate events</strong> — in
                  connection with a merger, acquisition, financing, or sale of
                  assets, subject to appropriate safeguards.
                </li>
              </ul>
              <p className="mt-3">
                Blockchain transactions you broadcast may be publicly visible on
                the relevant network.
              </p>
            </section>

            <section id="retention" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                5. Retention
              </h2>
              <p className="mt-3">
                We keep personal information only as long as needed for the
                purposes above, including legal, accounting, dispute, and AML
                retention requirements. When information is no longer required, we
                delete or anonymize it where feasible.
              </p>
              <p className="mt-3">
                Temporary deactivation or freezing an account is not the same as
                deletion. To request account and data deletion, use our{" "}
                <Link href="/delete-account" className="font-medium text-black underline decoration-gx-green/50 underline-offset-2">
                  Delete Account
                </Link>{" "}
                page.
              </p>
            </section>

            <section id="security" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                6. Security
              </h2>
              <p className="mt-3">
                We use administrative, technical, and organizational measures
                designed to protect personal information, including encrypted
                transport, access controls, and — for digital asset custody —
                Multi-Party Computation (MPC) infrastructure intended to reduce
                single points of failure.
              </p>
              <p className="mt-3">
                No method of transmission or storage is completely secure. You
                are responsible for keeping your device, credentials, and
                recovery methods confidential.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                7. Your rights &amp; account deletion
              </h2>
              <p className="mt-3">
                Subject to applicable law, you may request access to, correction
                of, or deletion of personal information we hold about you. You
                may also object to or restrict certain processing, and withdraw
                consent where processing is consent-based.
              </p>
              <p className="mt-3">
                To delete your GredoEx account and associated personal data,
                visit{" "}
                <Link href="/delete-account" className="font-medium text-black underline decoration-gx-green/50 underline-offset-2">
                  gredoex.com/delete-account
                </Link>{" "}
                or email{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-medium text-black underline decoration-gx-green/50 underline-offset-2">
                  {SUPPORT_EMAIL}
                </a>
                . We may need to verify your identity before acting on a request.
                Some records may be retained where required for security, fraud
                prevention, or legal compliance, as described on the deletion
                page.
              </p>
              <p className="mt-3">
                We aim to complete verified deletion requests within 30 days,
                unless a longer period is required by law.
              </p>
            </section>

            <section id="children" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                8. Children
              </h2>
              <p className="mt-3">
                The Services are not directed to children under 18 (or the age of
                majority in your jurisdiction). We do not knowingly collect
                personal information from children. If you believe a child has
                provided us data, contact us and we will take appropriate steps
                to delete it.
              </p>
            </section>

            <section id="changes" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                9. Changes
              </h2>
              <p className="mt-3">
                We may update this Privacy Policy from time to time. The “Last
                updated” date at the top will change when we do. Continued use of
                the Services after an update means you accept the revised Policy,
                where permitted by law. Material changes may be communicated
                in-app, by email, or on this page.
              </p>
            </section>

            <section id="contact" className="scroll-mt-28">
              <h2 className="font-display text-2xl font-semibold text-black">
                10. Contact
              </h2>
              <p className="mt-3">
                Questions about this Privacy Policy or your personal information:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Email:{" "}
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="text-black underline decoration-gx-green/50 underline-offset-2">
                    {SUPPORT_EMAIL}
                  </a>
                </li>
                <li>
                  Phone:{" "}
                  <a href={`tel:${SUPPORT_PHONE.replace(/\s+/g, "")}`} className="text-black underline decoration-gx-green/50 underline-offset-2">
                    {SUPPORT_PHONE}
                  </a>
                </li>
                <li>Office: {OFFICE_ADDRESS}</li>
                <li>
                  Account deletion:{" "}
                  <Link href="/delete-account" className="text-black underline decoration-gx-green/50 underline-offset-2">
                    Delete Account
                  </Link>
                </li>
              </ul>
            </section>
          </article>
        </div>
      </section>
      <Footer />
    </main>
  );
}
