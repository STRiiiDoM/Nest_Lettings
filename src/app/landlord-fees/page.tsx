import type { Metadata } from "next";
import { FeeTable, LegalPage, ToConfirm } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Landlord fees",
  description: "Nest Lettings landlord fees, including VAT, with our redress and client money protection details.",
  alternates: { canonical: "/landlord-fees" },
};

// TODO(client): replace every "to be confirmed" with the real fee, including VAT.
const TBC = <ToConfirm>To be confirmed</ToConfirm>;

export default function LandlordFeesPage() {
  return (
    <LegalPage
      eyebrow="Fees & legal"
      title="Landlord fees"
      intro="All fees are shown including VAT, so you know the full cost before you choose a service."
    >
      <div>
        <h2>Service fees</h2>
        <FeeTable
          rows={[
            { item: "Tenant find (let only)", amount: TBC },
            { item: "Rent collection", amount: TBC },
            { item: "Full management", amount: TBC },
            { item: "Portfolio management", amount: TBC },
          ]}
        />
      </div>
      <div>
        <h2>Other charges</h2>
        <FeeTable
          rows={[
            { item: "Tenancy agreement and deposit registration", amount: TBC },
            { item: "Inventory and check-in", amount: TBC },
            { item: "Arranging safety certificates (gas, electrical, EPC)", amount: TBC },
          ]}
        />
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
