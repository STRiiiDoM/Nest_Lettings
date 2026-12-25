import type { ReactNode } from "react";
import { SITE_CONTACT } from "@/data/properties";

/** Shared layout for the fees and legal pages. */
export function LegalPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-soft-ivory border-b border-navy/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-eyebrow">{eyebrow}</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold text-navy tracking-tight">{title}</h1>
          <p className="mt-3 text-base text-navy/80 leading-relaxed max-w-2xl">{intro}</p>
        </div>
      </section>
      <section className="bg-cream py-12 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-navy/85 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          {children}
          <p className="text-sm text-navy/70 border-t border-navy/[0.06] pt-6">
            Questions? Call {SITE_CONTACT.phoneDisplay} or visit us at {SITE_CONTACT.addressLine1}, {SITE_CONTACT.addressLine2}.
          </p>
        </div>
      </section>
    </>
  );
}

/** Clearly marked placeholder for details the client still has to supply. */
export function ToConfirm({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md border border-dashed border-bronze/60 bg-white px-2 py-0.5 text-sm font-semibold text-bronze">
      {children}
    </span>
  );
}

/** A fee table whose rows the client fills in. Amounts must include VAT. */
export function FeeTable({ rows }: { rows: { item: string; amount: ReactNode }[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-navy/[0.08] bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-soft-ivory text-navy">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Service</th>
            <th scope="col" className="px-4 py-3 font-semibold">Fee (including VAT)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-t border-navy/[0.06] align-top">
              <td className="px-4 py-3">{r.item}</td>
              <td className="px-4 py-3">{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
