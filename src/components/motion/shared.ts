/**
 * Shared by the animation components (IntroReveal, ScrollReveal).
 */

/**
 * Elements that have already appeared. Each one appears once: Next.js keeps a page the visitor left in memory
 * (hidden) and shows it again on return, and its animations are then set up anew. Anything in here is simply
 * shown, without moving again. Kept until the page is reloaded.
 */
export const revealed = new WeakSet<Element>();

/** The card corner radius (rounded-card token), so a photo opening with clip-path keeps its rounded corners. */
export function cardRadius() {
  return getComputedStyle(document.documentElement).getPropertyValue("--radius-card").trim();
}

/** clip-path of a photo opened from the top edge down to `bottom` (100% = closed, 0% = open). */
export function openedTo(bottom: string) {
  return `inset(0% 0% ${bottom} 0% round ${cardRadius()})`;
}
