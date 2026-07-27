"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border border-black/5 bg-white/80 py-2 pl-2 pr-3 shadow-[0_8px_30px_rgba(46,65,99,0.12)] backdrop-blur-md">
        <Link href="#top" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl bg-brand-cream/80 blur-md"
            />
            <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white ring-1 ring-black/5">
              <Image src="/logo.svg" alt="FeedCraft logo" width={26} height={26} priority />
            </span>
          </span>
          <span className="text-lg font-semibold tracking-tight whitespace-nowrap text-brand-navy">
            Feed<span className="text-brand-tan">Craft</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="#contact"
            className="rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-dark"
          >
            Free Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-black/5 lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        {open && (
          <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-3xl border border-black/5 bg-white/95 p-3 shadow-xl backdrop-blur-md lg:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-brand-navy"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 rounded-full bg-brand-navy px-5 py-2.5 text-center text-sm font-semibold text-white"
              >
                Free Consultation
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
