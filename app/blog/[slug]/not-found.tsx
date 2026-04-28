import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-[oklch(0.35_0.15_160)]">
                GoMenu.ph
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-zinc-900">404</h1>
          <p className="mt-4 text-xl text-zinc-600">Blog post not found</p>
          <Link
            href="/blog"
            className="mt-8 inline-block rounded-lg bg-[oklch(0.35_0.15_160)] px-6 py-3 text-base font-semibold text-white hover:bg-[oklch(0.25_0.18_160)] transition"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    </div>
  );
}
