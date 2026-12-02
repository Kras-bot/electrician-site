import type { Metadata } from "next";
import Footer from "@/components/Footer";
import FloatingContactWidgets from "@/components/FloatingContactWidgets";
import Navbar from "@/components/Navbar";
import PageMotion from "@/components/PageMotion";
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
    default: `${defaultSiteTitle} | ${siteName}`,
    template: `%s | ${siteName}`,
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
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
    title: `${defaultSiteTitle} | ${siteName}`,
    description: defaultSiteDescription,
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${siteName} branded share image`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${defaultSiteTitle} | ${siteName}`,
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
          <div className="wire" aria-hidden="true"><i/><b/></div>
          <a href="#main" className="skip">Skip to content</a>
          <Navbar />
          <div className="flex-1">{children}</div>
          <PageMotion />
          <FloatingContactWidgets />
          <Footer />
        </div>
      </body>
    </html>
  );
}
