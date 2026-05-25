"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabaseStore } from "../../../lib/supabase-store";
import { Save, X, HelpCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Link from "next/link";
import BrandLogo from "../../../components/BrandLogo";

export default function CreateVenuePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasVenue, setHasVenue] = useState(false);
  const [helpDialog, setHelpDialog] = useState<{
    open: boolean;
    title: string;
    content: string;
  }>({ open: false, title: "", content: "" });

  useEffect(() => {
    checkExistingVenue();
  }, []);

  const checkExistingVenue = async () => {
    try {
      const venues = await supabaseStore.getAllVenues();
      if (venues.length > 0) {
        setHasVenue(true);
        setError("You already have a venue. Only one venue is allowed per account.");
      }
    } catch (err: any) {
      console.error("Error checking venues:", err);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (venueName: string) => {
    return venueName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slug || slug === generateSlug(name)) {
      setSlug(generateSlug(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (hasVenue) {
      setError("You already have a venue. Only one venue is allowed per account.");
      return;
    }

    if (!name.trim() || !slug.trim()) {
      setError("Please fill in all fields");
      return;
    }

    if (!/^[a-z0-9-]+$/.test(slug)) {
      setError("Slug can only contain lowercase letters, numbers, and hyphens");
      return;
    }

    setLoading(true);
    try {
      await supabaseStore.createVenue(name.trim(), slug.trim());
      router.push("/admin");
    } catch (err: any) {
      if (err.message?.includes("duplicate") || err.code === "23505") {
        setError(
          `The URL slug "${slug}" is already taken. Please choose a different one.`,
        );
      } else {
        setError(err.message || "Failed to create venue");
      }
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-900">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <div className="mb-6 text-center">
          <BrandLogo size="lg" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Create Your Venue
        </h2>
        <p className="mt-2 text-sm text-zinc-500">
          Set up your menu and start sharing it with customers.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <div>
            <div className="flex items-center gap-1">
              <label className="text-xs font-medium uppercase text-zinc-400">
                Venue Name
              </label>
              <button
                type="button"
                onClick={() =>
                  setHelpDialog({
                    open: true,
                    title: "What is a Venue?",
                    content:
                      "A venue is your business location - such as a cafe, restaurant, bar, or any food establishment. Each venue has its own digital menu that customers can access via QR code or web link. Note: Only one venue is allowed per account.",
                  })
                }
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <HelpCircle size={14} />
              </button>
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="My Awesome Cafe"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              disabled={loading || hasVenue}
              required
            />
          </div>

          <div>
            <div className="flex items-center gap-1">
              <label className="text-xs font-medium uppercase text-zinc-400">
                URL Slug
              </label>
              <button
                type="button"
                onClick={() =>
                  setHelpDialog({
                    open: true,
                    title: "What is a URL Slug?",
                    content:
                      "A URL slug is the unique text identifier that appears in your menu's web address. For example, if your slug is 'my-cafe', your menu will be accessible at yoursite.com/menu/my-cafe. It should be unique, easy to remember, and can only contain lowercase letters, numbers, and hyphens. This is what you'll share with customers via QR codes or links.",
                  })
                }
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
              >
                <HelpCircle size={14} />
              </button>
            </div>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="my-awesome-cafe"
              className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-100"
              disabled={loading || hasVenue}
              required
            />
            <p className="mt-1 text-xs text-zinc-400">
              Your menu will be at:{" "}
              {typeof window !== "undefined" && window.location.origin}/menu/
              {slug || "your-slug"}
            </p>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900 dark:border-red-800 dark:bg-red-900/20 dark:text-red-200">
              {error}
            </div>
          )}

          <div className="mt-2 flex gap-2">
            <button
              type="submit"
              disabled={loading || hasVenue}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[--brand-green-dark] disabled:opacity-50"
            >
              <Save size={16} />
              {loading ? "Creating..." : "Create Venue"}
            </button>
            <button
              type="button"
              onClick={() => router.push("/admin")}
              disabled={loading || hasVenue}
              className="flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-400 dark:hover:bg-zinc-700"
            >
              <X size={16} />
              {hasVenue ? "Go Back" : "Cancel"}
            </button>
          </div>
        </form>
      </div>

      <Dialog
        open={helpDialog.open}
        onOpenChange={(open) =>
          setHelpDialog({ open, title: "", content: "" })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{helpDialog.title}</DialogTitle>
            <DialogDescription>{helpDialog.content}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}
