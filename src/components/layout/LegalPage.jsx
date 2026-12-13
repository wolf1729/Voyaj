import { LEGAL_UPDATED } from "@/lib/site";

// Shared layout for /privacy and /terms. The text inside is styled by
// .legal-copy in globals.css.
export default function LegalPage({ title, intro, children }) {
  return (
    <main className="mx-auto max-w-[780px] px-(--gutter) pt-10 pb-24 max-sm:pt-6 max-sm:pb-16">
      <span className="flex h-8 w-fit -rotate-2 items-center border-[1.5px] border-tomato-deep px-3 text-xs font-semibold tracking-[1.6px] text-tomato-deep uppercase">
        Last updated: {LEGAL_UPDATED}
      </span>
      <h1 className="mt-6 font-display text-[clamp(42px,5vw,64px)] leading-[1] font-extrabold tracking-[-1.5px]">
        {title}
      </h1>
      <p className="mt-5 border-b-2 border-ink pb-8 text-[19px] leading-[1.55] text-ink-soft">{intro}</p>
      <div className="legal-copy">{children}</div>
    </main>
  );
}
