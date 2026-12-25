"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye, Heart, MapPin, MessageCircle } from "lucide-react";
import { Property, formatRent, getWhatsAppUrl } from "@/data/properties";
import { useShortlist } from "@/components/ui/ShortlistProvider";

interface PropertyCardProps {
  property: Property;
  onQuickView?: (property: Property) => void;
}

export function PropertyCard({ property, onQuickView }: PropertyCardProps) {
  const { isSaved, toggleSave } = useShortlist();
  const saved = isSaved(property.slug);
  const detailsHref = `/properties/${property.slug}`;

  return (
    <article className="group flex min-w-0 flex-col rounded-2xl border border-brass/35 bg-ivory shadow-lux transition-shadow hover:shadow-lux-lg">
      <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-soft-ivory">
        <Image
          src={property.image}
          alt={property.imageAlt}
          sizes="(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw"
          fill
          className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
        />

        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
          <span className="rounded-full bg-ivory px-3 py-2 text-xs font-semibold text-deep-green shadow-sm">
            {property.status}
          </span>
          <button
            type="button"
            onClick={() => toggleSave(property.slug)}
            aria-label={saved ? "Remove from shortlist" : "Save to shortlist"}
            aria-pressed={saved}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold shadow-sm transition-colors ${
              saved ? "bg-champagne text-navy" : "bg-ivory text-navy hover:text-bronze"
            }`}
          >
            <Heart aria-hidden="true" className={`size-3.5 ${saved ? "fill-bronze text-bronze" : ""}`} />
            <span>{saved ? "Saved" : "Save"}</span>
          </button>
        </div>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(property)}
            className="absolute right-3 bottom-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ivory px-3 text-xs font-semibold text-navy shadow-sm transition-colors hover:bg-champagne sm:right-4 sm:bottom-4"
          >
            <Eye aria-hidden="true" className="size-4 text-bronze" />
            Quick view
          </button>
        )}
      </div>

      <div className="flex-1 px-5 py-5 sm:px-7 sm:py-6">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
          <span>{property.postcodeArea} · {property.street}</span>
        </p>

        <h3 className="mt-2 text-3xl leading-tight font-medium text-navy lg:text-4xl">
          <Link href={detailsHref} className="transition-colors hover:text-bronze">
            {property.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm font-semibold text-navy/80 tabular-nums">
          {formatRent(property) ?? "Rent to be confirmed"}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {property.specs.map((spec) => (
            <span key={spec} className="rounded-full border border-brass/25 bg-soft-ivory px-2.5 py-1 text-[11px] font-medium text-navy/80 tabular-nums">
              {spec}
            </span>
          ))}
        </div>

        <p className="mt-3 line-clamp-2 max-w-prose text-sm leading-relaxed text-navy/70">
          {property.summary}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-brass/30 px-5 py-2 sm:px-7">
        <Link
          href={detailsHref}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-deep-green transition-colors hover:text-bronze"
        >
          View Details
          <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-bronze" />
        </Link>
        <a
          href={getWhatsAppUrl(property.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${property.title} on WhatsApp`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-deep-green transition-colors hover:text-bronze"
        >
          <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
          WhatsApp
        </a>
      </div>
    </article>
  );
}
