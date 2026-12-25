import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Shield,
} from "lucide-react";
import { PROPERTIES, formatDeposit, formatRent, getProperty, getWhatsAppUrl } from "@/data/properties";
import { ViewingSlotPicker } from "@/components/ui/ViewingSlotPicker";
import { SharePropertyBar } from "@/components/ui/SharePropertyBar";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getProperty(slug);
  if (!property) return { title: "Property not found" };

  const title = `${property.title}, ${property.street} ${property.postcodeArea}`;
  return {
    title,
    description: property.summary,
    alternates: { canonical: `/properties/${property.slug}` },
    openGraph: { title, description: property.summary, images: [{ url: property.image, alt: property.imageAlt }] },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getProperty(slug);

  if (!property) {
    notFound();
  }

  return (
    <>
      {/* Editorial Header Band */}
      <section className="bg-[#F8F5EE]/55 border-b border-navy/[0.06] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#0C2338]/70 hover:text-[#0C2338] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Properties</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{property.fullLocation}</span>
              </p>
              <h1 className="mt-1.5 text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0C2338] tracking-tight">
                {property.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <span className="px-4 py-1.5 rounded-full bg-[#0C2338] text-white text-xs font-semibold">
                {property.status}
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white border border-navy/[0.07] text-[#0C2338] text-xs font-semibold">
                {property.categoryLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10 sm:py-12 bg-[#FFF8EE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Photo, Overview & Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-navy/[0.07] bg-[#F8F5EE] shadow-[0_18px_45px_-20px_rgba(12,35,56,0.2)]">
                <Image
                  src={property.image}
                  alt={property.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="bg-white rounded-3xl border border-navy/[0.07] p-6 sm:p-8 space-y-5 shadow-lux">
                <div className="flex flex-wrap gap-2">
                  {property.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 rounded-lg bg-[#FFF8EE] border border-navy/[0.07] text-xs font-semibold text-[#0C2338] tabular-nums"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <p className="text-sm sm:text-base text-[#0C2338]/80 leading-relaxed">
                  {property.description}
                </p>

                <div className="pt-4 border-t border-navy/[0.06]">
                  <h2 className="text-xs font-bold text-[#0C2338] uppercase tracking-[0.14em] mb-3.5">
                    Key Property Highlights
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {property.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#0C2338]/80"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#805B35] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <SharePropertyBar
                title={property.title}
                location={property.fullLocation}
              />
            </div>

            {/* Right Column: Compact Key Facts & Viewing Scheduler */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl border border-navy/[0.07] border-t-2 border-t-gold/70 p-6 sm:p-7 shadow-[0_18px_45px_-20px_rgba(12,35,56,0.12)] space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                    Arrange a Viewing
                  </p>
                  <h2 className="mt-1.5 text-2xl font-bold text-[#0C2338]">
                    Interested in {property.street}?
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#0C2338]/70 leading-relaxed">
                    Ask about availability or book an accompanied viewing with
                    our Sutton in Ashfield team.
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(property.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0C2338] px-4 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#173652]"
                >
                  <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
                  Enquire about this property on WhatsApp
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>

                {/* Key facts. Rent and deposit stay "to be confirmed" until the client supplies them. */}
                <dl className="grid grid-cols-2 gap-2.5 bg-[#FFF8EE] rounded-2xl p-3.5 border border-navy/[0.07] text-xs">
                  {[
                    { label: "Rent", value: formatRent(property) ?? "To be confirmed" },
                    { label: "Deposit", value: formatDeposit(property) ?? "To be confirmed", note: "Protected with my deposits" },
                    { label: "Furnishing", value: property.furnishing },
                    { label: "EPC rating", value: `Band ${property.epcRating}` },
                    { label: "Council tax", value: property.councilTaxBand },
                    { label: "Reference", value: property.reference },
                  ].map((f) => (
                    <div key={f.label} className="bg-white rounded-xl p-2.5 border border-navy/[0.07]">
                      <dt className="block text-[10px] uppercase tracking-wider text-[#0C2338]/70">{f.label}</dt>
                      <dd className="font-bold text-[#0C2338] tabular-nums">{f.value}</dd>
                      {f.note && (
                        <dd className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#0C2338]/70">
                          <Shield className="w-3 h-3 text-[#805B35]" aria-hidden />
                          {f.note}
                        </dd>
                      )}
                    </div>
                  ))}
                </dl>

                <ViewingSlotPicker
                  propertyTitle={property.title}
                  postcodeArea={property.postcodeArea}
                  street={property.street}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
