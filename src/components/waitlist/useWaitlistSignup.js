"use client";

import { useState } from "react";
import { joinWaitlist, validateEmail, WaitlistError } from "@/lib/waitlist";
import { useWaitlist } from "./WaitlistProvider";

export const WAITLIST_MESSAGES = {
  empty: "Enter your email address.",
  invalid: "Enter a valid email address. For example: you@example.com",
  failed: "We could not add your email. Try again.",
};

/**
 * Form state for one waitlist form.
 * `error.onEmail` is true when the problem is the email field (not the request).
 * `submittedHere` is true when this form (not the other one) sent the email.
 */
export function useWaitlistSignup() {
  const { joined, markJoined } = useWaitlist();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [submittedHere, setSubmittedHere] = useState(false);

  async function submit({ email, destination }) {
    if (sending) return;

    const problem = validateEmail(email);
    if (problem) {
      setError({ onEmail: true, message: WAITLIST_MESSAGES[problem] });
      return;
    }

    setError(null);
    setSending(true);
    try {
      await joinWaitlist({ email, destination });
      setSubmittedHere(true);
      markJoined();
    } catch (err) {
      const reason = err instanceof WaitlistError ? err.reason : "failed";
      setError({ onEmail: reason === "invalid", message: WAITLIST_MESSAGES[reason] });
    } finally {
      setSending(false);
    }
  }

  function clearError() {
    if (error) setError(null);
  }

  return { joined, sending, error, submittedHere, submit, clearError };
}

/** Ref callback: moves keyboard focus to the success message that replaced the form. */
export function focusOnMount(node) {
  node?.focus();
}
