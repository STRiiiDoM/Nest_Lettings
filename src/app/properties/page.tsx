"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import { PROPERTIES, Property, getWhatsAppUrl } from "@/data/properties";
import { EditorialPageHero } from "@/components/sections/EditorialPageHero";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { PropertyQuickViewModal } from "@/components/ui/PropertyQuickViewModal";

const POSTCODE_AREAS = [...new Set([
  "NG7",
  "NG8",
  "NG17",
  ...PROPERTIES.map((property) => property.postcodeArea),
])];

function listingCountLabel(count: number) {
  return `${count} ${count === 1 ? "listing" : "listings"}`;
}

function PropertiesContent() {
  const searchParams = useSearchParams();
  const requestedType = searchParams.get("type");
  const requestedArea = searchParams.get("area");
  const type = requestedType === "hmo" || requestedType === "standard" ||
    requestedType === "private-nest" || requestedType === "standard-room" || requestedType === "en-suite"
    ? requestedType
    : "all";
  const area = requestedArea && POSTCODE_AREAS.includes(requestedArea) ? requestedArea : "all";

  return (
    <PropertyListings
      key={JSON.stringify([type, area])}
      initialType={type}
      initialArea={area}
    />
  );
}

interface PropertyListingsProps {
  initialType: string;
  initialArea: string;
}

function PropertyListings({
  initialType,
  initialArea,
}: PropertyListingsProps) {
  const [typeFilter, setTypeFilter] = useState(initialType);
  const [areaFilter, setAreaFilter] = useState(initialArea);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      const matchesType = typeFilter === "all" || property.roomType === typeFilter || property.category === typeFilter;
      const matchesArea = areaFilter === "all" || property.postcodeArea === areaFilter;
      return matchesType && matchesArea;
    });
  }, [typeFilter, areaFilter]);

  const resetFilters = () => {
    setTypeFilter("all");
    setAreaFilter("all");
  };

  return (
    <>
      <section id="property-listings" aria-label="Property listings" className="border-t border-navy/[0.06] bg-[#FFFAF0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <h2 className="mb-6 text-3xl font-medium tracking-tight text-[#182924] sm:text-4xl">
            Browse properties
          </h2>

          {/* Interactive Filter Bar */}
          <div className="bg-white rounded-2xl border border-navy/[0.07] p-4 sm:p-5 mb-8 flex flex-wrap items-center justify-between gap-4">
            <div id="property-types-heading" role="group" aria-label="Filter by property type" className="flex flex-wrap items-center gap-2">
              {[
                { key: "all", label: "All" },
                { key: "standard-room", label: "Standard" },
                { key: "en-suite", label: "En-suite" },
                { key: "private-nest", label: "Private Nest" },
              ].map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  aria-pressed={typeFilter === pill.key}
                  onClick={() => setTypeFilter(pill.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    typeFilter === pill.key
                      ? "bg-[#0C2338] text-white"
                      : "bg-[#FFF8EE] text-[#0C2338]/80 border border-navy/[0.07] hover:border-[#C49354]"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative inline-flex items-center">
                <MapPin aria-hidden="true" className="pointer-events-none absolute left-3.5 size-4 text-bronze" />
                <select
                  value={areaFilter}
                  onChange={(e) => setAreaFilter(e.target.value)}
                  aria-label="Filter by postcode area"
                  className="area-select peer w-36 cursor-pointer appearance-none rounded-full border border-brass/50 bg-cream py-2 pr-9 pl-10 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-gold focus-visible:ring-2 focus-visible:ring-gold/30"
                >
                  <option value="all">All Areas</option>
                  {POSTCODE_AREAS.map((code) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 size-4 text-navy transition-transform peer-[:open]:rotate-180" />
              </div>

              {(typeFilter !== "all" ||
                areaFilter !== "all") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#805B35] hover:text-[#0C2338]"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <p role="status" className="sr-only">{listingCountLabel(filteredProperties.length)} found</p>

          {/* Property Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.slug}
                  property={property}
                  onQuickView={setSelectedProperty}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-navy/[0.07] p-10 text-center space-y-3">
              <p className="text-lg font-bold text-[#0C2338]">
                Nothing matches that search just yet.
              </p>
              <p className="text-sm text-[#0C2338]/70">
                New homes come up regularly. Tell us what you&apos;re looking for and we&apos;ll let you know first.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello Nest Lettings, please let me know when a home comes up${areaFilter !== "all" ? ` in ${areaFilter}` : ""}${typeFilter === "hmo" ? " (student HMO)" : typeFilter === "standard" ? " (standard home)" : ""}. Thank you.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center px-5 rounded-full bg-navy text-cream text-xs font-semibold hover:bg-deep-blue"
                >
                  Tell me when one comes up
                </a>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-11 items-center px-5 rounded-full border border-brass text-navy text-xs font-semibold"
                >
                  Show all properties
                </button>
              </div>
            </div>
          )}

          {/* Viewing Info Banner */}
          <div className="mt-10 bg-white rounded-xl border border-navy/[0.07] px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-sm text-[#0C2338]/70">
              Contact us to arrange a viewing for any of these homes.
            </p>
            <a
              href={getWhatsAppUrl(
                "Hello Nest Lettings, I would like to check rent and arrange a viewing."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#0C2338] hover:text-[#805B35] inline-flex items-center gap-1 shrink-0"
            >
              <span>Arrange a viewing on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>


      <PropertyQuickViewModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </>
  );
}

export default function PropertiesPage() {
  return (
    <>
      <EditorialPageHero
        headingId="properties-heading"
        eyebrow="Our properties"
        title="Find a place to"
        accent="call home."
        description="Explore student accommodation and private rentals across Nottinghamshire."
        image="/images/editorial/tenant-interior.jpg"
      >
        <a
          href="#property-listings"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-champagne px-4 text-sm font-bold text-navy transition-colors hover:bg-ivory"
        >
          Browse listings
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      </EditorialPageHero>
      <Suspense
        fallback={
          <div role="status" className="flex min-h-[40vh] items-center justify-center bg-cream text-sm text-navy/70">
            Loading properties...
          </div>
        }
      >
        <PropertiesContent />
      </Suspense>
    </>
  );
}
