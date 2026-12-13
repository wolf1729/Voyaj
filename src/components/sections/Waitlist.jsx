import WaitlistCardForm from "@/components/waitlist/WaitlistCardForm";

export default function Waitlist() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="border-y-2 border-ink bg-sand">
      <div className="mx-auto max-w-[1120px] px-(--gutter) py-22 max-sm:py-14">
        <div className="relative flex -rotate-[0.6deg] flex-wrap gap-3.5 border border-line bg-card p-3.5 shadow-[0_22px_50px_rgba(35,32,26,.18)]">
          {/* Postcard picture */}
          <div className="relative flex min-h-[400px] flex-[1_1_340px] flex-col justify-between gap-6 bg-teal bg-stripes p-6 text-cream max-sm:min-h-[280px]">
            <span className="text-[11px] tracking-[1.4px] uppercase">Photo · your next trip</span>
            <span className="font-display text-[clamp(36px,10vw,46px)] leading-[0.95] font-black">
              <span className="mb-1.5 block text-2xl font-medium italic">Greetings from</span>
              your next destination
            </span>
            <span
              aria-hidden="true"
              className="absolute top-6.5 right-6.5 flex size-22 -rotate-[14deg] flex-col items-center justify-center rounded-full border-[1.5px] border-cream/85 text-[11px] leading-[1.4] font-semibold tracking-[1.4px]"
            >
              <span>VOYAJ</span>
              <span>SOON</span>
            </span>
          </div>

          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-4.5 px-7 pt-7 pb-6 max-sm:px-2 max-sm:pt-3">
            <h2
              id="waitlist-title"
              className="font-display text-[clamp(34px,3.4vw,48px)] leading-[1.02] font-extrabold tracking-[-1px]"
            >
              Get a place on the waitlist
            </h2>
            <p className="text-[17px] leading-[1.55] text-ink-soft">We send one email when Voyaj is available.</p>
            <WaitlistCardForm />
          </div>
        </div>
      </div>
    </section>
  );
}
