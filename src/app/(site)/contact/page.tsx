import { pageMetadata } from "@/app/lib/seo";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";

export const metadata = pageMetadata({
  title: "Contact | Liudmyla Khlystun",
  description:
    "Get in touch with Liudmyla Khlystun, UX/UI Designer and AI UX/UI Engineer, open to full-time roles: send a message or find her on LinkedIn and Behance.",
  path: "/contact",
});

/**
 * Contact page (/contact). Sections: docs/contact.md.
 * The header, the footer and the page frame come from src/app/(site)/layout.tsx (docs/layout.md);
 * spacing of <main> is the same as on the home page.
 */
export default function ContactPage() {
  return (
    <main className="flex flex-col gap-section-48 pt-8 pb-section-64 xl:pt-section-64 xl:pb-section-120">
      <ContactIntro />
      <ContactChannels />
      <ContactFormSection />
    </main>
  );
}
