"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, MOTION, ScrollTrigger } from "@/lib/gsap";

/** Lenis on mouse and trackpad only. Touch keeps the phone's own scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia(MOTION).matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -88 } });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
