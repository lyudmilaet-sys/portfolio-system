/**
 * Shared by the animation components (IntroReveal, ScrollReveal).
 */

/** The card corner radius (rounded-card token), so a photo opening with clip-path keeps its rounded corners. */
export function cardRadius() {
  return getComputedStyle(document.documentElement).getPropertyValue("--radius-card").trim();
}

/** clip-path of a photo opened from the top edge down to `bottom` (100% = closed, 0% = open). */
export function openedTo(bottom: string) {
  return `inset(0% 0% ${bottom} 0% round ${cardRadius()})`;
}
