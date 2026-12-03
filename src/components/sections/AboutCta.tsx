import { Button } from "@/components/Button/Button";

/**
 * About page (/about), #next: the closing call to action in a light card (`surface`, like the form in
 * Contacts). The button leads to the contact form on the home page. On a phone the text sits above a
 * full-width button; from 1024 the button stands to the right of the text.
 * Texts: docs/copy.md, «Сторінка About»; layout: docs/about.md.
 */
export function AboutCta() {
  return (
    <section id="next" aria-labelledby="next-title" className="pt-section-48">
      <div className="flex flex-col items-start gap-6 rounded-card bg-surface p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex flex-col gap-3">
          <h2 id="next-title" className="text-heading">
            Open to full-time roles from January 2027
          </h2>
          <p className="text-body md:text-lead">Remote or hybrid, open to international opportunities.</p>
        </div>
        <Button href="/#contacts" size="lg" fullWidth="mobile" className="shrink-0">
          Get in touch
        </Button>
      </div>
    </section>
  );
}
