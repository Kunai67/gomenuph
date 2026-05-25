"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, Users, Zap, Gift } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "@/components/Footer";

export default function BetaPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/contact-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          plan: "Closed Beta",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit inquiry");
      }

      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        business: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <div className="bg-gradient-to-r from-(--brand-green) to-[oklch(0.25_0.18_160)] py-3">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-white">
            🎉 Limited spots available for our Closed Beta program
          </p>
        </div>
      </div>

      <main>
        <section className="py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-(--brand-green)/10 px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-(--brand-green)" />
                <span className="text-sm font-semibold text-(--brand-green)">
                  Closed Beta Program
                </span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">
                Join the Future of
                <span className="block text-(--brand-green)">
                  Digital Menus
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600">
                Be among the first Filipino restaurants and cafes to experience
                GoMenu. Get exclusive early access, special pricing, and help
                shape the future of our platform.
              </p>
            </motion.div>

            <div className="mt-20 grid gap-8 lg:grid-cols-2 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold text-zinc-900 mb-8">
                  Why Join Our Beta?
                </h2>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)/10 flex-shrink-0">
                      <Gift className="h-6 w-6 text-(--brand-green)" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                        Exclusive Early Access
                      </h3>
                      <p className="text-zinc-600">
                        Get access to all premium features before the official
                        launch. Be the first to try new features and updates.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)/10 flex-shrink-0">
                      <Zap className="h-6 w-6 text-(--brand-green)" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                        Special Beta Pricing
                      </h3>
                      <p className="text-zinc-600">
                        Lock in exclusive lifetime discounts as a thank you for
                        being an early adopter and helping us improve.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)/10 flex-shrink-0">
                      <Users className="h-6 w-6 text-(--brand-green)" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                        Direct Support & Influence
                      </h3>
                      <p className="text-zinc-600">
                        Work directly with our team. Your feedback will shape
                        the features and direction of GoMenu.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-(--brand-green)/10 flex-shrink-0">
                      <Sparkles className="h-6 w-6 text-(--brand-green)" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                        Priority Onboarding
                      </h3>
                      <p className="text-zinc-600">
                        Get personalized onboarding and setup assistance. We'll
                        help you get your digital menu live quickly.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 rounded-xl bg-zinc-50 border border-zinc-200">
                  <h3 className="text-lg font-semibold text-zinc-900 mb-3">
                    What You'll Get:
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-(--brand-green) mt-0.5 flex-shrink-0" />
                      <span className="text-zinc-700">
                        Full access to all premium features
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-(--brand-green) mt-0.5 flex-shrink-0" />
                      <span className="text-zinc-700">
                        Unlimited menu items and customization
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-(--brand-green) mt-0.5 flex-shrink-0" />
                      <span className="text-zinc-700">
                        Advanced analytics and insights
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-(--brand-green) mt-0.5 flex-shrink-0" />
                      <span className="text-zinc-700">
                        Priority email and chat support
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-(--brand-green) mt-0.5 flex-shrink-0" />
                      <span className="text-zinc-700">
                        Lifetime beta member discount
                      </span>
                    </li>
                  </ul>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="sticky top-8">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg text-center"
                    >
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-(--brand-green)">
                        <Check className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="mt-6 text-xl font-semibold text-zinc-900">
                        You're on the list!
                      </h3>
                      <p className="mt-2 text-zinc-600">
                        Thank you for joining our closed beta waitlist. We'll
                        contact you soon with next steps.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 text-sm font-medium text-(--brand-green) hover:underline"
                      >
                        Submit another request
                      </button>
                    </motion.div>
                  ) : (
                    <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg">
                      <h2 className="text-2xl font-bold text-zinc-900 mb-2">
                        Join the Waitlist
                      </h2>
                      <p className="text-zinc-600 mb-6">
                        Fill out the form below and we'll get back to you within
                        24 hours.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                            <p className="text-sm text-red-600">{error}</p>
                          </div>
                        )}

                        <div>
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-zinc-900 mb-2"
                          >
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            required
                            value={formData.name}
                            onChange={(e) =>
                              setFormData({ ...formData, name: e.target.value })
                            }
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-2 focus:ring-(--brand-green)/20 transition-all"
                            placeholder="Juan Dela Cruz"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-zinc-900 mb-2"
                          >
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-2 focus:ring-(--brand-green)/20 transition-all"
                            placeholder="juandelacruz@gomenu.ph"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="business"
                            className="block text-sm font-medium text-zinc-900 mb-2"
                          >
                            Business Name / Facebook Page *
                          </label>
                          <input
                            type="text"
                            id="business"
                            required
                            value={formData.business}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                business: e.target.value,
                              })
                            }
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-2 focus:ring-(--brand-green)/20 transition-all"
                            placeholder="Your Restaurant Name"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="block text-sm font-medium text-zinc-900 mb-2"
                          >
                            Phone Number (Optional)
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-2 focus:ring-(--brand-green)/20 transition-all"
                            placeholder="+63 912 345 6789"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="message"
                            className="block text-sm font-medium text-zinc-900 mb-2"
                          >
                            Tell us about your business (Optional)
                          </label>
                          <textarea
                            id="message"
                            rows={4}
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                message: e.target.value,
                              })
                            }
                            className="block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-2 focus:ring-(--brand-green)/20 resize-none transition-all"
                            placeholder="What type of restaurant/cafe do you run? How many locations? Any specific requirements?"
                          />
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full rounded-lg bg-(--brand-green) px-6 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                              <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Submitting...
                            </span>
                          ) : (
                            "Join the Waitlist"
                          )}
                        </button>

                        <p className="text-xs text-zinc-500 text-center">
                          By submitting, you agree to be contacted about GoMenu
                          and our closed beta program.
                        </p>
                      </form>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-zinc-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-zinc-600 mb-12">
                Everything you need to know about our closed beta program
              </p>
            </div>

            <div className="mx-auto max-w-3xl space-y-4">
              <details className="group rounded-lg border border-zinc-200 bg-white p-6">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-zinc-900">
                  How long does the closed beta last?
                  <span className="ml-4 flex-shrink-0 text-zinc-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-zinc-600">
                  The closed beta program will run for approximately 2-3 months.
                  During this time, you'll have full access to all features and
                  will receive priority support as we refine the platform based
                  on your feedback.
                </p>
              </details>

              <details className="group rounded-lg border border-zinc-200 bg-white p-6">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-zinc-900">
                  What happens after the beta ends?
                  <span className="ml-4 flex-shrink-0 text-zinc-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-zinc-600">
                  Beta participants will automatically transition to a paid plan
                  with exclusive lifetime discounts. You'll keep all your data,
                  settings, and menu configurations. We'll notify you well in
                  advance before any billing begins.
                </p>
              </details>

              <details className="group rounded-lg border border-zinc-200 bg-white p-6">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-zinc-900">
                  Is there any cost during the beta?
                  <span className="ml-4 flex-shrink-0 text-zinc-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-zinc-600">
                  No! The closed beta is completely free. You'll get full access
                  to all premium features at no cost during the beta period. This
                  is our way of thanking you for helping us improve GoMenu.
                </p>
              </details>

              <details className="group rounded-lg border border-zinc-200 bg-white p-6">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-zinc-900">
                  How many spots are available?
                  <span className="ml-4 flex-shrink-0 text-zinc-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-zinc-600">
                  We're limiting the closed beta to 50 restaurants and cafes to
                  ensure we can provide personalized support and attention to each
                  participant. Spots will be filled on a first-come, first-served
                  basis.
                </p>
              </details>

              <details className="group rounded-lg border border-zinc-200 bg-white p-6">
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-zinc-900">
                  What kind of support will I receive?
                  <span className="ml-4 flex-shrink-0 text-zinc-400 group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-zinc-600">
                  Beta participants receive priority support via email and chat.
                  You'll also have direct access to our team for feedback,
                  feature requests, and any technical assistance you need. We
                  typically respond within a few hours during business hours.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="bg-(--brand-green) py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-white/90 mb-8">
                Join the closed beta today and be part of the digital menu
                revolution
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg bg-white px-8 py-3 text-base font-semibold text-(--brand-green) hover:bg-zinc-100 transition"
                >
                  Join the Waitlist
                </a>
                <Link
                  href="/"
                  className="rounded-lg border-2 border-white px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
