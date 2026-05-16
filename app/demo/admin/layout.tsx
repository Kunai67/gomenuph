"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BarChart3,
  Palette,
  QrCode,
  Settings,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";
import { DemoStorage } from "../lib/demo-storage";
import BrandLogo from "../../components/BrandLogo";

export default function DemoAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    DemoStorage.initializeDemo();
  }, []);

  const nav = [
    {
      href: "/demo/admin",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    { href: "/demo/admin/templates", label: "Templates", icon: Palette },
    {
      href: "/demo/admin/analytics",
      label: "Analytics",
      icon: BarChart3,
    },
    { href: "/demo/admin/qr", label: "QR Code", icon: QrCode },
    { href: "/demo/admin/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      {/* Mobile Navbar */}
      <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-800 md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="absolute left-1/2 -translate-x-1/2">
            <BrandLogo size="md" />
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-64 transform border-l border-zinc-200 bg-white p-4 shadow-lg transition-transform duration-300 dark:border-zinc-700 dark:bg-zinc-800 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-4">
          <div className="mb-4 flex items-center justify-between">
            <BrandLogo size="xs" />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-lg p-1 hover:bg-zinc-100 dark:hover:bg-zinc-700"
            >
              <X size={20} />
            </button>
          </div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Demo Admin
          </h2>
        </div>
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="mb-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
        >
          <ArrowLeft size={16} />
          Exit Demo
        </Link>
        <nav className="flex flex-col gap-1">
          {nav.map((n) => {
            const active = pathname === n.href;
            const Icon = n.icon;
            return (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-(--brand-green) text-white"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                <Icon size={16} />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20">
            <p className="text-xs font-medium text-blue-900 dark:text-blue-200">
              📊 Demo Mode
            </p>
            <p className="mt-1 text-xs text-blue-700 dark:text-blue-300">
              Changes saved to localStorage
            </p>
          </div>
        </div>
      </aside>

      <div className="mx-auto flex max-w-5xl flex-col gap-6 p-4 md:flex-row md:p-6">
        {/* Desktop Sidebar */}
        <aside className="hidden shrink-0 md:block md:w-56">
          <div className="sticky top-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            <div className="flex justify-center mb-4">
              <BrandLogo size="xs" />
            </div>
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Demo Admin
              </h2>
            </div>
            <Link
              href="/"
              className="mb-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
            >
              <ArrowLeft size={16} />
              Exit Demo
            </Link>
            <nav className="flex flex-col gap-1">
              {nav.map((n) => {
                const active = pathname === n.href;
                const Icon = n.icon;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-(--brand-green) text-white"
                        : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    }`}
                  >
                    <Icon size={16} />
                    {n.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20">
                <p className="text-xs font-medium text-blue-900 dark:text-blue-200">
                  📊 Demo Mode
                </p>
                <p className="mt-1 text-xs text-blue-700 dark:text-blue-300">
                  Changes saved to localStorage
                </p>
              </div>
            </div>
          </div>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
