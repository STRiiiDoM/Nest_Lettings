"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONTACT } from "@/data/properties";

const mapQuery = encodeURIComponent(SITE_CONTACT.fullAddress);
const embedUrl = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;

export function BranchMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapVersion, setMapVersion] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth;
    let resizeTimer: number | undefined;
    const observer = new ResizeObserver(() => {
      const nextWidth = container.clientWidth;
      if (nextWidth === width) return;

      width = nextWidth;
      window.clearTimeout(resizeTimer);
      // Reload the embed at its new width so Maps lays out its tiles and controls again.
      resizeTimer = window.setTimeout(() => setMapVersion((version) => version + 1), 200);
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      window.clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-w-0 border-t border-champagne/25 bg-soft-ivory lg:min-h-52 lg:flex-1">
      <iframe
        key={mapVersion}
        title={`Map showing Nest Lettings at ${SITE_CONTACT.fullAddress}`}
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-64 w-full min-w-0 border-0 sm:h-72 lg:absolute lg:inset-0 lg:h-full"
      />
    </div>
  );
}
