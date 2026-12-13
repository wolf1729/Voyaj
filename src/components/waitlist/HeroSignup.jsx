"use client";

import { CheckIcon } from "@/components/icons";
import { focusOnMount, useWaitlistSignup } from "./useWaitlistSignup";

export default function HeroSignup() {
  const { joined, sending, error, submittedHere, submit, clearError } = useWaitlistSignup();

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    submit({ email: data.get("email") });
  }

  return (
    <div aria-live="polite" className="flex max-w-[560px] flex-col gap-2.5">
      {joined ? (
        <div
          ref={submittedHere ? focusOnMount : undefined}
          tabIndex={-1}
          className="flex items-center gap-4 border-[1.5px] border-teal bg-card px-4.5 py-4 focus:outline-none"
        >
          <span
            aria-hidden="true"
            className="flex size-13 shrink-0 -rotate-12 items-center justify-center rounded-full border-2 border-teal text-teal"
          >
            <CheckIcon size={24} strokeWidth={2.6} />
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-display text-[22px] font-extrabold">You are on the waitlist.</span>
            <span className="text-sm text-ink-soft">We will send you an email when Voyaj is available.</span>
          </span>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} aria-busy={sending} className="flex flex-col gap-2">
          <label htmlFor="hero-email" className="text-sm font-semibold">
            Your email address
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id="hero-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              onChange={clearError}
              aria-invalid={error?.onEmail || undefined}
              aria-describedby={error ? "hero-email-error hero-email-hint" : "hero-email-hint"}
              className="h-14 min-w-0 flex-[1_1_240px] rounded-none border-[1.5px] border-ink bg-card px-4 text-base text-ink aria-invalid:border-tomato-deep"
            />
            <button
              type="submit"
              disabled={sending}
              className="h-14 flex-none cursor-pointer rounded-[28px] bg-tomato px-6.5 text-base font-semibold text-white hover:bg-tomato-deep disabled:cursor-wait disabled:opacity-70 max-sm:w-full"
            >
              {sending ? "Joining…" : "Join the waitlist"}
            </button>
          </div>
          {error && (
            <p id="hero-email-error" className="text-sm font-semibold text-tomato-deep">
              {error.message}
            </p>
          )}
          <span id="hero-email-hint" className="text-[13px] text-ink-muted">
            One email at launch. No spam.
          </span>
        </form>
      )}
    </div>
  );
}
