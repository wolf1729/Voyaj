// Client side of the waitlist: email validation and the call to the backend
// (voyaj-backend: POST /api/v1/waitlist).

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const REQUEST_TIMEOUT_MS = 15000;

/** Thrown by joinWaitlist. `reason` is "invalid" (the server refused the email) or "failed". */
export class WaitlistError extends Error {
  constructor(reason) {
    super(`Waitlist request ${reason}`);
    this.name = "WaitlistError";
    this.reason = reason;
  }
}

/**
 * Checks an email address before it is sent.
 * @returns {"empty" | "invalid" | null} The problem, or null if the email is valid.
 */
export function validateEmail(value) {
  const email = String(value ?? "").trim();
  if (!email) return "empty";
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) return "invalid";
  return null;
}

export function waitlistUrl() {
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
  return `${apiUrl}/api/v1/waitlist`;
}

function timeoutSignal() {
  return typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
    ? AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    : undefined;
}

/**
 * Adds an email to the waitlist. The backend also answers with success when
 * the email is already on the list.
 * @param {{ email: string, destination?: string }} entry
 * @throws {WaitlistError}
 */
export async function joinWaitlist({ email, destination }) {
  const payload = { email: String(email).trim() };
  const place = String(destination ?? "").trim();
  if (place) payload.destination = place;

  let response;
  try {
    response = await fetch(waitlistUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: timeoutSignal(),
    });
  } catch {
    throw new WaitlistError("failed");
  }

  if (response.status === 400) throw new WaitlistError("invalid");
  if (!response.ok) throw new WaitlistError("failed");
}
