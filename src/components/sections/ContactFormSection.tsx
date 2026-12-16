import { ContactForm } from "@/app/(site)/contact/ContactForm";

/**
 * Contact page (/contact), #contact-form: the same contact form as on the home page (#contacts), in the
 * same light card. From 1024 the heading stands on the left and the form on the right; below, one column.
 * Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactFormSection() {
  return (
    <section id="contact-form" aria-labelledby="contact-form-title" className="pt-section-48">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-section-96">
        <h2 id="contact-form-title" className="text-heading xl:text-display-tablet">
          Or write to me here
        </h2>
        <div className="self-start rounded-card bg-surface p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
