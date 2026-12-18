"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  COMPANY_LINE,
  CRYPTO_RISK_NOTE,
  OFFICE_ADDRESS,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/lib/site";
import { GooglePlayIcon } from "@/components/google-play-icon";

const MAIN_LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#product", label: "Product" },
  { href: "/#global", label: "Global transfers" },
  { href: "/#gift-cards", label: "Gift cards" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/help", label: "Help center" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
];

const PRODUCT_LINKS = [
  { href: "/#product", label: "Wallets" },
  { href: "/#product", label: "Crypto trade" },
  { href: "/#product", label: "Bills & airtime" },
  { href: "/#gift-cards", label: "Gift cards" },
  { href: "/#global", label: "Multi-currency" },
];

const CONTACT = [
  {
    label: "Write to us",
    value: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
    icon: "mail" as const,
  },
  {
    label: "Call Us",
    value: SUPPORT_PHONE,
    href: `tel:${SUPPORT_PHONE.replace(/\s+/g, "")}`,
    icon: "phone" as const,
  },
  {
    label: "Our Office",
    value: OFFICE_ADDRESS,
    href: "https://maps.google.com/?q=Wuye,+Abuja,+Nigeria",
    icon: "pin" as const,
  },
];

function ContactIcon({ type }: { type: "mail" | "phone" | "pin" }) {
  if (type === "mail") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 7.5 12 13l8-5.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="3.5"
          y="5.5"
          width="17"
          height="13"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  if (type === "phone") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M8.5 4.5h3l1.2 3.2-1.8 1.2a12.5 12.5 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.7a2 2 0 0 1 2-2.2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s6.5-5.2 6.5-10.2A6.5 6.5 0 0 0 12 4.3a6.5 6.5 0 0 0-6.5 6.5C5.5 15.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="10.8" r="2.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  function onSubscribe(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      "GredoEx updates",
    )}&body=${encodeURIComponent(`Please add ${trimmed} to updates.`)}`;
  }

  return (
    <footer className="bg-[#050a18] text-white">
      {/* Contact strip */}
      <div
        id="contact"
        className="scroll-mt-24 border-b border-white/8 px-4 py-10 md:px-8 md:py-12"
      >
        <div className="mx-auto grid max-w-[1200px] gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CONTACT.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.icon === "pin" ? "_blank" : undefined}
              rel={item.icon === "pin" ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/8 text-white ring-1 ring-white/10 transition group-hover:bg-gx-green/15 group-hover:text-gx-green group-hover:ring-gx-green/30">
                <ContactIcon type={item.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-white/45">{item.label}</span>
                <span className="mt-1 block break-words font-display text-base font-semibold tracking-tight text-white transition group-hover:text-gx-green sm:text-lg md:text-xl">
                  {item.value}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="px-4 pt-12 md:px-8 md:pt-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.85fr_0.85fr_0.85fr] lg:gap-8">
            {/* CTA */}
            <div>
              <h2 className="max-w-[16ch] font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Start moving money with GredoEx
              </h2>
              <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-white/50">
                Download the app for fiat, crypto, bills, gift cards, and
                multi-currency transfers — built for how you actually pay.
              </p>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gx-green px-6 py-3 font-display text-sm font-semibold text-[#003318] transition hover:brightness-105"
              >
                <GooglePlayIcon className="h-4 w-4" />
                Download app
              </a>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Main pages
              </h3>
              <ul className="mt-5 space-y-2.5">
                {MAIN_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-white/50 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Product
              </h3>
              <ul className="mt-5 space-y-2.5">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-white/50 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Company
              </h3>
              <ul className="mt-5 space-y-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-white/50 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter card */}
          <div className="mt-14 overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:rounded-[28px] sm:p-8 md:mt-16">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[#0a0e17] sm:text-2xl">
                  Stay tuned for more updates
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-black/50">
                  Receive the latest news and product updates from GredoEx.
                </p>
              </div>
              <form
                onSubmit={onSubscribe}
                className="flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:items-center"
              >
                <label className="sr-only" htmlFor="footer-email">
                  Email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-12 flex-1 rounded-full border-0 bg-[#eef1f6] px-5 text-sm text-[#0a0e17] outline-none ring-1 ring-black/5 placeholder:text-black/35 focus:ring-2 focus:ring-gx-green/50"
                />
                <button
                  type="submit"
                  className="h-12 w-full shrink-0 rounded-full bg-gx-green px-6 font-display text-sm font-semibold text-[#003318] transition hover:brightness-105 sm:w-auto"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Legal / company */}
          <div className="mt-10 space-y-4 border-t border-white/8 pt-8">
            <p className="max-w-3xl text-xs leading-relaxed text-white/35 sm:text-[13px]">
              {COMPANY_LINE} Support:{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-white/55 transition hover:text-white"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
            <p className="max-w-3xl text-xs leading-relaxed text-white/30 sm:text-[13px]">
              {CRYPTO_RISK_NOTE}{" "}
              <a href="/terms#crypto-risk" className="text-white/50 underline-offset-2 hover:underline">
                Read the risk disclosure
              </a>
              .
            </p>
          </div>

          {/* Bottom bar */}
          <div className="mt-6 flex flex-col gap-4 border-t border-white/8 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Image
                src="/logo-white.png"
                alt="GredoEx"
                width={120}
                height={32}
                className="h-7 w-auto"
              />
              <p className="text-xs text-white/40 sm:text-sm">
                Copyright © {year} GredoEx · A Gredo Group product
              </p>
            </div>
            <div className="flex flex-wrap gap-5 text-xs text-white/40 sm:text-sm">
              <a href="/help" className="transition hover:text-white">
                Help center
              </a>
              <a href="/privacy-policy" className="transition hover:text-white">
                Privacy
              </a>
              <a href="/terms" className="transition hover:text-white">
                Terms
              </a>
              <a href="/delete-account" className="transition hover:text-white">
                Delete account
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-white"
              >
                <GooglePlayIcon className="h-3.5 w-3.5" />
                Google Play
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
