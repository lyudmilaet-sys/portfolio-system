import { Pill } from "@/components/Pill/Pill";

// Texts: docs/copy.md, «Що я вмію» (statements from docs/plan.md, block 6).
const skills = [
  "I'm confident in Figma",
  "I design interfaces",
  "I love analytics",
  "I think about users first",
  "I have an eye for harmony",
  "I aim to raise conversion",
];

/** Four-pointed sparkle, decoration only (colour `line`, like the curve). */
function Sparkle({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={`fill-line ${className}`}>
      <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
    </svg>
  );
}

/**
 * Skills (#skills): six statements in two columns, the right one shifted down, with a decorative
 * curved line threaded through them and two sparkles (reference: docs/homepage.md).
 * One column without the decoration on a phone.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="skills-title" className="text-heading">
        Skills
      </h2>
      {/* overflow-hidden: the line runs out to the content edges but never adds a horizontal scroll. */}
      <div className="relative overflow-hidden md:py-8">
        <div className="relative mx-auto max-w-lead">
          {/*
           * Decoration only. The box is the pill grid (0–100 on both axes), so the line meets the pills
           * at any width: pill ends at x 10 (left column) and x 90 (right); rows y 12 / 24 / 44 / 56 / 76 / 88.
           * It enters at the top left and threads L1 → R1, loops out on the right → R2 → L2, loops out on
           * the left → L3 → R3, then leaves at the bottom right. The pills lie on top of it.
           */}
          <svg
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 hidden size-full overflow-visible md:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M-45 -5 C-20 -5 -10 12 10 12 C40 12 60 24 90 24 C107 24 107 56 90 56 C60 56 40 44 10 44 C-7 44 -7 76 10 76 C40 76 60 88 90 88 C116 88 130 110 160 110"
              className="fill-none stroke-line stroke-2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ul className="relative grid gap-6 md:grid-cols-2 md:gap-x-8 md:pb-8">
            {skills.map((skill) => (
              <li key={skill} className="md:even:translate-y-8">
                <Pill className="size-full">{skill}</Pill>
              </li>
            ))}
          </ul>
          {/* Decorative sparkles, as in the reference: top left and, smaller, bottom right. */}
          <Sparkle className="absolute -left-8 top-0 hidden size-8 md:block" />
          <Sparkle className="absolute -right-8 bottom-0 hidden size-6 md:block" />
        </div>
      </div>
    </section>
  );
}
