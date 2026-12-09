"use server";

import { sendToLiudmyla } from "@/app/lib/mail";
import {
  HONEYPOT_FIELD,
  emptyContactValues,
  readContactValues,
  validateContact,
  type ContactState,
  type ContactValues,
} from "./validation";

/** Sends the message to Liudmyla; Reply-To is the visitor. */
async function sendEmail(values: ContactValues) {
  const name = values.name.trim();
  const email = values.email.trim();
  await sendToLiudmyla({
    replyTo: email,
    subject: `Portfolio: new message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${values.message.trim()}`,
  });
}

/**
 * Contact form Server Action. Runs the same checks as the browser (never trust the client),
 * then sends the email through Resend.
 */
export async function sendContact(_previous: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot filled: a bot. Answer like a success and do nothing.
  const trap = formData.get(HONEYPOT_FIELD);
  if (typeof trap === "string" && trap.length > 0) {
    return { status: "success", values: emptyContactValues, errors: {} };
  }

  const values = readContactValues(formData);
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    // Values go back with the errors: React resets the form after the action.
    return { status: "invalid", values, errors };
  }

  try {
    await sendEmail(values);
    return { status: "success", values: emptyContactValues, errors: {} };
  } catch (error) {
    // Logged on the server (Vercel → Logs) for diagnosis; the visitor sees the approved failure text.
    console.error("Contact form: email not sent.", error);
    return { status: "failed", values, errors: {} };
  }
}
