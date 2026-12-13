import Link from "next/link";
import MobileMenu from "./MobileMenu";

// The links start with "/" so they also work from /privacy and /terms.
const SECTION_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#booking", label: "Tickets and hotels" },
  { href: "/#faq", label: "Questions" },
];

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1280px] items-center gap-x-8 px-(--gutter) py-5 max-lg:gap-x-2">
      <Link href="/#top" className="flex items-center gap-3 text-teal max-lg:mr-auto">
        <span className="font-display text-[34px] leading-none font-black tracking-[-0.5px] italic">
          Voyaj
        </span>
      </Link>
      <nav aria-label="Sections" className="flex grow items-center gap-1 max-lg:hidden">
        {SECTION_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex h-11 items-center px-3 font-display text-[17px] whitespace-nowrap text-ink italic underline-offset-4 hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link
        href="/#waitlist"
        className="flex h-11 shrink-0 items-center rounded-[22px] bg-tomato px-5 text-[15px] font-semibold text-white hover:bg-tomato-deep max-sm:px-4 max-sm:text-sm"
      >
        Join the waitlist
      </Link>
      <MobileMenu links={SECTION_LINKS} />
    </header>
  );
}
