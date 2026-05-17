import type { Metadata } from "next";
import {
  Playfair_Display,
  Montserrat,
  Lato,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { GoogleAnalytics } from "@next/third-parties/google";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "GoMenu - Digital Menu Solutions for Filipino Restaurants & Cafes",
    template: "%s | GoMenu",
  },
  description:
    "Transform your restaurant or cafe with QR code digital menus. Easy setup, beautiful templates, real-time analytics. Perfect for Filipino businesses.",
  keywords: [
    "digital menu",
    "QR code menu",
    "restaurant menu",
    "cafe menu",
    "Filipinos",
    "contactless menu",
    "menu templates",
    "digital menu Philippines",
    "QR menu system",
    "restaurant technology",
  ],
  authors: [{ name: "GoMenu" }],
  creator: "GoMenu",
  publisher: "GoMenu",
  metadataBase: new URL("https://gomenu.ph"),
  alternates: {
    canonical: "https://gomenu.ph",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://gomenu.ph",
    title: "GoMenu - Digital Menu Solutions for Filipino Restaurants & Cafes",
    description:
      "Transform your restaurant or cafe with QR code digital menus. Easy setup, beautiful templates, real-time analytics.",
    siteName: "GoMenu",
  },
  twitter: {
    card: "summary_large_image",
    title: "GoMenu - Digital Menu Solutions",
    description: "Transform your restaurant with QR code digital menus",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${montserrat.variable} ${lato.variable} ${lato.className} min-h-full flex flex-col antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <GoogleAnalytics gaId="G-36T5DKBCC5" />
      </body>
    </html>
  );
}
