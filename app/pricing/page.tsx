"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import Navigation from "../components/Navigation";
import ContactFormDialog from "@/components/ContactFormDialog";

export default function PricingPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  const handlePlanSelect = (plan: string) => {
    setSelectedPlan(plan);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl">
              Simple, transparent pricing
            </h1>
            <p className="mt-4 text-lg text-zinc-600">
              Choose the plan that fits your business needs
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <div className="relative rounded-2xl border-2 border-(--brand-green) bg-white p-8 shadow-lg">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="rounded-full bg-(--brand-green) px-4 py-1 text-sm font-semibold text-white">
                  Recommended
                </span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900">Starter</h3>
              <p className="mt-2 text-sm text-zinc-600">
                Perfect for small cafes getting started
              </p>
              <div className="mt-6">
                <div className="mt-6">
                  <span className="text-4xl font-bold text-zinc-900">₱499</span>
                  <span className="text-zinc-600">/month</span>
                </div>
              </div>
              <ul className="mt-8 space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    1 venue/location
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Unlimited menu items
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    QR code generation
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    7 template designs
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">Basic analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="h-5 w-5 shrink-0 text-zinc-300" />
                  <span className="text-sm text-zinc-400">
                    Priority support
                  </span>
                </li>
              </ul>
              <button
                onClick={() => handlePlanSelect("Starter")}
                className="mt-8 w-full rounded-lg bg-(--brand-green) px-6 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
              >
                Get Started
              </button>
            </div>

            {/* <div className="relative rounded-2xl border-2 border-(--brand-green) bg-white p-8 shadow-lg">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="rounded-full bg-(--brand-green) px-4 py-1 text-sm font-semibold text-white">
                  Most Popular
                </span>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900">
                Professional
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                For growing restaurants and cafes
              </p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-zinc-900">₱999</span>
                <span className="text-zinc-600">/month</span>
              </div>
              <ul className="mt-8 space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Up to 3 venues/locations
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Unlimited menu items
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    QR code generation
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    7 template designs
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Advanced analytics
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Priority email support
                  </span>
                </li>
              </ul>
              <button
                onClick={() =>
                  setFormData({ ...formData, plan: "Professional" })
                }
                className="mt-8 w-full rounded-lg bg-(--brand-green) px-6 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
              >
                Get Started
              </button>
            </div> */}

            <div className="rounded-2xl border-2 border-zinc-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-zinc-900">
                Enterprise
              </h3>
              <p className="mt-2 text-sm text-zinc-600">
                For restaurant chains and franchises
              </p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-zinc-900">Custom</span>
              </div>
              <ul className="mt-8 space-y-4">
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Unlimited venues
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Unlimited menu items
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">Custom branding</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Custom templates
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Customized analytics & reports
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="h-5 w-5 shrink-0 text-(--brand-green)" />
                  <span className="text-sm text-zinc-600">
                    Priority Support
                  </span>
                </li>
              </ul>
              <button
                onClick={() => handlePlanSelect("Enterprise")}
                className="mt-8 w-full rounded-lg border-2 border-(--brand-green) px-6 py-3 text-base font-semibold text-(--brand-green) hover:bg-zinc-50 transition"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <ContactFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultPlan={selectedPlan}
      />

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
                    href="/#features"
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
