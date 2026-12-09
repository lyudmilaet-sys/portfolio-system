// Contact form: texts, values and checks shared by the form (browser) and the Server Action.
// Texts: docs/copy.md, «форма заявки». Don't edit them here without updating copy.md.

export const MESSAGE_LIMIT = 1000;

/** Honeypot field name: neutral, unlike any contact field, so autofill never fills it. */
export const HONEYPOT_FIELD = "nectar";

export const contactFields = ["name", "email", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactText = {
  labels: { name: "Name", email: "Email", message: "Message" },
  messageHint: "Up to 1000 characters",
  submit: "Send message",
  sending: "Sending…",
  replyTime: "I reply within one business day.",
  summaryTitle: "To send your message, correct these fields:",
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
} as const;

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
export function validateContact(values: ContactValues): ContactErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = contactText.errors.nameEmpty;

  if (!email) errors.email = contactText.errors.emailEmpty;
  else if (!emailPattern.test(email)) errors.email = contactText.errors.emailFormat;

  if (!message) errors.message = contactText.errors.messageEmpty;
  // Count characters, not UTF-16 units, so an emoji counts as one.
  else if (Array.from(message).length > MESSAGE_LIMIT) errors.message = contactText.errors.messageTooLong;

  return errors;
}

export type ContactState = {
  status: "idle" | "invalid" | "success" | "failed";
  values: ContactValues;
  errors: ContactErrors;
};

export const initialContactState: ContactState = { status: "idle", values: emptyContactValues, errors: {} };
