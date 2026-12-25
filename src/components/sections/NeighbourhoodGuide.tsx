"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Train,
  GraduationCap,
  Trees,
  ShoppingBag,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

// TODO: client to confirm area names, travel times and local highlights before launch.
const AREAS = [
  {
    code: "NG7",
    name: "Radford & Lenton",
    badge: "Student & Sharer Hub",
    headline: "Connected city living minutes from both universities.",
    description:
      "A vibrant, high-demand Nottingham postcode favoured by University of Nottingham and NTU students. Excellent tram links, independent cafes, and spacious HMO townhouses.",
    stats: [
      { icon: GraduationCap, label: "Universities", value: "8–12 min walk / tram" },
      { icon: Train, label: "City Centre", value: "10 min by NET Tram" },
      { icon: ShoppingBag, label: "Amenities", value: "Ilkeston Rd & Jubilee Campus" },
    ],
    ctaHref: "/properties?area=NG7",
    ctaLabel: "View NG7 properties",
  },
  {
    code: "NG8",
    name: "Bells Lane & Wollaton",
    badge: "Family & Commuter",
    headline: "Leafy residential streets with effortless M1 access.",
    description:
      "Ideal for couples, professionals, and families seeking extra reception rooms, private gardens, and driveways while staying close to Nottingham's ring road and parks.",
    stats: [
      { icon: Trees, label: "Green Spaces", value: "Wollaton Hall & Deer Park" },
      { icon: Train, label: "Commute", value: "10 min to M1 J26" },
      { icon: ShoppingBag, label: "Local Schools", value: "Well-regarded catchments" },
    ],
    ctaHref: "/properties?area=NG8",
    ctaLabel: "View NG8 properties",
  },
  {
    code: "NG17",
    name: "Sutton in Ashfield",
    badge: "Our Local Branch",
    headline: "Strong rental yields and welcoming local communities.",
    description:
      "Home to our Outram Street branch. Offering strong value for tenants and consistent demand for landlords near King's Mill Hospital, Sutton Lawn, and the M1 J28 corridor.",
    stats: [
      { icon: MapPin, label: "Branch Office", value: "31 Outram Street, NG17 4BA" },
      { icon: Train, label: "Connections", value: "M1 J28 & Robin Hood Line" },
      { icon: Trees, label: "Lifestyle", value: "Sutton Lawn & local markets" },
    ],
    ctaHref: "/contact-us",
    ctaLabel: "Visit our NG17 branch",
  },
];

export function NeighbourhoodGuide() {
  const [activeCode, setActiveCode] = useState("NG7");
  const activeArea = AREAS.find((a) => a.code === activeCode) || AREAS[0];

  return (
    <section className="py-20 sm:py-28 bg-white border-y border-[#BFA178]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
              03 / Life Across Nottinghamshire
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0C2338]">
              Explore our{" "}
              <span className="italic font-medium text-[#805B35]">
                neighbourhoods.
              </span>
            </h2>
          </div>

          {/* Area Switcher Tabs */}
          <div className="inline-flex flex-wrap gap-2 bg-[#FFF8EE] p-1.5 rounded-2xl border border-navy/[0.07]">
            {AREAS.map((area) => {
              const active = area.code === activeCode;
              return (
                <button
                  key={area.code}
                  type="button"
                  onClick={() => setActiveCode(area.code)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all tabular-nums ${
                    active
                      ? "bg-[#0C2338] text-white shadow-lux"
                      : "text-[#0C2338]/80 hover:text-[#0C2338]"
                  }`}
                >
                  {area.code} · {area.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Info Card */}
          <div className="lg:col-span-7 bg-[#FFF8EE] rounded-3xl border border-navy/[0.07] p-7 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#0C2338] text-white text-xs font-bold tabular-nums">
                  {activeArea.code}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                  {activeArea.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0C2338] leading-snug">
                {activeArea.headline}
              </h3>

              <p className="text-sm sm:text-base text-[#0C2338]/80 leading-relaxed">
                {activeArea.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-navy/[0.06]">
              <Link
                href={activeArea.ctaHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0C2338] hover:text-[#805B35] transition-colors"
              >
                <span>{activeArea.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C49354]" />
              </Link>
            </div>
          </div>

          {/* Right Commute & Lifestyle Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {activeArea.stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-[#FFF8EE]/60 rounded-2xl border border-navy/[0.07] p-5 flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-navy/[0.07] flex items-center justify-center text-[#C49354] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0C2338]/70">
                      {stat.label}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-[#0C2338] mt-0.5">
                      {stat.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
