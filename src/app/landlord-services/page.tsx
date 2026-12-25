import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";
import {
  ADDITIONAL_CHARGES,
  LANDLORD_SERVICES,
  SERVICE_PACKAGES,
  PROCESS_STEPS,
  COMPLIANCE_ITEMS,
} from "@/data/services";
import { getWhatsAppUrl } from "@/data/properties";
import { EditorialPageHero } from "@/components/sections/EditorialPageHero";
import { LandlordCalculator } from "@/components/sections/LandlordCalculator";

export const metadata: Metadata = {
  title: "Landlord Services & Fees",
  description:
    "Four flexible ways to let, collect rent, and manage your investment property in Sutton in Ashfield and Nottinghamshire.",
};

export default function LandlordServicesPage() {
  return (
    <>
      <EditorialPageHero
        headingId="landlord-heading"
        eyebrow="Landlord services"
        title="Your property,"
        accent="our priority."
        description="From finding the right tenant to managing your property day to day, our Nottinghamshire team helps you choose the support you need."
        image="/images/editorial/standard-living.jpg"
      >
        <Link
          href="/contact-us?type=landlord&property=Rental%20valuation#enquiry-form"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-champagne px-4 text-sm font-bold text-navy transition-colors hover:bg-ivory"
        >
          Request a free valuation
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
        <a
          href="#service-tiers"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ivory transition-colors hover:text-champagne"
        >
          Compare our services
          <ArrowDown aria-hidden="true" className="size-4 text-champagne" />
        </a>
      </EditorialPageHero>

      <section id="service-tiers" aria-labelledby="services-heading" className="bg-cream py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-6">
              <h2 id="services-heading" className="text-3xl font-medium text-navy sm:text-4xl">
                Four ways to work{" "}
                <span className="italic font-medium text-[#805B35]">
                  with us.
                </span>
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-[#0C2338]/80 leading-relaxed">
              From finding your next tenant to coordinating the day-to-day
              management of your property, choose the level of support that fits
              your portfolio.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICE_PACKAGES.map(({ name, focus, summary }, index) => {
              const featured = name === "Full";
              // Show services introduced at higher tiers before shared basics.
              const included = LANDLORD_SERVICES
                .filter(([, ...values]) => values[index] === "✓")
                .sort((a, b) => b.indexOf("✓") - a.indexOf("✓"));
              const extras = LANDLORD_SERVICES.filter(([, ...values]) =>
                values[index] === "OPT" || values[index] === "SOON"
              );
              const features = included.map(([service]) => (
                <li key={service} className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold" />
                  {service}
                </li>
              ));

              return (
                <article
                  key={name}
                  className={`flex flex-col rounded-2xl border p-5 xl:p-6 ${
                    featured
                      ? "border-gold bg-navy text-white shadow-xl"
                      : "border-navy/10 border-t-2 border-t-gold/70 bg-white text-navy shadow-lux"
                  }`}
                >
                  <div className={`flex min-h-5 items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-widest ${featured ? "text-champagne" : "text-eyebrow"}`}>
                    <span>0{index + 1} / {focus}</span>
                    {featured && (
                      <span className="rounded-full bg-gold px-2 py-0.5 tracking-wide text-navy">Popular</span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-xl font-bold">{name}</h3>
                  <p className="mt-2 text-xs leading-relaxed opacity-80 md:min-h-20 lg:min-h-24 xl:min-h-20">{summary}</p>
                  <p className={`mt-4 rounded-xl px-3 py-2.5 text-xs font-bold ${featured ? "bg-white/10 text-champagne" : "bg-cream ring-1 ring-navy/10"}`}>
                    {included.length} services included
                  </p>
                  <div className="mt-5 grow text-xs leading-relaxed">
                    <ul className="space-y-2.5">{features.slice(0, 4)}</ul>
                    {features.length > 4 && (
                      <details className="group mt-3">
                        <summary className={`flex cursor-pointer list-none items-center gap-1 font-bold ${featured ? "text-champagne" : "text-eyebrow"}`}>
                          <span className="group-open:hidden">Show {features.length - 4} more services</span>
                          <span className="hidden group-open:inline">Show fewer services</span>
                          <ChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
                        </summary>
                        <ul className="mt-3 space-y-2.5">{features.slice(4)}</ul>
                      </details>
                    )}
                    {extras.map(([service, ...values]) => (
                      <p key={service} className="mt-3 flex items-start gap-2">
                        <span className="rounded bg-cream px-1.5 text-[10px] font-bold text-eyebrow">{values[index]}</span>
                        {service}
                      </p>
                    ))}
                  </div>
                  <div className={`mt-6 border-t pt-4 ${featured ? "border-white/15" : "border-brass/30"}`}>
                    <Link
                      href={`/contact-us?type=landlord&property=${name}%20package#enquiry-form`}
                      className={`inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full px-2 text-xs font-semibold transition-colors ${
                        featured ? "bg-gold text-navy hover:bg-champagne" : "bg-navy text-white hover:bg-deep-blue"
                      }`}
                    >
                      Enquire about {name}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <p id="service-notes" className="mt-4 text-xs leading-relaxed text-navy/80">
            OPT = separately agreed service and fee. SOON = landlord portal access following activation.
            Legal protection and legal representation are excluded. HMO-specific services require separate arrangements.
          </p>
        </div>
      </section>

      <section aria-labelledby="fees-heading" className="border-y border-brass/25 bg-soft-ivory py-10 text-navy sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid items-end gap-4 lg:grid-cols-2 lg:gap-6">
            <h2 id="fees-heading" className="text-3xl font-medium text-balance sm:text-4xl">
              Fees, protection{" "}
              <span className="text-bronze italic">&amp; next steps.</span>
            </h2>
            <p className="text-sm leading-relaxed text-navy/80 sm:text-base">
              Clear responsibilities, straightforward communication and a service tailored to your property.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-brass/30 bg-white shadow-lux">
            <table className="w-full table-fixed text-xs leading-relaxed sm:text-sm">
              <caption className="border-b-2 border-gold bg-navy px-4 py-4 text-left text-xs font-bold tracking-widest text-champagne uppercase sm:px-6">
                Additional charges
              </caption>
              <tbody className="divide-y divide-brass/20">
                {ADDITIONAL_CHARGES.map(([service, charge]) => (
                  <tr key={service} className="even:bg-cream/70">
                    <th scope="row" className="px-3 py-4 text-left font-medium sm:px-6">
                      {service}
                    </th>
                    <td className="px-3 py-4 text-right font-bold tabular-nums sm:px-6">{charge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 02 / Interactive Yield & Fee Estimator */}
      <LandlordCalculator />

      {/* 03 / The Nest Lettings Process */}
      <section className="py-16 bg-white border-y border-[#BFA178]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
              02 / How It Works
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0C2338]">
              From rental valuation to{" "}
              <span className="italic font-medium text-[#805B35]">
                stress-free letting.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#FFF8EE] border border-navy/[0.07] p-6 space-y-3"
              >
                <span className="inline-block text-2xl font-semibold text-[#805B35] tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#0C2338]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#0C2338]/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 / UK Legal Compliance & Protection */}
      <section className="py-16 bg-[#F8F5EE]/60 border-b border-navy/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>03 / UK Legal Compliance</span>
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#0C2338]">
                Protected against evolving UK letting laws
              </h2>
            </div>
            <a
              href={getWhatsAppUrl(
                "Hello Nest Lettings, I would like to book a free rental valuation for my property."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0C2338] text-white text-xs font-semibold hover:bg-[#173652] transition-colors shrink-0"
            >
              <span>Request a Free Rental Valuation</span>
              <ArrowUpRight className="w-4 h-4 text-[#C49354]" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPLIANCE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-navy/[0.07] p-5 space-y-2"
              >
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#FFF8EE] border border-navy/[0.07] text-[11px] font-bold text-[#805B35]">
                  {item.code}
                </span>
                <h3 className="text-base font-bold text-[#0C2338]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#0C2338]/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
