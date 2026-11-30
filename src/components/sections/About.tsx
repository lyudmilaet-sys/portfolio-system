// Text and numbers: docs/copy.md, «Коротко про мене».
const aboutStats = [
  { value: "20", label: "years of teaching English" },
  { value: "2026", label: "in UX/UI design since March" },
  { value: "4", label: "case studies" },
];

/** About (#about): heading and text centred, the numbers in a centred row below. 48 + main's 48 gap = 96 from the strip. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col items-center gap-8 pt-section-48 text-center">
      <h2 id="about-title" className="text-heading">
        About me
      </h2>
      <div className="flex w-full flex-col items-center gap-section-48">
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
        <dl className="grid w-full max-w-lead grid-cols-3 gap-6">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse items-center justify-end gap-2">
              <dt className="text-caption text-ink-muted">{stat.label}</dt>
              <dd className="text-heading md:text-display-tablet">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
