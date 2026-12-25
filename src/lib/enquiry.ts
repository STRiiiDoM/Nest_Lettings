export const ENQUIRY_TYPES = {
  general: "General enquiry",
  viewing: "Book a property viewing",
  "standard-room": "Standard enquiry",
  "en-suite": "En-suite enquiry",
  "private-nest": "Private Nest enquiry",
  landlord: "Landlord services & valuation",
} as const;

export type EnquiryType = keyof typeof ENQUIRY_TYPES;

export interface Enquiry {
  fullName: string;
  phone: string;
  email: string;
  enquiryType: EnquiryType;
  propertyRef: string;
  message: string;
  /** Hidden honeypot field. Real visitors leave it empty. */
  company?: string;
}

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const EMAIL_LOCAL_SEGMENT = /^[\p{L}\p{M}\p{N}!#$%&'*+\/=?^_\x60{|}~-]+$/u;
const EMAIL_DOMAIN_LABEL = /^[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?$/u;
const EMAIL_DOMAIN_SUFFIX = /^(?:[\p{L}\p{M}]{2,}|xn--[a-z0-9-]+)$/iu;

function hasEmailFormat(email: string) {
  const [local, domain, extra] = email.split("@");
  if (!local || !domain || extra !== undefined || /\s/u.test(email)) return false;

  const labels = domain.split(".");
  return local.split(".").every((segment) => EMAIL_LOCAL_SEGMENT.test(segment)) &&
    labels.length >= 2 &&
    labels.every((label) => EMAIL_DOMAIN_LABEL.test(label)) &&
    EMAIL_DOMAIN_SUFFIX.test(labels.at(-1) ?? "");
}

export function isEnquiryType(value: unknown): value is EnquiryType {
  return typeof value === "string" && Object.hasOwn(ENQUIRY_TYPES, value);
}

/** Shared by the browser form and the server route, so both check the same rules. */
export function validateEnquiry(e: Partial<Record<keyof Enquiry, unknown>>): EnquiryErrors {
  const fullName = typeof e.fullName === "string" ? e.fullName.trim() : "";
  const email = typeof e.email === "string" ? e.email.trim() : "";
  const errors: EnquiryErrors = {};
  if (fullName.length < 2 || !/\p{L}/u.test(fullName)) errors.fullName = "Please enter your full name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!hasEmailFormat(email)) errors.email = "Enter an email address in the format name@example.com.";
  if (!isEnquiryType(e.enquiryType)) errors.enquiryType = "Please choose an enquiry type.";
  if (e.propertyRef != null && typeof e.propertyRef !== "string") errors.propertyRef = "Please enter a property or service name.";
  return errors;
}

export function formatEnquiryEmail(e: Enquiry) {
  const phone = typeof e.phone === "string" ? e.phone.trim() : "";
  const email = e.email.trim();
  const message = typeof e.message === "string" ? e.message : "";
  const typeLabel = ENQUIRY_TYPES[e.enquiryType];
  const lines = [
    `Name: ${e.fullName}`,
    phone ? `Phone / WhatsApp: ${phone}` : null,
    `Email: ${email}`,
    `Enquiry type: ${typeLabel}`,
    e.propertyRef ? `Property / service: ${e.propertyRef}` : null,
    ...(message.trim() ? ["", message] : []),
  ].filter((l) => l !== null);

  return {
    subject: `Website enquiry: ${typeLabel}${e.propertyRef ? ` – ${e.propertyRef}` : ""}`,
    text: lines.join("\n"),
  };
}
