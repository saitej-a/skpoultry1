import type { Metadata, Viewport } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { site, locations } from "@/lib/site";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://saikrishnapoultry.co.in";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${site.name} — Poultry equipment manufactured in Telangana since 1994`,
    template: `%s · ${site.short}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "poultry equipment manufacturer",
    "poultry drinkers",
    "poultry feeders",
    "EC farm systems",
    "environment controlled poultry shed",
    "nipple drinking system",
    "brooder",
    "egg tray",
    "Telangana",
    "Hyderabad",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name} — Poultry equipment, manufactured`,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Poultry equipment, manufactured`,
    description: site.description,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E0E0E",
  width: "device-width",
  initialScale: 1,
};

const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legal,
  url: baseUrl,
  logo: `${baseUrl}/brand/skpe-logo.png`,
  foundingDate: String(site.founded),
  description: site.description,
  email: site.email,
  telephone: `+91${site.phones[0].number}`,
  address: locations.map((loc) => ({
    "@type": "PostalAddress",
    streetAddress: loc.address.slice(0, 2).join(", "),
    addressLocality: loc.name,
    addressRegion: "Telangana",
    addressCountry: "IN",
  })),
  sameAs: [site.social.instagram, site.social.facebook, site.social.linkedin],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}
        />
      </body>
    </html>
  );
}
