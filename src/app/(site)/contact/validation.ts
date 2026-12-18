// Contact form: texts, values and checks shared by the form (browser) and the Server Action.
// Texts: docs/copy.md, «форма заявки» (EN) and docs/copy-de.md (DE). Don't edit them here without updating those.

import type { Locale } from "@/app/lib/i18n";

export const MESSAGE_LIMIT = 1000;

/** Honeypot field name: neutral, unlike any contact field, so autofill never fills it. */
export const HONEYPOT_FIELD = "nectar";

/** Hidden field with the page's language: the Server Action answers in it. */
export const LOCALE_FIELD = "locale";

export const contactFields = ["name", "email", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const en = {
  labels: { name: "Name", email: "Email", message: "Message" },
  messageHint: "Up to 1000 characters",
  submit: "Send message",
  sending: "Sending…",
  replyTime: "I reply within one business day.",
  summaryTitle: "To send your message, correct these fields:",
  errorPrefix: "Error:",
  errors: {
    nameEmpty: "Enter your name",
    emailEmpty: "Enter your email",
    emailFormat: "Email must look like name@example.com",
    messageEmpty: "Enter your message",
    messageTooLong: "Message must be 1000 characters or fewer",
  },
  success: "Your message has been sent. I will reply to your email within one business day.",
  failure: "Your message wasn't sent because of a technical error. Try again or write to lyudmila.et@gmail.com.",
  honeypotLabel: "Leave this field empty",
};

export type ContactText = typeof en;

const de: ContactText = {
  labels: { name: "Name", email: "E-Mail", message: "Nachricht" },
  messageHint: "Bis zu 1000 Zeichen",
  submit: "Nachricht senden",
  sending: "Wird gesendet…",
  replyTime: "Ich antworte innerhalb eines Werktags.",
  summaryTitle: "Bitte korrigieren Sie diese Felder, um Ihre Nachricht zu senden:",
  errorPrefix: "Fehler:",
  errors: {
    nameEmpty: "Geben Sie Ihren Namen ein",
    emailEmpty: "Geben Sie Ihre E-Mail-Adresse ein",
    emailFormat: "Die E-Mail-Adresse muss wie name@example.com aussehen",
    messageEmpty: "Geben Sie Ihre Nachricht ein",
    messageTooLong: "Die Nachricht darf höchstens 1000 Zeichen lang sein",
  },
  success: "Ihre Nachricht wurde gesendet. Ich antworte Ihnen innerhalb eines Werktags per E-Mail.",
  failure:
    "Ihre Nachricht wurde wegen eines technischen Fehlers nicht gesendet. Versuchen Sie es erneut oder schreiben Sie an lyudmila.et@gmail.com.",
  honeypotLabel: "Dieses Feld leer lassen",
};

export const contactTexts: Record<Locale, ContactText> = { en, de };

export const emptyContactValues: ContactValues = { name: "", email: "", message: "" };

/** Values exactly as typed: they go back into the fields, so nothing the visitor wrote is lost. */
export function readContactValues(formData: FormData): ContactValues {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Checks ignore spaces at the start and end. Returns one error text per field, in the form's order. */
export function validateContact(values: ContactValues, locale: Locale): ContactErrors {
  const text = contactTexts[locale].errors;
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = text.nameEmpty;

  if (!email) errors.email = text.emailEmpty;
  else if (!emailPattern.test(email)) errors.email = text.emailFormat;

  if (!message) errors.message = text.messageEmpty;
  // Count characters, not UTF-16 units, so an emoji counts as one.
  else if (Array.from(message).length > MESSAGE_LIMIT) errors.message = text.messageTooLong;

  return errors;
}

export type ContactState = {
  status: "idle" | "invalid" | "success" | "failed";
  values: ContactValues;
  errors: ContactErrors;
};

export const initialContactState: ContactState = { status: "idle", values: emptyContactValues, errors: {} };
