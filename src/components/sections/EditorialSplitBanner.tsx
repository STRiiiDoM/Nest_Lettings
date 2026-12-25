import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const panels = [
  {
    href: "/properties#property-listings",
    image: "/images/editorial/tenant-interior.jpg",
    audience: "01 / Find your place",
    title: ["Homes with", "a little heart."],
    action: "View our properties",
  },
  {
    href: "/landlord-services",
    image: "/images/editorial/landlord-interior.jpg",
    audience: "02 / Let with confidence",
    title: ["Good care for", "your investment."],
    action: "Explore our services",
  },
];

export function EditorialSplitBanner() {
  return (
    <section
      aria-label="Find a home or let your property"
      className="bg-soft-ivory pb-14 sm:pb-20 lg:pb-24"
    >
      <div className="grid md:grid-cols-2">
        {panels.map((panel) => (
          <article
            key={panel.href}
            className="group relative isolate grid min-h-72 content-between overflow-hidden bg-navy px-[8%] py-6 text-white md:aspect-[1.93] md:px-[10%] md:pt-[5%] md:pb-[3%]"
          >
            <Image
              src={panel.image}
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-black/60 via-black/40 to-black/25" />
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase">
              {panel.audience}
            </p>
            <h2 className="text-[clamp(2rem,3.1vw,4.5rem)] leading-[1.08] font-medium tracking-tight">
              {panel.title[0]}<br />{panel.title[1]}
            </h2>
            <Link
              href={panel.href}
              className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold after:absolute after:inset-0 hover:underline focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-white"
            >
              {panel.action}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </article>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mt-8 flex flex-col items-start gap-6 rounded-sm border-t border-champagne/70 bg-navy px-6 py-8 sm:px-8 sm:py-10 md:flex-row md:items-center md:justify-between lg:mt-10 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne">
              Sutton in Ashfield Branch
            </p>
            <h2 className="mt-3 text-3xl font-medium text-cream lg:text-[2.5rem]">
              What could your property earn?
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/80">
              Get a free rental valuation informed by the local lettings market.
            </p>
          </div>
          <Link
            href="/contact-us?type=landlord"
            className="inline-flex min-h-12 shrink-0 items-center justify-between gap-4 rounded-full bg-champagne px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-cream sm:px-6"
          >
            Request a free valuation
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
