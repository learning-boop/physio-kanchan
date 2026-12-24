import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export const MOTION = "(prefers-reduced-motion: no-preference)";
/** Keep these in step with the "stage", "reel" and "cinema" variants in globals.css */
export const STAGE = `(min-width: 1000px) and (min-aspect-ratio: 5/4) and ${MOTION}`;
export const REEL = `(max-aspect-ratio: 1/1) and (min-device-height: 740px) and ${MOTION}`;

export { gsap, ScrollTrigger, SplitText, useGSAP };
