import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";
import { textLinkClass } from "./links";

/**
 * Case page (/work/[slug]), #case-content: the case text from Keystatic, in the same order as in the admin.
 * Text sits in a readable column (`max-w-lead`); images keep their own width up to the content width. Every image gets
 * its real width and height from the file (src/app/lib/work.ts), so any proportion keeps its shape
 * and the page reserves its space before the image loads.
 */

function CaseHeading({ level, children }: { level: number; children: ReactNode }) {
  if (level <= 2) return <h2 className="max-w-lead pt-section-40 text-heading">{children}</h2>;
  return <h3 className="max-w-lead pt-4 text-lead font-semibold">{children}</h3>;
}

function CaseParagraph({ children }: { children: ReactNode }) {
  return <p className="max-w-lead text-body">{children}</p>;
}

function CaseList({ ordered, children }: { ordered?: boolean; children: ReactNode }) {
  const className = `flex max-w-lead flex-col gap-2 pl-6 text-body ${ordered ? "list-decimal" : "list-disc"}`;
  return ordered ? <ol className={className}>{children}</ol> : <ul className={className}>{children}</ul>;
}

function CaseStrong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold">{children}</strong>;
}

function CaseLink({ href, title, children }: { href: string; title?: string; children: ReactNode }) {
  return (
    <a href={href} title={title} className={`font-medium underline decoration-accent ${textLinkClass}`}>
      {children}
    </a>
  );
}

function CaseImage({ src, alt, title, width, height }: { src: string; alt: string; title?: string; width: number; height: number }) {
  return (
    <figure className="flex flex-col gap-3">
      {/* Natural size, never wider than the content: small images are not stretched, wide ones scale down.
          In draft preview the image comes straight from GitHub (a full https address) and loads as is. */}
      <Image
        src={src}
        unoptimized={src.startsWith("https://")}
        alt={alt}
        width={width}
        height={height}
        sizes={`(min-width: 1280px) ${Math.min(width, 1280)}px, 100vw`}
        className="h-auto max-w-full rounded-card bg-surface"
      />
      {title && <figcaption className="text-caption text-ink-muted">{title}</figcaption>}
    </figure>
  );
}

const components = { CaseHeading, CaseParagraph, CaseList, CaseStrong, CaseLink, CaseImage };

export function CaseContent({ content }: { content: RenderableTreeNode }) {
  return (
    <section id="case-content" aria-label="Case study" className="flex flex-col gap-6">
      {Markdoc.renderers.react(content, React, { components })}
    </section>
  );
}
