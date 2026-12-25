import type { Metadata } from "next";
import { LegalPage, ToConfirm } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Nest Lettings uses the personal details you share with us.",
  alternates: { canonical: "/privacy" },
};

// TODO(client): have this outline checked and completed before launch (ICO registration number, retention periods).
export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Fees & legal"
      title="Privacy notice"
      intro="This explains what we collect when you contact us through this website and how we use it."
    >
      <div>
        <h2>What we collect</h2>
        <p>When you send an enquiry we receive your name, phone number, email address and message.</p>
      </div>
      <div>
        <h2>How we use it</h2>
        <p>We use these details only to answer your enquiry and, if you go ahead, to arrange viewings or our services.</p>
      </div>
      <div>
        <h2>How your enquiry reaches us</h2>
        <p>Our contact form uses an email delivery service (FormSubmit or Resend) to forward your details and message to our office.</p>
      </div>
      <div>
        <h2>How long we keep it</h2>
        <p>
          Enquiries that don&apos;t lead to a tenancy or instruction are deleted after <ToConfirm>to be confirmed</ToConfirm>.
        </p>
      </div>
      <div>
        <h2>Cookies</h2>
        <p>This website doesn&apos;t use advertising or tracking cookies.</p>
      </div>
      <div>
        <h2>Your rights</h2>
        <p>
          You can ask to see, correct or delete your details at any time. You can also complain to the Information
          Commissioner&apos;s Office. Our ICO registration number is <ToConfirm>to be confirmed</ToConfirm>.
        </p>
      </div>
    </LegalPage>
  );
}
