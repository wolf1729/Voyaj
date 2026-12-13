"use client";

import { CheckIcon } from "@/components/icons";
import { focusOnMount, useWaitlistSignup } from "./useWaitlistSignup";

const inputClass =
  "h-13 rounded-none bg-cream px-4 text-base text-ink aria-invalid:border-tomato-deep";

export default function WaitlistCardForm() {
  const { joined, sending, error, submittedHere, submit, clearError } = useWaitlistSignup();
  const emailError = error?.onEmail ? error : null;
  const submitError = error && !error.onEmail ? error : null;

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submit({ email: data.get("email"), destination: data.get("destination") });
  }

  return (
    <div aria-live="polite">
      {joined ? (
        <div
          ref={submittedHere ? focusOnMount : undefined}
          tabIndex={-1}
          className="flex flex-col items-start gap-3 border-[1.5px] border-teal bg-cream p-5 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex size-16 -rotate-12 items-center justify-center rounded-full border-2 border-teal text-teal"
          >
            <CheckIcon size={28} strokeWidth={2.6} />
          </span>
          <span className="font-display text-[26px] font-extrabold">You are on the waitlist.</span>
          <span className="text-[15px] leading-[1.5] text-ink-soft">
            We will send you an email at launch. Send this page to your friends.
          </span>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} aria-busy={sending} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wl-email" className="text-sm font-semibold">
              Email address
            </label>
            <input
              id="wl-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              onChange={clearError}
              aria-invalid={emailError ? true : undefined}
              aria-describedby={emailError ? "wl-email-error" : undefined}
              className={`${inputClass} border-[1.5px] border-ink`}
            />
            {emailError && (
              <p id="wl-email-error" className="text-sm font-semibold text-tomato-deep">
                {emailError.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wl-where" className="text-sm font-semibold">
              Your first destination <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="wl-where"
              name="destination"
              type="text"
              maxLength={100}
              placeholder="For example: Kyoto or Goa"
              className={`${inputClass} border border-line-strong`}
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="h-14 cursor-pointer rounded-[28px] bg-tomato text-[17px] font-semibold text-white hover:bg-tomato-deep disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? "Joining…" : "Join the waitlist"}
          </button>
          {submitError && (
            <p className="text-sm font-semibold text-tomato-deep">{submitError.message}</p>
          )}
          <span className="text-[13px] text-ink-muted">No spam. Unsubscribe at any time.</span>
        </form>
      )}
    </div>
  );
}
