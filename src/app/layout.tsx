import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://universaldentalcentre.com.au"
  ),
  title: {
    default: "Universal Dental Centre | Westmead Sydney",
    template: "%s | Universal Dental Centre",
  },
  description:
    "Highly rated dental clinic in Westmead, Sydney NSW. 4.8★ on Google. General, cosmetic, orthodontics, implants, emergency & children's dentistry. Book online today.",
  keywords: [
    "dentist Westmead",
    "dental clinic Westmead",
    "dentist Oatlands",
    "dental Westmead NSW",
    "Universal Dental Centre",
    "cosmetic dentist Sydney",
    "Invisalign Westmead",
    "dental implants Westmead",
  ],
  authors: [{ name: "Universal Dental Centre" }],
  creator: "Universal Dental Centre",
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://universaldentalcentre.com.au",
    siteName: "Universal Dental Centre",
    title: "Universal Dental Centre | Westmead Sydney",
    description:
      "4.8★ rated dental clinic in Westmead. Comprehensive dental care for the whole family.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Universal Dental Centre Westmead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Universal Dental Centre | Westmead Sydney",
    description:
      "4.8★ rated dental clinic in Westmead. Comprehensive dental care for the whole family.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://universaldentalcentre.com.au",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`${montserrat.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0D6E6E" />
      </head>
      <body className="antialiased font-inter min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
