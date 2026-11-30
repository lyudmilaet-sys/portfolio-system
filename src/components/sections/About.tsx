import { Pill } from "@/components/Pill/Pill";

// Texts and numbers: docs/copy.md, «Коротко про мене» and «Що я вмію» (pills).
const aboutStats = [
  { value: "20", label: "years of teaching English" },
  { value: "2026", label: "in UX/UI design since March" },
  { value: "4", label: "case studies" },
];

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
 * About (#about): text and the six skill pills, then the numbers in a row at the bottom.
 * Phone: text, pills in one column, numbers. 768: pills in two columns under the text.
 * 1024+: pills in one column to the right of the text (where the numbers used to be), with a
 * decorative line threaded through them and two sparkles. 48 + main's 48 gap = 96 from the strip.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="about-title" className="text-heading">
        About me
      </h2>
      <div className="flex flex-col gap-section-48 lg:flex-row lg:justify-between lg:gap-section-96">
        <div className="flex max-w-lead flex-col gap-6 text-body md:text-lead">
          <p>
            Hi! I&apos;m Liudmyla, a UX/UI Designer and AI UX/UI Engineer. I create digital products where design,
            technology and artificial intelligence meet. I design interfaces around users&apos; needs, build user flows,
            create wireframes and prototypes, and use AI tools to speed up research, generate ideas and improve the
            design process.
          </p>
          <p>
            For over 20 years I taught English, and this experience helps me create digital products that are easy to
            use and understand. It taught me to understand people&apos;s needs, analyse their behaviour and explain
            complex things in simple words.
          </p>
        </div>

        <div className="relative lg:w-photo lg:shrink-0">
          {/*
           * Decoration only (1024+). The box is the pill column (0–100 on both axes): pill centres at
           * x 50, y 6 / 24 / 41 / 59 / 76 / 94. The line enters top left and threads the pills one by
           * one, looping out on the right and the left in turn; it leaves at the bottom right.
           */}
          <svg
            aria-hidden="true"
            focusable="false"
            className="absolute inset-0 hidden size-full overflow-visible lg:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <path
              d="M-30 -6 C-10 -6 20 6 50 6 C125 6 125 24 50 24 C-25 24 -25 41 50 41 C125 41 125 59 50 59 C-25 59 -25 76 50 76 C125 76 125 94 50 94 C80 94 100 100 104 108"
              className="fill-none stroke-line stroke-2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ul aria-label="Skills" className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-1">
            {skills.map((skill) => (
              <li key={skill}>
                <Pill className="size-full">{skill}</Pill>
              </li>
            ))}
          </ul>
          <Sparkle className="absolute -top-8 -left-8 hidden size-8 lg:block" />
          <Sparkle className="absolute -right-6 -bottom-6 hidden size-6 lg:block" />
        </div>
      </div>

      {/* Numbers: a summary row at the bottom of the section, across the content width. */}
      <dl className="grid grid-cols-3 gap-6 border-t border-line pt-8">
        {aboutStats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
            <dt className="text-caption text-ink-muted">{stat.label}</dt>
            <dd className="text-heading md:text-display-tablet">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
