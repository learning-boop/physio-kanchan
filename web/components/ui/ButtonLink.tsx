"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  href: string;
  children: React.ReactNode;
  look?: "solid" | "plain" | "light";
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
};

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" width="14" height="14" fill="none" aria-hidden="true" className={className}>
      <path d="M2.5 11.5l9-9M4.5 2.5h7v7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ButtonLink({ href, children, look = "solid", arrow, magnetic, className = "" }: Props) {
  const box = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = box.current;
    if (!magnetic || !el || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.16);
      y((e.clientY - r.top - r.height / 2) * 0.24);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, { scope: box });

  return (
    <span ref={box} className={`inline-block ${className}`}>
      <Link href={href} className={`btn btn-${look} w-full justify-center`}>
        {children}
        {arrow && <Arrow />}
      </Link>
    </span>
  );
}
