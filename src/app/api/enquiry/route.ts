import { NextResponse } from "next/server";
import { SITE_CONTACT } from "@/data/properties";
import { formatEnquiryEmail, validateEnquiry, type Enquiry } from "@/lib/enquiry";

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const body = payload as Partial<Record<keyof Enquiry, unknown>>;

  // Honeypot: bots fill every field. Pretend success so they don't retry.
  if (typeof body.company === "string" && body.company.trim()) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const { RESEND_API_KEY, ENQUIRY_FROM } = process.env;
  // FormSubmit accepts browser submissions but rejects requests from our Vercel function.
  if (!RESEND_API_KEY || !ENQUIRY_FROM) {
    return NextResponse.json({ provider: "formsubmit" });
  }

  const enquiry = body as Enquiry;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: [SITE_CONTACT.email],
        reply_to: enquiry.email.trim(),
        ...formatEnquiryEmail(enquiry),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    console.error("Resend rejected the enquiry", res.status);
  } catch (error) {
    console.error("Enquiry delivery request failed", error instanceof Error ? error.name : "Unknown error");
  }

  return NextResponse.json(
    { ok: false, error: "Sorry, we couldn't send that. Please call or WhatsApp us." },
    { status: 502 }
  );
}
