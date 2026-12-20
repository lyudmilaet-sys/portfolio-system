/**
 * The one place GSAP is set up (docs: CLAUDE.md, «Анімації»).
 *
 * Animation components import gsap, its plugins and useGSAP from here, never straight from "gsap",
 * so the plugins are always registered once before use. Import this file only from client components
 * ("use client", src/components/motion/); GSAP runs in the browser, never during server rendering.
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

/**
 * Motion only for visitors who have not asked their system to reduce it. Every animation goes inside
 * gsap.matchMedia().add(motionAllowed, …), so with «reduce motion» on, the page shows everything at once.
 */
export const motionAllowed = "(prefers-reduced-motion: no-preference)";

/**
 * The site's motion, shared by every animation: restrained, short, easing out at the end.
 * duration — one element (seconds); ease — how it slows down; shift — how far it rises into place (px).
 */
export const motion = {
  duration: 0.6,
  ease: "power3.out",
  shift: 24,
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
