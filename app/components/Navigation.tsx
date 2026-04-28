"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "@/app/components/BrandLogo";

export default function Navigation() {
  const pathname = usePathname();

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
          <span className="text-xl text-(--brand-green) font-montserrat font-bold">
            GoMenu
          </span>
          <div className="flex items-center absolute left-1/2 -translate-x-1/2 rounded-full border border-(--brand-green)">
            <BrandLogo size="xs" />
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
            <Link
              href="/pricing"
              className={`text-sm font-medium ${
                isActive("/pricing")
                  ? "text-(--brand-green)"
                  : "text-zinc-700 hover:text-(--brand-green)"
              }`}
            >
              Pricing
            </Link>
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
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
