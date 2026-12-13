import { CheckIcon } from "@/components/icons";
import HeroSignup from "@/components/waitlist/HeroSignup";
import HeroCollage from "./HeroCollage";

const PROMISES = ["Available on Android first, then on iOS", "Plan alone or with friends"];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-(--gutter) pt-12 pb-24 max-sm:gap-10 max-sm:pt-6 max-sm:pb-16"
    >
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5.5">
        <span className="flex h-8 -rotate-2 items-center gap-2 self-start border-[1.5px] border-tomato-deep px-3 text-xs font-semibold tracking-[1.6px] text-tomato-deep uppercase">
          <span aria-hidden="true" className="size-2 rounded-full bg-tomato" />
          Available soon on Android
        </span>
        <h1
          id="hero-title"
          className="font-display text-[clamp(46px,5.4vw,80px)] leading-[0.98] font-extrabold tracking-[-1.5px]"
        >
          Change your saved reels into{" "}
          <span className="font-semibold text-teal italic">booked trips.</span>
        </h1>
        <p className="max-w-[560px] text-[19px] leading-[1.55] text-ink-soft">
          Voyaj makes a plan for each day from your saved reels. Plan with your friends and book in
          one app.
        </p>
        <HeroSignup />
        <ul className="flex flex-wrap gap-x-4.5 gap-y-1.5 text-sm text-ink-soft">
          {PROMISES.map((promise) => (
            <li key={promise} className="flex items-center gap-1.5">
              <CheckIcon size={16} strokeWidth={2.4} className="text-teal" />
              {promise}
            </li>
          ))}
        </ul>
      </div>
      <HeroCollage />
    </section>
  );
}
