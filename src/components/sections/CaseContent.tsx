import Markdoc, { type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import React, { type ReactNode } from "react";
import { textLinkClass } from "./links";

/**
 * Case page (/work/[slug]), #case-content: the case text from Keystatic, in the same order as in the admin.
 * Text sits in a readable column (`max-w-lead`); images keep their own width up to the content width. In a case with
 * «Images open sections» each section (image, heading, text) is one block, from `lg` a zigzag of image and text. Every image gets
 * its real width and height from the file (src/app/lib/work.ts), so any proportion keeps its shape
 * and the page reserves its space before the image loads.
 */

// Never wider than `max-w-lead` (about 75 characters a line). `wide`: in a case whose sections open with an image,
// the text fills its column up to that width.
const textWidth = (wide?: boolean) => (wide ? "w-full max-w-lead" : "max-w-lead");

function CaseHeading({ level, wide, children }: { level: number; wide?: boolean; children: ReactNode }) {
  // Inside a section block (`wide`) the block's gap separates sections, so the heading needs no gap of its own.
  if (level <= 2)
    return (
      <h2 data-reveal="title" className={`${textWidth(wide)} text-heading ${wide ? "" : "pt-section-40"}`}>
        {children}
      </h2>
    );
  return (
    <h3 data-reveal="title" className={`${textWidth(wide)} pt-4 text-lead font-semibold`}>
      {children}
    </h3>
  );
}

function CaseParagraph({ wide, children }: { wide?: boolean; children: ReactNode }) {
  return (
    <p data-reveal="text" className={`${textWidth(wide)} text-body`}>
      {children}
    </p>
  );
}

function CaseList({ ordered, wide, children }: { ordered?: boolean; wide?: boolean; children: ReactNode }) {
  const className = `flex ${textWidth(wide)} flex-col gap-2 pl-6 text-body ${ordered ? "list-decimal" : "list-disc"}`;
  // Its points come out one after another on scroll (ScrollReveal).
  return ordered ? (
    <ol data-reveal="items" className={className}>
      {children}
    </ol>
  ) : (
    <ul data-reveal="items" className={className}>
      {children}
    </ul>
  );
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

function CaseImage({
  src,
  alt,
  title,
  width,
  height,
  first,
  inColumn,
}: {
  src: string;
  alt: string;
  title?: string;
  width: number;
  height: number;
  /** The first image of the case: it is on screen at once, so it loads at once (it is the page's largest paint). */
  first?: boolean;
  /** In the zigzag the image takes 3/5 of the content width from `lg`, so the browser picks a smaller file. */
  inColumn?: boolean;
}) {
  const sizes = inColumn
    ? `(min-width: 1280px) ${Math.min(width, 768)}px, (min-width: 1024px) 60vw, 100vw`
    : `(min-width: 1280px) ${Math.min(width, 1280)}px, 100vw`;
  return (
    <figure className="flex flex-col gap-3">
      {/* The frame opens from the top down when it scrolls into view, as in ScrollReveal.
          No data-parallax here: it scales the image up and crops its edges, and case images are screens with
          captions, so they always show whole. */}
      <div data-reveal="media" className="max-w-full self-start overflow-hidden rounded-card bg-surface">
        {/* Natural size, never wider than the content: small images are not stretched, wide ones scale down.
            In draft preview the image comes straight from GitHub (a full https address) and loads as is. */}
        <Image
          src={src}
          unoptimized={src.startsWith("https://")}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : undefined}
          className="block h-auto max-w-full"
        />
      </div>
      {title && (
        <figcaption data-reveal="text" className="text-caption text-ink-muted">
          {title}
        </figcaption>
      )}
    </figure>
  );
}

const components = { CaseHeading, CaseParagraph, CaseList, CaseStrong, CaseLink, CaseImage };

const isSectionHeading = (node: RenderableTreeNode) =>
  Markdoc.Tag.isTag(node) && node.name === "CaseHeading" && Number(node.attributes.level) <= 2;

const isImage = (node: RenderableTreeNode | undefined) => Markdoc.Tag.isTag(node) && node.name === "CaseImage";

/**
 * Markdoc wraps the text in <article>; its blocks are used without it, so the section's gaps space them.
 * The first image is marked `first` (loads at once); with `inColumn` every image is marked for the zigzag column.
 * Returns new tags, the cached tree is not changed.
 */
function blocksOf(content: RenderableTreeNode, inColumn: boolean): RenderableTreeNode[] {
  const blocks = Markdoc.Tag.isTag(content) ? content.children : [content];
  const firstImage = blocks.findIndex((block) => isImage(block));
  return blocks.map((block, i) =>
    Markdoc.Tag.isTag(block) && isImage(block) && (i === firstImage || inColumn)
      ? new Markdoc.Tag(block.name, { ...block.attributes, first: i === firstImage, inColumn }, block.children)
      : block,
  );
}

/**
 * For a case with `imagesAboveHeadings` (a case field): splits the text into sections, each opening with an image
 * right above a section heading (or with the heading alone), and marks its text `wide` (it fills its column, see textWidth).
 * Returns new tags, the cached tree is not changed.
 */
function sectionsOf(blocks: RenderableTreeNode[]): RenderableTreeNode[][] {
  const sections: RenderableTreeNode[][] = [];
  blocks.forEach((block, i) => {
    const opensWithImage = isImage(block) && isSectionHeading(blocks[i + 1]);
    const opensAlone = isSectionHeading(block) && !isImage(blocks[i - 1]);
    if (opensWithImage || opensAlone || sections.length === 0) sections.push([]);
    const wide =
      Markdoc.Tag.isTag(block) && block.name !== "CaseImage"
        ? new Markdoc.Tag(block.name, { ...block.attributes, wide: true }, block.children)
        : block;
    sections[sections.length - 1].push(wide);
  });
  return sections;
}

export function CaseContent({
  content,
  imagesAboveHeadings = false,
  label,
}: {
  content: RenderableTreeNode;
  imagesAboveHeadings?: boolean;
  /** Name of the case text for screen readers, in the page's language: «Case study». */
  label: string;
}) {
  if (!imagesAboveHeadings) {
    return (
      <section id="case-content" aria-label={label} className="flex flex-col gap-6">
        {Markdoc.renderers.react(blocksOf(content, false), React, { components })}
      </section>
    );
  }
  // One block per section, sections apart (section-80). Up to `lg` the image sits above its heading and text;
  // from `lg` they stand side by side (image 3/5, text 2/5, centred), the sides taking turns: a zigzag.
  return (
    <section id="case-content" aria-label={label} className="flex flex-col gap-section-80">
      {sectionsOf(blocksOf(content, true)).map((section, i) => {
        const [first, ...rest] = section;
        const hasImage = Markdoc.Tag.isTag(first) && first.name === "CaseImage";
        const text = hasImage ? rest : section;
        const imageRight = i % 2 === 1;
        return (
          <div key={i} className="flex flex-col gap-6 lg:grid lg:grid-cols-5 lg:items-center lg:gap-section-48">
            {hasImage && (
              <div className={`lg:col-span-3 ${imageRight ? "lg:order-last" : ""}`}>
                {Markdoc.renderers.react(first, React, { components })}
              </div>
            )}
            <div className={`flex flex-col gap-6 ${hasImage ? "lg:col-span-2" : "lg:col-span-5"}`}>
              {Markdoc.renderers.react(text, React, { components })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
