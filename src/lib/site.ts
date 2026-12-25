import { SITE_CONTACT } from "@/data/properties";

/**
 * Public site address, used for sitemap, canonical links and share previews.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nestlettings.com"
).replace(/\/$/, "");

/** Local business structured data for search engines. Uses only facts from the client brief. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_CONTACT.brand,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/logo.png`,
    telephone: "+441623553540",
    address: {
      "@type": "PostalAddress",
      streetAddress: "31 Outram Street",
      addressLocality: "Sutton in Ashfield",
      addressRegion: "Nottinghamshire",
      postalCode: "NG17 4BA",
      addressCountry: "GB",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:30",
        closes: "17:00",
      },
    ],
    areaServed: ["Sutton in Ashfield", "Nottingham", "Nottinghamshire"],
  };
}
