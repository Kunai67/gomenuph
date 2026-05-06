import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Inter,
  Playfair_Display,
  Roboto,
  Lora,
  Montserrat,
  Lato,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { GoogleAnalytics } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "GoMenu - Digital Menu Solutions for Filipino Restaurants & Cafes",
    template: "%s | GoMenu",
  },
  description: "Transform your restaurant or cafe with QR code digital menus. Easy setup, beautiful templates, real-time analytics. Perfect for Filipino businesses.",
  keywords: ["digital menu", "QR code menu", "restaurant menu", "cafe menu", "Filipinos", "contactless menu", "menu templates", "digital menu Philippines", "QR menu system", "restaurant technology"],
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
    description: "Transform your restaurant or cafe with QR code digital menus. Easy setup, beautiful templates, real-time analytics.",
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
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${playfair.variable} ${roboto.variable} ${lora.variable} ${montserrat.variable} ${lato.variable} ${lato.className} min-h-full flex flex-col antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <GoogleAnalytics gaId="G-36T5DKBCC5" />
      </body>
    </html>
  );
}
