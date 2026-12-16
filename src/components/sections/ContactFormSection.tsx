import { ContactForm } from "@/app/(site)/contact/ContactForm";

/**
 * Contact page (/contact), #contact-form: the same contact form as on the home page (#contacts), in the
 * same light card. From 1024 two columns aligned at the top, as on the home page: the heading on the left (2/5),
 * the wider form on the right (3/5); below, one column. Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactFormSection() {
  return (
    <section id="contact-form" aria-labelledby="contact-form-title" className="pt-section-48">
      <div className="grid gap-8 lg:grid-cols-5 lg:items-start lg:gap-section-64">
        <h2 id="contact-form-title" className="text-heading lg:col-span-2 xl:text-display-tablet">
          Or write to me here
        </h2>
        <div className="rounded-card bg-surface p-6 md:p-8 lg:col-span-3">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
