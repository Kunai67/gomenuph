"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/app/components/BrandLogo";

export default function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/#features") {
      return pathname === "/";
    }
    return pathname === path;
  };

  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <div className="flex items-center">
              <BrandLogo size="xs" />
            </div>
            <Link href="/">
              <span className="text-xl text-(--brand-green) font-extrabold relative">
                GoMenu
              </span>
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:gap-8">
            <Link
              href="/#features"
              className={`text-sm font-medium ${
                isActive("/#features")
                  ? "text-(--brand-green)"
                  : "text-zinc-700 hover:text-(--brand-green)"
              }`}
            >
              Features
            </Link>
            {/* <Link
              href="/pricing"
              className={`text-sm font-medium ${
                isActive("/pricing")
                  ? "text-(--brand-green)"
                  : "text-zinc-700 hover:text-(--brand-green)"
              }`}
            >
              Pricing
            </Link> */}
            <Link
              href="/blog"
              className={`text-sm font-medium ${
                isActive("/blog")
                  ? "text-(--brand-green)"
                  : "text-zinc-700 hover:text-(--brand-green)"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/auth/login"
              className="rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)] transition"
            >
              Log In
            </Link>
          </div>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-zinc-700 hover:text-(--brand-green)"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-64 transform border-l border-zinc-200 bg-white p-4 shadow-lg transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-4">
          <div className="mb-4 flex items-center justify-between">
            <BrandLogo size="xs" />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-lg p-1 hover:bg-zinc-100"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-600">
            Menu
          </h2>
        </div>
        <nav className="flex flex-col gap-1">
          <Link
            href="/#features"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive("/#features")
                ? "bg-(--brand-green) text-white"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            Features
          </Link>
          {/* <Link
            href="/pricing"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive("/pricing")
                ? "bg-(--brand-green) text-white"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            Pricing
          </Link> */}
          <Link
            href="/blog"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive("/blog")
                ? "bg-(--brand-green) text-white"
                : "text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            Blog
          </Link>
        </nav>
        <div className="mt-4 border-t border-zinc-200 pt-4">
          <Link
            href="/auth/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex w-full items-center justify-center rounded-lg bg-(--brand-green) px-4 py-2 text-sm font-medium text-white hover:bg-[oklch(0.25_0.18_160)] transition"
          >
            Sign In
          </Link>
        </div>
      </aside>
    </nav>
  );
}
