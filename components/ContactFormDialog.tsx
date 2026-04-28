"use client";

import { useState, useEffect } from "react";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ContactFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPlan?: string;
}

export default function ContactFormDialog({
  open,
  onOpenChange,
  defaultPlan = "",
}: ContactFormDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    plan: defaultPlan,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (defaultPlan) {
      setFormData((prev) => ({ ...prev, plan: defaultPlan }));
    }
  }, [defaultPlan]);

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
        body: JSON.stringify(formData),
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
        plan: "",
        message: "",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setError("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-(--brand-green)">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-zinc-900">
              Thank you for your interest!
            </h3>
            <p className="mt-2 text-zinc-600">
              We&apos;ve received your inquiry and will contact you soon.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm font-medium text-(--brand-green) hover:underline"
            >
              Submit another inquiry
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl text-(--brand-green) font-bold">
                Get Started with GoMenu
              </DialogTitle>
              <DialogDescription>
                <span className="text-zinc-600">
                  Fill out the form below and we&apos;ll get back to you within
                  24 hours
                </span>
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-zinc-900"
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
                    className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-1 focus:ring-(--brand-green)"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-zinc-900"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="mt-2 block w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-1 focus:ring-(--brand-green)"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="business"
                  className="block text-sm font-medium text-zinc-900"
                >
                  Business Name *
                </label>
                <input
                  type="text"
                  id="business"
                  required
                  value={formData.business}
                  onChange={(e) =>
                    setFormData({ ...formData, business: e.target.value })
                  }
                  className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-1 focus:ring-(--brand-green)"
                />
              </div>

              <input type="hidden" name="plan" value={formData.plan} />

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-zinc-900"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="mt-2 block w-full rounded-lg border border-zinc-300 px-4 py-2 text-zinc-900 focus:border-(--brand-green) focus:outline-none focus:ring-1 focus:ring-(--brand-green) resize-none"
                  placeholder="Tell us about your business and requirements..."
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-(--brand-green) px-6 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                </button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
