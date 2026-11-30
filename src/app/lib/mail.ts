import { Resend } from "resend";

// Without an own domain Resend sends only from its test address and only to the
// account owner's email (the one used to sign up in Resend).
const FROM = "Portfolio <onboarding@resend.dev>";
const TO = "lyudmila.et@gmail.com";

/**
 * Sends a plain-text email to Liudmyla. Reply-To is the visitor, so «Reply» in the mail app
 * writes to them. Used only from Server Actions (contact form, review form). Throws on failure.
 */
export async function sendToLiudmyla({ subject, text, replyTo }: { subject: string; text: string; replyTo: string }) {
  // Set in Vercel (Settings → Environment Variables) and locally in .env.local. Never in the code.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");

  const { error } = await new Resend(apiKey).emails.send({ from: FROM, to: TO, replyTo, subject, text });
  // Resend returns errors instead of throwing them.
  if (error) throw new Error(`Resend: ${error.name} — ${error.message}`);
}
