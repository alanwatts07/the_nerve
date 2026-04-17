import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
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
  title: "The Nerve — Downtown Haverhill's Stage",
  description:
    "Live music, open mic, and karaoke on Washington Street. Thursdays open mic, Fridays live bands, Saturdays karaoke.",
  keywords: [
    "The Nerve",
    "Haverhill live music",
    "Haverhill bar",
    "open mic Haverhill",
    "karaoke Haverhill",
    "Washington Street Haverhill",
  ],
  openGraph: {
    title: "The Nerve — Downtown Haverhill's Stage",
    description:
      "Live bands, open mic, and karaoke on Washington Street in Haverhill, MA.",
    type: "website",
    locale: "en_US",
  },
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
      <body>{children}</body>
    </html>
  );
}
