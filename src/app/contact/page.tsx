"use client";

import { FormEvent, useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SubpageHero } from "@/components/subpage-hero";
import {
  OFFICE_ADDRESS,
  SUPPORT_EMAIL,
  SUPPORT_PHONE,
} from "@/lib/site";

const CHANNELS = [
  {
    label: "Write to us",
    value: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    label: "Call Us",
    value: SUPPORT_PHONE,
    href: `tel:${SUPPORT_PHONE.replace(/\s+/g, "")}`,
  },
  {
    label: "Our Office",
    value: OFFICE_ADDRESS,
    href: "https://maps.google.com/?q=Wuye,+Abuja,+Nigeria",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      "",
      message.trim(),
    ].join("\n");
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      "GredoEx contact",
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main>
      <Header />
      <SubpageHero
        badge="Company"
        title="Contact"
        titleAccent="us"
        lead="Questions about the app, partnerships, or support — we’re here in Abuja and online."
      />

      <section className="bg-gx-bg px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto grid max-w-[1000px] gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-3">
            {CHANNELS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Our Office" ? "_blank" : undefined}
                rel={
                  item.label === "Our Office" ? "noopener noreferrer" : undefined
                }
                className="block rounded-2xl border border-gx-border bg-white p-5 transition hover:border-black/20"
              >
                <p className="text-sm text-gx-muted">{item.label}</p>
                <p className="mt-1 break-words font-display text-base font-semibold text-black sm:text-lg">
                  {item.value}
                </p>
              </a>
            ))}
          </div>

          <div className="rounded-[28px] border border-gx-border bg-white p-6 md:p-8">
            <h2 className="font-display text-2xl font-semibold text-black">
              Send a message
            </h2>
            <p className="mt-2 text-sm text-black/55">
              We’ll reply from {SUPPORT_EMAIL}.
            </p>
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="contact-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 w-full rounded-xl border border-gx-border bg-[#f4f6fa] px-4 text-sm outline-none focus:ring-2 focus:ring-gx-green/20"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-xl border border-gx-border bg-[#f4f6fa] px-4 text-sm outline-none focus:ring-2 focus:ring-gx-green/20"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-gx-border bg-[#f4f6fa] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-gx-green/20"
                />
              </div>
              <button
                type="submit"
                className="min-h-12 w-full rounded-full bg-gx-green px-6 py-3 font-display text-sm font-semibold text-[#003318] sm:w-auto"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
