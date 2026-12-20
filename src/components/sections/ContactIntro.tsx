import { getDictionary } from "@/app/lib/dictionaries";
import type { Locale } from "@/app/lib/i18n";
import { IntroReveal } from "@/components/motion/IntroReveal";

/**
 * Contact page (/contact), #contact-intro: the page title and one line on what to write about and when
 * to expect a reply. Full content width at every size.
 * Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactIntro({ locale }: { locale: Locale }) {
  const { intro } = getDictionary(locale).contact;
  return (
    <IntroReveal>
      <section id="contact-intro" aria-labelledby="contact-intro-title" className="flex flex-col gap-3">
        <h1 id="contact-intro-title" data-intro="title" className="text-heading md:text-display-tablet xl:text-display">
          {intro.title}
        </h1>
        <p data-intro="text" className="text-body md:text-lead">
          {intro.text}
        </p>
      </section>
    </IntroReveal>
  );
}
