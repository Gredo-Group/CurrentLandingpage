import Link from "next/link";
import { cn } from "@/lib/cn";

export function SubpageHero({
  badge,
  title,
  titleAccent,
  lead,
  meta,
  className,
}: {
  badge: string;
  title: string;
  titleAccent?: string;
  lead?: string;
  meta?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#050a18] px-4 pb-12 pt-10 sm:pb-14 sm:pt-12 md:px-8 md:pb-16 md:pt-16",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%, rgba(19,220,102,0.18), transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-[760px] text-center">
        <Link
          href="/"
          className="font-display text-sm font-medium text-white/45 transition hover:text-white"
        >
          ← Back to home
        </Link>
        <p className="mt-5 inline-flex rounded-full border border-gx-green/30 bg-gx-green/10 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-gx-green sm:mt-6">
          {badge}
        </p>
        <h1 className="mt-4 font-display text-[clamp(1.75rem,6vw,3rem)] font-semibold tracking-tight text-white">
          {title}
          {titleAccent ? (
            <>
              {" "}
              <span className="text-gx-green">{titleAccent}</span>
            </>
          ) : null}
        </h1>
        {lead ? (
          <p className="mx-auto mt-4 max-w-[48ch] px-1 text-[15px] leading-relaxed text-white/65 md:text-base">
            {lead}
          </p>
        ) : null}
        {meta ? (
          <p className="mt-3 text-sm text-white/40">{meta}</p>
        ) : null}
      </div>
    </section>
  );
}
