import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PLAY_STORE_URL } from "@/lib/site";
import { GooglePlayIcon } from "@/components/google-play-icon";

export default function NotFound() {
  return (
    <main>
      <Header />
      <section className="relative overflow-hidden bg-[#050a18] px-4 py-24 md:px-8 md:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 30%, rgba(19,220,102,0.16), transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-[640px] text-center">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gx-green">
            404
          </p>
          <h1 className="mt-4 font-display text-[clamp(1.85rem,6vw,3.75rem)] font-semibold tracking-tight text-white">
            Page not found
          </h1>
          <p className="mx-auto mt-4 max-w-[40ch] text-[15px] leading-relaxed text-white/55 md:text-base">
            That route doesn’t exist — or it moved. Head home, or jump into the
            app while we tidy the map.
          </p>
          <div className="mt-8 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gx-green px-6 py-3 font-display text-sm font-semibold text-[#003318] transition hover:brightness-105"
            >
              Back to home
            </Link>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-display text-sm font-semibold text-white transition hover:bg-white/5"
            >
              <GooglePlayIcon className="h-4 w-4" />
              Get the app
            </a>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-5 text-sm text-white/40">
            <Link href="/about" className="transition hover:text-white">
              About
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
            <Link href="/help" className="transition hover:text-white">
              Help center
            </Link>
            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
