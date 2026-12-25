"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted background video with a still poster.
 * - Visitors who ask for reduced motion, or are on data saver, see the poster only.
 * - No pause control, at the client's request. Visitors who ask for reduced motion get the still poster.
 *
 * NOTE: this is free Pexels stock footage (a Lake Garda villa and a separate interior), not a
 * Nest Lettings property. The client brief asks for real images only, so confirm with the client
 * before launch or replace with footage of their own homes.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!reduce && !conn?.saveData) setAllowed(true);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!allowed || !v) return;
    v.play().catch(() => {});
  }, [allowed]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/videos/hero-poster.jpg"
        alt=""
        className="absolute inset-0 -z-20 size-full object-cover"
        fetchPriority="high"
      />
      {allowed && (
        <video
          ref={ref}
          className="absolute inset-0 -z-20 size-full object-cover"
          src="/videos/hero.mp4"
          poster="/videos/hero-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      )}
    </>
  );
}
