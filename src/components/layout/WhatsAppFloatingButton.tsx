"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { PROPERTIES, getWhatsAppUrl } from "@/data/properties";

export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const property = PROPERTIES.find((item) => pathname === `/properties/${item.slug}`);

  if (!property) return null;

  return (
    <a
      href={getWhatsAppUrl(property.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ask about this home on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-brass bg-navy text-[14px] font-semibold text-cream shadow-[0_16px_40px_-12px_rgba(12,35,56,0.55)] transition-colors hover:bg-deep-blue sm:right-6 sm:bottom-6 sm:py-2 sm:pr-5 sm:pl-3"
    >
      <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-champagne/15">
        <MessageCircle className="size-4 text-champagne" />
      </span>
      <span className="hidden sm:inline">Ask about this home</span>
    </a>
  );
}
