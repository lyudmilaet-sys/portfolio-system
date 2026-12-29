"use client";

import { useRef, type ReactNode } from "react";
import { gsap, motion, motionModes, SplitText, useGSAP, type MotionMode } from "@/app/lib/gsap";
import { openedTo, shown, withoutCssTransitions } from "./shared";

/**
 * First screen of a page appears in order when the page opens (CLAUDE.md, «Анімації»):
 * label → title word by word → text → buttons; the photo opens from top to bottom alongside.
 * The whole entrance ends within 1.5 s.
 *
 * The section stays a server component: it wraps itself in <IntroReveal> and marks its parts with
 * data-intro="label" | "title" | "text" | "actions" | "media". A missing part is simply skipped.
 *
 * With «reduce motion» (motionModes.calm) the same order and timing, but every part only fades in where it is:
 * no rise, the title as a whole, the photo fades instead of opening.
 *
 * No flash before the animation: globals.css hides [data-intro] from the first paint (only when scripts run, also
 * with «reduce motion») and shows it after 1 s anyway, in case the script is late (a slow phone). If the parts are already
 * visible when this runs (the 1 s fallback came first), nothing moves.
 */

// Start of each part on the timeline (seconds). Last part (buttons) ends near 1.3 s, under the 1.5 s limit.
const at = { label: 0, title: 0.1, text: 0.45, actions: 0.6, media: 0.15 };
// Words of the title and the buttons follow each other within this much time in total.
const wordsSpread = 0.4;
const actionsGap = 0.08;
// The photo opens a little slower than text appears, so it reads as one calm movement.
const mediaDuration = 1.1;

export function IntroReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const parts = gsap.utils.toArray<HTMLElement>("[data-intro]", root.current);
      if (parts.length === 0) return;

      // Already shown (the CSS fallback came first): leave the page as it is.
      if (getComputedStyle(parts[0]).visibility === "visible") return;

      const mm = gsap.matchMedia();
      mm.add(motionModes, (context) => {
        const { calm } = context.conditions as MotionMode;
        // How far a part rises into place: none with «reduce motion».
        const rise = (px: number) => (calm ? 0 : px);
        const find = (role: string) => parts.filter((part) => part.dataset.intro === role);
        // Plays on every visit, also on return to a page Next.js kept in memory: together with the page crossfade.
        const tl = gsap.timeline({ defaults: { duration: motion.duration, ease: motion.ease } });

        // The wrappers become visible at once; what is inside starts transparent, so nothing flashes.
        gsap.set(parts, { visibility: "visible" });

        const labels = find("label");
        if (labels.length) tl.fromTo(labels, { opacity: 0, y: rise(motion.shift / 2) }, shown, at.label);

        find("title").forEach((title) => {
          if (calm) {
            tl.fromTo(title, { opacity: 0 }, { opacity: 1, duration: motion.duration + wordsSpread }, at.title);
            return;
          }
          // Words keep the copper highlight spans; screen readers get the whole title (aria-label) meanwhile.
          const split = SplitText.create(title, { type: "words" });
          tl.fromTo(
            split.words,
            { opacity: 0, y: motion.shift },
            { ...shown, stagger: { amount: wordsSpread } },
            at.title,
          );
          tl.call(() => split.revert(), undefined, ">");
        });

        const texts = find("text");
        if (texts.length) tl.fromTo(texts, { opacity: 0, y: rise(motion.shift / 2) }, shown, at.text);

        find("actions").forEach((group) => {
          const buttons = Array.from(group.children);
          const restore = withoutCssTransitions(buttons);
          tl.fromTo(
            buttons,
            { opacity: 0, y: rise(motion.shift / 2) },
            { ...shown, stagger: actionsGap, onComplete: restore },
            at.actions,
          );
        });

        const media = find("media");
        if (media.length && calm) {
          tl.fromTo(media, { opacity: 0 }, { opacity: 1, duration: mediaDuration, ease: "power1.out" }, at.media);
        } else if (media.length) {
          // Opens from the top edge down; the rounded corners (rounded-card) stay round throughout.
          tl.fromTo(
            media,
            { clipPath: openedTo("100%") },
            {
              clipPath: openedTo("0%"),
              duration: mediaDuration,
              ease: "power2.inOut",
              clearProps: "clipPath",
            },
            at.media,
          );
        }
      });
    },
    { scope: root },
  );

  // display: contents — the wrapper adds no box, so the section's layout is unchanged.
  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
