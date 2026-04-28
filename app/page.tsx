"use client";

import Link from "next/link";
import {
  QrCode,
  BarChart3,
  Palette,
  Zap,
  Shield,
  Smartphone,
  Store,
} from "lucide-react";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";
import Navigation from "./components/Navigation";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section
        id="hero-section"
        className="relative overflow-hidden py-20 sm:py-38 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/landing-bg.jpg)",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Digital Menus for the
              <span className="block text-(--brand-green-light)">
                <span className="inline-block -mr-1">Filipino </span>
                <ContainerTextFlip
                  words={["Restaurant", "Cafe", "Bistro"]}
                  animationDuration={250}
                  className="text-(--brand-green-light)"
                />
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
              Serve your customers better with QR code digital menus, gather
              data to grow your business through powerful analytics, without
              breaking the bank.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/auth/login"
                className="rounded-lg bg-(--brand-green) px-8 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
              >
                Get Started Free
              </Link>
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

      <section id="features" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              Everything you need to digitize your menu
            </h2>
            <p className="mt-4 text-lg text-zinc-600">
              Powerful features designed specifically to upgrade your customers'
              experience and elevate your business to the next level.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-md transition">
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
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                Real-Time Updates
              </h3>
              <p className="mt-2 text-zinc-600">
                Update your menu instantly. Changes appear immediately on all
                customer devices. No reprinting needed.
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
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                Mobile Optimized
              </h3>
              <p className="mt-2 text-zinc-600">
                Perfect viewing experience on any device. Fast loading and
                smooth scrolling for your customers.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm hover:shadow-md transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)">
                <Store className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                Multiple Venues
              </h3>
              <p className="mt-2 text-zinc-600">
                Support for multiple venues. Each venue has its own menu and
                settings. No confusion or item mix-up.
              </p>
            </div>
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
            <div className="mt-10">
              <Link
                href="/auth/login"
                className="rounded-lg bg-white px-8 py-3 text-base font-semibold text-(--brand-green) hover:bg-zinc-100 transition"
              >
                Start Your Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">GoMenu</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Digital menu solutions for Filipino restaurants and cafes.
              </p>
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
              <h4 className="text-sm font-semibold text-zinc-900">Resources</h4>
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
                    href="#"
                    className="text-sm text-zinc-600 hover:text-(--brand-green)"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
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
    </div>
  );
}
