"use client";

import { use } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  QrCode,
  LayoutDashboard,
  Settings,
  ArrowLeft,
  Palette,
} from "lucide-react";
import ThemeToggle from "../../components/ThemeToggle";
import LogoutButton from "../../components/LogoutButton";

export default function VenueLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ venueId: string }>;
}) {
  const { venueId } = use(params);
  const pathname = usePathname();
  const router = useRouter();

  const nav = [
    {
      href: `/admin/${venueId}/dashboard`,
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    { href: `/admin/${venueId}/templates`, label: "Templates", icon: Palette },
    {
      href: `/admin/${venueId}/analytics`,
      label: "Analytics",
      icon: BarChart3,
    },
    { href: `/admin/${venueId}/qr`, label: "QR Code", icon: QrCode },
    { href: `/admin/${venueId}/settings`, label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 p-4 md:flex-row md:p-6">
        <div className="flex justify-end md:hidden">
          <ThemeToggle />
        </div>
        <aside className="shrink-0 md:w-56">
          <div className="sticky top-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
            <div className="mb-4 flex flex-wrap items-center justify-between px-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
                Admin
              </h2>
              <div className="hidden md:block">
                <ThemeToggle compact />
              </div>
            </div>
            <button
              onClick={() => router.push("/admin")}
              className="mb-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
            >
              <ArrowLeft size={16} />
              Back to Venues
            </button>
            <nav className="flex flex-row gap-1 overflow-x-auto md:flex-col">
              {nav.map((n) => {
                const active = pathname === n.href;
                const Icon = n.icon;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                      active
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                        : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
                    }`}
                  >
                    <Icon size={16} />
                    {n.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-700">
              <LogoutButton />
            </div>
          </div>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
