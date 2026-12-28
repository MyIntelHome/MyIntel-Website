import type { Metadata } from "next";
import { Manrope, Nunito_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { organizationLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { MobileCallBar } from "@/components/MobileCallBar";
import { FreeCallPopup } from "@/components/FreeCallPopup";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Aging-in-Place Services in Denver`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // Bing Webmaster Tools site ownership check.
  verification: { other: { "msvalidate.01": "C993C40B39C59B3F8F69B8E90DF144AE" } },
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/photos/stories/coming-home.webp", alt: "Older woman coming home from a walk with her dog." }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${nunitoSans.variable}`}>
      <body className="font-sans">
        <JsonLd data={organizationLd} />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCallBar />
        <FreeCallPopup />
        <Analytics />
      </body>
    </html>
  );
}
