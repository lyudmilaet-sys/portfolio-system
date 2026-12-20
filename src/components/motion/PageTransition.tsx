"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

/**
 * Starts the crossfade between pages (CLAUDE.md, «Перехід між сторінками»). On every change of address React
 * swaps this empty marker, and that is what makes the browser run a view transition. The marker itself is not
 * shown (globals.css); what fades is the whole screen at once (the root snapshot): what was on screen fades out,
 * the new page fades in where it stands. No part of the page moves on its own, so nothing jumps.
 */
export function PageTransition() {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page-marker" exit="page-marker" default="none">
      <span aria-hidden="true" className="sr-only" />
    </ViewTransition>
  );
}
