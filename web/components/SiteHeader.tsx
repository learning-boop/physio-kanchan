"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingHref, nav } from "@/lib/site";

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap font-display text-[1.2rem] tracking-[-0.01em] sm:text-[1.45rem]">
      <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden="true">
        <rect width="34" height="34" rx="11" className="fill-teal" />
        <path d="M17 9v16M9 17h16" className="stroke-butter" strokeWidth="3.4" strokeLinecap="round" />
      </svg>
      Physio-Kanchan
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-500 ${scrolled || open ? "bg-paper shadow-[0_1px_0_var(--color-line)]" : "bg-paper"}`}>
      <div className="flex h-[76px] items-center justify-between gap-3 px-4 sm:px-5 lg:px-9">
        <Link href="/#home" onClick={() => setOpen(false)} aria-label="Physio-Kanchan, home"><Logo /></Link>
        <nav aria-label="Main" className="hidden min-[1140px]:block">
          <ul className="flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="group block whitespace-nowrap px-4 py-3 font-medium">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1.5px] bg-[0_100%] bg-no-repeat pb-1 transition-[background-size] duration-400 group-hover:bg-[length:100%_1.5px]">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href={bookingHref} onClick={() => setOpen(false)} className="btn btn-solid min-h-12! px-5! max-lg:text-[0.95rem]">
            <span className="sm:hidden">Book</span><span className="max-sm:hidden">Book an Appointment</span>
          </Link>
          <button type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="relative size-12 rounded-full bg-mint min-[1140px]:hidden">
            <span className={`absolute left-3.5 right-3.5 h-[1.75px] rounded bg-ink transition-all duration-300 ${open ? "top-[23px] rotate-45" : "top-[19px]"}`} />
            <span className={`absolute left-3.5 right-3.5 h-[1.75px] rounded bg-ink transition-all duration-300 ${open ? "top-[23px] -rotate-45" : "top-[27px]"}`} />
          </button>
        </div>
      </div>
      <nav id="menu" aria-label="Menu" hidden={!open} className="absolute inset-x-0 top-full bg-paper px-5 pb-6 shadow-[0_24px_40px_-24px_#16302c55] min-[1140px]:hidden">
        <ul>
          {nav.map((item) => (
            <li key={item.href} className="border-t border-line">
              <Link href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl">{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
