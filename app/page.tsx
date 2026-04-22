'use client';

import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-zinc-900">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Roast Menu</h1>
        <p className="mt-2 text-lg text-zinc-500 dark:text-zinc-400">Digital menu for modern cafes</p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/menu"
          className="flex h-12 items-center justify-center rounded-xl bg-zinc-900 px-8 text-sm font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
        >
          View Menu
        </Link>
        <Link
          href="/auth/login"
          className="flex h-12 items-center justify-center rounded-xl border border-zinc-200 bg-white px-8 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          Sign In
        </Link>
      </div>
      <div className="mt-4">
        <Link
          href="/auth/signup"
          className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          Don&apos;t have an account? <span className="font-medium underline">Sign up</span>
        </Link>
      </div>
    </div>
  );
}
