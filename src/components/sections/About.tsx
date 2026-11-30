// Text and numbers: docs/copy.md, «Коротко про мене».
const aboutStats = [
  { value: "20", label: "years of teaching English" },
  { value: "2026", label: "in UX/UI design since March" },
  { value: "4", label: "case studies" },
];

/**
 * About (#about): the text and the numbers sit in a light card (`surface`, `rounded-card`, like the
 * case covers); each number is a tile in `canvas`. Text across the card width, one paragraph per
 * column from 1024. Numbers: stacked on a phone, three in a row from 768.
 * 48 + main's 48 gap = 96 from the strip.
 */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="about-title" className="text-heading">
        About me
      </h2>
      <div className="flex flex-col gap-8 rounded-card bg-surface p-6 md:p-8">
        <div className="grid gap-6 text-body md:text-lead lg:grid-cols-2 lg:gap-x-8">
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
        <dl className="grid gap-3 md:grid-cols-3 md:gap-6">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 rounded-card bg-canvas p-6">
              <dt className="text-caption text-ink-muted">{stat.label}</dt>
              <dd className="text-heading md:text-display-tablet">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
