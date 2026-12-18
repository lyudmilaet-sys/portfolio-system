import { Fragment } from "react";
import type { RichText } from "@/app/lib/dictionaries";

/**
 * Text from the dictionaries with phrases in copper (CLAUDE.md, colours: `highlight` only on `canvas`).
 * `highlightClassName` adds to the copper, e.g. `font-medium` in the hero lead.
 */
export function Rich({ text, highlightClassName }: { text: RichText; highlightClassName?: string }) {
  return (
    <>
      {text.map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : (
          <span key={index} className={highlightClassName ? `${highlightClassName} text-highlight` : "text-highlight"}>
            {part.highlight}
          </span>
        ),
      )}
    </>
  );
}
