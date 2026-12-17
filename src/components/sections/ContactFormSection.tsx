import { ContactForm } from "@/app/(site)/contact/ContactForm";
import { ContactChannels } from "./ContactChannels";

/**
 * Contact page (/contact), #contact-form: the same contact form as on the home page (#contacts), in the
 * same light card. From 1024 the heading with the contact channels under it (#contact-channels) stands on
 * the left and the form on the right; below, one column: heading, channels, form.
 * Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactFormSection() {
  return (
    <section id="contact-form" aria-labelledby="contact-form-title">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-section-96">
        <div className="flex flex-col gap-8">
          {/* «write to me» in copper (highlight), like the key phrases in the hero and the About thesis (Dec 17, 2026). */}
          <h2 id="contact-form-title" className="text-heading xl:text-display-tablet">
            Or <span className="text-highlight">write to me</span> here
          </h2>
          <ContactChannels />
        </div>
        <div className="self-start rounded-card bg-surface p-6">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
