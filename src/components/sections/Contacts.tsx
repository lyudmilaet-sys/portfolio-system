import Link from "next/link";
import { ContactForm } from "@/app/(site)/contact/ContactForm";
import { textLinkClass } from "./links";

// Texts: docs/copy.md, «контакти поруч із формою». Each group is one line of facts separated by «·».
const contactGroups = [
  {
    title: "Work preferences",
    items: ["Full-time", "Remote or hybrid", "Open to international opportunities", "From January 2027"],
  },
  { title: "Languages", items: ["English C1", "German C1", "Ukrainian and Russian native"] },
];

/**
 * Contacts (#contacts), variant C: from 1024 two columns aligned at the top, like the form on /contact — on the
 * left (2/5) the call to action in large type (the roles in `highlight`, like the hero) with work preferences
 * and languages as two short lines; on the right (3/5) the wider form in a light card, then a line leading to
 * the Contact page (/contact). Below 1024 one column. A small «Get in touch» label above the call to action
 * names the section (menu item: «Contact»). Layout: docs/homepage.md.
 */
export function Contacts() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="pt-section-48">
      <div className="grid gap-section-48 lg:grid-cols-5 lg:items-start lg:gap-section-64">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <div className="flex flex-col gap-3">
            {/* Label that names the section for recruiters (text-lead, semibold); the call to action below is the large title. */}
            <h2 id="contacts-title" className="text-lead font-semibold">
              Get in touch
            </h2>
            <h3 className="text-heading xl:text-display-tablet">
              {/* Each role stays on one line in the narrow centred column. */}
              Open to full-time roles as a <span className="whitespace-nowrap text-highlight">UX/UI Designer</span> or{" "}
              <span className="whitespace-nowrap text-highlight">AI UX/UI Engineer</span>
            </h3>
            <p className="text-body md:text-lead">From startups to large tech companies.</p>
          </div>
          <div className="flex flex-col gap-6">
            {contactGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-2">
                <h4 className="text-caption font-medium text-ink-muted">{group.title}</h4>
                {/* Inline items: the dot sticks to the item before it (no-break space), so a line never starts with «·». */}
                <ul className="text-body">
                  {group.items.map((item, index) => (
                    <li key={item} className="inline">
                      {item}
                      {index < group.items.length - 1 && (
                        <>
                          <span aria-hidden="true" className="text-ink-muted">
                            {" ·"}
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

        <div className="flex flex-col gap-6 lg:col-span-3">
          <div className="rounded-card bg-surface p-6 md:p-8">
            <ContactForm />
          </div>
          {/* Same text link as «Read more» in About me: ink, accent and underline on hover, accent arrow. */}
          <p className="text-body">
            Other ways to reach me are on the{" "}
            <Link href="/contact" className={`font-medium ${textLinkClass}`}>
              Contact page{" "}
              <span aria-hidden="true" className="text-accent">
                →
              </span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
