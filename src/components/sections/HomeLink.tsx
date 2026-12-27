"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

/**
 * Link to the home page for the footer. From other pages it is an ordinary link; on the home page itself
 * next/link stays where it is, so the click brings the visitor back to the top.
 */
export function HomeLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  function toTop(event: MouseEvent) {
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (!opensElsewhere && window.location.pathname === href) window.scrollTo(0, 0);
  }
  return (
    <Link href={href} onClick={toTop} className={className}>
      {children}
    </Link>
  );
}
