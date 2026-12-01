/**
 * CONTACT FORM INTEGRATION
 * ---------------------------------------------------------------------------
 * The form is fully built (validation, loading, success, and error states) but
 * it is NOT connected to a backend yet. Until it is, submissions are not stored
 * or sent anywhere, and the form tells the visitor so instead of pretending.
 *
 * TO CONNECT IT (store in a database + notify the owner):
 *
 * 1. Create an endpoint that accepts a JSON POST with the `ContactPayload`
 *    shape below. Recommended: a Supabase Edge Function that
 *      a) inserts the row into a `contact_submissions` table
 *         (enable Row Level Security: allow INSERT only, no public SELECT,
 *          so visitor data is never readable from the browser), and
 *      b) emails the owner (Resend, SendGrid, or Postmark) with the visitor's
 *         name, email, phone, company, project type, and message.
 *    Simpler alternatives that also accept JSON: Formspree, Basin, Getform.
 *
 * 2. Add the endpoint URL to a `.env` file in the project root:
 *      VITE_CONTACT_ENDPOINT=https://<your-endpoint>
 *    then rebuild. No component changes are needed.
 *
 * Never put private API keys in this file or in any VITE_ variable. They are
 * shipped to the browser. Keep secrets inside the server-side function.
 */

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  message: string;
  submittedAt: string;
  source: string;
}

export class ContactNotConfiguredError extends Error {
  constructor() {
    super("Contact endpoint is not configured.");
    this.name = "ContactNotConfiguredError";
  }
}

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? "";
const TIMEOUT_MS = 15000;

export const isContactConfigured = ENDPOINT.length > 0;

export async function submitContact(payload: ContactPayload): Promise<void> {
  if (!isContactConfigured) {
    throw new ContactNotConfiguredError();
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}`);
    }
  } finally {
    window.clearTimeout(timer);
  }
}

/* ---------------------------------------------------------------------------
   Validation
   --------------------------------------------------------------------------- */

export interface ContactFields {
  name: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};

  if (!fields.name.trim()) {
    errors.name = "Please add your name.";
  }

  const email = fields.email.trim();
  if (!email) {
    errors.email = "Please add your email so I can reply.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email, like name@company.com.";
  }

  const phone = fields.phone.trim();
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    const validChars = /^[+\d\s().-]+$/.test(phone);
    if (!validChars || digits.length < 7 || digits.length > 15) {
      errors.phone = "Use 7 to 15 digits, or leave this blank.";
    }
  }

  if (fields.message.length > 2000) {
    errors.message = "Please keep your message under 2,000 characters.";
  }

  return errors;
}
