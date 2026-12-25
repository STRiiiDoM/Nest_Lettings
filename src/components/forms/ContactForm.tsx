"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Phone, Send } from "lucide-react";
import { ENQUIRY_TYPES, formatEnquiryEmail, isEnquiryType, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { sendWithFormSubmit } from "@/lib/formsubmit";
import { SITE_CONTACT, getWhatsAppUrl } from "@/data/properties";

function enquiryMailto(form: Enquiry) {
  const { subject, text } = formatEnquiryEmail(form);
  return `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(subject.replace(/[\r\n]+/g, " "))}&body=${encodeURIComponent(text)}`;
}

interface ContactFormProps {
  initialType?: string;
  initialProperty?: string;
}

type FormField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * The preview build is a static export with no server, so the form can't send there.
 * Set NEXT_PUBLIC_FORM_MODE=preview for that build; the live site posts to /api/enquiry.
 */
const PREVIEW_MODE = process.env.NEXT_PUBLIC_FORM_MODE === "preview";

const inputClass =
  "min-h-11 w-full rounded-xl border border-brass/35 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 aria-[invalid=true]:border-[#9B2C2C]";
const labelClass = "mb-1.5 block text-sm font-semibold text-navy";

const emptyForm: Enquiry = {
  fullName: "",
  phone: "",
  email: "",
  enquiryType: "general",
  propertyRef: "",
  message: "",
  company: "",
};

export function ContactForm({ initialType = "general", initialProperty = "" }: ContactFormProps) {
  const id = useId();
  const typeSelect = useRef<HTMLSelectElement>(null);
  const invalidFieldToFocus = useRef<keyof Enquiry | null>(null);
  const [form, setForm] = useState<Enquiry>({
    ...emptyForm,
    enquiryType: isEnquiryType(initialType) ? initialType : "general",
    propertyRef: initialProperty,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [failure, setFailure] = useState("");

  useEffect(() => {
    if (status !== "sent") return;
    const timer = window.setTimeout(() => setStatus("idle"), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);

  useLayoutEffect(() => {
    // The browser can retain the previous selection during same-page navigation.
    const select = typeSelect.current;
    if (select && select.value !== form.enquiryType) select.value = form.enquiryType;
  }, [form.enquiryType, status]);

  useLayoutEffect(() => {
    const field = invalidFieldToFocus.current;
    if (!field) return;
    invalidFieldToFocus.current = null;
    document.getElementById(`${id}-${field}`)?.focus();
  }, [errors, id]);

  const validateField = (key: keyof Enquiry, value: string) => {
    const error = validateEnquiry({ ...form, [key]: value })[key];
    setErrors((previous) => {
      if (previous[key] === error) return previous;
      const next = { ...previous };
      if (error) next[key] = error;
      else delete next[key];
      return next;
    });
  };

  const set = (key: keyof Enquiry) => (event: React.ChangeEvent<FormField>) => {
    if (status === "sent") setStatus("idle");
    const value = event.currentTarget.value;
    setForm((previous) => ({ ...previous, [key]: value }));
    if (errors[key]) validateField(key, value);
  };

  const showSubmissionErrors = (validationErrors: EnquiryErrors) => {
    const fieldOrder = ["fullName", "email", "enquiryType", "propertyRef"] as const;
    invalidFieldToFocus.current = fieldOrder.find((key) => validationErrors[key]) ?? null;
    setErrors(validationErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(form);
    showSubmissionErrors(found);
    if (Object.keys(found).length) {
      return;
    }
    if (PREVIEW_MODE) {
      setFailure("This is a preview, so the form doesn't send yet. Please call or WhatsApp us instead.");
      setStatus("failed");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      const delivery = res.ok && data.provider === "formsubmit"
        ? await sendWithFormSubmit(form)
        : undefined;
      if (delivery === "accepted" || (res.ok && data.ok === true && !delivery)) {
        setForm(emptyForm);
        setErrors({});
        setFailure("");
        setStatus("sent");
        return;
      }
      if (data.errors) showSubmissionErrors(data.errors);
      if (delivery === "activation") {
        setFailure("Our contact form is awaiting email activation. Please use the email link below to send your enquiry.");
      } else if (delivery === "blocked") {
        setFailure("The email service blocked this request. Please use the email link below to send your enquiry.");
      } else {
        setFailure(data.error ?? "Sorry, we couldn't send that. Please call or WhatsApp us.");
      }
      setStatus("failed");
    } catch {
      setFailure("Sorry, we couldn't send that. Please check your connection, or call or WhatsApp us.");
      setStatus("failed");
    }
  };

  const field = (k: keyof Enquiry) => ({
    id: `${id}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${id}-${k}-error` : undefined,
    onBlur: (event: React.FocusEvent<FormField>) => validateField(k, event.currentTarget.value),
  });
  const err = (k: keyof Enquiry, reserveSpace = false) => (
    <div
      aria-live="polite"
      className={reserveSpace ? "box-content min-h-8 pt-1.5" : errors[k] ? "pt-1.5" : undefined}
    >
      {errors[k] && (
        <p id={`${id}-${k}-error`} className="text-xs font-medium text-[#9B2C2C]">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-heading`} className="flex h-full flex-col gap-6 p-6 sm:p-8 lg:p-9">
      <div>
        <h2 id={`${id}-heading`} className="text-2xl font-medium text-navy sm:text-3xl">Send us a message</h2>
        <p className="mt-1.5 text-sm text-navy/70">Fields marked * are required.</p>
      </div>

      {status === "failed" && (
        <div role="alert" className="rounded-2xl border border-navy/[0.08] bg-cream px-4 py-4 text-sm text-navy space-y-3">
          <p className="font-medium">{failure}</p>
          <a href={enquiryMailto(form)} className="block font-semibold underline underline-offset-2">
            Open this enquiry in your email app to send it to {SITE_CONTACT.email}
          </a>
          <div className="flex flex-wrap gap-2">
            <a href={SITE_CONTACT.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white">
              <Phone className="size-3.5 text-champagne" aria-hidden /> {SITE_CONTACT.phoneDisplay}
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brass/50 px-4 py-2 text-xs font-semibold text-navy">
              <MessageCircle className="size-3.5 text-bronze" aria-hidden /> WhatsApp us
            </a>
          </div>
        </div>
      )}

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} />
      </div>

      <fieldset disabled={status === "sending"} className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={`${id}-fullName`} className={labelClass}>Full name *</label>
          <input {...field("fullName")} type="text" autoComplete="name" required value={form.fullName} onChange={set("fullName")} className={inputClass} />
          {err("fullName", true)}
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-email`} className={labelClass}>Email address *</label>
          <input {...field("email")} type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required value={form.email} onChange={set("email")} className={inputClass} />
          {err("email", true)}
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone or WhatsApp <span className="font-normal text-navy/65">(optional)</span>
          </label>
          <input id={`${id}-phone`} type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={`${inputClass} tabular-nums`} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-enquiryType`} className={labelClass}>Enquiry type</label>
          <select {...field("enquiryType")} ref={typeSelect} value={form.enquiryType} onChange={set("enquiryType")} className={`${inputClass} enquiry-select`}>
            {Object.entries(ENQUIRY_TYPES).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          {err("enquiryType")}
        </div>
        <div className="col-span-full">
          <label htmlFor={`${id}-propertyRef`} className={labelClass}>
            Property or service <span className="font-normal text-navy/65">(optional)</span>
          </label>
          <input {...field("propertyRef")} type="text" placeholder="e.g. Bells Lane NG8" value={form.propertyRef} onChange={set("propertyRef")} className={inputClass} />
          {err("propertyRef")}
        </div>
        <div className="col-span-full">
          <label htmlFor={`${id}-message`} className={labelClass}>
            Message <span className="font-normal text-navy/65">(optional)</span>
          </label>
          <textarea id={`${id}-message`} rows={4} placeholder="How can we help?" value={form.message} onChange={set("message")} className={`${inputClass} block resize-y`} />
        </div>
      </fieldset>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-brass/30 pt-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-cream transition-colors hover:bg-deep-blue disabled:opacity-70"
        >
          {status === "sending"
            ? <Loader2 aria-hidden="true" className="size-4 animate-spin text-champagne" />
            : <Send aria-hidden="true" className="size-4 text-champagne" />}
          <span>{status === "sending" ? "Sending…" : "Send message"}</span>
        </button>
        <p className="max-w-[36ch] text-xs leading-relaxed text-navy/70">
          {status === "sent" ? (
            <span role="status" className="inline-flex items-center gap-2 font-semibold text-deep-green">
              <CheckCircle2 aria-hidden="true" className="size-4" />
              Message sent. Thank you!
            </span>
          ) : "We use your details to reply."}
        </p>
      </div>
    </form>
  );
}
