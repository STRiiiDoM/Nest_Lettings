import { SITE_CONTACT } from "@/data/properties";
import { formatEnquiryEmail, type Enquiry } from "@/lib/enquiry";

export async function sendWithFormSubmit(enquiry: Enquiry) {
  const { subject, text } = formatEnquiryEmail(enquiry);
  const res = await fetch(`https://formsubmit.co/ajax/${SITE_CONTACT.email}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: enquiry.fullName.trim(),
      email: enquiry.email.trim(),
      _subject: subject.replace(/[\r\n]+/g, " "),
      message: text,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (res.status === 403) return "blocked";
  if (!res.ok) {
    console.error("FormSubmit HTTP error", res.status);
    return "failed";
  }
  // FormSubmit also returns HTTP 200 while inbox activation is pending.
  const result = await res.json();
  if (res.ok && (result?.success === true || result?.success === "true")) return "accepted";
  if (typeof result?.message === "string" && /needs activation|activate form/i.test(result.message)) {
    return "activation";
  }
  console.error("FormSubmit declined the enquiry");
  return "failed";
}
