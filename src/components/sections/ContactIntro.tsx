/**
 * Contact page (/contact), #contact-intro: the page title and one line on what to write about and when
 * to expect a reply. Full content width at every size.
 * Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactIntro() {
  return (
    <section id="contact-intro" aria-labelledby="contact-intro-title" className="flex flex-col gap-3">
      <h1 id="contact-intro-title" className="text-heading md:text-display-tablet xl:text-display">
        Contact
      </h1>
      <p className="text-body md:text-lead">
        Tell me about your project or just say hello. I reply within one business day.
      </p>
    </section>
  );
}
