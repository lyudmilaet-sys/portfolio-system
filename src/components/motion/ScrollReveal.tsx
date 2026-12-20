"use client";

import { useRef, type ReactNode } from "react";
import { gsap, motionAllowed, reveal, ScrollTrigger, SplitText, useGSAP } from "@/app/lib/gsap";
import { openedTo, revealed } from "./shared";

/**
 * Everything below the first screen appears as it scrolls into view, element by element, not section by section
 * (CLAUDE.md, «Анімації»). Wraps a whole page (src/app/_views/views.tsx); the sections only mark their parts:
 *
 * - data-reveal="title" — a heading, word by word (copper phrases stay copper);
 * - data-reveal="text" — a paragraph, link or small block: rises and fades in;
 * - data-reveal="block" — a card or panel as a whole: the same, as one piece;
 * - data-reveal="items" — a list or grid: each row / card comes out as it reaches the window, those that arrive
 *   together one after another;
 * - data-reveal="sequence" — a grid of case cards (home, /work, More work): when the grid comes into view, all its
 *   cards come out one after another (reveal.sequence apart), the whole grid in one go;
 * - data-reveal="line" — a divider (a 1 px `bg-line` element): drawn from left to right;
 * - data-reveal="media" — a photo frame: opens from the top edge down.
 * - data-parallax — the image inside a photo frame: drifts a little against the scroll, the whole time it is in view.
 *
 * Each element appears once (shared.ts, `revealed`): on return to a page everything already seen stays in place.
 * Elements that come into view together follow each other with a short pause (reveal.stagger).
 * No flash: globals.css hides [data-reveal] from the first paint, as for the first screen, and shows it after 3 s
 * if the script never arrives. With «reduce motion» nothing is hidden and nothing moves.
 */

type Play = (delay: number) => void;

export function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const mm = gsap.matchMedia();

      mm.add(motionAllowed, () => {
        const defaults = { duration: reveal.duration, ease: reveal.ease, paused: true };
        const plays = new Map<Element, Play>();

        // Prepares one element: puts it in its «before» state now and returns how to bring it in later.
        // The element counts as seen once its tween really starts, not when its trigger fires: in development React
        // runs this setup twice and reverts the first run at once, and that run must not use up the element.
        const prepare = (el: HTMLElement, role: string): Play => {
          const onStart = () => void revealed.add(el);
          if (role === "title") {
            const split = SplitText.create(el, { type: "words" });
            const tween = gsap.from(split.words, {
              ...defaults,
              onStart,
              opacity: 0,
              y: reveal.shift,
              stagger: { amount: 0.3 },
              onComplete: () => split.revert(),
            });
            return (delay) => tween.delay(delay).restart(true);
          }
          if (role === "line") {
            const tween = gsap.fromTo(
              el,
              { scaleX: 0, transformOrigin: "left center" },
              { ...defaults, onStart, scaleX: 1, duration: 0.8, ease: "power2.inOut" },
            );
            return (delay) => tween.delay(delay).restart(true);
          }
          if (role === "media") {
            const tween = gsap.fromTo(
              el,
              { clipPath: openedTo("100%") },
              {
                ...defaults,
                onStart,
                clipPath: openedTo("0%"),
                duration: 0.8,
                ease: "power2.inOut",
                clearProps: "clipPath",
              },
            );
            return (delay) => tween.delay(delay).restart(true);
          }
          // text, block, and each row / card of «items».
          const tween = gsap.from(el, { ...defaults, onStart, opacity: 0, y: reveal.shift });
          return (delay) => tween.delay(delay).restart(true);
        };

        gsap.utils.toArray<HTMLElement>("[data-reveal]", scope).forEach((part) => {
          const role = part.dataset.reveal ?? "text";
          // Shown by the 3 s CSS fallback before the script arrived: whatever is already on screen stays put.
          // (An inline visibility is ours, left from an earlier run of this effect, not the fallback.)
          const shownByFallback = !part.style.visibility && getComputedStyle(part).visibility === "visible";
          gsap.set(part, { visibility: "visible" });
          const seen = (el: Element) =>
            revealed.has(el) || (shownByFallback && el.getBoundingClientRect().top < window.innerHeight);

          // A grid of case cards: one trigger for the whole grid; as it comes into view, the cards follow
          // one another in reading order, also those still below the edge of the window.
          if (role === "sequence") {
            const cards = Array.from(part.children) as HTMLElement[];
            cards.filter(seen).forEach((card) => revealed.add(card));
            const waiting = cards.filter((card) => !revealed.has(card));
            if (waiting.length === 0) return;
            const cardPlays = waiting.map((card) => prepare(card, "item"));
            ScrollTrigger.create({
              trigger: part,
              start: reveal.start,
              once: true,
              onEnter: () => cardPlays.forEach((play, i) => play(i * reveal.sequence)),
            });
            return;
          }

          const elements = role === "items" ? (Array.from(part.children) as HTMLElement[]) : [part];
          elements.forEach((el) => {
            if (seen(el)) {
              revealed.add(el);
              return;
            }
            plays.set(el, prepare(el, role === "items" ? "item" : role));
          });
        });

        // One trigger per element; those that enter in the same moment are brought in one after another.
        if (plays.size > 0) {
          ScrollTrigger.batch([...plays.keys()], {
            start: reveal.start,
            once: true,
            onEnter: (batch) =>
              batch.forEach((el, i) => {
                // The queue is capped, so even a long list that enters at once is fully in within ~1.4 s.
                plays.get(el)?.(Math.min(i, 5) * reveal.stagger);
              }),
          });
        }

        // Photos drift inside their frame while they pass through the window; the frame (overflow-hidden) crops
        // the edges, so the image is scaled up just enough to never show a gap.
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -reveal.parallax, scale: 1 + (reveal.parallax * 2.4) / 100 },
            {
              yPercent: reveal.parallax,
              ease: "none",
              scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  // A plain block (its parent in SiteDocument is a plain block too, so the layout is unchanged). Not
  // display: contents: Next.js scrolls a newly opened page to its first element, and a wrapper without a box
  // looks «already on screen», so a page opened from the bottom of another (More work) stayed at the bottom.
  return (
    <div ref={root}>
      {children}
    </div>
  );
}
