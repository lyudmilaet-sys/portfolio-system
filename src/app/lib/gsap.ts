/**
 * The one place GSAP is set up (docs: CLAUDE.md, «Анімації»).
 *
 * Animation components import gsap, ScrollTrigger and useGSAP from here, never straight from "gsap",
 * so the plugins are always registered once before use. Import this file only from client components
 * ("use client", src/components/motion/); GSAP runs in the browser, never during server rendering.
 */
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

/**
 * Motion only for visitors who have not asked their system to reduce it. Every animation goes inside
 * gsap.matchMedia().add(motionAllowed, …), so with «reduce motion» on, the page shows everything at once.
 */
export const motionAllowed = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
