import { ContactForm } from "@/app/(site)/contact/ContactForm";
import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";
import { ContactChannels } from "./ContactChannels";
import { Rich } from "./Rich";

/**
 * Contact page (/contact), #contact-form: the same contact form as on the home page (#contacts), in the
 * same light card. From 1024 the heading with the contact channels under it (#contact-channels) stands on
 * the left and the form on the right; below, one column: heading, channels, form.
 * Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactFormSection({ locale }: { locale: Locale }) {
  const { contact, common } = getDictionary(locale);
  return (
    <section id="contact-form" aria-labelledby="contact-form-title">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-section-96">
        <div className="flex flex-col gap-8">
          {/* «write to me» in copper (highlight), like the key phrases in the hero and the About thesis (Dec 17, 2026). */}
          <h2 id="contact-form-title" data-reveal="title" className="text-heading xl:text-display-tablet">
            <Rich text={contact.formTitle} />
          </h2>
          <ContactChannels text={contact.channels} newTab={common.newTab} />
        </div>
        <div data-reveal="block" className="self-start rounded-card bg-surface p-6">
          <ContactForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
