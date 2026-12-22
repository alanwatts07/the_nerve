import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { SiteAnalytics } from "@/app/components/SiteAnalytics";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-raw",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans-raw",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thenervehaverhill.com"),
  alternates: { canonical: "/" },
  title: "The Nerve | Downtown Haverhill's Stage",
  description:
    "Live music, karaoke and big Saturday nights on Washington Street in downtown Haverhill. Open Tuesday to Sunday. Book the bar for your private event, or book your band.",
  keywords: [
    "The Nerve",
    "Haverhill live music",
    "Haverhill bar",
    "live music Haverhill",
    "bands wanted Haverhill",
    "karaoke Haverhill",
    "Washington Street Haverhill",
  ],
  openGraph: {
    title: "The Nerve | Downtown Haverhill's Stage",
    description:
      "Live music, karaoke and comedy on Washington Street in Haverhill, MA. Open Tuesday to Sunday.",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "The Nerve's storefront on Washington Street, lit up in red neon" }],
    url: "https://thenervehaverhill.com",
    siteName: "The Nerve",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
