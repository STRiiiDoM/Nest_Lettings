import type { Metadata } from "next";
import { LegalPage, ToConfirm } from "@/components/legal/LegalPage";
import { SITE_CONTACT } from "@/data/properties";

export const metadata: Metadata = {
  title: "Complaints procedure",
  description: "How to raise a complaint with Nest Lettings and what happens next.",
  alternates: { canonical: "/complaints" },
};

// TODO(client): replace this outline with your own written complaints procedure and timescales.
export default function ComplaintsPage() {
  return (
    <LegalPage
      eyebrow="Fees & legal"
      title="Complaints procedure"
      intro="If something hasn't gone as it should, please tell us. We'd like the chance to put it right."
    >
      <div>
        <h2>1. Tell us</h2>
        <p>
          Call {SITE_CONTACT.phoneDisplay}, write to us at {SITE_CONTACT.addressLine1}, {SITE_CONTACT.addressLine2}, or email{" "}
          <ToConfirm>complaints email to be confirmed</ToConfirm>.
        </p>
      </div>
      <div>
        <h2>2. We&apos;ll respond</h2>
        <p>
          We&apos;ll acknowledge your complaint within <ToConfirm>to be confirmed</ToConfirm> working days and send a full
          response within <ToConfirm>to be confirmed</ToConfirm> working days.
        </p>
      </div>
      <div>
        <h2>3. If you&apos;re still unhappy</h2>
        <p>
          You can refer your complaint to The Property Redress Scheme once our process is complete, or if we haven&apos;t
          resolved it within eight weeks. Our membership number is <ToConfirm>to be confirmed</ToConfirm>.
        </p>
      </div>
    </LegalPage>
  );
}
