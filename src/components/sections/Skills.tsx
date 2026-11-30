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

/**
 * Skills (#skills): six statements in two columns, the right one shifted down, with a decorative
 * curved line behind them (reference: docs/homepage.md). One column without the line on a phone.
 */
export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="skills-title" className="text-heading">
        Skills
      </h2>
      <div className="relative md:py-8">
        {/* Decoration only: the line passes behind the pills, from the left edge through both columns. */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="absolute inset-0 hidden size-full md:block"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0 30 C20 8 45 0 70 12 S100 42 80 62 S45 96 18 100"
            className="fill-none stroke-line stroke-2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ul className="relative mx-auto grid max-w-lead gap-6 md:grid-cols-2 md:gap-x-8 md:pb-8">
          {skills.map((skill) => (
            <li key={skill} className="md:even:translate-y-8">
              <Pill className="size-full">{skill}</Pill>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
