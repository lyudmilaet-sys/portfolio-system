"use server";

import {
  HONEYPOT_FIELD,
  emptyContactValues,
  readContactValues,
  validateContact,
  type ContactState,
} from "./validation";

/**
 * Contact form Server Action. Runs the same checks as the browser (never trust the client).
 * For now it only validates and reports success: sending the email is the next step.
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
    // Next step: send the email here. A failure returns "failed" with the values kept.
    return { status: "success", values: emptyContactValues, errors: {} };
  } catch {
    return { status: "failed", values, errors: {} };
  }
}
