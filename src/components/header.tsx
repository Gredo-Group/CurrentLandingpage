"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { PLAY_STORE_URL } from "@/lib/site";
import { cn } from "@/lib/cn";
import { GooglePlayIcon } from "@/components/google-play-icon";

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
  { href: "/terms", label: "Terms of use" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const companyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  function closeMenu() {
    setOpen(false);
    setMobileCompanyOpen(false);
  }

  const mobileDrawer =
    mounted && open
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <button
              type="button"
              aria-label="Close menu overlay"
              className="absolute inset-0 bg-black/35"
              onClick={closeMenu}
            />
            <div className="absolute inset-x-0 top-0 flex max-h-[min(100dvh,720px)] flex-col overflow-hidden rounded-b-[28px] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.28)]">
              <div className="flex items-center justify-between gap-3 border-b border-gx-border px-4 py-3.5 sm:px-5">
                <Link href="/#home" className="flex min-w-0 items-center gap-2" onClick={closeMenu}>
                  <Image
                    src="/logo-dark.png"
                    alt="GredoEx"
                    width={128}
                    height={36}
                    className="h-7 w-auto sm:h-8"
                  />
                </Link>
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-full border border-gx-border bg-white"
                  aria-label="Close menu"
                  onClick={closeMenu}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
                <nav className="flex flex-col gap-0.5">
                  {LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-xl px-3 py-3.5 font-display text-base font-medium text-black"
                      onClick={closeMenu}
                    >
                      {link.label}
                    </Link>
                  ))}

                  <button
                    type="button"
                    onClick={() => setMobileCompanyOpen((v) => !v)}
                    className="flex items-center justify-between rounded-xl px-3 py-3.5 font-display text-base font-medium text-black"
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
                          onClick={closeMenu}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </nav>

                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 mb-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3.5 text-center font-display text-sm font-semibold text-white"
                  onClick={closeMenu}
                >
                  <GooglePlayIcon className="h-4 w-4" />
                  Get on Google Play
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="border-b border-transparent bg-gx-bg/90 backdrop-blur-md">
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
                className="hidden items-center gap-2 rounded-full bg-black px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-black/85 lg:inline-flex"
              >
                <GooglePlayIcon className="h-4 w-4" />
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
        </div>
      </header>
      {mobileDrawer}
    </>
  );
}
