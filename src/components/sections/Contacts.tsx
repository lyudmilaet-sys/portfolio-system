import { ContactForm } from "@/app/contact/ContactForm";

// Texts: docs/copy.md, «контакти поруч із формою».
const contactGroups = [
  {
    title: "Work preferences",
    items: ["Full-time", "Remote or hybrid", "Open to international opportunities", "Available from January 2027"],
  },
  { title: "Languages", items: ["English C1", "German C1", "Ukrainian and Russian native"] },
];

/**
 * Contacts (#contacts), variant B: the call to action in large type with work preferences and
 * languages on the left, the form in a light card on the right (`surface`, `rounded-card`, like About me).
 * Phone and 768: the call to action first, the form card under it. LinkedIn and Behance are in the
 * footer. Layout: docs/homepage.md.
 */
export function Contacts() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="flex flex-col gap-8 pt-section-48">
      <h2 id="contacts-title" className="text-heading">
        Contacts
      </h2>
      <div className="grid gap-section-48 lg:grid-cols-2 lg:gap-section-96">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="text-heading xl:text-display-tablet">
              Open to full-time roles as a UX/UI Designer or AI UX/UI Engineer
            </h3>
            <p className="text-body md:text-lead">From startups to large tech companies.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-1">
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
          </div>
        </div>

        <div className="self-start rounded-card bg-surface p-6 md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
