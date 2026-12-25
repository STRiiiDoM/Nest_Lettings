"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, X, ArrowUpRight, Trash2 } from "lucide-react";
import { useShortlist } from "@/components/ui/ShortlistProvider";
import { getWhatsAppUrl } from "@/data/properties";

export function ShortlistCompareBar() {
  const {
    savedProperties,
    toggleSave,
    clearShortlist,
    compareOpen,
    setCompareOpen,
  } = useShortlist();

  if (savedProperties.length === 0) return null;

  const combinedWhatsAppMsg = `Hello Nest Lettings, I would like to enquire about my shortlisted properties:\n${savedProperties
    .map((p) => `- ${p.title} (${p.postcodeArea} · ${p.street})`)
    .join("\n")}`;

  return (
    <>
      {/* Floating Shortlist Pill (bottom-left so it doesn't collide with WhatsApp bottom-right) */}
      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 sm:bottom-5 sm:left-5">
        <button
          type="button"
          onClick={() => setCompareOpen(true)}
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-gold/60 bg-navy px-3.5 text-sm font-semibold text-white shadow-xl transition-colors hover:bg-deep-blue sm:gap-2.5 sm:px-5 sm:py-3.5"
        >
          <Heart className="w-4 h-4 fill-[#C49354] text-[#C49354]" />
          <span><span className="hidden sm:inline">Compare </span>Shortlist ({savedProperties.length})</span>
        </button>
      </div>

      {/* Compare Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C2338]/65 backdrop-blur-xs"
          onClick={() => setCompareOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-navy/[0.07] bg-cream p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-navy/[0.06] pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                  Your Shortlist
                </p>
                <h3 className="text-2xl font-bold text-[#0C2338]">
                  Compare Saved Homes ({savedProperties.length})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearShortlist}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#0C2338]/70 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear all</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  className="p-2 rounded-full bg-white border border-navy/[0.07] text-[#0C2338] hover:bg-[#0C2338] hover:text-white transition-colors"
                  aria-label="Close comparison"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
              {savedProperties.map((p) => (
                <div
                  key={p.slug}
                  className="bg-white rounded-2xl border border-navy/[0.07] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-36 bg-[#F8F5EE]">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => toggleSave(p.slug)}
                        className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 text-[#0C2338] hover:text-red-600 shadow-lux"
                        aria-label={`Remove ${p.title} from shortlist`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="p-4 space-y-2.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                        {p.postcodeArea} · {p.street}
                      </p>
                      <h4 className="font-bold text-base text-[#0C2338]">
                        {p.title}
                      </h4>
                      <div className="text-xs space-y-1.5 pt-2 border-t border-navy/[0.06]">
                        <div className="flex justify-between">
                          <span className="text-[#0C2338]/70">Type</span>
                          <span className="font-semibold text-[#0C2338]">
                            {p.categoryLabel}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0C2338]/70">Bedrooms</span>
                          <span className="font-semibold text-[#0C2338] tabular-nums">
                            {p.bedrooms}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0C2338]/70">Bathrooms</span>
                          <span className="font-semibold text-[#0C2338] tabular-nums">
                            {p.bathrooms}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0C2338]/70">EPC Rating</span>
                          <span className="font-semibold text-[#0C2338]">
                            Band {p.epcRating}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#0C2338]/70">Furnishing</span>
                          <span className="font-semibold text-[#0C2338]">
                            {p.furnishing}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <Link
                      href={`/properties/${p.slug}`}
                      onClick={() => setCompareOpen(false)}
                      className="block w-full text-center py-2 rounded-xl bg-[#FFF8EE] border border-navy/[0.07] text-xs font-semibold text-[#0C2338] hover:border-[#C49354]"
                    >
                      View Full Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-navy/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#0C2338]/70">
                Want to book a back-to-back viewing for all {savedProperties.length}{" "}
                shortlisted homes?
              </p>
              <a
                href={getWhatsAppUrl(combinedWhatsAppMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C49354] text-white text-xs font-semibold hover:bg-[#C49354] transition-colors"
              >
                <span>Enquire About All on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
