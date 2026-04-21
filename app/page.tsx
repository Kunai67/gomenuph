import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Roast Menu</h1>
        <p className="mt-2 text-lg text-zinc-500">Digital menu for modern cafes</p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/menu"
          className="flex h-12 items-center justify-center rounded-xl bg-zinc-900 px-8 text-sm font-medium text-white transition hover:bg-zinc-800"
        >
          View Menu
        </Link>
        <Link
          href="/admin"
          className="flex h-12 items-center justify-center rounded-xl border border-zinc-200 bg-white px-8 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50"
        >
          Admin Dashboard
        </Link>
      </div>
    </div>
  );
}
