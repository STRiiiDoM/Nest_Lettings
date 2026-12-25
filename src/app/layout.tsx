import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { TrustStrip } from "@/components/ui/TrustStrip";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { ShortlistProvider } from "@/components/ui/ShortlistProvider";
import { ShortlistCompareBar } from "@/components/ui/ShortlistCompareBar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SITE_URL, localBusinessJsonLd } from "@/lib/site";

const jakarta = localFont({
  src: [{ path: "./fonts/jakarta.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Nest Lettings | Lettings & Property Management in Sutton in Ashfield and Nottingham",
    template: "%s | Nest Lettings",
  },
  description:
    "Residential lettings, student HMOs and landlord property management from our Sutton in Ashfield branch, covering NG17, NG7 and NG8.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Nest Lettings",
    images: [{ url: "/images/properties/bells-lane.jpg", width: 900, height: 400 }],
  },
  icons: { icon: "/images/logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0C2338",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={jakarta.variable}>
      <body className="min-h-screen flex flex-col bg-cream text-navy">
        {/* Without JavaScript, show content that would otherwise fade in on scroll. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <MotionProvider>
          <ShortlistProvider>
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <TrustStrip />
            <Footer />
            <ShortlistCompareBar />
            <WhatsAppFloatingButton />
          </ShortlistProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
