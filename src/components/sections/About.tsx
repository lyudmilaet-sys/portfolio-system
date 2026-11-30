// Text and numbers: docs/copy.md, «Коротко про мене».
const aboutStats = [
  { value: "20", label: "years of teaching English" },
  { value: "2026", label: "in UX/UI design since March" },
  { value: "4", label: "case studies" },
];

/** Four-pointed sparkle, decoration only (colour `line`, like the wave). */
function Sparkle({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" className={`absolute fill-line ${className}`}>
      <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
    </svg>
  );
}

/**
 * About (#about): the text across the content width (one paragraph per column from 1024, so lines stay
 * readable), a decorative wave with sparkles under it, then the numbers in a row.
 * 48 + main's 48 gap = 96 from the strip.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="about-title" className="text-heading">
        About me
      </h2>
      <div className="grid gap-6 text-body md:text-lead lg:grid-cols-2 lg:gap-x-section-64">
        <p>
          Hi! I&apos;m Liudmyla, a UX/UI Designer and AI UX/UI Engineer. I create digital products where design,
          technology and artificial intelligence come together. I design user-centred interfaces, build user flows,
          create wireframes and prototypes, and use AI tools to speed up research, explore ideas and improve the design
          process.
        </p>
        <p>
          With over 20 years of experience teaching English, I&apos;ve learned to understand people&apos;s needs,
          analyse their behaviour and explain complex ideas simply and clearly. This background helps me create
          intuitive digital products that are easy to use and understand.
        </p>
      </div>

      {/* Decoration only: a wave across the content width with sparkles on its crests. */}
      <div aria-hidden="true" className="relative h-16 w-full">
        <svg focusable="false" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M0 50 C10 50 15 10 25 10 C35 10 40 90 50 90 C60 90 65 10 75 10 C85 10 90 50 100 50"
            className="fill-none stroke-line stroke-2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <Sparkle className="top-1 left-1/4 size-8 -translate-x-1/2 -translate-y-1/2" />
        <Sparkle className="top-1 left-3/4 size-6 -translate-x-1/2 -translate-y-1/2" />
        <Sparkle className="bottom-1 left-1/2 hidden size-4 -translate-x-1/2 translate-y-1/2 md:block" />
      </div>

      <dl className="grid grid-cols-3 gap-6">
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
