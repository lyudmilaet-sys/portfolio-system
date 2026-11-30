"use server";

import { Resend } from "resend";
import {
  HONEYPOT_FIELD,
  emptyContactValues,
  readContactValues,
  validateContact,
  type ContactState,
  type ContactValues,
} from "./validation";

// Without an own domain Resend sends only from its test address and only to the
// account owner's email (the one used to sign up in Resend).
const FROM = "Portfolio <onboarding@resend.dev>";
const TO = "lyudmila.et@gmail.com";

/** Sends the message to Liudmyla. Reply-To is the visitor, so «Reply» in the mail app writes to them. */
async function sendEmail(values: ContactValues) {
  // Set in Vercel (Settings → Environment Variables) and locally in .env.local. Never in the code.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const name = values.name.trim();
  const email = values.email.trim();
  const { error } = await new Resend(apiKey).emails.send({
    from: FROM,
    to: TO,
    replyTo: email,
    subject: `Portfolio: new message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${values.message.trim()}`,
  });
  // Resend returns errors instead of throwing them.
  if (error) throw new Error(`Resend: ${error.name} — ${error.message}`);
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
