import type { MetadataRoute } from "next";
import { PROPERTIES } from "@/data/properties";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/properties", "/landlord-services", "/contact-us", "/landlord-fees", "/tenant-fees", "/complaints", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...PROPERTIES.map((p) => ({ url: `${SITE_URL}/properties/${p.slug}` })),
  ];
}
