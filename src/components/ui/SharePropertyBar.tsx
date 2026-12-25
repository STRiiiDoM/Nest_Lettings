"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface SharePropertyBarProps {
  title: string;
  location: string;
}

export function SharePropertyBar({ title, location }: SharePropertyBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `Take a look at this home from Nest Lettings: ${title} (${location}) — ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-navy/[0.07] p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs font-bold text-[#0C2338]">
          Sharing with family or housemates?
        </p>
        <p className="text-[11px] text-[#0C2338]/70">
          Send this property link directly in one tap.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF8EE] border border-navy/[0.07] text-xs font-semibold text-[#0C2338] hover:border-[#C49354] transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#805B35]" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#C49354]" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8F5EE] border border-navy/[0.07] text-xs font-semibold text-[#805B35] hover:bg-[#F8F5EE] transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
