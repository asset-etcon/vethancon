import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/data/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "VethanCon Technologies — Technology That Turns Ideas Into Products",
};

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "VethanCon Technologies | Software Company Nigeria | SaaS, Fintech & App Development",
    template: "%s | VethanCon Technologies",
  },
  description: siteConfig.description,
  keywords: [
    "software company Nigeria",
    "SaaS development",
    "fintech development",
    "web application development",
    "mobile app development",
    "software development Lagos",
    "app development company Nigeria",
    "fintech company Nigeria",
    "SaaS startup Africa",
    "technology company Africa",
    "UI/UX design",
    "cloud DevOps",
    "API integration",
    "VethanCon Technologies",
    "software developers Lagos Nigeria",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "VethanCon Technologies | Software Company Nigeria | SaaS, Fintech & App Development",
    description: siteConfig.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "VethanCon Technologies | Software Company Nigeria | SaaS, Fintech & App Development",
    description: siteConfig.description,
    images: [ogImage],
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
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#081634",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}