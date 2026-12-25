"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { SITE_CONTACT } from "@/data/properties";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Properties", href: "/properties" },
  { label: "Landlord Services", href: "/landlord-services" },
  { label: "Contact Us", href: "/contact-us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on route change.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!open || !menu) return;

    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.showModal();
    closeRef.current?.focus({ preventScroll: true });
    const toggle = toggleRef.current;
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      menu.close();
      document.body.style.overflow = prev;
      if (toggle?.getClientRects().length) toggle.focus({ preventScroll: true });
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-navy/[0.06] bg-cream/90 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_-18px_rgba(12,35,56,0.35)]" : ""
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Nest Lettings home">
            <Image
              src="/images/logo.png"
              alt=""
              width={68}
              height={48}
              className="h-12 w-auto"
              priority
            />
            <span className="hidden sm:block">
              <span className="block text-sm font-semibold tracking-[0.12em] text-navy">NEST LETTINGS</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                Nottinghamshire
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative py-2 text-[14px] font-semibold transition-colors ${
                    active ? "text-navy" : "text-navy/70 hover:text-navy"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full bg-gold transition-transform duration-300 ease-[var(--ease-lux)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-brass/50 bg-ivory text-navy lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>
      <dialog
        ref={menuRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-[88%] max-w-[380px] flex-col overflow-y-auto overscroll-contain bg-cream text-navy shadow-2xl supports-[height:100dvh]:h-dvh open:flex backdrop:bg-navy/45 backdrop:backdrop-blur-[2px]"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) {
            setOpen(false);
          }
        }}
      >
        <div className="sticky top-0 z-10 flex min-h-20 shrink-0 items-center justify-between gap-3 border-b border-navy/[0.06] bg-cream px-5 pt-[env(safe-area-inset-top)]">
          <span id="mobile-menu-title" className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">Menu</span>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-brass/50 text-navy"
            aria-label="Close menu"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav className="flex shrink-0 flex-col px-3 py-4" aria-label="Mobile">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-4 text-[17px] font-semibold ${
                  active ? "bg-soft-ivory text-navy" : "text-navy/80"
                }`}
              >
                {link.label}
                {active && <span aria-hidden="true" className="h-[2px] w-6 shrink-0 rounded-full bg-gold" />}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto shrink-0 space-y-3 border-t border-navy/[0.06] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
          <a
            href={SITE_CONTACT.phoneHref}
            className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy px-3 text-center text-[15px] font-semibold text-cream"
          >
            <Phone aria-hidden="true" className="size-4 shrink-0 text-gold" />
            Call {SITE_CONTACT.phoneDisplay}
          </a>
          <p className="text-center text-xs text-navy/70 tabular-nums">{SITE_CONTACT.hoursWeekday} · {SITE_CONTACT.hoursWeekend}</p>
        </div>
      </dialog>
    </>
  );
}
