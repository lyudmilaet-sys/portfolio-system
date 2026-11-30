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

// Which pills shift down 32 px. Two columns (md, row by row): the right column, items 2, 4, 6.
// Three columns (xl, column by column): the middle column, items 3 and 4.
const offsets = [
  "",
  "md:translate-y-8 xl:translate-y-0",
  "xl:translate-y-8",
  "md:translate-y-8",
  "",
  "md:translate-y-8 xl:translate-y-0",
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
 * About (#about): text on the left and the numbers on the right (under the text on narrow screens),
 * then the six skill pills across the width with a decorative line threaded through them.
 * Pills: phone — one column, no decoration; 768–1279 — two columns, the right one shifted down;
 * 1280+ — three columns across the content, the middle one shifted down. 48 + main's 48 gap = 96 from the strip.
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
            technology and artificial intelligence come together. I design user-centred interfaces, build user flows,
            create wireframes and prototypes, and use AI tools to speed up research, explore ideas and improve the
            design process.
          </p>
          <p>
            With over 20 years of experience teaching English, I&apos;ve learned to understand people&apos;s needs,
            analyse their behaviour and explain complex ideas simply and clearly. This background helps me create
            intuitive digital products that are easy to use and understand.
          </p>
        </div>
        <dl className="grid grid-cols-3 gap-6 lg:flex lg:w-photo lg:shrink-0 lg:flex-col lg:gap-8">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-caption text-ink-muted">{stat.label}</dt>
              <dd className="text-heading md:text-display-tablet">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Skill pills. overflow-hidden: the line runs out to the content edges but never adds a horizontal scroll. */}
      <div className="relative overflow-hidden md:py-8">
        {/* 768–1279: two columns, 640 wide, centred. From 1280: three columns across the content width. */}
        <div className="relative mx-auto max-w-lead xl:max-w-none xl:px-8">
          <div className="relative">
            {/*
             * Decoration only. Each box is the pill grid (0–100 on both axes), so the line meets the pills at
             * any width; the pills lie on top of it.
             * Two columns: pill ends at x 10 / 90, rows y 12 / 24 / 44 / 56 / 76 / 88. Enters top left,
             * threads L1 → R1, loops right → R2 → L2, loops left → L3 → R3, leaves bottom right.
             * Three columns: centres x 16 / 50 / 84; outer columns y 17 / 65, middle (shifted down) 35 / 83.
             * Enters top left, waves along the top row, loops out on the right, waves back along the
             * bottom row and leaves bottom left.
             */}
            <svg
              aria-hidden="true"
              focusable="false"
              className="absolute inset-0 hidden size-full overflow-visible md:block xl:hidden"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M-45 -5 C-20 -5 -10 12 10 12 C40 12 60 24 90 24 C107 24 107 56 90 56 C60 56 40 44 10 44 C-7 44 -7 76 10 76 C40 76 60 88 90 88 C116 88 130 110 160 110"
                className="fill-none stroke-line stroke-2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <svg
              aria-hidden="true"
              focusable="false"
              className="absolute inset-0 hidden size-full overflow-visible xl:block"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <path
                d="M-8 -6 C0 -6 6 17 16 17 C32 17 34 35 50 35 C66 35 68 17 84 17 C102.5 17 102.5 65 84 65 C68 65 66 83 50 83 C34 83 32 65 16 65 C6 65 0 106 -8 110"
                className="fill-none stroke-line stroke-2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <ul
              aria-label="Skills"
              className="relative grid gap-6 md:grid-cols-2 md:gap-x-8 md:pb-8 xl:grid-flow-col xl:grid-cols-3 xl:grid-rows-2"
            >
              {skills.map((skill, index) => (
                <li key={skill} className={`flex justify-center ${offsets[index]}`}>
                  <Pill>{skill}</Pill>
                </li>
              ))}
            </ul>
          </div>
          {/* Decorative sparkles: top left and, smaller, bottom right. */}
          <Sparkle className="absolute -left-8 top-0 hidden size-8 md:block xl:left-0 xl:-top-8" />
          <Sparkle className="absolute -right-8 bottom-0 hidden size-6 md:block xl:right-0 xl:-bottom-8" />
        </div>
      </div>
    </section>
  );
}
