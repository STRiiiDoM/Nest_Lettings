"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";

/** Reads ?type= and ?property= in the browser, so the contact page can stay static. */
export function ContactFormWithQuery() {
  const params = useSearchParams();
  const type = params.get("type") ?? "general";
  const property = params.get("property") ?? "";

  return <ContactForm key={JSON.stringify([type, property])} initialType={type} initialProperty={property} />;
}
