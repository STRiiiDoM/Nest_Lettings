export type PropertyCategory = "hmo" | "standard";
export type PropertyStatus = "Available Now" | "Private Nest" | "Let Agreed";

export interface Property {
  slug: string;
  title: string;
  postcodeArea: string;
  street: string;
  fullLocation: string;
  category: PropertyCategory;
  roomType: "standard-room" | "en-suite" | "private-nest";
  categoryLabel: string;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  summary: string;
  description: string;
  specs: string[];
  highlights: string[];
  epcRating: string;
  councilTaxBand: string;
  availability: string;
  depositInfo: string;
  furnishing: string;
  /** Monthly rent in GBP. null = not supplied yet (TODO: client to confirm). Adverts must show one asking rent. */
  rentPcm: number | null;
  /** Tenancy deposit in GBP (max 5 weeks' rent). null = TODO: client to confirm. */
  depositAmount: number | null;
  /** Short reference used in enquiries and WhatsApp messages. */
  reference: string;
  image: string;
  /** Alt text describing the photo. */
  imageAlt: string;
  whatsappMessage: string;
}

export const PROPERTIES: Property[] = [
  {
    slug: "bells-lane-three-bedroom-home",
    title: "Three-Bedroom Family Home",
    postcodeArea: "NG8",
    street: "Bells Lane",
    fullLocation: "Bells Lane, Nottingham, NG8",
    category: "standard",
    roomType: "private-nest",
    categoryLabel: "Standard Home",
    status: "Available Now",
    bedrooms: 3,
    bathrooms: 1,
    summary:
      "Well-presented family home with generous proportions, spacious reception rooms, enclosed garden, and off-street driveway parking.",
    description:
      "A thoughtfully appointed three-bedroom family home set on a quiet residential street in popular NG8. Offering two light-filled reception rooms, a practical fitted kitchen, a downstairs WC, and an enclosed rear garden with private driveway and integral garage—move-in ready with easy access to tram links and M1 J26.",
    specs: ["3 Beds", "1 Bath + WC", "Unfurnished", "EPC C"],
    highlights: [
      "Two spacious reception rooms with natural light",
      "Off-street driveway parking & integral garage",
      "Enclosed rear garden ideal for family living",
      "Quiet residential street near tram links & schools",
    ],
    // TODO(client): confirm EPC band and council tax band against the certificates.
    epcRating: "C",
    councilTaxBand: "Band B",
    availability: "Available Now",
    depositInfo: "Protected via my|deposits",
    furnishing: "Unfurnished",
    rentPcm: null, // TODO: client to confirm
    depositAmount: null, // TODO: client to confirm
    reference: "NL-BL3",
    imageAlt: "Front of the three-bedroom semi-detached brick house on Bells Lane, with driveway, garage and front lawn",
    image: "/images/properties/bells-lane.jpg",
    whatsappMessage:
      "Hello Nest Lettings, I'm interested in the available home on Bells Lane, NG8. Please send the rent and viewing details.",
  },
  {
    slug: "radford-road-four-bedroom-home",
    title: "Four-Bedroom Student Home",
    postcodeArea: "NG7",
    street: "Radford Road",
    fullLocation: "Radford Road, Nottingham, NG7",
    category: "hmo",
    roomType: "private-nest",
    categoryLabel: "Student HMO",
    status: "Private Nest",
    bedrooms: 4,
    bathrooms: 2,
    summary:
      "Thoughtfully appointed shared house with study-friendly bedrooms, two modern bathrooms, and direct tram & university route access.",
    description:
      "A generously proportioned four-bedroom Student HMO in prime NG7, ideal for University of Nottingham and NTU sharers. Featuring two modern bathrooms, a sociable open kitchen-diner, neutral decor, and effortless access to local amenities, supermarkets, and city tram routes.",
    specs: ["4 Beds", "2 Baths", "Furnished", "EPC C"],
    highlights: [
      "Licensed 4-bedroom Student HMO with study-friendly rooms",
      "Two modern bathrooms for comfortable shared living",
      "Spacious kitchen and dining area for housemates",
      "Minutes from NET Tram stops, shops & university routes",
    ],
    // TODO(client): confirm EPC band and council tax band against the certificates.
    epcRating: "C",
    councilTaxBand: "Student Exemption Applicable",
    availability: "Available for Academic Year",
    depositInfo: "Protected via my|deposits",
    furnishing: "Furnished",
    rentPcm: null, // TODO: client to confirm
    depositAmount: null, // TODO: client to confirm
    reference: "NL-RR4",
    imageAlt: "Red-brick building on Radford Road where the four-bedroom student home is located",
    image: "/images/properties/radford-road.jpg",
    whatsappMessage:
      "Hello Nest Lettings, I'm interested in the available home on Radford Road, NG7. Please send the rent and viewing details.",
  },
  {
    slug: "petersham-mews-two-bedroom-home",
    title: "Two-Bedroom Modern Home",
    postcodeArea: "NG7",
    street: "Petersham Mews",
    fullLocation: "Petersham Mews, Nottingham, NG7",
    category: "standard",
    roomType: "standard-room",
    categoryLabel: "Standard Home",
    status: "Available Now",
    bedrooms: 2,
    bathrooms: 1,
    summary:
      "Recently refurbished residence featuring a sleek navy open-plan kitchen diner, neutral decor, natural light, and move-in ready finish.",
    description:
      "A recently refurbished two-bedroom home tucked within quiet Petersham Mews, NG7. Thoughtfully appointed with a contemporary navy shaker kitchen-diner, marble-effect worktops, warm pendant lighting, and allocated parking just minutes from Nottingham city centre.",
    specs: ["2 Beds", "1 Bath", "Part-Furnished", "EPC B"],
    highlights: [
      "Recently refurbished navy open-plan kitchen diner",
      "Neutral decor with bright, natural lighting throughout",
      "Allocated parking in a quiet mews setting",
      "Move-in ready, minutes from Nottingham city centre",
    ],
    // TODO(client): confirm EPC band and council tax band against the certificates.
    epcRating: "B",
    councilTaxBand: "Band B",
    availability: "Available Now",
    depositInfo: "Protected via my|deposits",
    furnishing: "Part-Furnished",
    rentPcm: null, // TODO: client to confirm
    depositAmount: null, // TODO: client to confirm
    reference: "NL-PM2",
    imageAlt: "Navy shaker kitchen with marble-effect worktops and pendant lights at Petersham Mews",
    image: "/images/properties/petersham-mews.jpg",
    whatsappMessage:
      "Hello Nest Lettings, I'm interested in the available home at Petersham Mews, NG7. Please send the rent and viewing details.",
  },
];

