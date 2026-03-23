import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FloatingContactWidgets from "@/components/FloatingContactWidgets";
import Navbar from "@/components/Navbar";
import {
  defaultOgImage,
  defaultSiteDescription,
  defaultSiteTitle,
  siteName,
  siteUrl,
} from "@/lib/seo";
import { Geist, Geist_Mono, Russo_One, Roboto, Cinzel, Inter } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: `${siteName} | ${defaultSiteTitle}`,
    template: `${siteName} | %s`,
  },
  description: defaultSiteDescription,
  keywords: [
    "electrician in Luton",
    "Luton electrician",
    "emergency electrician Luton",
    "same day electrician Luton",
    "electrical repairs Luton",
    "consumer unit upgrades Luton",
    "rewires Luton",
    "electrical installations Luton",
    "EICR Luton",
    "landlord electrical certificate Luton",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "Electrician",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/Icons/energy-bolt.svg",
    shortcut: "/Icons/energy-bolt.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName,
    title: `${siteName} | ${defaultSiteTitle}`,
    description: defaultSiteDescription,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${siteName} electrician working in a property`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | ${defaultSiteTitle}`,
    description: defaultSiteDescription,
    images: [defaultOgImage],
  },
};

const inter = Inter({
  variable: "--font-inter-css",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"]
})

const cinzel = Cinzel({
  variable: "--font-cinzel-css",
  subsets: ["latin"],
  weight: ["400","500","600","700","800","900"]
})

const russo = Russo_One({
  variable: "--font-russo-one",
  subsets: ["latin"],
  weight: "400"
})

const roboto = Roboto({
  variable: "--font-roboto-sans",
  subsets: ["latin"],
  weight: ["100","200","300","400","500","600","700","800","900"]
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <body
        className={`${inter.variable} ${cinzel.variable} ${russo.variable} ${roboto.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">{children}</div>
          <FloatingContactWidgets />
          <Footer />
        </div>
      </body>
    </html>
  );
}
