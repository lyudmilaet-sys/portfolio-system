import { gsap } from "@/app/lib/gsap";

/**
 * Shared by the animation components (IntroReveal, ScrollReveal).
 */

/** Where every entrance ends: fully visible, in place. Given explicitly, never read from the page. */
export const shown = { opacity: 1, y: 0 };

/**
 * Buttons and cards have CSS transitions for hover and press (Tailwind `transition`). While GSAP brings an element
 * in, such a transition would smooth each of its steps, and an entrance could read a half-way value and stop there
 * (the CTA buttons stayed invisible). So the CSS transition is off while the element enters; the returned function
 * puts it back.
 *
 * It also removes what GSAP left on the element for the rise: inline `transform` and `translate / rotate / scale: none`.
 * Those would override the button's own press (`motion-safe:active:scale-97`), so the first-screen buttons didn't
 * shrink when pressed. The entrance has ended in place by then, so nothing moves.
 */
export function withoutCssTransitions(targets: Element[]) {
  gsap.set(targets, { transition: "none" });
  return () => void gsap.set(targets, { clearProps: "transition,transform,translate,rotate,scale" });
}

/** The card corner radius (rounded-card token), so a photo opening with clip-path keeps its rounded corners. */
export function cardRadius() {
  return getComputedStyle(document.documentElement).getPropertyValue("--radius-card").trim();
}

/** clip-path of a photo opened from the top edge down to `bottom` (100% = closed, 0% = open). */
export function openedTo(bottom: string) {
  return `inset(0% 0% ${bottom} 0% round ${cardRadius()})`;
}
