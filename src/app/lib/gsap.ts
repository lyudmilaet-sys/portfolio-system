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
 * Two ways the site moves, by the visitor’s system setting (CLAUDE.md, «Зменшити рух»). Every animation goes inside
 * gsap.matchMedia().add(motionModes, (context) => …) and reads context.conditions.calm:
 * - full — «reduce motion» is off: elements rise into place, titles come word by word, lines draw, photos open
 *   and drift;
 * - calm — «reduce motion» is on: nothing moves, shifts or scales; each element only fades in where it already is,
 *   in the same order and timing.
 */
export const motionModes = {
  full: "(prefers-reduced-motion: no-preference)",
  calm: "(prefers-reduced-motion: reduce)",
};

/** context.conditions of gsap.matchMedia().add(motionModes, …). */
export type MotionMode = { full?: boolean; calm?: boolean };

/**
 * The site's motion, shared by every animation: restrained, short, easing out at the end.
 * duration — one element (seconds); ease — how it slows down; shift — how far it rises into place (px).
 */
export const motion = {
  duration: 0.6,
  ease: "power3.out",
  shift: 24,
} as const;

/**
 * Appearing on scroll (src/components/motion/ScrollReveal.tsx): clearly visible, each appearance 0.5–0.8 s.
 * duration — one element (seconds); shift — how far it rises (px); stagger — the pause between elements that
 * come into view together (list rows, cards); start — when it starts: its top reaches 88% of the window height;
 * parallax — how far a photo drifts inside its frame while scrolling past (% of its height, each way).
 */
export const reveal = {
  duration: 0.7,
  ease: "power3.out",
  shift: 48,
  stagger: 0.12,
  // Case cards of a grid, one after another (data-reveal="sequence"): a clearly visible step between cards.
  sequence: 0.2,
  start: "top 88%",
  parallax: 5,
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
