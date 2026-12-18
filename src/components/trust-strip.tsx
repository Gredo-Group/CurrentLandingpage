import Link from "next/link";

const ITEMS = [
  {
    title: "KYC verification",
    body: "Identity checks where required before higher limits.",
  },
  {
    title: "PIN protection",
    body: "Sensitive actions need your account PIN to unlock.",
  },
  {
    title: "Human support",
    body: "Reach us when something needs a person — not a bot loop.",
  },
] as const;

/** Homepage credibility strip — claims we can stand behind. */
export function TrustStrip() {
  return (
    <section
      id="trust"
      className="border-y border-gx-border bg-white px-4 py-10 md:px-6 md:py-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-gx-muted">
              Built for trust
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.35rem,3.5vw,1.85rem)] font-semibold tracking-tight text-black">
              KYC · PIN · Support — the basics money apps owe you
            </h2>
          </div>
          <Link
            href="/about#trust"
            className="shrink-0 font-display text-sm font-semibold text-black/70 underline-offset-4 transition hover:text-black hover:underline"
          >
            How we think about security
          </Link>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {ITEMS.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-gx-border bg-[#f7f8fa] px-5 py-5"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-gx-green/15 text-xs font-bold text-[#0a5c32]">
                  ✓
                </span>
                <p className="font-display text-sm font-semibold text-black">
                  {item.title}
                </p>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-black/55">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
