"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/icons";

// Below the lg breakpoint (1024px) the header links move into this sidebar.
// It is a modal <dialog>: Esc closes it, focus stays inside it while it is
// open, and focus returns to the menu button when it closes.
const DESKTOP_QUERY = "(min-width: 64rem)";

const circleButton =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink text-ink hover:bg-ink hover:text-cream";

export default function MobileMenu({ links }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);

  // If the screen gets wide enough for the inline links, close the sidebar.
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = (event) => {
      if (event.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    dialogRef.current.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current.close();
  }

  // A click on the dimmed area outside the panel lands on the <dialog> itself.
  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) closeMenu();
  }

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={`${circleButton} lg:hidden`}
      >
        <MenuIcon size={22} strokeWidth={2} />
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={closeOnBackdrop}
        className="mobile-menu m-0 ml-auto h-dvh max-h-none w-[min(340px,86vw)] max-w-none border-0 border-l-2 border-ink bg-cream p-0 text-ink"
      >
        <div className="flex h-full flex-col gap-8 overflow-y-auto px-6 pt-5 pb-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-[34px] leading-none font-black tracking-[-0.5px] text-teal italic">
              Voyaj
            </span>
            <button type="button" onClick={closeMenu} className={circleButton}>
              <CloseIcon size={20} strokeWidth={2.2} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Sections">
            <ul className="border-t-2 border-ink">
              {links.map((link) => (
                <li key={link.href} className="border-b border-line-strong">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="group flex min-h-16 items-center justify-between gap-4 py-3 font-display text-[26px] leading-tight italic"
                  >
                    {link.label}
                    <ArrowIcon
                      size={22}
                      strokeWidth={2}
                      className="shrink-0 text-teal transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-4">
            <span className="flex h-8 -rotate-2 items-center gap-2 self-start border-[1.5px] border-tomato-deep px-3 text-xs font-semibold tracking-[1.6px] text-tomato-deep uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-tomato" />
              Available soon on Android
            </span>
            <Link
              href="/#waitlist"
              onClick={closeMenu}
              className="flex h-14 items-center justify-center rounded-[28px] bg-tomato text-base font-semibold text-white hover:bg-tomato-deep"
            >
              Join the waitlist
            </Link>
            <span className="font-display text-[17px] text-ink-soft italic">
              The easy way to plan your next trip.
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
