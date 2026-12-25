"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { X, ArrowUpRight, CheckCircle2, MapPin, Shield } from "lucide-react";
import { Property, getWhatsAppUrl } from "@/data/properties";

interface PropertyQuickViewModalProps {
  property: Property | null;
  onClose: () => void;
}

export function PropertyQuickViewModal({
  property,
  onClose,
}: PropertyQuickViewModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!property || !dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, [property]);

  if (!property) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="fixed inset-0 h-dvh max-h-none w-screen max-w-none items-center justify-center bg-transparent p-4 open:flex backdrop:bg-[#0C2338]/60 backdrop:backdrop-blur-xs"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-full w-full max-w-2xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-3xl border border-navy/[0.07] bg-[#FFF8EE] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#0C2338] hover:bg-[#0C2338] hover:text-white transition-colors shadow-lux"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 sm:h-72 w-full bg-[#F8F5EE]">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className="px-3 py-1 rounded-full bg-[#0C2338] text-white text-xs font-semibold">
              {property.categoryLabel}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/95 text-[#0C2338] text-xs font-semibold tabular-nums">
              EPC: {property.epcRating}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{property.fullLocation}</span>
            </p>
            <h3 id={titleId} className="text-2xl font-bold text-[#0C2338] mt-1">
              {property.title}
            </h3>
            <p className="mt-2.5 text-sm text-[#0C2338]/80 leading-relaxed">
              {property.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-white p-4 rounded-2xl border border-navy/[0.07]">
            {property.highlights.map((item) => (
              <div key={item} className="flex items-start gap-2 text-xs text-[#0C2338]/85">
                <CheckCircle2 className="w-4 h-4 text-[#C49354] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-[#0C2338]/70 bg-[#F8F5EE]/70 px-4 py-2.5 rounded-xl">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0C2338]">
              <Shield className="w-4 h-4 text-[#C49354]" />
              {property.depositInfo}
            </span>
            <span>Furnishing: {property.furnishing}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={getWhatsAppUrl(property.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C49354] text-white text-sm font-semibold hover:bg-[#C49354] transition-colors"
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href={`/properties/${property.slug}`}
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0C2338] text-white text-sm font-semibold hover:bg-[#173652] transition-colors"
            >
              <span>View Full Property Page</span>
              <ArrowUpRight className="w-4 h-4 text-[#C49354]" />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
