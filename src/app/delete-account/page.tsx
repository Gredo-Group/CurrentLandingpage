"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SubpageHero } from "@/components/subpage-hero";
import { SUPPORT_EMAIL } from "@/lib/site";

const DELETE_ITEMS = [
  "KYC / profile details held by GredoEx",
  "Email and phone contact info",
  "Wallet labels, preferences, settings",
  "Account-linked usage data not required by law",
];

export default function DeleteAccountPage() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!confirmed || !email.trim()) return;
    const body = [
      "GredoEx account deletion request",
      "",
      `Account email: ${email.trim()}`,
      `Phone or account ID: ${phone.trim() || "—"}`,
      `Notes: ${message.trim() || "—"}`,
      "",
      "I understand that deleting my GredoEx account is permanent.",
    ].join("\n");
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      "GredoEx account deletion request",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <main>
      <Header />
      <SubpageHero
        badge="Account & data"
        title="Delete your"
        titleAccent="GredoEx account"
        lead="Request deletion of your GredoEx mobile app account and the personal data linked to it. This page supports Google Play Data safety requirements and users who no longer have the app installed."
      />

      <section className="bg-gx-bg px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto max-w-[760px] space-y-10">
          <div className="rounded-2xl border border-gx-border bg-white p-6 md:p-8">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-gx-muted">
              How it works
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-black">
              How to request deletion
            </h2>
            <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-black/65">
              <li>
                <strong className="text-black">In the GredoEx app:</strong> open
                help or settings and follow the account deletion option when
                available, or contact support from inside the app while signed
                in.
              </li>
              <li>
                <strong className="text-black">From this website:</strong> submit
                the form below. We will verify ownership of the account, then
                process the request.
              </li>
              <li>
                Or email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("GredoEx account deletion request")}`}
                  className="font-medium text-black underline decoration-gx-green/50 underline-offset-2"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                from the email on your GredoEx account, subject{" "}
                <em>GredoEx account deletion request</em>.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-gx-border bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-black">
              Submit a deletion request
            </h2>
            <p className="mt-2 text-sm text-black/55">
              No app login is required. We use these details only to locate and
              delete your account.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="delete-email"
                  className="mb-1.5 block text-sm font-medium text-black"
                >
                  Account email
                </label>
                <input
                  id="delete-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email registered on GredoEx"
                  className="h-12 w-full rounded-xl border border-gx-border bg-[#f4f6fa] px-4 text-sm outline-none focus:border-gx-green/50 focus:ring-2 focus:ring-gx-green/20"
                />
              </div>
              <div>
                <label
                  htmlFor="delete-phone"
                  className="mb-1.5 block text-sm font-medium text-black"
                >
                  Phone or account ID
                </label>
                <input
                  id="delete-phone"
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Optional"
                  className="h-12 w-full rounded-xl border border-gx-border bg-[#f4f6fa] px-4 text-sm outline-none focus:border-gx-green/50 focus:ring-2 focus:ring-gx-green/20"
                />
              </div>
              <div>
                <label
                  htmlFor="delete-notes"
                  className="mb-1.5 block text-sm font-medium text-black"
                >
                  Additional notes
                </label>
                <textarea
                  id="delete-notes"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Anything that helps us locate your account (optional)"
                  className="w-full resize-y rounded-xl border border-gx-border bg-[#f4f6fa] px-4 py-3 text-sm outline-none focus:border-gx-green/50 focus:ring-2 focus:ring-gx-green/20"
                />
              </div>
              <label className="flex items-start gap-3 text-sm leading-relaxed text-black/70">
                <input
                  type="checkbox"
                  required
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gx-border accent-[#13dc66]"
                />
                <span>
                  I understand that deleting my GredoEx account is permanent and
                  that I will lose access to wallets, cards, and transaction
                  history after deletion is completed.
                </span>
              </label>
              <button
                type="submit"
                className="min-h-12 w-full rounded-full bg-black px-6 py-3 font-display text-sm font-semibold text-white transition hover:bg-black/85 sm:w-auto"
              >
                Submit deletion request
              </button>
              {sent ? (
                <p className="text-sm text-gx-muted">
                  Your email client should open with the request. If it doesn’t,
                  write to{" "}
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
              ) : null}
            </form>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-gx-border bg-white p-5">
              <h3 className="font-display text-lg font-semibold text-black">
                What we delete
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-black/65">
                {DELETE_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gx-border bg-white p-5">
              <h3 className="font-display text-lg font-semibold text-black">
                What we may retain
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-black/65">
                Limited records may be kept for security, fraud prevention,
                disputes, accounting, or legal / AML compliance. Retained data is
                restricted and not used for marketing. Freezing an account is not
                deletion.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-gx-border bg-white p-5 md:p-6">
            <h3 className="font-display text-lg font-semibold text-black">
              Timeline &amp; support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-black/65">
              We aim to confirm within a few business days and complete deletion
              within <strong className="text-black">30 days</strong> of verifying
              your identity, unless law requires longer retention. See also our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-black underline decoration-gx-green/50 underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
