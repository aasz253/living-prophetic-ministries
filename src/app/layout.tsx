import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MINISTRY } from "@/data/ministry";
import { SITE_URL } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap", weight: ["500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Living Prophetic Ministries (LPM) — Faith • Unity • Love • Progress | Nakome, Bungoma",
    template: "%s | The Living Prophetic Ministries",
  },
  description:
    "Official website of The Living Prophetic Ministries, Nakome Mission Church, Mwibale — East Sang'alo, Kanduyi, Bungoma County, Kenya. Find a church, meet our leaders, explore ministries, the 2027 Mission Council calendar, sermons and Bible & prayer resources.",
  keywords: ["The Living Prophetic Ministries", "Living Prophetic Ministries Kenya", "Living Prophetic Ministries Bungoma", "Nakome Mission Church", "Nakome Church Mwibale", "Living Prophetic Ministries branches", "Kandai Living Prophetic Ministries", "Kajomba Church"],
  openGraph: {
    type: "website", siteName: "The Living Prophetic Ministries",
    title: "The Living Prophetic Ministries — Faith • Unity • Love • Progress",
    description: "United in Christ, growing in faith, spreading the Gospel and serving communities. Nakome Mission Church, Bungoma, Kenya.",
    url: SITE_URL, locale: "en_KE",
  },
  twitter: { card: "summary_large_image", title: "The Living Prophetic Ministries", description: "Faith • Unity • Love • Progress — Mark 16:15" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-white">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-gold focus:text-navy focus:px-4 focus:py-2 focus:font-bold">Skip to main content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
