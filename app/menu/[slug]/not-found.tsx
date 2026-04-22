import Link from 'next/link';
import { Coffee } from 'lucide-react';

export default function MenuNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-900">
      <div className="text-center">
        <Coffee size={64} className="mx-auto text-zinc-400" />
        <h1 className="mt-6 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Menu Not Found
        </h1>
        <p className="mt-3 text-zinc-500 dark:text-zinc-400">
          This venue doesn't exist or the menu is no longer available.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
