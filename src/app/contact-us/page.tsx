import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowDown, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, getWhatsAppUrl } from "@/data/properties";
import { ContactFormWithQuery } from "@/components/forms/ContactFormWithQuery";
import { BranchMap } from "@/components/sections/BranchMap";
import { EditorialPageHero } from "@/components/sections/EditorialPageHero";

export const metadata: Metadata = {
  title: "Contact us",
  alternates: { canonical: "/contact-us" },
  description:
    "Speak with our Sutton in Ashfield lettings and property management team at 31 Outram Street, NG17 4BA or call 01623 553540.",
};

const contactLink = "inline-flex min-h-10 items-center gap-3 rounded-sm text-sm font-medium text-cream transition-colors hover:text-champagne";

export default function ContactUsPage() {
  return (
    <>
      <EditorialPageHero
        headingId="contact-heading"
        eyebrow="Contact us"
        title="Let’s talk"
        accent="property."
        image="/images/editorial/landlord-interior.jpg"
      >
        <a
          href="#enquiry-form"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-champagne px-4 text-sm font-bold text-navy transition-colors hover:bg-ivory"
        >
          Send an enquiry
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
        <a
          href={SITE_CONTACT.phoneHref}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ivory transition-colors hover:text-champagne"
        >
          Call our team
          <Phone aria-hidden="true" className="size-4 text-champagne" />
        </a>
      </EditorialPageHero>

      <section aria-label="Enquiries and office details" className="bg-cream py-8 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl border border-brass/35 bg-ivory shadow-lux lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div id="enquiry-form" tabIndex={-1} className="min-w-0 lg:col-start-2 lg:row-start-1">
              <Suspense fallback={<div role="status" className="p-6 text-sm text-navy/75 sm:p-9">Loading contact form…</div>}>
                <ContactFormWithQuery />
              </Suspense>
            </div>

            <section aria-labelledby="office-heading" className="flex min-w-0 flex-col bg-navy text-cream lg:col-start-1 lg:row-start-1">
              <div className="bg-linear-to-br from-deep-blue/70 to-navy p-6 sm:p-8 lg:p-9">
                <h2 id="office-heading" className="text-2xl leading-tight font-medium sm:text-3xl">
                  Sutton in Ashfield office
                </h2>

                <div className="mt-6 grid gap-5 border-b border-champagne/25 pb-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div className="flex items-start gap-3 text-sm leading-relaxed text-cream/85">
                    <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-champagne" />
                    <address className="not-italic">
                      {SITE_CONTACT.addressLine1}<br />
                      {SITE_CONTACT.addressLine2}
                    </address>
                  </div>
                  <div className="flex items-start gap-3 text-sm leading-relaxed text-cream/85">
                    <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-champagne" />
                    <div>
                      <h3 className="font-semibold text-cream">Opening hours</h3>
                      <p className="mt-1 tabular-nums">{SITE_CONTACT.hoursWeekday}</p>
                    </div>
                  </div>
                </div>

                <ul className="mt-3">
                  <li>
                    <a href={SITE_CONTACT.phoneHref} className={contactLink}>
                      <Phone aria-hidden="true" className="size-4 shrink-0 text-champagne" />
                      <span className="tabular-nums"><span className="sr-only">Call </span>{SITE_CONTACT.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={contactLink}>
                      <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-champagne" />
                      <span className="tabular-nums">WhatsApp {SITE_CONTACT.whatsappDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE_CONTACT.email}`} className={contactLink}>
                      <Mail aria-hidden="true" className="size-4 shrink-0 text-champagne" />
                      <span className="min-w-0 wrap-break-word">{SITE_CONTACT.email}</span>
                    </a>
                  </li>
                </ul>
              </div>

              <BranchMap />

              <a
                href={SITE_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between gap-3 border-t border-champagne/25 px-6 text-sm font-semibold transition-colors hover:bg-deep-blue focus-visible:-outline-offset-4 sm:px-8 lg:px-9"
              >
                Get directions
                <ArrowUpRight aria-hidden="true" className="size-4 text-champagne" />
              </a>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
