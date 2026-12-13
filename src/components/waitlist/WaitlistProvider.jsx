"use client";

import { createContext, useContext, useState } from "react";

// Shared by the hero form and the waitlist card: when one form succeeds,
// both show "You are on the waitlist."
const WaitlistContext = createContext(null);

export function WaitlistProvider({ children }) {
  const [joined, setJoined] = useState(false);
  const markJoined = () => setJoined(true);

  return <WaitlistContext value={{ joined, markJoined }}>{children}</WaitlistContext>;
}

export function useWaitlist() {
  const context = useContext(WaitlistContext);
  if (!context) {
    throw new Error("useWaitlist must be used inside <WaitlistProvider>");
  }
  return context;
}
