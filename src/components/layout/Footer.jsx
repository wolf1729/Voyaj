import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

const linkClass = "flex h-11 items-center text-teal underline underline-offset-3";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-x-10 gap-y-6 px-(--gutter) pt-11 pb-13">
        <div className="flex flex-col gap-2">
          <span className="font-display text-[34px] leading-none font-black text-teal italic">Voyaj</span>
          <span className="font-display text-[17px] text-ink-soft italic">The easy way to plan your next trip.</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          <Link href="/privacy" className={linkClass}>
            Privacy policy
          </Link>
          <Link href="/terms" className={linkClass}>
            Terms of use
          </Link>
          <span className="flex h-11 items-center text-ink-muted">© 2026 Voyaj</span>
        </nav>
      </div>
    </footer>
  );
}
