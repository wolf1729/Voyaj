import Hero from "@/components/sections/Hero";
import Steps from "@/components/sections/Steps";
import Features from "@/components/sections/Features";
import Booking from "@/components/sections/Booking";
import Waitlist from "@/components/sections/Waitlist";
import Faq from "@/components/sections/Faq";
import { WaitlistProvider } from "@/components/waitlist/WaitlistProvider";

// The header and footer come from app/layout.js.
export default function Home() {
  return (
    <WaitlistProvider>
      {/* Clips the tilted cards and the hero collage at the screen edges. */}
      <main className="overflow-x-clip">
        <Hero />
        <Steps />
        <Features />
        <Booking />
        <Waitlist />
        <Faq />
      </main>
    </WaitlistProvider>
  );
}
