import type { Metadata } from "next";
import { LegalPage, ToConfirm } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Tenant fees",
  description: "What tenants may be asked to pay when renting through Nest Lettings.",
  alternates: { canonical: "/tenant-fees" },
};

export default function TenantFeesPage() {
  return (
    <LegalPage
      eyebrow="Fees & legal"
      title="Tenant fees"
      intro="Under the Tenant Fees Act 2019, we don't charge tenants for viewings, referencing or setting up a tenancy. These are the only payments a tenancy can involve."
    >
      {/* TODO(client): check this list against the tenancy terms you use, and add your own amounts. */}
      <div>
        <h2>Payments you may be asked for</h2>
        <ul>
          <li>Rent, paid as set out in your tenancy agreement.</li>
          <li>A refundable tenancy deposit of no more than five weeks&apos; rent, protected with my|deposits.</li>
          <li>A refundable holding deposit of no more than one week&apos;s rent, to reserve a home.</li>
          <li>Changes to the tenancy that you ask for: <ToConfirm>amount to be confirmed</ToConfirm> (capped at £50 including VAT unless higher costs can be shown).</li>
          <li>Ending the tenancy early at your request: our reasonable costs, which we&apos;ll explain first.</li>
          <li>Utilities, council tax, TV licence and communication services, where your agreement says so.</li>
          <li>Lost keys or late rent more than 14 days overdue, as set out in your agreement.</li>
        </ul>
      </div>
      <div>
        <h2>Our memberships</h2>
        <ul>
          <li>Redress scheme: The Property Redress Scheme, membership number <ToConfirm>to be confirmed</ToConfirm></li>
          <li>Client money protection: UKALA, certificate number <ToConfirm>to be confirmed</ToConfirm></li>
        </ul>
      </div>
    </LegalPage>
  );
}
