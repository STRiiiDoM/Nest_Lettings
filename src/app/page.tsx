"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  ChevronRight,
  Home as HomeIcon,
  Users,
} from "lucide-react";
import { SITE_STATS } from "@/data/properties";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { EditorialSplitBanner } from "@/components/sections/EditorialSplitBanner";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[570px] items-center overflow-hidden border-b border-brass/40 lg:min-h-[680px]">
        <HeroVideo />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-cream/70 via-cream/50 via-40% to-transparent to-70%"
        />

        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-linear-to-t from-navy/95 via-navy/55 to-transparent lg:h-40" />
        <div className="mx-auto flex min-h-[inherit] w-full max-w-7xl flex-col px-4 pt-12 pb-7 sm:px-10 lg:px-12 lg:pb-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto max-w-[44rem]"
          >
            <h1 className="font-sans text-[clamp(2.35rem,6vw,4.75rem)] leading-[1.12] font-bold tracking-tight text-navy">
              Find a place{" "}
              <span className="block">
                to <span className="text-[#78591f] italic">feel at home.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-[43rem] text-sm font-bold leading-relaxed text-pretty text-navy/80 sm:text-base">
              Thoughtful lettings, lovely homes, and a local team who make moving feel a little easier.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/properties"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-navy px-6 text-sm font-semibold text-cream transition-colors hover:bg-deep-blue"
              >
                Explore properties
                <ChevronRight aria-hidden="true" className="size-4 text-gold" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-bronze"
              >
                Talk to an expert
                <ArrowUpRight aria-hidden="true" className="size-4 text-bronze" />
              </Link>
            </div>
          </motion.div>
          <p className="mt-14 text-base leading-tight font-medium tracking-tight text-cream sm:text-lg lg:text-xl">
            <span aria-hidden="true" className="mb-3 block h-px w-10 bg-champagne" />
            Home. People. <em className="inline-block font-normal text-champagne">Brighter tomorrow.</em>
          </p>
        </div>
      </section>

      {/* 3. Why Choose Us — 4-Column Stat & Trust Cards */}
      <section className="pt-20 pb-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-6 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">
                Why Choose Us
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0C2338] leading-tight">
                Your Trusted Partner for{" "}
                <span className="italic font-medium text-[#805B35]">
                  Every Property Journey
                </span>
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm text-[#0C2338]/80 leading-relaxed">
              Letting or renting shouldn&apos;t feel overwhelming. At Nest
              Lettings, we simplify the process with personal guidance,
              transparent management, and honest local advice—helping you make
              confident decisions every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Users,
                title: "Tenant Care",
                desc: "Well-maintained homes and responsive support from your first viewing to move-in day.",
                stat: "275+",
                statLabel: "Satisfied Clients",
              },
              {
                icon: Building2,
                title: "Let with Confidence",
                desc: "Full marketing, referencing, and transparent management to protect your investment.",
                stat: "103+",
                statLabel: "Homes Let & Managed",
              },
              {
                icon: HomeIcon,
                title: "Quality Rentals",
                desc: "Explore comfortable standard homes and licensed student HMOs across Nottinghamshire.",
                stat: "97+",
                statLabel: "Active Tenancies",
              },
              {
                icon: Award,
                title: "Accredited Guidance",
                desc: "UKALA CMP certified, NRLA member, and my deposits protected for total peace of mind",
                stat: "10+",
                statLabel: "Years Local Experience",
              },
            ].map((item, idx) => ({ ...item, stat: SITE_STATS.items[idx].value })).map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-navy/[0.07] p-6 shadow-lux hover:shadow-lux-lg transition-shadow flex flex-col justify-between "
                >
                  <div>
                    <div className="w-10 h-10 rounded-full bg-[#FFF8EE] border border-navy/[0.07] flex items-center justify-center text-[#C49354] mb-5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#0C2338]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#0C2338]/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {SITE_STATS.verified && (
                  <div className="mt-6 pt-4 border-t border-navy/[0.06]">
                    <p className="text-3xl font-semibold text-[#0C2338] tabular-nums">
                      {item.stat}
                    </p>
                    <p className="text-[11px] text-[#0C2338]/70 mt-0.5">
                      {item.statLabel}
                    </p>
                  </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <EditorialSplitBanner />

    </>
  );
}
