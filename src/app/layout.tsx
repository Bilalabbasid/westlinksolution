import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getSiteUrl, isIndexingAllowed, siteConfig } from "@/config/site";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OnboardingProvider } from "@/components/forms/OnboardingProvider";
import { ToastProvider } from "@/components/ui/Toaster";
import "./globals.css";

// Self-hosted so builds never depend on reaching Google Fonts (Hostinger's
// build environment blocks it). Variable font covering weights 200–800.
const manrope = localFont({
  src: [{ path: "./fonts/manrope-latin.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

const siteUrl = getSiteUrl();
const indexable = isIndexingAllowed();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.brandName} | B2B Leads, Pay-Per-Call & Live Transfers`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "Screened Medicare, life, final expense, MVA, HVAC, and debt settlement leads via live transfers, pay-per-call, or web leads. Scoped to your US states.",
  applicationName: siteConfig.brandName,
  keywords: [
    "Westlink Solution",
    "Westlink Solutions",
    "lead generation company",
    "Medicare leads",
    "Medicare live transfers",
    "Turning 65 Medicare leads",
    "MVA leads for attorneys",
    "HVAC pay per call",
    "life insurance leads",
    "final expense leads",
    "under 65 health insurance leads",
    "homeowners insurance leads",
    "debt settlement live transfers",
    "student loan leads",
    "pay per call leads",
    "live transfer leads",
  ],
  category: "business",
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false, nocache: true },
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    locale: "en_US",
    url: siteUrl,
    title: `${siteConfig.brandName} | B2B Leads, Pay-Per-Call & Live Transfers`,
    description:
      "Screened Medicare, life, final expense, MVA, HVAC, and debt settlement leads via live transfers, pay-per-call, or web leads. Scoped to your US states.",
  },
  formatDetection: { telephone: true, email: true, address: true },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | B2B Leads, Pay-Per-Call & Live Transfers`,
    description:
      "Screened Medicare, life, final expense, MVA, HVAC, and debt settlement leads via live transfers, pay-per-call, or web leads.",
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f8fafc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <ToastProvider>
          <OnboardingProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          </OnboardingProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
