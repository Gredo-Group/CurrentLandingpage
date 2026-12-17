"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/site";

const ITEMS = [
  {
    q: "How do I fund my wallet?",
    a: "After verification you get a virtual account. Transfer from your bank — funds credit to your GredoEx fiat wallet.",
  },
  {
    q: "What bills can I pay?",
    a: "Airtime, mobile data, electricity, cable TV, and betting top-ups — paid from your fiat balance in the app.",
  },
  {
    q: "Can I buy and sell crypto?",
    a: "Yes. Deposit, withdraw, buy, sell, and swap supported assets, then convert to local currency when you need cash.",
  },
  {
    q: "Is GredoEx on iOS?",
    a: "GredoEx is available on Google Play for Android today. iOS will be announced when the App Store listing goes live.",
  },
  {
    q: "How do I get help?",
    a: `Email ${SUPPORT_EMAIL} or call ${SUPPORT_PHONE}.`,
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-4 py-10 md:px-6 md:py-16">
      <div className="mx-auto max-w-[760px]">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full border border-gx-border bg-white px-3 py-1 font-display text-xs font-medium text-gx-muted">
            Help center
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-5xl">
            Get every answer from here
          </h2>
        </div>

        <div className="space-y-3">
          {ITEMS.map((item, index) => {
            const isOpen = open === index;
            return (
              <div
                key={item.q}
                className={cn(
                  "overflow-hidden rounded-[20px] border bg-white transition",
                  isOpen ? "border-black/15 shadow-sm" : "border-gx-border",
                )}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-[15px] font-semibold md:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={cn("shrink-0 transition", isOpen && "rotate-180")}
                  />
                </button>
                {isOpen ? (
                  <p className="px-5 pb-5 text-sm leading-relaxed text-gx-muted">{item.a}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
