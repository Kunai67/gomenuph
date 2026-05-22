"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  QrCode,
  BarChart3,
  Palette,
  Zap,
  Smartphone,
  Store,
} from "lucide-react";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import Navigation from "./components/Navigation";
import StructuredData from "@/components/StructuredData";
import ContactFormDialog from "@/components/ContactFormDialog";
import Image from "next/image";
import { motion } from "framer-motion";
import { IPhoneMockup } from "@/components/ui/iphone-mockup";

const QRCodeSnippet = dynamic(
  () => import("@/components/landing/QRCodeSnippet"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-[400px] bg-zinc-50 rounded-xl border border-zinc-200">
        <div className="w-8 h-8 border-4 border-zinc-300 border-t-zinc-600 rounded-full animate-spin"></div>
      </div>
    ),
  },
);

const TemplateSnippet = dynamic(
  () => import("@/components/landing/TemplateSnippet"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-[400px] bg-zinc-50 rounded-xl">
        <div className="w-8 h-8 border-4 border-zinc-300 border-t-zinc-600 rounded-full animate-spin"></div>
      </div>
    ),
  },
);

const AnalyticsSnippet = dynamic(
  () => import("@/components/landing/AnalyticsSnippet"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-[400px] bg-zinc-50 rounded-xl border border-zinc-200">
        <div className="w-8 h-8 border-4 border-zinc-300 border-t-zinc-600 rounded-full animate-spin"></div>
      </div>
    ),
  },
);

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <StructuredData />
      <div className="min-h-screen bg-white">
        <Navigation />

        <main>
          <section
            id="hero-section"
            className="relative overflow-hidden py-20 sm:py-38"
          >
            <Image
              src="/landing-bg-optimized.jpg"
              alt="Restaurant background"
              fill
              priority
              quality={75}
              className="object-cover"
              sizes="100vw"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
            />
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                  Digital Menus for the
                  <span className="block text-(--brand-green-light)">
                    <span className="inline-block -mr-1">Filipino</span>
                    <ContainerTextFlip
                      words={["Restaurant", "Cafe", "Bistro"]}
                      animationDuration={250}
                      className="text-(--brand-green-light)"
                    />
                  </span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
                  Improve your business and make data-driven decisions through
                  QR code digital menus with analytics.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <button
                    onClick={() => setDialogOpen(true)}
                    className="rounded-lg bg-(--brand-green) px-8 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
                  >
                    Get Started Free
                  </button>
                  <Link
                    href="/pricing"
                    className="rounded-lg border-2 border-white px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition"
                  >
                    View Pricing
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section id="features" className="py-20 bg-zinc-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <div className="inline-flex items-center justify-center rounded-lg bg-(--brand-green) p-3 mb-6">
                    <QrCode className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                    Customizable QR Codes
                  </h2>
                  <p className="mt-4 text-lg text-zinc-600">
                    Create stunning QR codes that match your brand. Change
                    background colors and add your logo to make them uniquely
                    yours. Try it out yourself!
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Instant QR code generation for your menu
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Custom background colors to match your branding
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Add your logo in the center for brand recognition
                      </span>
                    </li>
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <QRCodeSnippet />
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <motion.div
                  className="order-2 lg:order-1"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <TemplateSnippet />
                </motion.div>
                <motion.div
                  className="order-1 lg:order-2"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <div className="inline-flex items-center justify-center rounded-lg bg-(--brand-green) p-3 mb-6">
                    <Palette className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                    Pre-Designed Templates
                  </h2>
                  <p className="mt-4 text-lg text-zinc-600">
                    Choose from pre-designed templates to showcase your menu in
                    the color scheme that you prefer. Switch between them in an
                    instant. Or request for custom menu integration.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        7 unique templates from Basic to Rustic
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Instant preview and switching between templates
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Customizable fonts to pair with the template colors
                      </span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-zinc-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <div className="inline-flex items-center justify-center rounded-lg bg-(--brand-green) p-3 mb-6">
                    <BarChart3 className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                    Powerful Analytics
                  </h2>
                  <p className="mt-4 text-lg text-zinc-600">
                    Understand your customers better with comprehensive
                    analytics. Track views, visitors, and popular items to make
                    data-driven decisions that grow your business.
                  </p>
                  <ul className="mt-6 space-y-3">
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Real-time tracking of menu views and visitors
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Identify your most popular menu items
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-(--brand-green) text-white text-xs font-bold mt-0.5">
                        ✓
                      </div>
                      <span className="text-zinc-700">
                        Weekly trends and insights to optimize your menu
                      </span>
                    </li>
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <AnalyticsSnippet />
                </motion.div>
              </div>
            </div>
          </section>

          <section className="bg-(--brand-green) py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Ready to modernize your menu?
                </h2>
                <p className="mt-4 text-lg text-white/90">
                  Join Filipino restaurants and cafes already using GoMenu
                </p>
                <motion.div
                  className="mt-10"
                  animate={{
                    scale: [1, 1.025, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <button
                    onClick={() => setDialogOpen(true)}
                    className="rounded-lg bg-white px-8 py-3 text-base font-semibold text-(--brand-green) hover:bg-zinc-100 transition inline-block"
                  >
                    Get Started Free
                  </button>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-20 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                  Fast to Update, Fast to Deliver
                </h2>
                <p className="mt-4 text-lg text-zinc-600">
                  Digitize your menu and deliver it to your customers the moment
                  you save your updates.
                </p>
              </div>

              <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {/* <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)">
                <QrCode className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                QR Code Menus
              </h3>
              <p className="mt-2 text-zinc-600">
                Generate beautiful QR codes for contactless menu access. Print
                or display anywhere in your venue.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)">
                <Palette className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                Beautiful Templates
              </h3>
              <p className="mt-2 text-zinc-600">
                Choose from professionally designed templates. Customize colors,
                fonts, and branding to match your style.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                Analytics Dashboard
              </h3>
              <p className="mt-2 text-zinc-600">
                Track menu views, popular items, and customer behavior. Make
                data-driven decisions to boost sales.
              </p>
            </div> */}

                <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm hover:shadow-md transition">
                  <div>
                    <Image
                      src="/feature-dashboard-opt.png"
                      alt="Dashboard interface showing real-time menu updates"
                      width={800}
                      height={500}
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex gap-2 items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-(--brand-green)">
                        <Zap className="h-4 w-4 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-zinc-900">
                        Real-Time Updates
                      </h3>
                    </div>
                    <p className="mt-2 text-zinc-600">
                      Update your menu instantly. Changes appear immediately on
                      all customer devices. No reprinting needed.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm hover:shadow-md transition">
                  <div className="flex justify-center from-zinc-50 to-white overflow-hidden">
                    <div className="w-full aspect-800/414 overflow-hidden pt-2">
                      <IPhoneMockup
                        imageSrc="/feature-mobile-view-opt.png"
                        alt="Mobile menu view on iPhone"
                      />
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex gap-2 items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-(--brand-green)">
                        <Smartphone className="h-4 w-4 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-zinc-900">
                        Mobile Optimized
                      </h3>
                    </div>
                    <p className="mt-2 text-zinc-600">
                      Perfect viewing experience on any device. Fast loading and
                      smooth scrolling for your customers.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm hover:shadow-md transition">
                  <div className="aspect-800/414">
                    <Image
                      src="/feature-multi-venue-opt.png"
                      alt="Multi-venue management interface"
                      width={800}
                      height={500}
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex gap-2 items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-md bg-(--brand-green)">
                        <Store className="h-4 w-4 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-zinc-900">
                        Multiple Venues
                      </h3>
                    </div>
                    <p className="mt-2 text-zinc-600">
                      Support for multiple venues. Each venue has its own menu
                      and settings. No confusion or item mix-up.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-zinc-900 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Still not convinced?
                </h2>
                <p className="mt-4 text-lg text-white/90">
                  Try out our interactive demos to see GoMenu in action
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <Link
                    href="/demo/admin"
                    className="rounded-lg bg-white px-8 py-3 text-base font-semibold text-zinc-900 hover:bg-zinc-100 transition"
                  >
                    Try Full Demo
                  </Link>
                  <Link
                    href="/menu/demo-cafe"
                    className="rounded-lg border-2 border-white px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition"
                  >
                    View Sample Menu
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-zinc-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900">GoMenu</h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Digital menu solutions for Filipino restaurants and cafes.
                </p>
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-zinc-600">
                    <span className="font-semibold">Email:</span>{" "}
                    <a
                      href="mailto:hello@contact.gomenu.ph"
                      className="hover:text-(--brand-green)"
                    >
                      hello@contact.gomenu.ph
                    </a>
                  </p>
                  <p className="text-sm text-zinc-600">
                    <span className="font-semibold">Address:</span> San Pablo
                    City, Laguna, Philippines, 4000
                  </p>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-900">Product</h4>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link
                      href="#features"
                      className="text-sm text-zinc-600 hover:text-(--brand-green)"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/pricing"
                      className="text-sm text-zinc-600 hover:text-(--brand-green)"
                    >
                      Pricing
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-900">
                  Resources
                </h4>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link
                      href="/blog"
                      className="text-sm text-zinc-600 hover:text-(--brand-green)"
                    >
                      Blog
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-zinc-900">Legal</h4>
                <ul className="mt-4 space-y-2">
                  <li>
                    <Link
                      href="/privacy"
                      className="text-sm text-zinc-600 hover:text-(--brand-green)"
                    >
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms"
                      className="text-sm text-zinc-600 hover:text-(--brand-green)"
                    >
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-8 border-t border-zinc-200 pt-8 text-center">
              <p className="text-sm text-zinc-600">
                © 2026 GoMenu. All rights reserved.
              </p>
            </div>
          </div>
        </footer>

        <ContactFormDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          defaultPlan="Starter"
        />
      </div>
    </>
  );
}
