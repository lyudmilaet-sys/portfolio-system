import { ContactForm } from "@/app/contact/ContactForm";
import { contactLinks, textLinkClass } from "./links";

// Next to the form: texts from docs/copy.md.
const contactGroups = [
  {
    title: "Work preferences",
    items: ["Full-time", "Remote or hybrid", "Open to international opportunities", "Available from January 2027"],
  },
  { title: "Languages", items: ["English C1", "German C1", "Ukrainian and Russian native"] },
];

/** Contacts (#contacts): the form on the left, call to action and links on the right (under the form on narrow screens). Layout: docs/homepage.md. */
export function Contacts() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="contacts-title" className="text-heading">
        Contacts
      </h2>
      <div className="flex flex-col gap-section-48 lg:flex-row lg:justify-between lg:gap-section-96">
        <div className="max-w-lead flex-1">
          <ContactForm />
        </div>

        <div className="flex flex-col gap-8 lg:w-photo lg:shrink-0">
          <div className="flex flex-col gap-3">
            <h3 className="text-lead font-semibold">Open to full-time roles as a UX/UI Designer or AI UX/UI Engineer</h3>
            <p className="text-body">From startups to large tech companies.</p>
          </div>
          {contactGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-2">
              <h4 className="text-caption font-medium text-ink-muted">{group.title}</h4>
              <ul className="flex flex-col gap-2 text-body">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <h4 className="text-caption font-medium text-ink-muted">Find me online</h4>
            <ul className="flex flex-col gap-2 text-body">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={textLinkClass}
                  >
                    {link.label}
                    {link.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
