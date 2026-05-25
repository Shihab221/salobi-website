import type { Metadata } from "next";
import { Poppins, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Salobi | সালোবি - Bangladesh's First Salon Booking Platform",
  description:
    "Book salons, beauty parlors & spa services. Shop beauty products. For salon owners - manage bookings, staff & grow your business. বাংলাদেশে এই প্রথম সেলুন বুকিং প্ল্যাটফর্ম।",
  keywords: [
    "salobi",
    "সালোবি",
    "salon booking",
    "সেলুন বুকিং",
    "beauty parlor",
    "বিউটি পার্লার",
    "spa",
    "স্পা",
    "Bangladesh",
    "বাংলাদেশ",
    "bKash",
    "Nagad",
    "Rocket",
  ],
  authors: [{ name: "Salobi" }],
  openGraph: {
    title: "Salobi | সালোবি - Bangladesh's First Salon Booking Platform",
    description:
      "Book salons, beauty parlors & spa services. Shop beauty products. বাংলাদেশে এই প্রথম।",
    type: "website",
    locale: "bn_BD",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Salobi | সালোবি",
    description: "Bangladesh's First Salon Booking Platform",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${poppins.variable} ${hindSiliguri.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
