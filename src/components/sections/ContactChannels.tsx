"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button/Button";
import { contactLinks, textLinkClass } from "./links";

const email = "lyudmila.et@gmail.com";

// Resume files in public/cv: English and German. The German link is marked lang="de" for screen readers.
const resumes = [
  { href: "/cv/CV_Liudmyla_Khlystun.pdf", label: "Resume (PDF)", lang: undefined },
  { href: "/cv/Lebenslauf_Liudmyla_Khlystun.pdf", label: "Lebenslauf (PDF, Deutsch)", lang: "de" },
];

// text-body on a phone, so the address and the «Copy email» button fit on one 375 px line.
// inline-block: the link box takes the line height (27 px on a phone, 30 from md), so each target is at least 24 px tall.
const channelLinkClass = `inline-block text-body font-medium md:text-lead ${textLinkClass}`;

type CopyState = "idle" | "copied" | "failed";

/**
 * Contact page (/contact), #contact-channels: the email as a mailto link with a «Copy email» button,
 * LinkedIn, Behance and the resume (English and German), one under another. Stands in the left column next to the form, under
 * «Or write to me here» (ContactFormSection). The button always stands next to the address, at its own width.
 * Layout: docs/contact.md; texts: docs/copy.md, «Сторінка Contact».
 */
export function ContactChannels() {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  // «Copied» goes back to «Copy email» after a few seconds, so the button can be used again.
  useEffect(() => {
    if (copyState !== "copied") return;
    const timer = setTimeout(() => setCopyState("idle"), 3000);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  const externalLinks = contactLinks.filter((link) => link.external);

  return (
    <section id="contact-channels" aria-labelledby="contact-channels-title">
      {/* h3: the channels sit inside the «Or write to me here» section. */}
      <h3 id="contact-channels-title" className="sr-only">
        Ways to reach me
      </h3>
      <ul className="flex flex-col gap-6">
        {/* The button stays next to the address at its own width; it only moves under it if a line is too narrow. */}
        <li className="flex flex-wrap items-center gap-2 md:gap-3">
          <a href={`mailto:${email}`} className={channelLinkClass}>
            {email}
          </a>
          <Button variant="secondary" onClick={copyEmail}>
            {copyState === "copied" ? "Copied" : "Copy email"}
          </Button>
        </li>
        {externalLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={channelLinkClass}>
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
        {resumes.map((resume) => (
          <li key={resume.href}>
            <a href={resume.href} target="_blank" rel="noopener noreferrer" className={channelLinkClass}>
              <span lang={resume.lang}>{resume.label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      {/* Read out after the copy; a failed copy is shown, so the address can be copied by hand. */}
      <p role="status" className={copyState === "failed" ? "pt-3 text-caption text-ink-muted" : "sr-only"}>
        {copyState === "copied" && "Email copied"}
        {copyState === "failed" && `Couldn't copy the email. The address is ${email}.`}
      </p>
    </section>
  );
}
