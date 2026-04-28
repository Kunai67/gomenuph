"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

interface NewsletterSignupProps {
  source?: string;
}

export default function NewsletterSignup({ source = "website" }: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, name, source }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe");
      }

      setSuccess(true);
      setEmail("");
      setName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-[oklch(0.35_0.15_160)] bg-white p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[oklch(0.35_0.15_160)]">
          <Mail className="h-8 w-8 text-white" />
        </div>
        <h3 className="mt-6 text-xl font-semibold text-zinc-900">Thanks for subscribing!</h3>
        <p className="mt-2 text-zinc-600">
          You&apos;ll receive our latest updates and tips in your inbox.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 text-sm font-medium text-[oklch(0.35_0.15_160)] hover:underline"
        >
          Subscribe another email
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-zinc-900">Stay Updated</h3>
        <p className="mt-2 text-zinc-600">
          Get the latest tips and updates for your restaurant business
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="newsletter-name" className="block text-sm font-medium text-zinc-900">
              Name (Optional)
            </label>
            <input
              type="text"
              id="newsletter-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)]"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="newsletter-email" className="block text-sm font-medium text-zinc-900">
              Email Address *
            </label>
            <input
              type="email"
              id="newsletter-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-[oklch(0.35_0.15_160)] focus:outline-none focus:ring-1 focus:ring-[oklch(0.35_0.15_160)]"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full rounded-lg bg-[oklch(0.35_0.15_160)] px-6 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
    </div>
  );
}
