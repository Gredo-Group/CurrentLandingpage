"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/site";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: "/#home", label: "Home" },
  { href: "/#product", label: "Product" },
  { href: "/#global", label: "Global" },
  { href: "/#gift-cards", label: "Gift cards" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/help", label: "Help center" },
  { href: "/privacy-policy", label: "Privacy policy" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const companyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(e: PointerEvent) {
      if (!companyRef.current?.contains(e.target as Node)) {
        setCompanyOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setCompanyOpen(false);
      setOpen(false);
      setMobileCompanyOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__gredoLenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__gredoLenis?.start();
    };
    // Lenis is typed on Window in smooth-scroll.tsx
  }, [open]);

  useEffect(() => {
    function onResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setOpen(false);
        setMobileCompanyOpen(false);
      }
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-gx-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-3.5 sm:px-5 md:px-8 md:py-4">
        <Link href="/#home" className="flex min-w-0 shrink items-center gap-2">
          <Image
            src="/logo-dark.png"
            alt="GredoEx"
            width={128}
            height={36}
            className="h-7 w-auto sm:h-8"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-[15px] font-medium text-black/80 transition hover:text-black"
            >
              {link.label}
            </Link>
          ))}

          <div ref={companyRef} className="relative">
            <button
              type="button"
              aria-expanded={companyOpen}
              aria-haspopup="menu"
              onClick={() => setCompanyOpen((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1 font-display text-[15px] font-medium transition",
                companyOpen ? "text-black" : "text-black/80 hover:text-black",
              )}
            >
              Company
              <ChevronDown
                size={15}
                className={cn(
                  "opacity-60 transition-transform duration-200",
                  companyOpen && "rotate-180",
                )}
              />
            </button>

            <div
              role="menu"
              className={cn(
                "absolute left-1/2 top-[calc(100%+10px)] z-50 w-[220px] -translate-x-1/2 origin-top rounded-2xl border border-black/[0.06] bg-white p-1.5 shadow-[0_18px_50px_rgba(15,23,42,0.14)] transition duration-200",
                companyOpen
                  ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0",
              )}
            >
              {COMPANY_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  role="menuitem"
                  onClick={() => setCompanyOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 font-display text-[14px] font-medium text-black/75 transition hover:bg-[#f4f6fa] hover:text-black"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-black px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-black/85 lg:inline-flex"
          >
            Get on Google Play
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-gx-border bg-white lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-x-0 bottom-0 top-[60px] z-40 overflow-y-auto overscroll-contain border-t border-gx-border bg-white sm:top-[68px] lg:hidden">
          <div className="flex min-h-full flex-col gap-1 px-4 py-5 sm:px-5">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 font-display text-base font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setMobileCompanyOpen((v) => !v)}
              className="flex items-center justify-between rounded-xl px-3 py-3 font-display text-base font-medium"
            >
              Company
              <ChevronDown
                size={16}
                className={cn(
                  "opacity-50 transition-transform",
                  mobileCompanyOpen && "rotate-180",
                )}
              />
            </button>
            {mobileCompanyOpen ? (
              <div className="mb-1 ml-3 space-y-0.5 border-l border-gx-border pl-3">
                {COMPANY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-lg px-2 py-2.5 text-[15px] font-medium text-black/70"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-full bg-black px-5 py-3.5 text-center font-display text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Get on Google Play
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
