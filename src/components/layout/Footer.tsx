import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTACT } from "@/data/properties";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Our Properties", href: "/properties" },
      { label: "Landlord Services", href: "/landlord-services" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Find a home",
    links: [
      { label: "Standard", href: "/properties?type=standard-room#property-listings" },
      { label: "En-suite", href: "/properties?type=en-suite#property-listings" },
      { label: "Private Nest", href: "/properties?type=private-nest#property-listings" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-brass/50 bg-navy text-cream">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 items-start gap-x-4 gap-y-4 py-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          <div className="col-span-full flex items-center gap-3 lg:col-span-1 lg:flex-col lg:items-start lg:gap-2">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center rounded-lg border border-brass/60 bg-ivory px-2 py-1 shadow-sm"
              aria-label="Nest Lettings home"
            >
              <Image src="/images/logo.png" alt="" width={132} height={93} className="h-auto w-16" />
            </Link>
            <p className="max-w-[30ch] text-xs leading-snug text-cream/80">
              Residential lettings and property management in Sutton in Ashfield and Nottinghamshire.
            </p>
          </div>

          {footerLinks.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-champagne">
                {group.title}
              </h3>
              <ul className="space-y-1 text-sm leading-snug text-cream/80">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="underline-offset-4 transition-colors hover:text-champagne hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-full min-w-0 sm:col-span-1">
            <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-champagne">
              Sutton in Ashfield branch
            </h3>
            <address className="space-y-1 text-sm leading-snug text-cream/80 not-italic">
              <a
                href={SITE_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-colors hover:text-champagne tabular-nums"
              >
                {SITE_CONTACT.addressLine1}
                <br />
                {SITE_CONTACT.addressLine2}
                <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3 text-champagne" />
              </a>
              <a href={`mailto:${SITE_CONTACT.email}`} className="block [overflow-wrap:anywhere] transition-colors hover:text-champagne">
                {SITE_CONTACT.email}
              </a>
              <span className="block text-xs tabular-nums">
                <strong className="block">Opening hours</strong>
                {SITE_CONTACT.hoursWeekday}
              </span>
            </address>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-3">
          <div className="space-y-1 text-xs leading-snug text-cream/80">
            <p>
              Nest Lettings is a member of The Property Redress Scheme and holds Client Money Protection through
              UKALA. {/* TODO: add membership numbers and link the CMP certificate once supplied. */}
              We comply with the Tenant Fees Act 2019.
            </p>
            <p>© {new Date().getFullYear()} Nest Lettings. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
