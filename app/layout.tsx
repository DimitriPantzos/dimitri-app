import type { Metadata } from "next";
import { Suspense } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { OutboundClicks, RoutePageViews } from "@/components/site-analytics";
import { GA_MEASUREMENT_ID } from "@/lib/ga";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dimitri.app"),
  title: {
    default: "Lyfe Hospitality | Bringing Good Food to Lyfe",
    template: "%s | Lyfe Hospitality",
  },
  description:
    "Lyfe Hospitality is a Connecticut-based restaurant group behind Pizza Lyfe, Lyfe Cafe, Organika Kitchen, Quattro Pazzi, and Sweet Lyfe — health-forward brands united by one belief: food should make your life better.",
  keywords: [
    "Lyfe Hospitality",
    "Connecticut restaurant group",
    "Pizza Lyfe",
    "Lyfe Cafe",
    "Organika Kitchen",
    "Quattro Pazzi",
    "Sweet Lyfe",
    "health-forward dining",
    "Norwalk Connecticut restaurants",
  ],
  authors: [{ name: "Lyfe Hospitality" }],
  alternates: {
    canonical: "https://dimitri.app",
  },
  openGraph: {
    title: "Lyfe Hospitality | Bringing Good Food to Lyfe",
    description:
      "A Connecticut-based restaurant group building a family of health-forward brands — from craft pizza to organic kitchens.",
    url: "https://dimitri.app",
    siteName: "Lyfe Hospitality",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lyfe Hospitality | Bringing Good Food to Lyfe",
    description:
      "A Connecticut-based restaurant group building a family of health-forward brands.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
        <OutboundClicks />
        <Suspense fallback={null}>
          <RoutePageViews />
        </Suspense>
      </body>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
    </html>
  );
}
