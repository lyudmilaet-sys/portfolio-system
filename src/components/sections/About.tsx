// Text and numbers: docs/copy.md, «Коротко про мене».
const aboutStats = [
  { value: "20", label: "years of teaching English" },
  { value: "2026", label: "in UX/UI design since March" },
  { value: "4", label: "case studies" },
];

/** About (#about): text on the left, numbers on the right (under the text on narrow screens). 48 + main's 48 gap = 96 from the strip. */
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
    </section>
  );
}
