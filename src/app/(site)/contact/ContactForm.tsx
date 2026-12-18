"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";
import type { Locale } from "@/app/lib/i18n";
import { sendContact } from "./actions";
import {
  HONEYPOT_FIELD,
  LOCALE_FIELD,
  contactFields,
  contactTexts,
  initialContactState,
  readContactValues,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "./validation";

const fieldIds: Record<ContactField, string> = {
  name: "contact-name",
  email: "contact-email",
  message: "contact-message",
};

/**
 * Contact form (layout: docs/homepage.md). Checks run in the browser on submit and again in the
 * Server Action; errors appear only after the button is pressed, never while typing.
 */
export function ContactForm({ locale }: { locale: Locale }) {
  const contactText = contactTexts[locale];
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  // Errors from the browser check; null = show what the server returned.
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  const [attempt, setAttempt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  // Blocks a second submit in the moment before `pending` turns on.
  const submitting = useRef(false);

  const errors = pending ? {} : (clientErrors ?? state.errors);
  const invalidFields = contactFields.filter((field) => errors[field]);
  const hasErrors = invalidFields.length > 0;

  useEffect(() => {
    submitting.current = false;
  }, [state]);

  // After each failed attempt, move focus to the summary so it is read out first.
  useEffect(() => {
    if (hasErrors) summaryRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run per attempt / server answer, not per render
  }, [attempt, state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending || submitting.current) {
      event.preventDefault();
      return;
    }
    const found = validateContact(readContactValues(new FormData(event.currentTarget)), locale);
    if (Object.keys(found).length > 0) {
      event.preventDefault();
      setClientErrors(found);
      setAttempt((count) => count + 1);
      return;
    }
    setClientErrors(null);
    submitting.current = true;
  }

  function focusField(event: MouseEvent<HTMLAnchorElement>, field: ContactField) {
    event.preventDefault();
    document.getElementById(fieldIds[field])?.focus();
  }

  const statusText =
    state.status === "success" ? contactText.success : state.status === "failed" ? contactText.failure : "";

  return (
    <div className="flex flex-col">
      {/* Always on the page: the result text is put in after sending. Empty, it takes no space. */}
      <div role="status" className="text-lead not-empty:pb-8">
        {statusText}
      </div>

      {state.status !== "success" && (
        <form action={formAction} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          {hasErrors && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              className="flex flex-col gap-3 rounded-card border-2 border-danger p-6 outline-ink focus:outline-2 focus:outline-offset-2"
            >
              <h3 id="contact-summary-title" className="text-body font-medium">
                {contactText.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2 text-body">
                {invalidFields.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${fieldIds[field]}`}
                      onClick={(event) => focusField(event, field)}
                      className="rounded-control text-danger link-underline decoration-danger outline-ink focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-4">
            <FormField
              id={fieldIds.name}
              name="name"
              label={contactText.labels.name}
              autoComplete="name"
              defaultValue={state.values.name}
              error={Boolean(errors.name)}
              errorMessage={errors.name}
              errorPrefix={contactText.errorPrefix}
            />
            <FormField
              id={fieldIds.email}
              name="email"
              type="email"
              label={contactText.labels.email}
              autoComplete="email"
              defaultValue={state.values.email}
              error={Boolean(errors.email)}
              errorMessage={errors.email}
              errorPrefix={contactText.errorPrefix}
            />
            <FormField
              id={fieldIds.message}
              name="message"
              multiline
              rows={3}
              label={contactText.labels.message}
              hint={contactText.messageHint}
              defaultValue={state.values.message}
              error={Boolean(errors.message)}
              errorMessage={errors.message}
              errorPrefix={contactText.errorPrefix}
            />
          </div>

          {/* Honeypot: off screen, out of the Tab order, hidden from screen readers. */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor="contact-nectar">{contactText.honeypotLabel}</label>
            <input id="contact-nectar" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>

          {/* The page's language: the Server Action checks and answers in it. */}
          <input type="hidden" name={LOCALE_FIELD} value={locale} />

          <div className="flex flex-col items-start gap-3">
            <Button type="submit" fullWidth="mobile" disabled={pending}>
              {pending ? contactText.sending : contactText.submit}
            </Button>
            <p className="text-caption text-ink-muted">{contactText.replyTime}</p>
          </div>
        </form>
      )}
    </div>
  );
}
