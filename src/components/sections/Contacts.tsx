import Link from "next/link";
import { ContactForm } from "@/app/(site)/contact/ContactForm";
import { getDictionary } from "@/app/lib/dictionaries";
import { localePath, type Locale } from "@/app/lib/i18n";
import { bandLinkClass } from "./links";

/**
 * Contacts (#contacts), the last section of the home page, on a full-width accent (dark mocha) band that
 * runs down to the footer (decision of Liudmyla, Dec 17, 2026). On the band: text `canvas`, labels and dots
 * `surface`; the roles are not copper here (highlight doesn't show on accent). Left: «Get in touch», the call
 * to action and two short lines of work preferences and languages; right: the form in a light `surface`
 * card and a line leading to the Contact page (/contact). Layout: docs/homepage.md; texts: docs/copy.md,
 * «контакти поруч із формою» (each group is one line of facts separated by «·»).
 */
export function Contacts({ locale }: { locale: Locale }) {
  const { contacts } = getDictionary(locale).home;
  // mt-section-48 + the gap of main = 96 px above the band, as before the band.
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative mt-section-48 text-canvas">
      {/* The band: as wide as the window, behind the content, which stays on the page grid.
          The part under the scrollbar is cut off by overflow-x-clip in the site layout. */}
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-accent" />
      <div className="relative grid gap-section-48 py-section-48 lg:grid-cols-2 lg:gap-section-96 xl:py-section-64">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            {/* Label that names the section for recruiters (text-lead, semibold); the call to action below is the large title. */}
            <h2 id="contacts-title" data-reveal="text" className="text-lead font-semibold">
              {contacts.label}
            </h2>
            <h3 data-reveal="title" className="text-heading xl:text-display-tablet">
              {contacts.title}
            </h3>
            <p data-reveal="text" className="text-body md:text-lead">
              {contacts.lead}
            </p>
          </div>
          <div data-reveal="items" className="flex flex-col gap-6">
            {contacts.groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-2">
                <h4 className="text-caption font-medium text-surface">{group.title}</h4>
                {/* Inline items: the dot sticks to the item before it (no-break space), so a line never starts with «·». */}
                <ul className="text-body">
                  {group.items.map((item, index) => (
                    <li key={item} className="inline">
                      {item}
                      {index < group.items.length - 1 && (
                        <>
                          <span aria-hidden="true" className="text-surface">
                            {" ·"}
                          </span>{" "}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 self-start">
          {/* The card keeps the page colours inside (ink text, accent button). */}
          <div data-reveal="block" className="rounded-card bg-surface p-6 text-ink">
            <ContactForm locale={locale} />
          </div>
          <p data-reveal="text" className="text-body">
            {contacts.moreBefore}
            {/* nowrap: the arrow never moves to a line of its own. */}
            <Link href={localePath(locale, "/contact")} className={`font-medium whitespace-nowrap ${bandLinkClass}`}>
              {contacts.moreLink} <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
