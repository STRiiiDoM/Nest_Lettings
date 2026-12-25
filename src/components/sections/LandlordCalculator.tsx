"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, ArrowUpRight } from "lucide-react";

const RENT_COLLECTION_LABEL = "Rent Collection";
const RENT_COLLECTION_RATE = 8;

export function LandlordCalculator() {
  const [monthlyRent, setMonthlyRent] = useState(950);

  const monthlyFee = (monthlyRent * RENT_COLLECTION_RATE) / 100;
  const netMonthly = monthlyRent - monthlyFee;
  const netAnnual = netMonthly * 12;

  return (
    <section className="py-16 bg-[#FFF8EE] border-b border-navy/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-navy/[0.07] shadow-lux p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow flex items-center gap-1.5">
                <Calculator className="w-4 h-4" />
                <span>Interactive Estimator</span>
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#0C2338]">
                Estimate your{" "}
                <span className="italic font-medium text-[#805B35]">
                  net rental income.
                </span>
              </h2>
              <p className="mt-2 text-sm text-[#0C2338]/70">
                Adjust your expected monthly rent to see your estimated monthly and annual
                return after the fixed {RENT_COLLECTION_RATE}% rent collection fee.
              </p>
            </div>

            {/* Monthly Rent Slider */}
            <div className="space-y-2.5 bg-[#FFF8EE] p-5 rounded-2xl border border-navy/[0.07]">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="rent-slider"
                  className="text-xs font-bold uppercase tracking-wider text-[#0C2338]"
                >
                  Expected Monthly Rent
                </label>
                <span className="text-xl font-semibold text-[#0C2338] tabular-nums">
                  £{monthlyRent.toLocaleString("en-GB")} / mo
                </span>
              </div>
              <input
                id="rent-slider"
                type="range"
                min={500}
                max={3500}
                step={25}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="w-full accent-[#C49354] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#0C2338]/70 tabular-nums">
                <span>£500</span>
                <span>£1,500</span>
                <span>£2,500</span>
                <span>£3,500</span>
              </div>
            </div>
          </div>

          {/* Right Output Card */}
          <div className="lg:col-span-5 bg-[#0C2338] text-white rounded-2xl p-7 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E0C298]">
                {RENT_COLLECTION_LABEL}
              </p>
              <p className="text-xs text-white/75 mt-1">Monthly rent collection, statements &amp; arrears follow-up</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-white/10 text-sm">
              <div className="flex justify-between">
                <span className="text-white/70">Gross Monthly Rent</span>
                <span className="font-semibold tabular-nums">
                  £{monthlyRent.toLocaleString("en-GB")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/70">
                  Rent Collection Fee ({RENT_COLLECTION_RATE}%)
                </span>
                <span className="font-semibold text-[#C49354] tabular-nums">
                  -£{monthlyFee.toLocaleString("en-GB")}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15">
              <p className="text-[11px] uppercase tracking-wider text-white/70">
                Estimated Net Return
              </p>
              <p className="text-3xl font-semibold text-white mt-1 tabular-nums">
                £{netMonthly.toLocaleString("en-GB")}
                <span className="text-sm font-normal text-white/70"> / mo</span>
              </p>
              <p className="text-xs text-[#C49354] mt-1 tabular-nums">
                £{netAnnual.toLocaleString("en-GB")} estimated per year
              </p>
            </div>

            <Link
              href={`/contact-us?type=landlord&property=${encodeURIComponent(
                `${RENT_COLLECTION_LABEL} (Est. £${monthlyRent}/mo)`
              )}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C49354] text-[#0C2338] text-xs font-bold hover:bg-[#E0C298] transition-colors"
            >
              <span>Get a Tailored Fee Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
