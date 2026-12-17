import Link from "next/link";
import { ContactForm } from "@/app/(site)/contact/ContactForm";

// Texts: docs/copy.md, «контакти поруч із формою». Each group is one line of facts separated by «·».
const contactGroups = [
  {
    title: "Work preferences",
    items: ["Full-time", "Remote or hybrid", "Open to international opportunities", "From January 2027"],
  },
  { title: "Languages", items: ["English C1", "German C1", "Ukrainian and Russian native"] },
];

// Text link on the accent band: canvas text, canvas underline on hover and a canvas focus outline
// (ink and accent don't show on accent: 2.4:1 and 1:1). CLAUDE.md, «Смуга accent».
const bandLinkClass =
  "rounded-control outline-canvas decoration-canvas hover:link-underline focus-visible:outline-2 focus-visible:outline-offset-4";

/**
 * Contacts (#contacts), the last section of the home page, on a full-width accent (dark mocha) band that
 * runs down to the footer (decision of Liudmyla, Dec 17, 2026). On the band: text `canvas`, labels and dots
 * `surface`; the roles are not copper here (highlight doesn't show on accent). Left: «Get in touch», the call
 * to action and two short lines of work preferences and languages; right: the form in a light `surface`
 * card and a line leading to the Contact page (/contact). Layout: docs/homepage.md.
 */
export function Contacts() {
  // mt-section-48 + the gap of main = 96 px above the band, as before the band.
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative mt-section-48 text-canvas">
      {/* The band: as wide as the window, behind the content, which stays on the page grid.
          The part under the scrollbar is cut off by overflow-x-clip in the site layout. */}
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-accent" />
      <div className="relative grid gap-section-48 py-section-64 lg:grid-cols-2 lg:gap-section-96 xl:py-section-96">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            {/* Label that names the section for recruiters (text-lead, semibold); the call to action below is the large title. */}
            <h2 id="contacts-title" className="text-lead font-semibold">
              Get in touch
            </h2>
            <h3 className="text-heading xl:text-display-tablet">
              Open to full-time roles as a UX/UI Designer or AI UX/UI Engineer
            </h3>
            <p className="text-body md:text-lead">From startups to large tech companies.</p>
          </div>
          <div className="flex flex-col gap-6">
            {contactGroups.map((group) => (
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
          <div className="rounded-card bg-surface p-6 text-ink">
            <ContactForm />
          </div>
          <p className="text-body">
            Other ways to reach me are on the{" "}
            <Link href="/contact" className={`font-medium ${bandLinkClass}`}>
              Contact page <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