export const SITE_CONTACT = {
  brand: "Nest Lettings",
  addressLine1: "31 Outram Street, Sutton in Ashfield",
  addressLine2: "Nottinghamshire, NG17 4BA",
  fullAddress: "31 Outram Street, Sutton in Ashfield, Nottinghamshire, NG17 4BA",
  phoneDisplay: "01623 553540",
  phoneHref: "tel:+441623553540",
  whatsappDisplay: "07878 808772",
  whatsappNumber: "447878808772",
  email: "info@nestlettings.com",
  hoursWeekday: "Mon–Fri: 9:30 AM – 5:00 PM",
  hoursWeekend: "Sat–Sun: Closed",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=31+Outram+Street+Sutton+in+Ashfield+NG17+4BA",
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello Nest Lettings, I'd like to ask about your available homes and viewing times. Thank you.";
  const number = SITE_CONTACT.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export function formatRent(property: Pick<Property, "rentPcm">): string | null {
  return property.rentPcm == null
    ? null
    : `£${property.rentPcm.toLocaleString("en-GB")} pcm`;
}

export function formatDeposit(property: Pick<Property, "depositAmount">): string | null {
  return property.depositAmount == null
    ? null
    : `£${property.depositAmount.toLocaleString("en-GB")}`;
}

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

/**
 * Headline stats. These were on the earlier site but have not been confirmed by the client.
 * Set verified: true only once Nest Lettings confirms each figure and where it comes from.
 */
export const SITE_STATS = {
  verified: false,
  items: [
    { value: "275+", label: "Satisfied clients" },
    { value: "103+", label: "Homes let & managed" },
    { value: "97+", label: "Active tenancies" },
    { value: "10+", label: "Years local experience" },
  ],
};
