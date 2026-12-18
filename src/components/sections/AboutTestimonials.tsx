// TEMPORARY PLACEHOLDERS (Dec 17, 2026): layout preview only. Replace with the authors' original words,
// names and roles once they agree to publish (docs/about.md, «Відгуки»). Do not push with placeholders.
const testimonials = [
  {
    quote:
      "Placeholder quote. Two to four sentences in the author’s own words about working with Liudmyla: what she did and what changed.",
    name: "Author name",
    role: "Role, Company",
  },
  {
    quote:
      "Placeholder quote. Two to four sentences in the author’s own words about working with Liudmyla: what she did and what changed.",
    name: "Author name",
    role: "Role, Company",
  },
  {
    quote:
      "Placeholder quote. Two to four sentences in the author’s own words about working with Liudmyla: what she did and what changed.",
    name: "Author name",
    role: "Role, Company",
  },
];

/**
 * About page (/about), #testimonials: two or three quotes from people Liudmyla worked with, between #ai and #next.
 * Each quote is a figure (blockquote + figcaption) in a card with a decorative `line` border (the #ai cards above are filled),
 * with a large accent quote mark so the two sections differ. One column up to 1024, then one row (two or three
 * cards, by the number of quotes). Layout: docs/about.md, «Відгуки».
 */
export function AboutTestimonials() {
  const columns = testimonials.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="testimonials-title" className="text-heading">
        What people say
      </h2>
      <ul className={`grid gap-3 md:gap-6 ${columns}`}>
        {testimonials.map((item, index) => (
          <li key={index} className="flex">
            <figure className="flex flex-1 flex-col gap-6 rounded-card border border-line p-6 md:p-8">
              <span aria-hidden="true" className="text-display-tablet text-accent">
                “
              </span>
              <blockquote className="text-body md:text-lead">
                <p>{item.quote}</p>
              </blockquote>
              {/* The caption sits at the bottom, so the names line up when the quotes differ in length. */}
              <figcaption className="mt-auto flex flex-col gap-2">
                <span className="text-body font-medium">{item.name}</span>
                <span className="text-caption text-ink-muted">{item.role}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
