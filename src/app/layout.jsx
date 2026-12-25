import { Archivo, Instrument_Sans } from "next/font/google";
import { getCanonicalBaseUrl, siteConfig } from "@/data/site";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const baseUrl = getCanonicalBaseUrl();

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteConfig.brandName} — Websites, Local SEO, Ads & Monthly Care`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-body selection:bg-cyan/30 selection:text-ink">
        {children}
        <AnalyticsProvider />
      </body>
    </html>
  );
}
